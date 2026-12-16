import { readFileSync } from 'fs'
import { join } from 'path'
import { PrismaClient, SkillLevel } from '@prisma/client'

/**
 * Seeds the database with the same resume the frontend bundles as its offline
 * fallback (frontend/src/presentation/modern/data/mockResume.ts), so the API
 * and GitHub Pages show identical content. Keep prisma/data/resume.json in sync
 * with that file when the resume changes. The phone number is left out on
 * purpose because this repository is public.
 */

interface ResumeData {
  profile: {
    fullName: string
    title: string
    summary: string
    email: string
    phone: string | null
    location: string | null
    resumeUrl: string | null
    links: { linkedin: string | null; github: string | null; website: string | null }
  }
  experiences: {
    company: string
    position: string
    location: string | null
    startDate: string
    endDate: string | null
    isCurrent: boolean
    description: string
    highlights: string[]
    technologies: string[]
    relatedProjects: string[]
    details: { title: string; items: string[] }[]
  }[]
  education: {
    institution: string
    degree: string
    field: string
    startDate: string
    endDate: string | null
    gpa: string | null
    description: string | null
  }[]
  skills: {
    categories: {
      name: string
      skills: {
        name: string
        level: SkillLevel
        yearsOfExperience: number | null
        projectsCount: number | null
        description: string | null
      }[]
    }[]
  }
  projects: {
    name: string
    description: string
    startDate: string | null
    endDate: string | null
    technologies: string[]
    links: { url: string | null; github: string | null }
    architecture: {
      name: string
      nodeType: string
      order: number
      responsibilities: string[]
      challenges: string[]
      solutions: string[]
      technologies: string[]
    }[]
  }[]
  certifications: {
    name: string
    issuer: string
    issueDate: string
    expiryDate: string | null
    credentialId: string | null
    url: string | null
  }[]
  articles: {
    title: string
    slug: string
    excerpt: string
    content: string
    coverImage: string | null
    tags: string[]
    publishedAt: string
  }[]
}

const prisma = new PrismaClient()
const toDate = (value: string | null) => (value ? new Date(value) : null)

async function main() {
  const resume: ResumeData = JSON.parse(
    readFileSync(join(__dirname, 'data', 'resume.json'), 'utf8'),
  )

  // Profile deletion cascades to every related table
  await prisma.profile.deleteMany()

  const { profile: p } = resume
  const profile = await prisma.profile.create({
    data: {
      fullName: p.fullName,
      title: p.title,
      summary: p.summary,
      email: p.email,
      phone: p.phone,
      location: p.location,
      linkedin: p.links.linkedin,
      github: p.links.github,
      website: p.links.website,
      resumeUrl: p.resumeUrl,
    },
  })

  for (const [order, exp] of resume.experiences.entries()) {
    await prisma.experience.create({
      data: {
        profileId: profile.id,
        company: exp.company,
        position: exp.position,
        location: exp.location,
        startDate: new Date(exp.startDate),
        endDate: toDate(exp.endDate),
        isCurrent: exp.isCurrent,
        description: exp.description,
        order,
        technologies: exp.technologies,
        relatedProjects: exp.relatedProjects,
        details: exp.details,
        highlights: {
          create: exp.highlights.map((description, i) => ({ description, order: i })),
        },
      },
    })
  }

  await prisma.education.createMany({
    data: resume.education.map((edu, order) => ({
      profileId: profile.id,
      institution: edu.institution,
      degree: edu.degree,
      field: edu.field,
      startDate: new Date(edu.startDate),
      endDate: toDate(edu.endDate),
      gpa: edu.gpa,
      description: edu.description,
      order,
    })),
  })

  await prisma.skill.createMany({
    data: resume.skills.categories
      .flatMap((category) => category.skills.map((skill) => ({ category, skill })))
      // order is global so categories keep the sequence from resume.json
      .map(({ category, skill }, order) => ({
        profileId: profile.id,
        name: skill.name,
        level: skill.level,
        category: category.name,
        order,
        yearsOfExperience: skill.yearsOfExperience,
        projectsCount: skill.projectsCount,
        description: skill.description,
      })),
  })

  for (const [order, project] of resume.projects.entries()) {
    await prisma.project.create({
      data: {
        profileId: profile.id,
        name: project.name,
        description: project.description,
        startDate: toDate(project.startDate),
        endDate: toDate(project.endDate),
        url: project.links.url,
        githubUrl: project.links.github,
        order,
        technologies: {
          create: project.technologies.map((technology, i) => ({ technology, order: i })),
        },
        architecture: {
          create: project.architecture.map((node) => ({
            name: node.name,
            nodeType: node.nodeType,
            order: node.order,
            responsibilities: node.responsibilities,
            challenges: node.challenges,
            solutions: node.solutions,
            technologies: node.technologies,
          })),
        },
      },
    })
  }

  await prisma.certification.createMany({
    data: resume.certifications.map((cert, order) => ({
      profileId: profile.id,
      name: cert.name,
      issuer: cert.issuer,
      issueDate: new Date(cert.issueDate),
      expiryDate: toDate(cert.expiryDate),
      credentialId: cert.credentialId,
      url: cert.url,
      order,
    })),
  })

  await prisma.article.createMany({
    data: resume.articles.map((article, order) => ({
      profileId: profile.id,
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      content: article.content,
      coverImage: article.coverImage,
      tags: article.tags,
      publishedAt: new Date(article.publishedAt),
      order,
    })),
  })

  console.log(`Seeded resume for ${profile.fullName}`)
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())

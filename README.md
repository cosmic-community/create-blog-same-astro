# Modern Blog Website

![App Preview](https://imgix.cosmicjs.com/a1140fd0-718d-11f1-977c-41b9f2fbec80-CleanShot-2026-06-26-at-11-33-592x.png?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, responsive blog website built with Next.js 16 and Cosmic CMS. Features a homepage with hero section and post grid, individual post pages with rich-text rendering, author profile pages, and category listing pages — all with full SEO support.

## Features

- 🏠 **Homepage** — Hero section + responsive grid of latest blog posts
- 📝 **Post Pages** — Full rich-text content rendered with Tailwind CSS prose at `/posts/[slug]`
- 👤 **Author Pages** — Bio, avatar, and their posts at `/authors/[slug]`
- 🏷️ **Category Pages** — All posts in a category at `/categories/[slug]`
- 🧭 **Navigation Header** — Site name and links to all content areas
- 🎨 **Tailwind CSS Typography** — Clean, readable prose styling
- 🔍 **SEO Meta Tags** — Dynamic metadata on every page
- ⚡ **Server Components** — Fast, secure data fetching with Cosmic SDK

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6a3e3e426ef6172d222282ba&clone_repository=6a3f39040cd4c103b42ca242)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> Create content models for: Create a blog with the same posts as Cosmic. The user is rebuilding an existing website and provided these design notes: Go here and grab 3 posts https://www.cosmicjs.com/blog. Factor these preferences into the content structure.

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "create-blog-same-astro". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: A modern blog website built with Astro. The site has three content types already in the CMS: Posts (with title, excerpt, rich-text content, cover image, category relationship, author relationship, and published date), Authors (with name, avatar, and bio), and Categories (with name and description). Features needed: - Homepage with hero section and grid of latest blog posts showing cover image, title, excerpt, author, category, and date - Individual post pages at /posts/[slug] rendering the full rich-text content with markdown support - Author pages at /authors/[slug] showing bio, avatar, and their posts - Category pages at /categories/[slug] listing all posts in that category - Navigation header with site name and links - Clean modern typography using Tailwind CSS prose styles - All data fetched from Cosmic CMS using the Cosmic JS SDK - SEO meta tags on every page

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **[Next.js 16](https://nextjs.org/)** — React framework with App Router
- **[Cosmic](https://www.cosmicjs.com)** — Headless CMS for all content
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first CSS framework
- **[@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin)** — Beautiful prose styles for rich text
- **[TypeScript](https://www.typescriptlang.org/)** — Type safety throughout
- **[React 19](https://react.dev/)** — UI library

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ or [Bun](https://bun.sh/)
- A [Cosmic](https://www.cosmicjs.com) account with the content model set up

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <your-repo-name>

# Install dependencies
bun install

# Set up environment variables
# Copy your Cosmic bucket credentials:
# COSMIC_BUCKET_SLUG=your-bucket-slug
# COSMIC_READ_KEY=your-read-key
# COSMIC_WRITE_KEY=your-write-key

# Run the development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Cosmic SDK Examples

```typescript
// Fetch all posts with author and category relationships
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(2)

// Fetch a single post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug })
  .depth(2)

// Fetch posts by author
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts', 'metadata.author': authorId })
  .depth(2)
```

## Cosmic CMS Integration

This application uses three Cosmic object types:

| Type | Fields |
|------|--------|
| `posts` | title, excerpt, content (rich-text), cover_image, category (relationship), author (relationship), published_date |
| `authors` | name, avatar, bio |
| `categories` | name, description |

All data is fetched server-side using React Server Components, keeping your Cosmic API keys secure.

## Deployment Options

### Vercel (Recommended)

```bash
bun add -g vercel
vercel
```

Set environment variables in Vercel Dashboard:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

### Netlify

```bash
bun run build
# Deploy the .next folder
```

<!-- README_END -->
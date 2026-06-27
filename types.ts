export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface Category {
  id: string
  slug: string
  title: string
  type: string
  metadata: {
    name?: string
    description?: string
  }
}

export interface Author {
  id: string
  slug: string
  title: string
  type: string
  metadata: {
    name?: string
    avatar?: CosmicImage
    bio?: string
  }
}

export interface Post {
  id: string
  slug: string
  title: string
  type: string
  created_at: string
  modified_at: string
  metadata: {
    title?: string
    excerpt?: string
    content?: string
    cover_image?: CosmicImage
    category?: Category
    author?: Author
    published_date?: string
  }
}

// Helper to check if error is 404
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}
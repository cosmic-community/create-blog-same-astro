// app/posts/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPosts, getMetafieldValue, formatDate } from '@/lib/cosmic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Post Not Found' }

  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const coverImage = post.metadata?.cover_image

  return {
    title: post.title,
    description: excerpt || `Read "${post.title}" on Modern Blog`,
    openGraph: {
      title: post.title,
      description: excerpt || undefined,
      images: coverImage ? [{ url: `${coverImage.imgix_url}?w=1200&h=630&fit=crop&auto=format,compress` }] : [],
      type: 'article'
    }
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const coverImage = post.metadata?.cover_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const publishedDate = formatDate(post.metadata?.published_date || post.created_at)
  const content = getMetafieldValue(post.metadata?.content)
  const authorName = author ? getMetafieldValue(author.metadata?.name) || author.title : null
  const authorBio = author ? getMetafieldValue(author.metadata?.bio) : null
  const categoryName = category ? getMetafieldValue(category.metadata?.name) || category.title : null

  return (
    <article className="py-12">
      {/* Header */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-gray-600 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/posts" className="hover:text-gray-600 transition-colors">Posts</Link>
          <span>/</span>
          <span className="text-gray-600 truncate">{post.title}</span>
        </nav>

        {/* Category */}
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full mb-4 transition-colors"
          >
            {categoryName}
          </Link>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          {post.title}
        </h1>

        {/* Author / Date meta */}
        <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
          {author && (
            <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                  alt={authorName || author.title}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {(authorName || author.title).charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {authorName || author.title}
                </p>
                {publishedDate && (
                  <p className="text-xs text-gray-400">{publishedDate}</p>
                )}
              </div>
            </Link>
          )}
          {!author && publishedDate && (
            <p className="text-sm text-gray-400">{publishedDate}</p>
          )}
        </div>
      </div>

      {/* Cover Image */}
      {coverImage && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <img
            src={`${coverImage.imgix_url}?w=1400&h=700&fit=crop&auto=format,compress`}
            alt={post.title}
            width={1400}
            height={700}
            className="w-full rounded-2xl object-cover shadow-lg"
            style={{ maxHeight: '500px' }}
          />
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {content ? (
          <div
            className="prose prose-lg prose-gray max-w-none
              prose-headings:font-bold prose-headings:text-gray-900
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
              prose-img:rounded-xl prose-img:shadow-md
              prose-code:bg-gray-100 prose-code:rounded prose-code:px-1
              prose-pre:bg-gray-900 prose-pre:text-gray-100"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-gray-500 italic">No content available for this post.</p>
        )}

        {/* Author Card */}
        {author && (
          <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">About the Author</h3>
            <Link
              href={`/authors/${author.slug}`}
              className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors group"
            >
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                  alt={authorName || author.title}
                  width={60}
                  height={60}
                  className="w-15 h-15 rounded-full object-cover flex-shrink-0"
                  style={{ width: '60px', height: '60px' }}
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">
                    {(authorName || author.title).charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {authorName || author.title}
                </p>
                {authorBio && (
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{authorBio}</p>
                )}
              </div>
            </Link>
          </div>
        )}

        {/* Back link */}
        <div className="mt-10">
          <Link
            href="/posts"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}
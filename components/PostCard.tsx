import Link from 'next/link'
import type { Post } from '@/types'
import { getMetafieldValue, formatDate } from '@/lib/cosmic'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const coverImage = post.metadata?.cover_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const publishedDate = formatDate(post.metadata?.published_date || post.created_at)
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const categoryName = category ? getMetafieldValue(category.metadata?.name) || category.title : null
  const authorName = author ? getMetafieldValue(author.metadata?.name) || author.title : null

  return (
    <article className={`post-card group ${featured ? 'md:col-span-2' : ''}`}>
      {/* Cover Image */}
      <Link href={`/posts/${post.slug}`} className="block overflow-hidden">
        {coverImage ? (
          <img
            src={`${coverImage.imgix_url}?w=${featured ? 1200 : 800}&h=${featured ? 500 : 400}&fit=crop&auto=format,compress`}
            alt={post.title}
            width={featured ? 1200 : 800}
            height={featured ? 500 : 400}
            className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${featured ? 'h-72 md:h-96' : 'h-52'}`}
          />
        ) : (
          <div className={`w-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center ${featured ? 'h-72 md:h-96' : 'h-52'}`}>
            <span className="text-6xl opacity-40">📝</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-full mb-3 transition-colors"
          >
            {categoryName || category.title}
          </Link>
        )}

        {/* Title */}
        <h2 className={`font-bold text-gray-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>

        {/* Excerpt */}
        {excerpt && (
          <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">{excerpt}</p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          {author && (
            <Link href={`/authors/${author.slug}`} className="flex items-center gap-2 min-w-0">
              {author.metadata?.avatar ? (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={authorName || author.title}
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-semibold">
                    {(authorName || author.title).charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <span className="text-sm font-medium text-gray-700 hover:text-blue-600 truncate transition-colors">
                {authorName || author.title}
              </span>
            </Link>
          )}
          {publishedDate && (
            <span className="text-xs text-gray-400 ml-auto flex-shrink-0">{publishedDate}</span>
          )}
        </div>
      </div>
    </article>
  )
}
import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata: Metadata = {
  title: 'All Posts',
  description: 'Browse all articles on Modern Blog.'
}

export default async function PostsPage() {
  const posts = await getAllPosts()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">All Posts</h1>
        <p className="text-gray-500 text-lg">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'} published
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <span className="text-7xl mb-6 block">📝</span>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">No posts yet</h2>
          <p className="text-gray-500">Check back soon for new articles.</p>
        </div>
      )}
    </div>
  )
}
import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts, getAllCategories, getAllAuthors } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata: Metadata = {
  title: 'Modern Blog — Home',
  description: 'A modern blog powered by Cosmic CMS. Read the latest articles on technology, design, and more.',
  openGraph: {
    title: 'Modern Blog',
    description: 'A modern blog powered by Cosmic CMS.'
  }
}

export default async function HomePage() {
  const [posts, categories, authors] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
    getAllAuthors()
  ])

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 7)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Ideas Worth{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Reading
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Discover thoughtful articles on technology, design, and creativity — curated by our expert authors.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/posts"
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors shadow-lg"
            >
              Browse All Posts
            </Link>
            <Link
              href="/authors"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors border border-white/20"
            >
              Meet Our Authors
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap gap-8 justify-center text-center">
          <div>
            <p className="text-2xl font-bold text-gray-900">{posts.length}</p>
            <p className="text-sm text-gray-500">Articles</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{authors.length}</p>
            <p className="text-sm text-gray-500">Authors</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
            <p className="text-sm text-gray-500">Categories</p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Post */}
        {featuredPost && (
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Featured Post</h2>
              <span className="text-xs font-semibold uppercase tracking-wider text-white bg-blue-500 px-3 py-1 rounded-full">
                Latest
              </span>
            </div>
            <PostCard post={featuredPost} featured />
          </section>
        )}

        {/* Recent Posts Grid */}
        {recentPosts.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Posts</h2>
              <Link
                href="/posts"
                className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
              >
                View all
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {posts.length === 0 && (
          <div className="text-center py-24">
            <span className="text-7xl mb-6 block">📝</span>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No posts yet</h2>
            <p className="text-gray-500">Add some posts in your Cosmic dashboard to get started.</p>
          </div>
        )}

        {/* Categories Section */}
        {categories.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="group bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-md border border-gray-100 hover:border-blue-200 transition-all"
                >
                  <span className="text-3xl block mb-2">🏷️</span>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm">
                    {category.metadata?.name || category.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
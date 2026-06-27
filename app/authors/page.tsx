import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllAuthors, getMetafieldValue } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Authors',
  description: 'Meet the authors behind Modern Blog.'
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Our Authors</h1>
        <p className="text-gray-500 text-lg">Meet the writers behind the articles.</p>
      </div>

      {authors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {authors.map((author) => {
            const name = getMetafieldValue(author.metadata?.name) || author.title
            const bio = getMetafieldValue(author.metadata?.bio)
            const avatar = author.metadata?.avatar

            return (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 hover:border-blue-200 transition-all flex flex-col items-center text-center"
              >
                {avatar ? (
                  <img
                    src={`${avatar.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                    alt={name}
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full object-cover mb-4"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center mb-4">
                    <span className="text-white font-bold text-2xl">{name.charAt(0).toUpperCase()}</span>
                  </div>
                )}
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                  {name}
                </h2>
                {bio && (
                  <p className="text-sm text-gray-500 line-clamp-3">{bio}</p>
                )}
                <span className="mt-4 text-xs font-semibold text-blue-600 group-hover:underline">
                  View Posts →
                </span>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-24">
          <span className="text-7xl mb-6 block">👤</span>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">No authors yet</h2>
          <p className="text-gray-500">Add some authors in your Cosmic dashboard.</p>
        </div>
      )}
    </div>
  )
}
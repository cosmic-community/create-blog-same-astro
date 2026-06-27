import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllCategories, getMetafieldValue } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse all categories on Modern Blog.'
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Categories</h1>
        <p className="text-gray-500 text-lg">Browse articles by topic.</p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((category) => {
            const name = getMetafieldValue(category.metadata?.name) || category.title
            const description = getMetafieldValue(category.metadata?.description)

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 hover:border-blue-200 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏷️</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                      {name}
                    </h2>
                    {description && (
                      <p className="text-sm text-gray-500 line-clamp-2">{description}</p>
                    )}
                  </div>
                </div>
                <div className="mt-4 text-xs font-semibold text-blue-600 group-hover:underline">
                  Browse articles →
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-24">
          <span className="text-7xl mb-6 block">🏷️</span>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">No categories yet</h2>
          <p className="text-gray-500">Add some categories in your Cosmic dashboard.</p>
        </div>
      )}
    </div>
  )
}
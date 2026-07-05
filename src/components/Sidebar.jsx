import { Link, useLocation } from 'react-router-dom'
import { X, ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { curriculum } from '../data/curriculum'

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const [expandedCategories, setExpandedCategories] = useState(['html', 'css', 'javascript'])

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const isActiveLink = (path) => {
    return location.pathname === path
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 bottom-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-4">
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation links */}
          <nav className="space-y-1 mt-8 lg:mt-0">
            <Link
              to="/"
              className={`sidebar-link ${isActiveLink('/') ? 'active' : ''}`}
            >
              🏠 Home
            </Link>
            
            <Link
              to="/roadmap"
              className={`sidebar-link ${isActiveLink('/roadmap') ? 'active' : ''}`}
            >
              🗺️ Learning Roadmap
            </Link>

            <div className="my-4 border-t border-gray-200 dark:border-gray-700" />

            {/* Curriculum */}
            {curriculum.map((category) => (
              <div key={category.id} className="mb-2">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </span>
                  {expandedCategories.includes(category.id) ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {expandedCategories.includes(category.id) && (
                  <div className="ml-4 mt-1 space-y-1">
                    {category.topics.map((topic) => (
                      <Link
                        key={topic.id}
                        to={`/${category.id}/${topic.id}`}
                        className={`sidebar-link text-xs ${
                          isActiveLink(`/${category.id}/${topic.id}`) ? 'active' : ''
                        }`}
                        onClick={() => window.innerWidth < 1024 && onClose()}
                      >
                        {topic.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  )
}

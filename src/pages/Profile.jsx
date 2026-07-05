import { Link } from 'react-router-dom'
import { User, BookMarked, Trophy, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { useProgressStore } from '../store/progressStore'
import { getAllTopics } from '../data/curriculum'

export default function Profile() {
  const { user, logout } = useAuthStore()
  const { completedTopics, bookmarks } = useProgressStore()

  const allTopics = getAllTopics()
  const bookmarkedTopics = allTopics.filter(t => 
    bookmarks.includes(`${t.categoryId}-${t.id}`)
  )

  const handleLogout = () => {
    logout()
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
        <Link to="/login" className="btn-primary">
          Log In
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg p-8 mb-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-white/80">{user.email}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm hover:underline">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
          <Trophy className="w-10 h-10 text-yellow-600 mx-auto mb-3" />
          <div className="text-3xl font-bold mb-1">{completedTopics.length}</div>
          <div className="text-gray-600 dark:text-gray-400">Topics Completed</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
          <BookMarked className="w-10 h-10 text-primary-600 mx-auto mb-3" />
          <div className="text-3xl font-bold mb-1">{bookmarks.length}</div>
          <div className="text-gray-600 dark:text-gray-400">Bookmarks</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
          <div className="text-3xl font-bold mb-1 text-accent-600">
            {((completedTopics.length / allTopics.length) * 100).toFixed(0)}%
          </div>
          <div className="text-gray-600 dark:text-gray-400">Progress</div>
        </div>
      </div>

      {/* Bookmarked Topics */}
      {bookmarkedTopics.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Bookmarked Topics</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {bookmarkedTopics.map((topic) => (
              <Link
                key={topic.path}
                to={topic.path}
                className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
              >
                <h3 className="font-semibold mb-1">{topic.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{topic.category}</span>
                  <span className={`badge badge-${topic.difficulty} text-xs`}>
                    {topic.difficulty}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

import { Check } from 'lucide-react'
import { useProgressStore } from '../store/progressStore'
import { curriculum } from '../data/curriculum'
import { Link } from 'react-router-dom'

export default function Roadmap() {
  const completedTopics = useProgressStore(state => state.completedTopics)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">MERN Stack Learning Roadmap</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Follow this path from basics to mastery. Complete topics in order for the best learning experience.
        </p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 hidden md:block" />

        <div className="space-y-8">
          {curriculum.map((category, categoryIndex) => (
            <div key={category.id} className="relative">
              {/* Category header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-3xl shadow-lg">
                  {category.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{category.name}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                </div>
              </div>

              {/* Topics */}
              <div className="ml-20 grid md:grid-cols-2 gap-4">
                {category.topics.map((topic, topicIndex) => {
                  const topicId = `${category.id}-${topic.id}`
                  const isComplete = completedTopics.includes(topicId)

                  return (
                    <Link
                      key={topic.id}
                      to={`/${category.id}/${topic.id}`}
                      className={`block p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                        isComplete
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-primary-500'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{topic.name}</h3>
                          <div className="flex items-center gap-2">
                            <span className={`badge badge-${topic.difficulty} text-xs`}>
                              {topic.difficulty}
                            </span>
                            <span className="text-xs text-gray-500">{topic.readTime}</span>
                          </div>
                        </div>
                        {isComplete && (
                          <Check className="w-6 h-6 text-green-600 flex-shrink-0 ml-2" />
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
          <div className="text-3xl font-bold text-primary-600 mb-2">
            {curriculum.length}
          </div>
          <div className="text-gray-600 dark:text-gray-400">Categories</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
          <div className="text-3xl font-bold text-accent-600 mb-2">
            {curriculum.reduce((sum, cat) => sum + cat.topics.length, 0)}
          </div>
          <div className="text-gray-600 dark:text-gray-400">Topics</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">
            {completedTopics.length}
          </div>
          <div className="text-gray-600 dark:text-gray-400">Completed</div>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Code, Zap, Trophy } from 'lucide-react'
import { curriculum } from '../data/curriculum'
import { useProgressStore } from '../store/progressStore'

export default function Home() {
  const completedTopics = useProgressStore(state => state.completedTopics)
  const totalTopics = curriculum.reduce((sum, cat) => sum + cat.topics.length, 0)
  const progress = (completedTopics.length / totalTopics) * 100

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
          Master the MERN Stack
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          From absolute basics to professional-level development
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/html/basics" className="btn-primary flex items-center gap-2">
            Start Learning <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/roadmap" className="btn-secondary flex items-center gap-2">
            View Roadmap <BookOpen className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Progress Card */}
      {completedTopics.length > 0 && (
        <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg p-6 mb-12 text-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Your Progress</h3>
            <span className="text-2xl font-bold">{progress.toFixed(0)}%</span>
          </div>
          <div className="bg-white/20 rounded-full h-3 mb-2">
            <div
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm">
            {completedTopics.length} of {totalTopics} topics completed
          </p>
        </div>
      )}

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <Code className="w-10 h-10 text-primary-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Interactive Code</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try every example with live code editors
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <Zap className="w-10 h-10 text-accent-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Visual Diagrams</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Understand concepts with clear visualizations
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <Trophy className="w-10 h-10 text-yellow-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Test Your Skills</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Quizzes and challenges to track progress
          </p>
        </div>
      </div>

      {/* Curriculum Overview */}
      <div>
        <h2 className="text-3xl font-bold mb-6">Curriculum</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {curriculum.map((category) => (
            <div
              key={category.id}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{category.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {category.topics.length} topics
                    </span>
                    <Link
                      to={`/${category.id}/${category.topics[0].id}`}
                      className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1"
                    >
                      Start <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

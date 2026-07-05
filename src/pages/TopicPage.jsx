import { useParams, Link } from 'react-router-dom'
import { CheckCircle, Circle, Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import { useProgressStore } from '../store/progressStore'
import { getTopicByIds, getNextTopic, getPreviousTopic } from '../data/curriculum'
import { topicContent } from '../data/topicContent'
import CodeEditor from '../components/CodeEditor'
import DiagramRenderer from '../components/DiagramRenderer'
import Quiz from '../components/Quiz'
import { useEffect } from 'react'

export default function TopicPage() {
  const { category, topic } = useParams()
  const { completedTopics, bookmarks, markComplete, markIncomplete, toggleBookmark } = useProgressStore()

  const topicData = getTopicByIds(category, topic)
  const content = topicContent[`${category}-${topic}`]
  const nextTopic = getNextTopic(category, topic)
  const previousTopic = getPreviousTopic(category, topic)

  const isComplete = completedTopics.includes(`${category}-${topic}`)
  const isBookmarked = bookmarks.includes(`${category}-${topic}`)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [category, topic])

  if (!topicData || !content) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Topic Not Found</h2>
        <Link to="/" className="text-primary-600 hover:underline">
          Return to Home
        </Link>
      </div>
    )
  }

  const toggleComplete = () => {
    const id = `${category}-${topic}`
    if (isComplete) {
      markIncomplete(id)
    } else {
      markComplete(id)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-gray-100">{topicData.category}</span>
          <span>/</span>
          <span className="text-gray-900 dark:text-gray-100">{topicData.name}</span>
        </div>

        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-3">{topicData.name}</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <span className={`badge badge-${topicData.difficulty}`}>
                {topicData.difficulty}
              </span>
              <span className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                {topicData.readTime}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => toggleBookmark(`${category}-${topic}`)}
              className={`p-2 rounded-lg border transition-colors ${
                isBookmarked
                  ? 'bg-yellow-50 border-yellow-500 text-yellow-600'
                  : 'border-gray-300 hover:border-yellow-500'
              }`}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              {isBookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
            </button>
            <button
              onClick={toggleComplete}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                isComplete
                  ? 'bg-green-50 border-green-500 text-green-700'
                  : 'border-gray-300 hover:border-green-500'
              }`}
            >
              {isComplete ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
              {isComplete ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="content-wrapper mb-12">
        <div dangerouslySetInnerHTML={{ __html: content.intro }} />

        {content.diagram && (
          <DiagramRenderer chart={content.diagram} title={content.diagramTitle} />
        )}

        <div dangerouslySetInnerHTML={{ __html: content.explanation }} />

        {content.codeExample && (
          <div className="my-6">
            <h3 className="text-xl font-semibold mb-3">Try It Yourself</h3>
            <CodeEditor
              initialCode={content.codeExample}
              language={content.codeLanguage || 'javascript'}
            />
          </div>
        )}

        {content.realWorld && (
          <div className="my-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold mb-2">💡 Real-world Use Case</h4>
            <div dangerouslySetInnerHTML={{ __html: content.realWorld }} />
          </div>
        )}

        {content.bestPractices && (
          <div className="my-6">
            <h3 className="text-xl font-semibold mb-3">Best Practices</h3>
            <div dangerouslySetInnerHTML={{ __html: content.bestPractices }} />
          </div>
        )}

        {content.quiz && content.quiz.length > 0 && (
          <div className="my-8">
            <h3 className="text-2xl font-semibold mb-4">Test Your Knowledge</h3>
            <Quiz questions={content.quiz} />
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between py-6 border-t border-gray-200 dark:border-gray-700">
        {previousTopic ? (
          <Link
            to={previousTopic.path}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <ChevronLeft className="w-5 h-5" />
            <div className="text-left">
              <div className="text-xs text-gray-500">Previous</div>
              <div className="font-medium">{previousTopic.name}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextTopic && (
          <Link
            to={nextTopic.path}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <div className="text-right">
              <div className="text-xs text-gray-500">Next</div>
              <div className="font-medium">{nextTopic.name}</div>
            </div>
            <ChevronRight className="w-5 h-5" />
          </Link>
        )}
      </div>
    </div>
  )
}

export const curriculum = [
  {
    id: 'html',
    name: 'HTML',
    icon: '📄',
    description: 'Learn HTML from basics to advanced web components',
    topics: [
      { id: 'basics', name: 'HTML Basics', difficulty: 'beginner', readTime: '15 min' },
      { id: 'forms', name: 'Forms & Input', difficulty: 'beginner', readTime: '20 min' },
      { id: 'semantic', name: 'Semantic HTML', difficulty: 'intermediate', readTime: '15 min' },
      { id: 'media', name: 'Media Elements', difficulty: 'intermediate', readTime: '10 min' },
      { id: 'accessibility', name: 'Accessibility', difficulty: 'intermediate', readTime: '25 min' },
      { id: 'seo', name: 'SEO Basics', difficulty: 'intermediate', readTime: '20 min' },
      { id: 'web-components', name: 'Web Components', difficulty: 'advanced', readTime: '30 min' },
    ]
  },
  {
    id: 'css',
    name: 'CSS',
    icon: '🎨',
    description: 'Master CSS styling, layouts, and animations',
    topics: [
      { id: 'basics', name: 'CSS Basics', difficulty: 'beginner', readTime: '20 min' },
      { id: 'selectors', name: 'Selectors', difficulty: 'beginner', readTime: '15 min' },
      { id: 'box-model', name: 'Box Model', difficulty: 'beginner', readTime: '15 min' },
      { id: 'flexbox', name: 'Flexbox', difficulty: 'intermediate', readTime: '30 min' },
      { id: 'grid', name: 'CSS Grid', difficulty: 'intermediate', readTime: '35 min' },
      { id: 'responsive', name: 'Responsive Design', difficulty: 'intermediate', readTime: '25 min' },
      { id: 'animations', name: 'Animations', difficulty: 'advanced', readTime: '30 min' },
      { id: 'variables', name: 'CSS Variables', difficulty: 'advanced', readTime: '15 min' },
    ]
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    icon: '💨',
    description: 'Utility-first CSS framework',
    topics: [
      { id: 'setup', name: 'Setup & Basics', difficulty: 'beginner', readTime: '15 min' },
      { id: 'utilities', name: 'Core Utilities', difficulty: 'beginner', readTime: '25 min' },
      { id: 'responsive', name: 'Responsive Design', difficulty: 'intermediate', readTime: '20 min' },
      { id: 'dark-mode', name: 'Dark Mode', difficulty: 'intermediate', readTime: '15 min' },
      { id: 'custom', name: 'Customization', difficulty: 'advanced', readTime: '30 min' },
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: '⚡',
    description: 'Learn JavaScript from fundamentals to advanced concepts',
    topics: [
      { id: 'basics', name: 'JS Basics', difficulty: 'beginner', readTime: '30 min' },
      { id: 'functions', name: 'Functions', difficulty: 'beginner', readTime: '25 min' },
      { id: 'arrays', name: 'Arrays', difficulty: 'beginner', readTime: '30 min' },
      { id: 'objects', name: 'Objects', difficulty: 'beginner', readTime: '25 min' },
      { id: 'dom', name: 'DOM Manipulation', difficulty: 'intermediate', readTime: '35 min' },
      { id: 'events', name: 'Events', difficulty: 'intermediate', readTime: '30 min' },
      { id: 'es6', name: 'ES6+ Features', difficulty: 'intermediate', readTime: '40 min' },
      { id: 'promises', name: 'Promises', difficulty: 'intermediate', readTime: '30 min' },
      { id: 'async-await', name: 'Async/Await', difficulty: 'intermediate', readTime: '25 min' },
      { id: 'closures', name: 'Closures', difficulty: 'advanced', readTime: '30 min' },
      { id: 'prototypes', name: 'Prototypes', difficulty: 'advanced', readTime: '35 min' },
      { id: 'this', name: 'this Keyword', difficulty: 'advanced', readTime: '25 min' },
    ]
  },
  {
    id: 'react',
    name: 'React',
    icon: '⚛️',
    description: 'Build modern UIs with React',
    topics: [
      { id: 'intro', name: 'React Introduction', difficulty: 'beginner', readTime: '20 min' },
      { id: 'jsx', name: 'JSX', difficulty: 'beginner', readTime: '15 min' },
      { id: 'components', name: 'Components', difficulty: 'beginner', readTime: '25 min' },
      { id: 'props', name: 'Props', difficulty: 'beginner', readTime: '20 min' },
      { id: 'state', name: 'State', difficulty: 'beginner', readTime: '30 min' },
      { id: 'hooks', name: 'Hooks Overview', difficulty: 'intermediate', readTime: '25 min' },
      { id: 'useeffect', name: 'useEffect', difficulty: 'intermediate', readTime: '35 min' },
      { id: 'usecontext', name: 'useContext', difficulty: 'intermediate', readTime: '30 min' },
      { id: 'routing', name: 'React Router', difficulty: 'intermediate', readTime: '40 min' },
      { id: 'forms', name: 'Forms', difficulty: 'intermediate', readTime: '30 min' },
      { id: 'redux', name: 'Redux Toolkit', difficulty: 'advanced', readTime: '45 min' },
      { id: 'performance', name: 'Performance', difficulty: 'advanced', readTime: '40 min' },
    ]
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    icon: '🟢',
    description: 'Server-side JavaScript with Node.js',
    topics: [
      { id: 'intro', name: 'Node.js Introduction', difficulty: 'beginner', readTime: '20 min' },
      { id: 'modules', name: 'Modules', difficulty: 'beginner', readTime: '25 min' },
      { id: 'npm', name: 'NPM', difficulty: 'beginner', readTime: '20 min' },
      { id: 'filesystem', name: 'File System', difficulty: 'intermediate', readTime: '30 min' },
      { id: 'eventloop', name: 'Event Loop', difficulty: 'intermediate', readTime: '35 min' },
      { id: 'streams', name: 'Streams', difficulty: 'advanced', readTime: '40 min' },
    ]
  },
  {
    id: 'express',
    name: 'Express.js',
    icon: '🚂',
    description: 'Fast, unopinionated web framework for Node.js',
    topics: [
      { id: 'intro', name: 'Express Basics', difficulty: 'beginner', readTime: '20 min' },
      { id: 'routing', name: 'Routing', difficulty: 'beginner', readTime: '25 min' },
      { id: 'middleware', name: 'Middleware', difficulty: 'intermediate', readTime: '30 min' },
      { id: 'rest-api', name: 'REST API', difficulty: 'intermediate', readTime: '40 min' },
      { id: 'authentication', name: 'Authentication', difficulty: 'advanced', readTime: '45 min' },
      { id: 'security', name: 'Security', difficulty: 'advanced', readTime: '35 min' },
    ]
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    icon: '🍃',
    description: 'NoSQL database for modern applications',
    topics: [
      { id: 'intro', name: 'MongoDB Basics', difficulty: 'beginner', readTime: '25 min' },
      { id: 'crud', name: 'CRUD Operations', difficulty: 'beginner', readTime: '30 min' },
      { id: 'mongoose', name: 'Mongoose', difficulty: 'intermediate', readTime: '40 min' },
      { id: 'relationships', name: 'Relationships', difficulty: 'intermediate', readTime: '35 min' },
      { id: 'aggregation', name: 'Aggregation', difficulty: 'advanced', readTime: '45 min' },
      { id: 'indexing', name: 'Indexing', difficulty: 'advanced', readTime: '30 min' },
    ]
  },
  {
    id: 'projects',
    name: 'Full Stack Projects',
    icon: '🚀',
    description: 'Build complete MERN applications',
    topics: [
      { id: 'blog', name: 'Blog Application', difficulty: 'intermediate', readTime: '2 hours' },
      { id: 'ecommerce', name: 'E-Commerce Store', difficulty: 'advanced', readTime: '4 hours' },
      { id: 'chat', name: 'Real-time Chat', difficulty: 'advanced', readTime: '3 hours' },
      { id: 'social', name: 'Social Media App', difficulty: 'advanced', readTime: '5 hours' },
    ]
  },
  {
    id: 'interview',
    name: 'Interview Prep',
    icon: '💼',
    description: 'Ace your MERN stack interviews',
    topics: [
      { id: 'html-quiz', name: 'HTML Quiz', difficulty: 'beginner', readTime: '15 min' },
      { id: 'css-quiz', name: 'CSS Quiz', difficulty: 'beginner', readTime: '15 min' },
      { id: 'js-quiz', name: 'JavaScript Quiz', difficulty: 'intermediate', readTime: '20 min' },
      { id: 'react-quiz', name: 'React Quiz', difficulty: 'intermediate', readTime: '20 min' },
      { id: 'node-quiz', name: 'Node.js Quiz', difficulty: 'intermediate', readTime: '15 min' },
      { id: 'system-design', name: 'System Design', difficulty: 'advanced', readTime: '30 min' },
      { id: 'coding-challenges', name: 'Coding Challenges', difficulty: 'advanced', readTime: '45 min' },
    ]
  }
]

// Helper function to get topic by IDs
export const getTopicByIds = (categoryId, topicId) => {
  const category = curriculum.find(c => c.id === categoryId)
  if (!category) return null
  const topic = category.topics.find(t => t.id === topicId)
  return topic ? { ...topic, category: category.name, categoryId: category.id } : null
}

// Helper function to get all topics as flat list
export const getAllTopics = () => {
  return curriculum.flatMap(category =>
    category.topics.map(topic => ({
      ...topic,
      category: category.name,
      categoryId: category.id,
      path: `/${category.id}/${topic.id}`
    }))
  )
}

// Helper function to get next topic
export const getNextTopic = (currentCategoryId, currentTopicId) => {
  const allTopics = getAllTopics()
  const currentIndex = allTopics.findIndex(
    t => t.categoryId === currentCategoryId && t.id === currentTopicId
  )
  return currentIndex !== -1 && currentIndex < allTopics.length - 1
    ? allTopics[currentIndex + 1]
    : null
}

// Helper function to get previous topic
export const getPreviousTopic = (currentCategoryId, currentTopicId) => {
  const allTopics = getAllTopics()
  const currentIndex = allTopics.findIndex(
    t => t.categoryId === currentCategoryId && t.id === currentTopicId
  )
  return currentIndex > 0 ? allTopics[currentIndex - 1] : null
}

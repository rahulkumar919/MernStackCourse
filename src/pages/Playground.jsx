import { useState } from 'react'
import CodeEditor from '../components/CodeEditor'

const languages = [
  { id: 'javascript', name: 'JavaScript' },
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
]

const templates = {
  javascript: `// JavaScript Playground
console.log('Hello, MERN Mastery!');

// Try writing some code here
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));`,
  html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HTML Playground</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Try editing this HTML!</p>
</body>
</html>`,
  css: `/* CSS Playground */
body {
  font-family: 'Arial', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
}

h1 {
  font-size: 3rem;
  text-align: center;
}`,
}

export default function Playground() {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript')

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Code Playground</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Experiment with code in a safe environment. Try different languages and see results instantly.
        </p>
      </div>

      {/* Language selector */}
      <div className="mb-6 flex gap-2">
        {languages.map((lang) => (
          <button
            key={lang.id}
            onClick={() => setSelectedLanguage(lang.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedLanguage === lang.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {lang.name}
          </button>
        ))}
      </div>

      {/* Editor */}
      <CodeEditor
        initialCode={templates[selectedLanguage]}
        language={selectedLanguage}
        height="600px"
      />

      {/* Tips */}
      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <h3 className="font-semibold mb-3">💡 Tips</h3>
        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <li>• Use console.log() to see output in JavaScript</li>
          <li>• Press "Run" to execute your code</li>
          <li>• Press "Reset" to restore the original template</li>
          <li>• Experiment freely - you can't break anything!</li>
        </ul>
      </div>
    </div>
  )
}

import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { Play, RotateCcw } from 'lucide-react'
import { useThemeStore } from '../store/themeStore'

export default function CodeEditor({ initialCode = '', language = 'javascript', height = '400px', readOnly = false }) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState('')
  const { theme } = useThemeStore()

  const runCode = () => {
    if (language === 'javascript') {
      try {
        const logs = []
        const customConsole = {
          log: (...args) => logs.push(args.join(' ')),
          error: (...args) => logs.push('Error: ' + args.join(' ')),
          warn: (...args) => logs.push('Warning: ' + args.join(' '))
        }
        
        const func = new Function('console', code)
        func(customConsole)
        setOutput(logs.join('\n') || 'Code executed successfully (no output)')
      } catch (error) {
        setOutput(`Error: ${error.message}`)
      }
    } else if (language === 'html' || language === 'css') {
      setOutput('HTML/CSS preview - Use the preview pane below')
    }
  }

  const resetCode = () => {
    setCode(initialCode)
    setOutput('')
  }

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {language.toUpperCase()} Editor
        </span>
        {!readOnly && (
          <div className="flex gap-2">
            <button onClick={resetCode} className="btn-secondary text-xs py-1 px-3 flex items-center gap-1">
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
            <button onClick={runCode} className="btn-primary text-xs py-1 px-3 flex items-center gap-1">
              <Play className="w-3 h-3" />
              Run
            </button>
          </div>
        )}
      </div>

      <Editor
        height={height}
        language={language}
        value={code}
        onChange={setCode}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />

      {output && (
        <div className="bg-gray-900 text-gray-100 p-4 font-mono text-sm border-t border-gray-700">
          <div className="text-xs text-gray-400 mb-2">Output:</div>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  )
}

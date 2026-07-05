import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'Inter, Arial, sans-serif',
})

let diagramCounter = 0

export default function DiagramRenderer({ chart, title }) {
  const ref = useRef(null)
  const [error, setError] = useState(null)
  const idRef = useRef(`mermaid-${++diagramCounter}`)

  useEffect(() => {
    if (!ref.current || !chart) return
    setError(null)
    const id = `${idRef.current}-${Date.now()}`
    mermaid.render(id, chart.trim())
      .then(({ svg }) => {
        if (ref.current) ref.current.innerHTML = svg
      })
      .catch((err) => {
        console.error('Mermaid error:', err)
        setError('Diagram load nahi ho saka.')
      })
  }, [chart])

  return (
    <div className="my-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      {title && (
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          📊 {title}
        </h4>
      )}
      {error ? (
        <p className="text-sm text-red-500 text-center py-4">{error}</p>
      ) : (
        <div ref={ref} className="flex justify-center overflow-x-auto" />
      )}
    </div>
  )
}

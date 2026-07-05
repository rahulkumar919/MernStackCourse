
  // =========================================================
  // REACT – INTRODUCTION
  // =========================================================
  'react-intro': {
    intro: `
      <p><strong>React</strong> is a JavaScript library for building user interfaces.
      Created by Facebook (Meta) in 2013, it is now the most popular frontend library
      in the world — used by Facebook, Instagram, Netflix, Airbnb, Uber, and thousands
      of other companies.</p>
      <p>React's core idea: break your UI into small, reusable pieces called
      <strong>components</strong>, and let React efficiently update only the parts
      of the page that actually changed.</p>
    `,
    diagram: `
graph TD
  A["Traditional Approach"] --> B["Manually update DOM"]
  B --> C["Complex, error-prone, slow"]
  D["React Approach"] --> E["Describe what UI should look like"]
  E --> F["React Virtual DOM compares old and new"]
  F --> G["Only updates what actually changed"]
  G --> H["Fast, predictable, maintainable"]
`,
    diagramTitle: 'Traditional DOM vs React Virtual DOM',
    explanation: `
<h2>Why React?</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Problem (Before React)</th><th style="padding:8px;border:1px solid #ddd">React's Solution</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Manually find and update DOM elements</td><td style="padding:8px;border:1px solid #ddd">Describe the UI declaratively — React handles DOM updates</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">State scattered across the page in global variables</td><td style="padding:8px;border:1px solid #ddd">Each component manages its own state</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Hard to reuse HTML + JS logic together</td><td style="padding:8px;border:1px solid #ddd">Components bundle HTML, logic, and sometimes CSS together</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Updating one thing often breaks another</td><td style="padding:8px;border:1px solid #ddd">Component isolation — changes in one don't affect others</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Full page reload for small changes</td><td style="padding:8px;border:1px solid #ddd">Virtual DOM — updates only what changed, no reload</td></tr>
  </tbody>
</table>

<h2>The Virtual DOM</h2>
<p>React keeps a lightweight copy of the DOM in memory (the Virtual DOM).
When state changes, React compares the new Virtual DOM with the old one (diffing),
calculates the minimum number of real DOM updates needed, and applies only those.
This is called <strong>reconciliation</strong>.</p>

<h2>Core Concepts at a Glance</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Concept</th><th style="padding:8px;border:1px solid #ddd">What it is</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><strong>Component</strong></td><td style="padding:8px;border:1px solid #ddd">A JavaScript function that returns JSX (your UI)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>JSX</strong></td><td style="padding:8px;border:1px solid #ddd">HTML-like syntax inside JavaScript — compiled to React.createElement()</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><strong>Props</strong></td><td style="padding:8px;border:1px solid #ddd">Data passed from parent to child component (read-only)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>State</strong></td><td style="padding:8px;border:1px solid #ddd">Data managed inside a component that can change over time</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><strong>Hooks</strong></td><td style="padding:8px;border:1px solid #ddd">Functions (useState, useEffect) that add features to components</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>Re-render</strong></td><td style="padding:8px;border:1px solid #ddd">When state/props change, React calls your component again and updates the UI</td></tr>
  </tbody>
</table>

<h2>Setting Up React with Vite (Recommended)</h2>
<pre><code># Create a new React project with Vite
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev

# Open http://localhost:5173
</code></pre>

<h2>Folder Structure</h2>
<pre><code>my-app/
├── public/           # Static files
├── src/
│   ├── components/   # Reusable components
│   ├── pages/        # Page components
│   ├── App.jsx       # Root component
│   └── main.jsx      # Entry point — renders App into DOM
├── index.html
├── package.json
└── vite.config.js
</code></pre>

<h2>main.jsx — The Entry Point</h2>
<pre><code>import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Mount the React app into the #root div in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  &lt;React.StrictMode&gt;
    &lt;App /&gt;
  &lt;/React.StrictMode&gt;
)
</code></pre>
    `,
    codeExample: `// App.jsx — your first React component

// Step 1: Import React (needed for JSX in older versions, optional in React 17+)
import { useState } from 'react'

// Step 2: Define a functional component — just a JS function that returns JSX
function Welcome({ name }) {
  return (
    <div style={{ padding: '16px', background: '#e0f2fe', borderRadius: '8px' }}>
      <h2>Welcome, {name}! 👋</h2>
      <p>This is your first React component.</p>
    </div>
  )
}

// Step 3: A component with state
function Counter() {
  const [count, setCount] = useState(0) // state variable

  return (
    <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px', marginTop: '16px' }}>
      <h3>Counter: {count}</h3>
      <button
        onClick={() => setCount(count + 1)}
        style={{ marginRight: '8px', padding: '8px 16px', background: '#0284c7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
      >
        +1
      </button>
      <button
        onClick={() => setCount(count - 1)}
        style={{ padding: '8px 16px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
      >
        -1
      </button>
      <button
        onClick={() => setCount(0)}
        style={{ marginLeft: '8px', padding: '8px 16px', background: '#6b7280', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
      >
        Reset
      </button>
    </div>
  )
}

// Step 4: Root component — composes smaller components
function App() {
  return (
    <div style={{ fontFamily: 'Arial', maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h1 style={{ color: '#0284c7' }}>⚛️ React Basics</h1>

      {/* Use components like HTML tags */}
      <Welcome name="Alex" />
      <Welcome name="Sarah" />

      <Counter />

      {/* Conditional rendering */}
      <div style={{ marginTop: '16px', padding: '16px', background: '#f0fdf4', borderRadius: '8px' }}>
        <p>React re-renders only what changed — try clicking the counter.</p>
      </div>
    </div>
  )
}

export default App`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>React powers the Facebook feed, Instagram, WhatsApp Web, Netflix UI,
      Airbnb listings, Uber driver app, GitHub's code review interface,
      and literally thousands of other applications. When you build a MERN app,
      React is your entire frontend — it handles everything the user sees and interacts with.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use Vite for new React projects — much faster than Create React App</li>
        <li>✅ Organize files by feature, not by type (components/, pages/, hooks/)</li>
        <li>✅ Name component files with PascalCase: <code>UserCard.jsx</code>, <code>NavBar.jsx</code></li>
        <li>✅ Use <code>React.StrictMode</code> in development — catches common mistakes</li>
        <li>✅ One component per file for large components</li>
        <li>❌ Don't use Create React App for new projects — it is slow and outdated</li>
        <li>❌ Don't put everything in App.jsx — break it into components</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is the Virtual DOM?',
        options: [
          'A slower version of the real DOM',
          'A lightweight in-memory copy that React uses to minimize real DOM updates',
          'A browser API',
          'A virtual reality feature'
        ],
        correctAnswer: 1,
        explanation: 'React maintains a Virtual DOM in memory. When state changes, React compares the new and old Virtual DOM (diffing), then applies only the minimum necessary changes to the real DOM — making updates fast.'
      },
      {
        question: 'What is the recommended tool for creating new React projects in 2024?',
        options: ['Create React App', 'Webpack CLI', 'Vite', 'Parcel'],
        correctAnswer: 2,
        explanation: 'Vite is the recommended tool. It is significantly faster than Create React App (CRA), which is now in maintenance mode. Vite starts the dev server in milliseconds.'
      },
      {
        question: 'What is a React component?',
        options: [
          'An HTML file',
          'A CSS class',
          'A JavaScript function that returns JSX',
          'A database model'
        ],
        correctAnswer: 2,
        explanation: 'A React component is simply a JavaScript function that returns JSX. The function name must start with a capital letter. It accepts props as its first argument.'
      },
      {
        question: 'What triggers a React component to re-render?',
        options: [
          'Any JavaScript code running',
          'Changes to state or props',
          'Moving the mouse',
          'The server sending data'
        ],
        correctAnswer: 1,
        explanation: 'React re-renders a component when its state changes (via setState/useState) or when its parent passes new props. React optimizes this process to avoid unnecessary DOM updates.'
      }
    ]
  },

  // =========================================================
  // REACT – JSX
  // =========================================================
  'react-jsx': {
    intro: `
      <p><strong>JSX (JavaScript XML)</strong> is the syntax that lets you write
      HTML-like code inside JavaScript. It is the key feature that makes React
      components so readable and expressive.</p>
      <p>JSX is not HTML and it is not a string — it is a JavaScript syntax extension
      that gets compiled by Babel into <code>React.createElement()</code> calls.</p>
    `,
    diagram: `
graph LR
  A["JSX Code\n<h1>Hello</h1>"] --> B["Babel Compiler"]
  B --> C["React.createElement('h1', null, 'Hello')"]
  C --> D["Virtual DOM Object\n{ type:'h1', props:{}, children:['Hello'] }"]
  D --> E["Real DOM\n<h1>Hello</h1>"]
`,
    diagramTitle: 'JSX Compilation Pipeline',
    explanation: `
<h2>JSX vs HTML — Key Differences</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">HTML</th><th style="padding:8px;border:1px solid #ddd">JSX</th><th style="padding:8px;border:1px solid #ddd">Reason</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>class="btn"</code></td><td style="padding:8px;border:1px solid #ddd"><code>className="btn"</code></td><td style="padding:8px;border:1px solid #ddd"><code>class</code> is a reserved word in JS</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>for="email"</code></td><td style="padding:8px;border:1px solid #ddd"><code>htmlFor="email"</code></td><td style="padding:8px;border:1px solid #ddd"><code>for</code> is a reserved word in JS</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>&lt;input&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;input /&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Self-closing tags must close</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;br&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;br /&gt;</code></td><td style="padding:8px;border:1px solid #ddd">All void elements must self-close</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>style="color:red"</code></td><td style="padding:8px;border:1px solid #ddd"><code>style={{ color: 'red' }}</code></td><td style="padding:8px;border:1px solid #ddd">JSX style is a JS object</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>onclick="fn()"</code></td><td style="padding:8px;border:1px solid #ddd"><code>onClick={fn}</code></td><td style="padding:8px;border:1px solid #ddd">camelCase, pass function reference</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Comments: <code>&lt;!-- --&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>{/* comment */}</code></td><td style="padding:8px;border:1px solid #ddd">JS-style comments in curly braces</td></tr>
  </tbody>
</table>

<h2>Expressions in JSX — Curly Braces {}</h2>
<pre><code>const name = 'Alex';
const age = 25;
const isLoggedIn = true;
const items = ['HTML', 'CSS', 'JavaScript'];

return (
  &lt;div&gt;
    {/* Variables */}
    &lt;p&gt;Name: {name}&lt;/p&gt;
    &lt;p&gt;Age: {age}&lt;/p&gt;

    {/* Expressions */}
    &lt;p&gt;Next year: {age + 1}&lt;/p&gt;
    &lt;p&gt;Upper: {name.toUpperCase()}&lt;/p&gt;

    {/* Conditional (ternary) */}
    &lt;p&gt;{isLoggedIn ? 'Welcome!' : 'Please log in'}&lt;/p&gt;

    {/* Logical && — short circuit */}
    {isLoggedIn &amp;&amp; &lt;button&gt;Logout&lt;/button&gt;}

    {/* Arrays — render multiple items */}
    &lt;ul&gt;
      {items.map(item =&gt; &lt;li key={item}&gt;{item}&lt;/li&gt;)}
    &lt;/ul&gt;
  &lt;/div&gt;
)
</code></pre>

<h2>JSX Must Have One Root Element</h2>
<pre><code>// ❌ Multiple root elements — ERROR
return (
  &lt;h1&gt;Title&lt;/h1&gt;
  &lt;p&gt;Paragraph&lt;/p&gt;
)

// ✅ Wrap in a div
return (
  &lt;div&gt;
    &lt;h1&gt;Title&lt;/h1&gt;
    &lt;p&gt;Paragraph&lt;/p&gt;
  &lt;/div&gt;
)

// ✅ Or use Fragment — renders nothing in the DOM
return (
  &lt;&gt;
    &lt;h1&gt;Title&lt;/h1&gt;
    &lt;p&gt;Paragraph&lt;/p&gt;
  &lt;/&gt;
)
// Same as: &lt;React.Fragment&gt;...&lt;/React.Fragment&gt;
</code></pre>

<h2>JSX Style — Inline Objects</h2>
<pre><code>// Single curly = JSX expression, inner curly = JS object
&lt;div style={{ color: 'blue', fontSize: '18px', fontWeight: 'bold' }}&gt;

// CSS property names are camelCase in JSX
// CSS: background-color → JSX: backgroundColor
// CSS: font-size → JSX: fontSize
// CSS: z-index → JSX: zIndex
</code></pre>

<h2>What JSX Compiles To</h2>
<pre><code>// JSX:
&lt;button className="btn" onClick={handleClick}&gt;
  Click me
&lt;/button&gt;

// Compiles to:
React.createElement(
  'button',
  { className: 'btn', onClick: handleClick },
  'Click me'
)
</code></pre>
    `,
    codeExample: `// JSX Rules and Patterns Demo

function JSXDemo() {
  const user = { name: 'Alex', role: 'Developer', score: 95 }
  const skills = ['React', 'Node.js', 'MongoDB', 'TypeScript']
  const isAdmin = true
  const messages = []

  return (
    <>
      {/* 1. Fragment wraps multiple elements */}
      <h1 style={{ color: '#0284c7', marginBottom: '16px' }}>
        JSX Demo
      </h1>

      {/* 2. Expressions in {} */}
      <div style={{ padding: '16px', background: '#f0f9ff', borderRadius: '8px', marginBottom: '12px' }}>
        <p>Name: <strong>{user.name}</strong></p>
        <p>Role: {user.role.toUpperCase()}</p>
        <p>Score: {user.score}/100 ({user.score >= 90 ? '🏆 Excellent' : 'Good'})</p>
      </div>

      {/* 3. Conditional rendering — && operator */}
      {isAdmin && (
        <div style={{ padding: '10px', background: '#dcfce7', borderRadius: '6px', marginBottom: '12px' }}>
          🔐 Admin Panel visible (isAdmin is true)
        </div>
      )}

      {/* 4. Ternary */}
      <div style={{ padding: '10px', background: messages.length === 0 ? '#fef9c3' : '#dcfce7', borderRadius: '6px', marginBottom: '12px' }}>
        {messages.length === 0
          ? '📭 No messages yet'
          : `📬 ${messages.length} messages`
        }
      </div>

      {/* 5. List rendering with .map() — key is required! */}
      <div style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '12px' }}>
        <h3 style={{ marginBottom: '10px' }}>Skills:</h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {skills.map((skill, index) => (
            <span
              key={skill}
              style={{
                background: '#0284c7',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '13px'
              }}
            >
              {index + 1}. {skill}
            </span>
          ))}
        </div>
      </div>

      {/* 6. Dynamic className */}
      {['beginner', 'intermediate', 'advanced'].map(level => (
        <div
          key={level}
          style={{
            display: 'inline-block',
            marginRight: '8px',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            background: level === 'beginner' ? '#dcfce7'
                      : level === 'intermediate' ? '#fef9c3' : '#fee2e2',
            color: level === 'beginner' ? '#166534'
                 : level === 'intermediate' ? '#854d0e' : '#991b1b'
          }}
        >
          {level}
        </div>
      ))}

      {/* 7. htmlFor and self-closing tags */}
      <div style={{ marginTop: '16px' }}>
        <label htmlFor="email" style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
          Email:
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          style={{ padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', width: '250px' }}
        />
        <br />
        <small style={{ color: '#6b7280' }}>htmlFor in JSX = for in HTML. input is self-closed.</small>
      </div>
    </>
  )
}

export default JSXDemo`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>You write JSX in every React component. Understanding it deeply lets you read
      and write React code fluently. Knowing that JSX compiles to
      <code>React.createElement()</code> helps when debugging and understanding
      how React works. The Fragment pattern (<code>&lt;&gt;...&lt;/&gt;</code>)
      is used in every React project to avoid extra wrapper divs.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use Fragments <code>&lt;&gt;&lt;/&gt;</code> to avoid unnecessary wrapper divs</li>
        <li>✅ Always add a <code>key</code> prop when rendering lists with .map()</li>
        <li>✅ Use <code>&&</code> for conditional rendering (show/hide)</li>
        <li>✅ Use ternary for either/or conditional rendering</li>
        <li>✅ Keep JSX expressions simple — move complex logic to variables above the return</li>
        <li>❌ Do not put statements (if/for) directly in JSX — only expressions</li>
        <li>❌ Never use the array index as the key if the list can change order</li>
        <li>❌ Don't inline complex objects in JSX — define them as constants above the return</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Why do you use "className" instead of "class" in JSX?',
        options: [
          'It is a React convention with no technical reason',
          'class is a reserved keyword in JavaScript, so JSX uses className to avoid conflicts',
          'className applies CSS modules automatically',
          'class does not work in modern browsers'
        ],
        correctAnswer: 1,
        explanation: 'JSX is JavaScript. "class" is a reserved keyword for ES6 classes. React uses className to refer to CSS classes on elements to avoid the naming conflict.'
      },
      {
        question: 'What does a Fragment (<></>) do?',
        options: [
          'It creates a hidden div',
          'It groups multiple elements without adding any extra DOM node',
          'It improves performance by caching elements',
          'It replaces the need for a parent element entirely'
        ],
        correctAnswer: 1,
        explanation: 'A Fragment lets you return multiple elements from a component without adding an extra wrapper element to the DOM. <></> is shorthand for <React.Fragment></React.Fragment>.'
      },
      {
        question: 'How do you write a comment inside JSX?',
        options: [
          '// comment',
          '<!-- comment -->',
          '{/* comment */}',
          '/** comment **/'
        ],
        correctAnswer: 2,
        explanation: 'In JSX, you wrap comments in curly braces using the block comment syntax: {/* your comment */}. Regular // comments work outside JSX but not inside the return statement HTML structure.'
      },
      {
        question: 'What happens when you use && for conditional rendering: {isLoading && <Spinner />}',
        options: [
          'Always shows the Spinner',
          'Shows Spinner only when isLoading is true',
          'Shows Spinner only when isLoading is false',
          'Throws an error'
        ],
        correctAnswer: 1,
        explanation: 'The && (short-circuit) operator: if isLoading is false, the expression stops and returns false (nothing rendered). If isLoading is true, it evaluates and returns <Spinner />.'
      }
    ]
  },

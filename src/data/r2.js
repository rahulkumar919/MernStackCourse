
  // =========================================================
  // REACT – COMPONENTS
  // =========================================================
  'react-components': {
    intro: `
      <p>Components are the <strong>building blocks of React</strong>.
      Every piece of the UI — a button, a card, a navigation bar, an entire page —
      is a component. You compose complex UIs by nesting smaller components inside larger ones,
      like LEGO bricks.</p>
    `,
    diagram: `
graph TD
  A["App Component"] --> B["Navbar Component"]
  A --> C["Main Component"]
  A --> D["Footer Component"]
  B --> E["Logo"]
  B --> F["NavLinks"]
  B --> G["ThemeToggle"]
  C --> H["Sidebar"]
  C --> I["Content"]
  I --> J["PostCard Component"]
  I --> K["PostCard Component"]
  I --> L["PostCard Component"]
`,
    diagramTitle: 'Component Tree — UI Broken Into Pieces',
    explanation: `
<h2>Functional Components</h2>
<pre><code>// Simplest component — no props, no state
function Hello() {
  return &lt;h1&gt;Hello, World!&lt;/h1&gt;
}

// Component with props
function Greeting({ name, role = 'User' }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;Hello, {name}!&lt;/h2&gt;
      &lt;p&gt;Role: {role}&lt;/p&gt;
    &lt;/div&gt;
  )
}

// Use it
&lt;Greeting name="Alex" role="Admin" /&gt;
&lt;Greeting name="Sarah" /&gt; {/* role defaults to 'User' */}
</code></pre>

<h2>Component Naming and File Rules</h2>
<ul>
  <li>Component names <strong>must start with uppercase</strong>: <code>UserCard</code>, not <code>userCard</code></li>
  <li>Lowercase names are treated as HTML elements by React: <code>&lt;div&gt;</code>, <code>&lt;p&gt;</code></li>
  <li>One component per file (for large components)</li>
  <li>File names match component names: <code>UserCard.jsx</code></li>
</ul>

<h2>The children Prop</h2>
<pre><code>// Layout component that wraps any content
function Card({ children, title }) {
  return (
    &lt;div className="card"&gt;
      {title &amp;&amp; &lt;h3&gt;{title}&lt;/h3&gt;}
      &lt;div className="card-body"&gt;
        {children}  {/* renders whatever is placed between the tags */}
      &lt;/div&gt;
    &lt;/div&gt;
  )
}

// Usage
&lt;Card title="My Card"&gt;
  &lt;p&gt;This content goes into children.&lt;/p&gt;
  &lt;button&gt;Action&lt;/button&gt;
&lt;/Card&gt;
</code></pre>

<h2>Component Composition</h2>
<pre><code>// Small, focused components
function Avatar({ src, alt, size = 40 }) {
  return &lt;img src={src} alt={alt} width={size} height={size} style={{ borderRadius: '50%' }} /&gt;
}

function Badge({ children, color = 'blue' }) {
  return &lt;span style={{ background: color, color: 'white', padding: '2px 8px', borderRadius: '20px', fontSize: '12px' }}&gt;{children}&lt;/span&gt;
}

// Composed into a bigger component
function UserCard({ user }) {
  return (
    &lt;div className="card"&gt;
      &lt;Avatar src={user.avatar} alt={user.name} /&gt;
      &lt;h3&gt;{user.name}&lt;/h3&gt;
      &lt;Badge color={user.role === 'admin' ? '#7c3aed' : '#0284c7'}&gt;
        {user.role}
      &lt;/Badge&gt;
    &lt;/div&gt;
  )
}
</code></pre>

<h2>Exporting Components</h2>
<pre><code>// Named export — can export multiple per file
export function Button() { return &lt;button&gt;Click&lt;/button&gt; }
export function Input() { return &lt;input /&gt; }

// Default export — one per file (most common for page components)
export default function UserCard() { ... }

// Importing
import UserCard from './UserCard'         // default import
import { Button, Input } from './Forms'  // named imports
</code></pre>

<h2>Pure Components</h2>
<p>A <strong>pure component</strong> always returns the same output for the same input (props/state). 
This is the React ideal — makes components predictable and testable.</p>
<pre><code>// Pure component — no side effects, same props → same output
function PriceTag({ price, currency = 'USD' }) {
  return &lt;span&gt;{currency} {price.toFixed(2)}&lt;/span&gt;
}
</code></pre>
    `,
    codeExample: `// Components composition demo — build a product listing UI

// ──── Atomic Components ────

function Badge({ children, variant = 'default' }) {
  const styles = {
    default:      { background: '#e2e8f0', color: '#475569' },
    beginner:     { background: '#dcfce7', color: '#166534' },
    intermediate: { background: '#fef9c3', color: '#854d0e' },
    advanced:     { background: '#fee2e2', color: '#991b1b' },
    new:          { background: '#dbeafe', color: '#1e40af' },
  }
  return (
    <span style={{
      ...styles[variant],
      padding: '2px 10px',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: '600',
    }}>
      {children}
    </span>
  )
}

function Avatar({ name, size = 40 }) {
  const colors = ['#0284c7','#059669','#7c3aed','#dc2626','#f59e0b']
  const color = colors[name.charCodeAt(0) % colors.length]
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color, color: 'white',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 'bold', fontSize: size * 0.4, flexShrink: 0,
    }}>
      {name[0].toUpperCase()}
    </div>
  )
}

function Button({ children, onClick, variant = 'primary', disabled = false }) {
  const base = { padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 'bold', fontSize: '13px', transition: 'opacity 0.15s', opacity: disabled ? 0.5 : 1 }
  const variants = {
    primary:   { background: '#0284c7', color: 'white' },
    secondary: { background: '#e2e8f0', color: '#475569' },
    danger:    { background: '#dc2626', color: 'white' },
  }
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>{children}</button>
}

// ──── Composed Components ────

function CourseCard({ course }) {
  return (
    <div style={{
      background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px',
      padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '32px' }}>{course.icon}</span>
        <Badge variant={course.level}>{course.level}</Badge>
      </div>

      <div>
        <h3 style={{ margin: '0 0 4px', fontSize: '16px', color: '#1e293b' }}>{course.title}</h3>
        <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.5' }}>{course.description}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Avatar name={course.instructor} size={28} />
        <span style={{ fontSize: '12px', color: '#64748b' }}>{course.instructor}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {course.isNew && <Badge variant="new">New</Badge>}
          <span style={{ fontSize: '12px', color: '#94a3b8' }}>{course.lessons} lessons</span>
        </div>
        <Button>Enroll</Button>
      </div>
    </div>
  )
}

// ──── Layout Component using children ────

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: '32px' }}>
      <h2 style={{ color: '#0284c7', marginBottom: '16px', fontSize: '20px' }}>{title}</h2>
      {children}
    </section>
  )
}

// ──── Page Component ────

const courses = [
  { id: 1, icon: '📄', title: 'HTML Mastery', description: 'Semantic HTML, accessibility, and SEO basics.', level: 'beginner', instructor: 'Alex', lessons: 15, isNew: false },
  { id: 2, icon: '🎨', title: 'CSS Deep Dive', description: 'Flexbox, Grid, animations and CSS variables.', level: 'intermediate', instructor: 'Sarah', lessons: 22, isNew: true },
  { id: 3, icon: '⚛️', title: 'React Pro', description: 'Hooks, state management, and performance.', level: 'advanced', instructor: 'Marcus', lessons: 38, isNew: true },
]

function App() {
  return (
    <div style={{ fontFamily: 'Arial', maxWidth: '900px', margin: '0 auto', padding: '24px', background: '#f8fafc', minHeight: '100vh' }}>
      <h1 style={{ color: '#1e293b', marginBottom: '4px' }}>⚛️ MERN Mastery</h1>
      <p style={{ color: '#64748b', marginBottom: '32px' }}>Component Composition Demo</p>

      <Section title="Available Courses">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Section>

      <Section title="Badge Component">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Badge variant="beginner">Beginner</Badge>
          <Badge variant="intermediate">Intermediate</Badge>
          <Badge variant="advanced">Advanced</Badge>
          <Badge variant="new">New</Badge>
          <Badge>Default</Badge>
        </div>
      </Section>

      <Section title="Button Component">
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>
    </div>
  )
}

export default App`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>Real React projects are trees of components. A dashboard might have:
      <code>App → Layout → Sidebar + MainContent → DataTable → TableRow → Badge + Button</code>.
      Every UI element you see on sites like GitHub, Airbnb, or Vercel is a React component.
      Thinking in components is the most important skill shift when learning React.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Keep components small and focused — one responsibility each</li>
        <li>✅ Use <code>children</code> prop for layout/wrapper components</li>
        <li>✅ Create reusable atomic components (Button, Badge, Input) used across the app</li>
        <li>✅ Component names must start with uppercase</li>
        <li>✅ Default export for the main component in a file</li>
        <li>✅ Co-locate a component with the files it needs (styles, tests, types)</li>
        <li>❌ Don't create components with 500+ lines — break them up</li>
        <li>❌ Don't define components inside other components — they get recreated every render</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is the children prop?',
        options: [
          'An array of child component names',
          'Whatever is placed between a component\'s opening and closing tags',
          'A list of all nested components',
          'A React built-in hook'
        ],
        correctAnswer: 1,
        explanation: 'The children prop contains whatever JSX is placed between a component\'s opening and closing tags. <Card><p>Hello</p></Card> → inside Card, props.children is <p>Hello</p>.'
      },
      {
        question: 'Why must component names start with an uppercase letter?',
        options: [
          'It is just a style convention with no technical reason',
          'React uses the case to distinguish custom components from native HTML tags',
          'JavaScript requires it for function names',
          'It makes the code compile faster'
        ],
        correctAnswer: 1,
        explanation: 'React treats lowercase tags as native HTML elements (<div>, <p>, etc.). Uppercase names (<MyComponent>) are treated as React components. If you write <button>, React renders an HTML button. If you write <Button>, it looks for your Button component.'
      },
      {
        question: 'Where should you NOT define a component?',
        options: [
          'In a separate file',
          'Inside another component\'s function body',
          'At the top level of a file',
          'As a named export'
        ],
        correctAnswer: 1,
        explanation: 'Never define a component inside another component. React recreates the inner component definition on every render, losing state and causing bugs. Always define components at the module level.'
      }
    ]
  },

// ============================================================
//  MERN Mastery – Full Topic Content (Simple English)
// ============================================================
export const topicContent = {

  // =========================================================
  // HTML – BASICS
  // =========================================================
  'html-basics': {
    intro: `
      <p><strong>HTML (HyperText Markup Language)</strong> is the foundation of every website.
      It gives structure to your web page — telling the browser what is a heading,
      what is a paragraph, what is an image, and what is a link.</p>
      <p>Think of HTML as the <strong>skeleton</strong> of a website.
      CSS adds the styling (skin), and JavaScript adds the behavior (muscles).</p>
    `,
    diagram: `
graph TD
  A["Web Browser"] --> B["HTML Document"]
  B --> C["DOCTYPE Declaration"]
  B --> D["html tag - Root Element"]
  D --> E["head - Page Info"]
  D --> F["body - Visible Content"]
  E --> G["title - Tab Name"]
  E --> H["meta - Page Metadata"]
  F --> I["h1 to h6 - Headings"]
  F --> J["p - Paragraphs"]
  F --> K["a - Links"]
  F --> L["img - Images"]
  F --> M["div and span - Containers"]
`,
    diagramTitle: 'HTML Document Structure',
    explanation: `
<h2>What is HTML?</h2>
<p>HTML stands for <strong>HyperText Markup Language</strong>.</p>
<ul>
  <li><strong>HyperText</strong> — text that links to other pages (hyperlinks)</li>
  <li><strong>Markup</strong> — wrapping content in tags to describe it</li>
  <li><strong>Language</strong> — a set of rules the browser understands</li>
</ul>
<p>HTML does NOT make things look pretty — that is CSS's job.
HTML just says <em>"this is a heading"</em>, <em>"this is a paragraph"</em>, etc.</p>

<h2>HTML Tags</h2>
<p>Everything in HTML is written inside <strong>tags</strong>.
A tag is a word inside angle brackets <code>&lt; &gt;</code>.</p>
<ul>
  <li><strong>Opening tag:</strong> <code>&lt;p&gt;</code></li>
  <li><strong>Closing tag:</strong> <code>&lt;/p&gt;</code> (notice the slash /)</li>
  <li><strong>Content:</strong> anything between opening and closing tag</li>
</ul>

<h2>HTML Element vs Tag</h2>
<p>The full combination of opening tag + content + closing tag is called an <strong>element</strong>.</p>
<pre><code>&lt;h1&gt;Welcome to MERN Mastery&lt;/h1&gt;
 ↑              ↑                ↑
Opening       Content          Closing
 tag                            tag
</code></pre>

<h2>The Basic HTML Page Structure</h2>
<p>Every HTML page must have these 5 parts:</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Tag</th><th style="padding:8px;border:1px solid #ddd">What it does</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>&lt;!DOCTYPE html&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Tells the browser "this is an HTML5 document"</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;html&gt;</code></td><td style="padding:8px;border:1px solid #ddd">The root element — everything goes inside this</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>&lt;head&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Hidden page info (title, CSS links) — not shown on screen</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;title&gt;</code></td><td style="padding:8px;border:1px solid #ddd">The name shown on the browser tab</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>&lt;body&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Everything visible on the page goes here</td></tr>
  </tbody>
</table>

<h2>The Most Common HTML Tags</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Tag</th><th style="padding:8px;border:1px solid #ddd">What it creates</th><th style="padding:8px;border:1px solid #ddd">Example</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;h1&gt; to &lt;h6&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Headings (h1 = biggest)</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;h1&gt;Page Title&lt;/h1&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;p&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Paragraph of text</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;p&gt;Hello World&lt;/p&gt;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;a&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Clickable link</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;a href="url"&gt;Click&lt;/a&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;img&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Image (no closing tag)</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;img src="photo.jpg" alt="photo"&gt;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;ul&gt; / &lt;ol&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Bullet / Numbered list</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;ul&gt;&lt;li&gt;Item&lt;/li&gt;&lt;/ul&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;div&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Block container (no meaning)</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;div&gt;group stuff&lt;/div&gt;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;span&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Inline container (no meaning)</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;span&gt;word&lt;/span&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;strong&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><strong>Bold</strong> text</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;strong&gt;Important&lt;/strong&gt;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;em&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><em>Italic</em> text</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;em&gt;Emphasis&lt;/em&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;br&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Line break (self-closing)</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;br&gt;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;hr&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Horizontal line</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;hr&gt;</code></td></tr>
  </tbody>
</table>

<h2>HTML Attributes</h2>
<p>Attributes give extra information to a tag. They are written inside the opening tag:</p>
<pre><code>&lt;a href="https://google.com" target="_blank"&gt;Open Google&lt;/a&gt;
      ↑                        ↑
  href attribute          target attribute
</code></pre>
<p>Common attributes:</p>
<ul>
  <li><code>href</code> — the URL for a link</li>
  <li><code>src</code> — the path/URL for an image or script</li>
  <li><code>alt</code> — description of an image (shown when image fails to load)</li>
  <li><code>id</code> — a unique name for one element on the page</li>
  <li><code>class</code> — a reusable name for styling with CSS</li>
  <li><code>style</code> — add CSS directly on the element (inline style)</li>
</ul>

<h2>Self-Closing Tags</h2>
<p>Some tags have no content and no closing tag. These are called <strong>void elements</strong> or self-closing tags:</p>
<ul>
  <li><code>&lt;img&gt;</code> — image</li>
  <li><code>&lt;br&gt;</code> — line break</li>
  <li><code>&lt;hr&gt;</code> — horizontal line</li>
  <li><code>&lt;input&gt;</code> — form input</li>
  <li><code>&lt;meta&gt;</code> — metadata</li>
  <li><code>&lt;link&gt;</code> — link to CSS</li>
</ul>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First HTML Page</title>
</head>
<body>

  <!-- Headings - h1 is the biggest, h6 is the smallest -->
  <h1>This is Heading 1</h1>
  <h2>This is Heading 2</h2>
  <h3>This is Heading 3</h3>

  <!-- Paragraph -->
  <p>This is a paragraph. HTML is easy to learn!</p>

  <!-- Bold and Italic text -->
  <p>
    This is <strong>bold text</strong> and this is <em>italic text</em>.
  </p>

  <!-- Hyperlink - opens in a new tab -->
  <a href="https://google.com" target="_blank">Visit Google</a>

  <!-- Image -->
  <img src="https://picsum.photos/300/150" alt="A random photo" width="300">

  <!-- Line break -->
  <p>Line one.<br>Line two (after a line break).</p>

  <!-- Unordered (bullet) list -->
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>

  <!-- Ordered (numbered) list -->
  <ol>
    <li>Learn HTML first</li>
    <li>Then learn CSS</li>
    <li>Then learn JavaScript</li>
  </ol>

  <!-- Horizontal line -->
  <hr>

  <!-- div is a block container used to group elements -->
  <div style="background: #e0f2fe; padding: 15px; border-radius: 8px;">
    <p>This paragraph is inside a div container.</p>
  </div>

  <!-- span is an inline container -->
  <p>The sky is <span style="color: blue;">blue</span> and the grass is <span style="color: green;">green</span>.</p>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Every website you visit — Google, YouTube, Amazon, Instagram — is built with HTML.
      Even when you build apps in React, React ultimately generates HTML that the browser displays.
      That is why a solid understanding of HTML is the first and most important step in
      web development.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always start with <code>&lt;!DOCTYPE html&gt;</code></li>
        <li>✅ Always add <code>lang="en"</code> on the <code>&lt;html&gt;</code> tag</li>
        <li>✅ Always add <code>alt</code> text to every image</li>
        <li>✅ Use proper indentation — nested tags should be indented</li>
        <li>✅ Close every tag that has a closing tag</li>
        <li>✅ Use <code>&lt;strong&gt;</code> instead of <code>&lt;b&gt;</code> for bold (more semantic)</li>
        <li>✅ Use <code>&lt;em&gt;</code> instead of <code>&lt;i&gt;</code> for italic (more semantic)</li>
        <li>❌ Do not use inline styles for everything — use a CSS file instead</li>
        <li>❌ Do not skip the <code>&lt;head&gt;</code> section</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does HTML stand for?',
        options: [
          'HyperText Markup Language',
          'High Transfer Markup Language',
          'HyperText Machine Language',
          'Home Tool Markup Language'
        ],
        correctAnswer: 0,
        explanation: 'HTML stands for HyperText Markup Language. It is used to structure content on the web.'
      },
      {
        question: 'Which tag shows the name of the page on the browser tab?',
        options: ['<head>', '<meta>', '<title>', '<body>'],
        correctAnswer: 2,
        explanation: 'The <title> tag inside <head> sets the text shown on the browser tab.'
      },
      {
        question: 'Why do we add an "alt" attribute to an image tag?',
        options: [
          'To resize the image',
          'To show a description if the image fails to load, and for accessibility',
          'To change the image color',
          'To make the image a link'
        ],
        correctAnswer: 1,
        explanation: 'The alt attribute provides a text description of the image. It is shown when the image cannot load and is read by screen readers for visually impaired users.'
      },
      {
        question: 'Which of these is a self-closing (void) tag?',
        options: ['<p>', '<div>', '<img>', '<span>'],
        correctAnswer: 2,
        explanation: '<img> is a self-closing tag — it has no closing tag. Others like <br>, <input>, and <hr> are also self-closing.'
      },
      {
        question: 'Which heading tag is the largest and most important?',
        options: ['<h6>', '<heading>', '<h1>', '<head>'],
        correctAnswer: 2,
        explanation: '<h1> is the largest heading. There should be only one <h1> per page. <h6> is the smallest.'
      }
    ]
  },

  // =========================================================
  // HTML – FORMS & INPUT
  // =========================================================
  'html-forms': {
    intro: `
      <p><strong>HTML Forms</strong> are used to collect information from users.
      Every time you log in, search on Google, sign up on a website, or fill out a contact form
      — you are using an HTML form.</p>
      <p>In this lesson you will learn how to build forms, what types of inputs exist,
      and how to send data to a server.</p>
    `,
    diagram: `
graph TD
  A["form tag"] --> B["action - where to send data"]
  A --> C["method - how to send it"]
  C --> D["GET - data visible in URL"]
  C --> E["POST - data hidden from URL"]
  A --> F["Input Elements"]
  F --> G["input type text"]
  F --> H["input type password"]
  F --> I["input type email"]
  F --> J["input type checkbox"]
  F --> K["input type radio"]
  F --> L["textarea - multiline text"]
  F --> M["select - dropdown menu"]
  F --> N["button type submit"]
`,
    diagramTitle: 'HTML Form Structure and Input Types',
    explanation: `
<h2>The Form Tag</h2>
<p>The <code>&lt;form&gt;</code> tag wraps all your inputs. It has two important attributes:</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Attribute</th><th style="padding:8px;border:1px solid #ddd">What it does</th><th style="padding:8px;border:1px solid #ddd">Example</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>action</code></td><td style="padding:8px;border:1px solid #ddd">The URL where the form data is sent</td><td style="padding:8px;border:1px solid #ddd"><code>action="/login"</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>method</code></td><td style="padding:8px;border:1px solid #ddd">How the data is sent (GET or POST)</td><td style="padding:8px;border:1px solid #ddd"><code>method="POST"</code></td></tr>
  </tbody>
</table>

<h2>GET vs POST — What is the Difference?</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#7c3aed;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">GET</th><th style="padding:8px;border:1px solid #ddd">POST</th></tr>
  </thead>
  <tbody>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">Data is visible in the URL</td><td style="padding:8px;border:1px solid #ddd">Data is hidden from the URL</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Good for search forms</td><td style="padding:8px;border:1px solid #ddd">Good for login, signup forms</td></tr>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">Limited amount of data</td><td style="padding:8px;border:1px solid #ddd">Can send large amounts of data</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">❌ Never use for passwords</td><td style="padding:8px;border:1px solid #ddd">✅ Safe for sensitive data</td></tr>
  </tbody>
</table>

<h2>All Input Types</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Type</th><th style="padding:8px;border:1px solid #ddd">What it looks like</th><th style="padding:8px;border:1px solid #ddd">Use case</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>text</code></td><td style="padding:8px;border:1px solid #ddd">A regular text box</td><td style="padding:8px;border:1px solid #ddd">Name, username</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>password</code></td><td style="padding:8px;border:1px solid #ddd">Shows dots instead of letters</td><td style="padding:8px;border:1px solid #ddd">Password field</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>email</code></td><td style="padding:8px;border:1px solid #ddd">Text box with email validation</td><td style="padding:8px;border:1px solid #ddd">Email address</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>number</code></td><td style="padding:8px;border:1px solid #ddd">Only allows numbers</td><td style="padding:8px;border:1px solid #ddd">Age, quantity</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>checkbox</code></td><td style="padding:8px;border:1px solid #ddd">A tick box</td><td style="padding:8px;border:1px solid #ddd">Select multiple options</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>radio</code></td><td style="padding:8px;border:1px solid #ddd">A round button (pick one only)</td><td style="padding:8px;border:1px solid #ddd">Gender: Male / Female</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>date</code></td><td style="padding:8px;border:1px solid #ddd">A date picker calendar</td><td style="padding:8px;border:1px solid #ddd">Date of birth</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>file</code></td><td style="padding:8px;border:1px solid #ddd">A file chooser button</td><td style="padding:8px;border:1px solid #ddd">Upload photo or document</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>range</code></td><td style="padding:8px;border:1px solid #ddd">A slider</td><td style="padding:8px;border:1px solid #ddd">Volume, rating</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>submit</code></td><td style="padding:8px;border:1px solid #ddd">A submit button</td><td style="padding:8px;border:1px solid #ddd">Send form data</td></tr>
  </tbody>
</table>

<h2>The Label Tag — Very Important</h2>
<p>Always pair a <code>&lt;label&gt;</code> with every input. This gives two benefits:</p>
<ul>
  <li>Clicking the label focuses the input (better user experience)</li>
  <li>Screen readers can describe the input to visually impaired users</li>
</ul>
<pre><code>&lt;!-- The "for" on label must match the "id" on input --&gt;
&lt;label for="username"&gt;Username:&lt;/label&gt;
&lt;input type="text" id="username" name="username"&gt;
</code></pre>

<h2>Useful Validation Attributes</h2>
<p>These attributes let the browser validate the form before submitting:</p>
<ul>
  <li><code>required</code> — field cannot be left empty</li>
  <li><code>minlength="3"</code> — minimum number of characters</li>
  <li><code>maxlength="50"</code> — maximum number of characters</li>
  <li><code>min="0"</code> — minimum number value</li>
  <li><code>max="100"</code> — maximum number value</li>
  <li><code>placeholder="Enter your name"</code> — hint text inside the field</li>
  <li><code>pattern="[A-Za-z]+"</code> — match a specific pattern</li>
</ul>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Registration Form</title>
  <style>
    body { font-family: Arial; max-width: 480px; margin: 30px auto; padding: 20px; }
    h2 { color: #0284c7; }
    label { display: block; margin-top: 15px; font-weight: bold; color: #374151; }
    input, select, textarea {
      width: 100%; padding: 9px 12px; margin-top: 5px;
      border: 1.5px solid #d1d5db; border-radius: 6px;
      font-size: 14px; box-sizing: border-box;
    }
    input:focus, select:focus, textarea:focus {
      outline: none; border-color: #0284c7;
    }
    .hint { font-size: 12px; color: #6b7280; margin-top: 3px; }
    .radio-group { display: flex; gap: 20px; margin-top: 8px; }
    .radio-group label { font-weight: normal; margin: 0; display: flex; align-items: center; gap: 5px; }
    button {
      margin-top: 20px; width: 100%; padding: 10px;
      background: #0284c7; color: white; border: none;
      border-radius: 6px; font-size: 16px; cursor: pointer;
    }
    button:hover { background: #0369a1; }
  </style>
</head>
<body>

  <h2>Create an Account</h2>

  <form action="/register" method="POST">

    <!-- Text input -->
    <label for="fullname">Full Name</label>
    <input
      type="text"
      id="fullname"
      name="fullname"
      placeholder="Enter your full name"
      required
      minlength="3"
    >

    <!-- Email input -->
    <label for="email">Email Address</label>
    <input
      type="email"
      id="email"
      name="email"
      placeholder="you@example.com"
      required
    >

    <!-- Password input -->
    <label for="password">Password</label>
    <input
      type="password"
      id="password"
      name="password"
      placeholder="At least 6 characters"
      required
      minlength="6"
    >
    <span class="hint">Use letters, numbers and symbols.</span>

    <!-- Number input -->
    <label for="age">Age</label>
    <input type="number" id="age" name="age" min="13" max="120" placeholder="Your age">

    <!-- Radio buttons — only one can be selected -->
    <label>Gender</label>
    <div class="radio-group">
      <label><input type="radio" name="gender" value="male"> Male</label>
      <label><input type="radio" name="gender" value="female"> Female</label>
      <label><input type="radio" name="gender" value="other"> Other</label>
    </div>

    <!-- Dropdown / Select -->
    <label for="country">Country</label>
    <select id="country" name="country">
      <option value="">-- Select your country --</option>
      <option value="in">India</option>
      <option value="us">United States</option>
      <option value="uk">United Kingdom</option>
      <option value="ca">Canada</option>
    </select>

    <!-- Textarea — multiline text -->
    <label for="bio">Short Bio</label>
    <textarea id="bio" name="bio" rows="3" placeholder="Tell us about yourself..."></textarea>

    <!-- Range slider -->
    <label for="skill">Your HTML Skill Level: <span id="skill-value">5</span>/10</label>
    <input type="range" id="skill" name="skill" min="1" max="10" value="5"
           oninput="document.getElementById('skill-value').textContent = this.value">

    <!-- File upload -->
    <label for="avatar">Profile Picture</label>
    <input type="file" id="avatar" name="avatar" accept="image/*">

    <!-- Checkbox — must agree before submit -->
    <div style="margin-top: 15px; display: flex; align-items: center; gap: 8px;">
      <input type="checkbox" id="terms" name="terms" required>
      <label for="terms" style="margin: 0; font-weight: normal;">
        I agree to the Terms and Conditions
      </label>
    </div>

    <!-- Submit button -->
    <button type="submit">Create Account</button>

  </form>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Forms are everywhere online. The Google search bar, your Gmail login, Amazon checkout,
      Facebook signup — all of these are HTML forms. In React, you handle forms with
      "controlled components" using state, but the underlying HTML elements like
      <code>&lt;input&gt;</code>, <code>&lt;select&gt;</code>, and <code>&lt;textarea&gt;</code>
      are exactly the same.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always use a <code>&lt;label&gt;</code> for every input</li>
        <li>✅ Always use <code>type="password"</code> for password fields</li>
        <li>✅ Add <code>required</code>, <code>minlength</code>, and <code>type</code> for basic validation</li>
        <li>✅ Use <code>method="POST"</code> for sensitive data like passwords</li>
        <li>✅ Always add a <code>name</code> attribute — the server uses it to identify the data</li>
        <li>✅ Add <code>placeholder</code> text to guide the user</li>
        <li>❌ Do not rely only on client-side validation — always validate on the server too</li>
        <li>❌ Never send passwords via GET (they show up in the URL)</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Which method should a login form use?',
        options: ['GET', 'POST', 'PUT', 'DELETE'],
        correctAnswer: 1,
        explanation: 'POST hides data from the URL, making it safe for sensitive information like passwords. GET would show the password in the URL.'
      },
      {
        question: 'What is the difference between radio buttons and checkboxes?',
        options: [
          'There is no difference',
          'Radio — only one can be selected. Checkbox — multiple can be selected.',
          'Checkbox — only one can be selected. Radio — multiple can be selected.',
          'Radio buttons are only for numbers'
        ],
        correctAnswer: 1,
        explanation: 'In a group of radio buttons, you can only pick one option. Checkboxes let you select multiple options at the same time.'
      },
      {
        question: 'What attribute makes a field required before submitting?',
        options: ['mandatory', 'required', 'must', 'validate'],
        correctAnswer: 1,
        explanation: 'The "required" attribute prevents the form from submitting if the field is empty. The browser shows an automatic error.'
      },
      {
        question: 'The "for" attribute on a label must match which attribute on the input?',
        options: ['name', 'id', 'class', 'type'],
        correctAnswer: 1,
        explanation: 'The label\'s "for" attribute must match the input\'s "id" attribute. This connects them so clicking the label focuses the input.'
      }
    ]
  },

  // =========================================================
  // HTML – SEMANTIC HTML
  // =========================================================
  'html-semantic': {
    intro: `
      <p><strong>Semantic HTML</strong> means using tags that describe the
      <em>meaning</em> of the content, not just its appearance.</p>
      <p>Instead of putting everything in <code>&lt;div&gt;</code> tags,
      you use tags like <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>,
      <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, and <code>&lt;footer&gt;</code>.
      This helps search engines, screen readers, and other developers understand your page.</p>
    `,
    diagram: `
graph TD
  A["Full Web Page"] --> B["header - Logo and Top Nav"]
  A --> C["nav - Navigation Menu"]
  A --> D["main - Main Content Area"]
  D --> E["article - Blog Post or News Item"]
  D --> F["section - Group of Related Content"]
  D --> G["aside - Sidebar or Extra Info"]
  A --> H["footer - Copyright and Links"]
  E --> I["figure - Image with Caption"]
  E --> J["time - Date or Time"]
`,
    diagramTitle: 'Semantic HTML Page Layout',
    explanation: `
<h2>Non-Semantic vs Semantic HTML</h2>
<p>Here is the same layout written two ways:</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#dc2626;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">❌ Old Way (Non-Semantic)</th><th style="padding:8px;border:1px solid #ddd">✅ Correct Way (Semantic)</th></tr>
  </thead>
  <tbody>
    <tr style="background:#fef2f2"><td style="padding:8px;border:1px solid #ddd"><code>&lt;div id="header"&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;header&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;div id="nav"&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;nav&gt;</code></td></tr>
    <tr style="background:#fef2f2"><td style="padding:8px;border:1px solid #ddd"><code>&lt;div id="main"&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;main&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;div id="sidebar"&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;aside&gt;</code></td></tr>
    <tr style="background:#fef2f2"><td style="padding:8px;border:1px solid #ddd"><code>&lt;div class="post"&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;article&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;div id="footer"&gt;</code></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;footer&gt;</code></td></tr>
  </tbody>
</table>

<h2>All Semantic Tags Explained</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Tag</th><th style="padding:8px;border:1px solid #ddd">Meaning</th><th style="padding:8px;border:1px solid #ddd">Real Example</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;header&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Top section of a page or section</td><td style="padding:8px;border:1px solid #ddd">Logo, site name, top navigation</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;nav&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Navigation links</td><td style="padding:8px;border:1px solid #ddd">Menu bar, breadcrumbs</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;main&gt;</code></td><td style="padding:8px;border:1px solid #ddd">The main, unique content of the page</td><td style="padding:8px;border:1px solid #ddd">Only ONE per page</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;section&gt;</code></td><td style="padding:8px;border:1px solid #ddd">A group of related content</td><td style="padding:8px;border:1px solid #ddd">Features section, pricing section</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;article&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Independent, self-contained content</td><td style="padding:8px;border:1px solid #ddd">Blog post, news article, product card</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;aside&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Related but secondary content</td><td style="padding:8px;border:1px solid #ddd">Sidebar, related posts, ads</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;footer&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Bottom section of page or section</td><td style="padding:8px;border:1px solid #ddd">Copyright, social links, contact</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;figure&gt;</code></td><td style="padding:8px;border:1px solid #ddd">An image or media with a caption</td><td style="padding:8px;border:1px solid #ddd">Photo in a blog post</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;figcaption&gt;</code></td><td style="padding:8px;border:1px solid #ddd">The caption for a figure</td><td style="padding:8px;border:1px solid #ddd">"Photo taken at Mount Everest"</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;time&gt;</code></td><td style="padding:8px;border:1px solid #ddd">A date or time value</td><td style="padding:8px;border:1px solid #ddd">Published on: Jan 15, 2024</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>&lt;mark&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Highlighted text</td><td style="padding:8px;border:1px solid #ddd">Search result keyword highlight</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;details&gt; / &lt;summary&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Collapsible content (built-in accordion)</td><td style="padding:8px;border:1px solid #ddd">FAQ section</td></tr>
  </tbody>
</table>

<h2>Why Does Semantic HTML Matter? (3 Reasons)</h2>
<ul>
  <li>🔍 <strong>SEO:</strong> Google reads <code>&lt;article&gt;</code>, <code>&lt;h1&gt;</code>, and <code>&lt;nav&gt;</code> to understand what your page is about and rank it higher.</li>
  <li>♿ <strong>Accessibility:</strong> Screen readers (used by blind users) use semantic tags to navigate the page — they can jump straight to <code>&lt;main&gt;</code> or <code>&lt;nav&gt;</code>.</li>
  <li>👨‍💻 <strong>Readability:</strong> Other developers understand your code much faster when it uses meaningful tags instead of endless <code>&lt;div&gt;</code>s.</li>
</ul>

<h2>When to Use article vs section vs div?</h2>
<ul>
  <li>Use <code>&lt;article&gt;</code> when the content makes sense on its own (could be shared or syndicated) — a blog post, a tweet, a product review.</li>
  <li>Use <code>&lt;section&gt;</code> when grouping related content within a page — like a "Features" section or "Team" section.</li>
  <li>Use <code>&lt;div&gt;</code> only as a last resort when no semantic tag fits — just for layout/styling purposes.</li>
</ul>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tech Blog - Semantic HTML</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, sans-serif; color: #1e293b; background: #f8fafc; }

    /* Header */
    header { background: #0284c7; color: white; padding: 16px 24px; }
    header h1 { font-size: 24px; }

    /* Navigation */
    nav { background: #0369a1; padding: 10px 24px; }
    nav ul { list-style: none; display: flex; gap: 24px; }
    nav a { color: white; text-decoration: none; font-size: 14px; }
    nav a:hover { text-decoration: underline; }

    /* Layout */
    .page-wrapper { display: flex; max-width: 960px; margin: 24px auto; gap: 24px; padding: 0 16px; }

    /* Main Article */
    article { flex: 3; background: white; padding: 24px; border-radius: 8px; }
    article h2 { font-size: 22px; color: #0284c7; margin-bottom: 8px; }
    article p { line-height: 1.7; color: #374151; margin-bottom: 12px; }
    article section { margin-top: 20px; }
    article section h3 { font-size: 16px; border-left: 4px solid #0284c7; padding-left: 10px; margin-bottom: 8px; }

    /* Figure / Image with Caption */
    figure { margin: 16px 0; }
    figure img { width: 100%; border-radius: 6px; }
    figcaption { font-size: 12px; color: #6b7280; margin-top: 5px; text-align: center; }

    /* Aside / Sidebar */
    aside { flex: 1; }
    aside .widget { background: white; padding: 16px; border-radius: 8px; margin-bottom: 16px; }
    aside h4 { font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #0284c7; }
    aside ul { list-style: none; }
    aside li { padding: 6px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
    aside a { color: #374151; text-decoration: none; }
    aside a:hover { color: #0284c7; }

    /* Mark tag */
    mark { background: #fef9c3; padding: 1px 3px; border-radius: 3px; }

    /* Details / Summary */
    details { margin-top: 16px; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; }
    summary { cursor: pointer; font-weight: bold; color: #0284c7; }
    details p { margin-top: 8px; font-size: 14px; }

    /* Footer */
    footer { background: #1e293b; color: #94a3b8; text-align: center; padding: 20px; margin-top: 40px; font-size: 14px; }
  </style>
</head>
<body>

  <!-- Page Header -->
  <header>
    <h1>📖 TechBlog</h1>
  </header>

  <!-- Navigation -->
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">HTML</a></li>
      <li><a href="#">CSS</a></li>
      <li><a href="#">JavaScript</a></li>
      <li><a href="#">React</a></li>
    </ul>
  </nav>

  <!-- Page Layout -->
  <div class="page-wrapper">

    <!-- Main Content -->
    <main>

      <!-- Blog Post Article -->
      <article>
        <h2>Why HTML is Still the Most Important Skill in 2024</h2>
        <p>
          Published on:
          <time datetime="2024-01-15">January 15, 2024</time>
          by <strong>MERN Mastery</strong>
        </p>

        <!-- Image with Caption -->
        <figure>
          <img src="https://picsum.photos/600/250" alt="Web development workspace">
          <figcaption>A developer working on a modern web project</figcaption>
        </figure>

        <!-- Section 1 -->
        <section>
          <h3>Introduction</h3>
          <p>
            HTML is the foundation of every website.
            <mark>Even in 2024, HTML remains the single most important skill</mark>
            for any web developer, because everything else builds on top of it.
          </p>
        </section>

        <!-- Section 2 -->
        <section>
          <h3>What You Will Learn</h3>
          <ul style="line-height:2;padding-left:20px">
            <li>HTML tags and elements</li>
            <li>Semantic structure</li>
            <li>Forms and input types</li>
            <li>Accessibility best practices</li>
          </ul>
        </section>

        <!-- Collapsible FAQ using details/summary -->
        <details>
          <summary>How long does it take to learn HTML?</summary>
          <p>You can learn the basics of HTML in about 1-2 weeks. The fundamentals
          are simple. The more time you put into practice, the faster you will improve.</p>
        </details>

        <details>
          <summary>Do I need to memorize all HTML tags?</summary>
          <p>No! You only need to know about 20-30 common tags well. You can always
          look up rare tags when you need them. Focus on understanding, not memorizing.</p>
        </details>

      </article>

    </main>

    <!-- Sidebar -->
    <aside>

      <div class="widget">
        <h4>Related Articles</h4>
        <ul>
          <li><a href="#">CSS Flexbox Guide</a></li>
          <li><a href="#">JavaScript Basics</a></li>
          <li><a href="#">React for Beginners</a></li>
          <li><a href="#">Node.js Introduction</a></li>
        </ul>
      </div>

      <div class="widget">
        <h4>Topics</h4>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          <span style="background:#e0f2fe;color:#0284c7;padding:3px 10px;border-radius:20px;font-size:12px">HTML</span>
          <span style="background:#dcfce7;color:#16a34a;padding:3px 10px;border-radius:20px;font-size:12px">CSS</span>
          <span style="background:#fef9c3;color:#ca8a04;padding:3px 10px;border-radius:20px;font-size:12px">JavaScript</span>
          <span style="background:#fae8ff;color:#9333ea;padding:3px 10px;border-radius:20px;font-size:12px">React</span>
        </div>
      </div>

    </aside>

  </div>

  <!-- Page Footer -->
  <footer>
    <p>&copy; 2024 TechBlog &mdash; Built with ❤️ and Semantic HTML</p>
  </footer>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Google, Wikipedia, and the BBC all use semantic HTML. It is a key reason
      their pages rank well in search results. In React, you still use the same
      semantic tags inside JSX — <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>,
      <code>&lt;footer&gt;</code> etc. The concept is identical.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use <code>&lt;div&gt;</code> only when no semantic tag fits</li>
        <li>✅ Every page should have exactly one <code>&lt;main&gt;</code></li>
        <li>✅ Every page should have exactly one <code>&lt;h1&gt;</code></li>
        <li>✅ Use <code>&lt;nav&gt;</code> for all navigation menus</li>
        <li>✅ Use <code>&lt;article&gt;</code> for blog posts, news, and product cards</li>
        <li>✅ Use <code>&lt;section&gt;</code> to group related content with a heading</li>
        <li>❌ Never use tables for page layout</li>
        <li>❌ Do not use semantic tags just for styling</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Which tag should you use for a sidebar?',
        options: ['<sidebar>', '<div>', '<aside>', '<section>'],
        correctAnswer: 2,
        explanation: '<aside> is for secondary content related to the main content — like a sidebar, related links, or advertisements.'
      },
      {
        question: 'What is the biggest benefit of using semantic HTML?',
        options: [
          'The page loads faster',
          'It improves SEO and makes the page accessible to screen readers',
          'It makes writing CSS easier',
          'You need to write less JavaScript'
        ],
        correctAnswer: 1,
        explanation: 'Semantic HTML helps search engines understand your page content (better SEO) and helps screen readers navigate for visually impaired users (accessibility).'
      },
      {
        question: 'How many <main> tags should a page have?',
        options: ['As many as you want', '2', '1', 'None'],
        correctAnswer: 2,
        explanation: 'A page should have exactly one <main> tag. It represents the primary, unique content of that page.'
      },
      {
        question: 'Which tag is best for a blog post?',
        options: ['<div>', '<section>', '<article>', '<p>'],
        correctAnswer: 2,
        explanation: '<article> is for self-contained, independent content like a blog post, news article, or product review that could stand alone.'
      }
    ]
  },

  // =========================================================
  // HTML – MEDIA ELEMENTS
  // =========================================================
  'html-media': {
    intro: `
      <p>HTML is not just text. You can embed <strong>images, audio, video,
      maps, and other websites</strong> directly into your web page.</p>
      <p>In this lesson you will learn how to use the <code>&lt;img&gt;</code>,
      <code>&lt;audio&gt;</code>, <code>&lt;video&gt;</code>, <code>&lt;iframe&gt;</code>,
      and <code>&lt;svg&gt;</code> tags.</p>
    `,
    diagram: `
graph TD
  A["HTML Media Elements"] --> B["img - Images"]
  A --> C["audio - Sound Files"]
  A --> D["video - Video Files"]
  A --> E["iframe - Embed Other Pages"]
  A --> F["svg - Vector Graphics"]
  B --> G["Attributes: src, alt, width, loading"]
  C --> H["Attributes: src, controls, autoplay, loop"]
  D --> I["Attributes: src, controls, poster, width"]
  E --> J["Use: YouTube, Google Maps"]
  F --> K["Scalable icons and logos"]
`,
    diagramTitle: 'HTML Media Elements Overview',
    explanation: `
<h2>1. Images — the img tag</h2>
<p>Use <code>&lt;img&gt;</code> to display images. It is self-closing (no closing tag needed).</p>
<pre><code>&lt;img src="photo.jpg" alt="A description of the photo" width="400"&gt;</code></pre>

<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Attribute</th><th style="padding:8px;border:1px solid #ddd">What it does</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>src</code></td><td style="padding:8px;border:1px solid #ddd">The path or URL to the image file</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>alt</code></td><td style="padding:8px;border:1px solid #ddd">Description shown if image fails to load (also for screen readers)</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>width / height</code></td><td style="padding:8px;border:1px solid #ddd">Set the size in pixels</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>loading="lazy"</code></td><td style="padding:8px;border:1px solid #ddd">Only loads the image when it scrolls into view (improves performance)</td></tr>
  </tbody>
</table>

<h2>Choosing the Right Image Format</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Format</th><th style="padding:8px;border:1px solid #ddd">Best For</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd">JPEG / JPG</td><td style="padding:8px;border:1px solid #ddd">Photos — good quality at small file size</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">PNG</td><td style="padding:8px;border:1px solid #ddd">Images that need a transparent background</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd">SVG</td><td style="padding:8px;border:1px solid #ddd">Icons and logos — perfectly sharp at any size</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">WebP</td><td style="padding:8px;border:1px solid #ddd">Best overall — great quality AND small size (modern browsers)</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd">GIF</td><td style="padding:8px;border:1px solid #ddd">Simple animations</td></tr>
  </tbody>
</table>

<h2>2. Audio — the audio tag</h2>
<pre><code>&lt;audio controls&gt;
  &lt;source src="music.mp3" type="audio/mpeg"&gt;
  &lt;source src="music.ogg" type="audio/ogg"&gt;
  Your browser does not support audio.
&lt;/audio&gt;
</code></pre>
<ul>
  <li><code>controls</code> — shows the play/pause/volume buttons</li>
  <li><code>autoplay</code> — starts playing automatically (use carefully)</li>
  <li><code>loop</code> — keeps repeating</li>
  <li><code>muted</code> — starts muted</li>
  <li>Multiple <code>&lt;source&gt;</code> tags — browser picks the format it supports</li>
</ul>

<h2>3. Video — the video tag</h2>
<pre><code>&lt;video width="640" height="360" controls poster="thumbnail.jpg"&gt;
  &lt;source src="video.mp4" type="video/mp4"&gt;
  &lt;source src="video.webm" type="video/webm"&gt;
  Your browser does not support video.
&lt;/video&gt;
</code></pre>
<ul>
  <li><code>poster</code> — an image shown as the thumbnail before the video plays</li>
  <li><code>controls</code> — shows play/pause/volume/fullscreen buttons</li>
  <li><code>width / height</code> — sets the size of the video player</li>
</ul>

<h2>4. iFrame — Embed Another Website</h2>
<p>Use <code>&lt;iframe&gt;</code> to embed other pages like YouTube videos or Google Maps.</p>
<pre><code>&lt;!-- Embed a YouTube video --&gt;
&lt;iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  allowfullscreen&gt;
&lt;/iframe&gt;

&lt;!-- Embed Google Maps --&gt;
&lt;iframe
  src="https://maps.google.com/maps?q=New+Delhi&output=embed"
  width="600"
  height="400"&gt;
&lt;/iframe&gt;
</code></pre>

<h2>5. SVG — Scalable Vector Graphics</h2>
<p>SVG is code that draws shapes. Unlike photos, SVG never gets blurry when you zoom in.</p>
<pre><code>&lt;svg width="100" height="100"&gt;
  &lt;circle cx="50" cy="50" r="40" fill="#0284c7" /&gt;
&lt;/svg&gt;
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>HTML Media Elements</title>
  <style>
    body { font-family: Arial; max-width: 720px; margin: 20px auto; padding: 20px; background: #f8fafc; }
    h2 { color: #0284c7; margin-top: 32px; padding-bottom: 6px; border-bottom: 2px solid #e0f2fe; }
    .box { background: white; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 12px 0; }
    p.note { font-size: 13px; color: #6b7280; margin-top: 8px; }
  </style>
</head>
<body>

  <h1>HTML Media Elements Demo</h1>

  <!-- ========== 1. IMAGE ========== -->
  <h2>1. Image</h2>
  <div class="box">
    <img
      src="https://picsum.photos/600/250"
      alt="A random landscape photo from picsum.photos"
      width="600"
      style="border-radius: 6px; display: block; max-width: 100%;"
      loading="lazy"
    >
    <p class="note">
      Attributes used: src, alt, width, loading="lazy"
    </p>
  </div>

  <!-- ========== 2. FIGURE WITH CAPTION ========== -->
  <h2>2. Figure with Caption</h2>
  <div class="box">
    <figure>
      <img
        src="https://picsum.photos/600/200?grayscale"
        alt="Black and white landscape photo"
        style="width:100%; border-radius:6px;"
        loading="lazy"
      >
      <figcaption style="text-align:center; color:#6b7280; font-size:13px; margin-top:6px;">
        📷 Fig 1.1 — A grayscale landscape photo (figcaption tag)
      </figcaption>
    </figure>
  </div>

  <!-- ========== 3. AUDIO ========== -->
  <h2>3. Audio Player</h2>
  <div class="box">
    <p>A built-in audio player with controls:</p>
    <audio controls style="width: 100%; margin-top: 8px;">
      <source src="https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3" type="audio/mpeg">
      Your browser does not support the audio element.
    </audio>
    <p class="note">Attributes used: controls (shows play/pause buttons)</p>
  </div>

  <!-- ========== 4. VIDEO ========== -->
  <h2>4. Video Player</h2>
  <div class="box">
    <video
      width="100%"
      controls
      poster="https://picsum.photos/640/360"
      style="border-radius: 6px;"
    >
      <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
      Your browser does not support the video element.
    </video>
    <p class="note">Attributes used: controls, poster (thumbnail image shown before play)</p>
  </div>

  <!-- ========== 5. IFRAME ========== -->
  <h2>5. Embedded YouTube Video (iframe)</h2>
  <div class="box">
    <iframe
      width="100%"
      height="315"
      src="https://www.youtube.com/embed/UB1O30fR-EE"
      title="HTML Tutorial"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
      allowfullscreen
      style="border-radius: 6px;"
    ></iframe>
    <p class="note">iframe embeds another website inside your page.</p>
  </div>

  <!-- ========== 6. SVG ========== -->
  <h2>6. SVG — Vector Graphics (drawn with code)</h2>
  <div class="box">
    <svg width="320" height="120" xmlns="http://www.w3.org/2000/svg">
      <!-- Background -->
      <rect width="320" height="120" rx="10" fill="#f0f9ff"/>
      <!-- Circle -->
      <circle cx="60" cy="60" r="40" fill="#0284c7"/>
      <text x="43" y="65" fill="white" font-size="12">Circle</text>
      <!-- Rectangle -->
      <rect x="120" y="20" width="70" height="80" rx="6" fill="#059669"/>
      <text x="128" y="65" fill="white" font-size="12">Rect</text>
      <!-- Triangle -->
      <polygon points="250,20 300,100 200,100" fill="#f59e0b"/>
      <text x="232" y="95" fill="white" font-size="12">Triangle</text>
    </svg>
    <p class="note">SVG draws shapes with code. They stay sharp at any size — perfect for icons and logos.</p>
  </div>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Netflix uses the HTML <code>&lt;video&gt;</code> element.
      Spotify's web player uses <code>&lt;audio&gt;</code>.
      Every Google Maps embed is an <code>&lt;iframe&gt;</code>.
      Most website logos are SVG files.
      In React, these are the exact same elements — just written in JSX syntax.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always add <code>alt</code> text to every image</li>
        <li>✅ Use <code>loading="lazy"</code> on images — it speeds up page load</li>
        <li>✅ Provide multiple <code>&lt;source&gt;</code> formats for audio and video</li>
        <li>✅ Add a <code>poster</code> image to videos so users see a thumbnail</li>
        <li>✅ Compress images before using them (use TinyPNG or Squoosh)</li>
        <li>✅ Use SVG for logos and icons — they scale perfectly</li>
        <li>✅ Prefer WebP format for photos in modern websites</li>
        <li>❌ Do not autoplay video or audio — it annoys users</li>
        <li>❌ Do not use huge uncompressed images — they slow down your page</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Which attribute on an image helps when the image fails to load?',
        options: ['title', 'alt', 'src', 'class'],
        correctAnswer: 1,
        explanation: 'The alt attribute shows a text description when the image cannot load, and is read by screen readers for visually impaired users.'
      },
      {
        question: 'Which tag is used to embed a YouTube video on your page?',
        options: ['<video>', '<embed>', '<iframe>', '<object>'],
        correctAnswer: 2,
        explanation: '<iframe> is used to embed an external page or resource — like a YouTube video, Google Maps, or another website.'
      },
      {
        question: 'Which image format is best for logos and icons?',
        options: ['JPEG', 'PNG', 'GIF', 'SVG'],
        correctAnswer: 3,
        explanation: 'SVG (Scalable Vector Graphics) stays perfectly sharp at any size because it is math-based, not pixel-based. It is ideal for logos and icons.'
      },
      {
        question: 'What does loading="lazy" do on an image?',
        options: [
          'It makes the image load more slowly',
          'It only loads the image when the user scrolls to it',
          'It caches the image',
          'It compresses the image'
        ],
        correctAnswer: 1,
        explanation: 'lazy loading only loads images when they are about to enter the viewport. This makes the page load faster because it does not load images the user has not seen yet.'
      }
    ]
  },

  // =========================================================
  // HTML – ACCESSIBILITY
  // =========================================================
  'html-accessibility': {
    intro: `
      <p><strong>Web Accessibility</strong> means building websites that everyone can use —
      including people who are blind, deaf, have motor disabilities, or use a keyboard instead
      of a mouse.</p>
      <p>About 15% of the world's population has some form of disability.
      Accessible websites are not just the right thing to do — they also rank better on Google
      and are required by law in many countries.</p>
    `,
    diagram: `
graph TD
  A["Web Accessibility"] --> B["Visual Impairment"]
  A --> C["Motor Disability"]
  A --> D["Hearing Impairment"]
  A --> E["Cognitive Disability"]
  B --> F["Screen Readers - NVDA, VoiceOver"]
  B --> G["Alt text on images"]
  C --> H["Keyboard Navigation Only"]
  C --> I["Visible Focus Indicators"]
  D --> J["Captions on Videos"]
  D --> K["Transcripts for Audio"]
  E --> L["Clear Simple Language"]
  E --> M["Consistent Page Layout"]
`,
    diagramTitle: 'Types of Users Who Need Accessible Websites',
    explanation: `
<h2>What is ARIA?</h2>
<p>ARIA stands for <strong>Accessible Rich Internet Applications</strong>.
ARIA attributes add extra information for screen readers when HTML alone is not enough.</p>
<p><strong>Important rule:</strong> Use semantic HTML first. Only add ARIA when semantic HTML cannot do the job.</p>

<h2>Common ARIA Attributes</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Attribute</th><th style="padding:8px;border:1px solid #ddd">What it does</th><th style="padding:8px;border:1px solid #ddd">Example</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>aria-label</code></td><td style="padding:8px;border:1px solid #ddd">Gives an element a name for screen readers</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;button aria-label="Close dialog"&gt;X&lt;/button&gt;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>aria-hidden="true"</code></td><td style="padding:8px;border:1px solid #ddd">Hides an element from screen readers</td><td style="padding:8px;border:1px solid #ddd"><code>&lt;span aria-hidden="true"&gt;👍&lt;/span&gt;</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>aria-expanded</code></td><td style="padding:8px;border:1px solid #ddd">Tells if something is open or closed</td><td style="padding:8px;border:1px solid #ddd"><code>aria-expanded="false"</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>aria-required</code></td><td style="padding:8px;border:1px solid #ddd">Marks a field as required</td><td style="padding:8px;border:1px solid #ddd"><code>aria-required="true"</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>role</code></td><td style="padding:8px;border:1px solid #ddd">Defines what an element is</td><td style="padding:8px;border:1px solid #ddd"><code>role="alert"</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>aria-live</code></td><td style="padding:8px;border:1px solid #ddd">Announces dynamic content changes</td><td style="padding:8px;border:1px solid #ddd"><code>aria-live="polite"</code></td></tr>
  </tbody>
</table>

<h2>Keyboard Navigation</h2>
<p>Many users navigate entirely with their keyboard. Here are the keys that must work:</p>
<ul>
  <li><kbd>Tab</kbd> — move to the next focusable element</li>
  <li><kbd>Shift + Tab</kbd> — move to the previous focusable element</li>
  <li><kbd>Enter</kbd> or <kbd>Space</kbd> — activate a button or link</li>
  <li><kbd>Arrow keys</kbd> — navigate dropdowns and menus</li>
  <li><kbd>Escape</kbd> — close a modal or dialog</li>
</ul>
<p style="background:#fef9c3;padding:10px;border-radius:6px;border-left:4px solid #ca8a04">
  ⚠️ <strong>Never do this:</strong> <code>* { outline: none; }</code>
  — this removes the keyboard focus indicator and makes your site unusable for keyboard users.
</p>

<h2>Color Contrast</h2>
<p>Text must have enough contrast against its background so people with low vision can read it.</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Text Size</th><th style="padding:8px;border:1px solid #ddd">Minimum Contrast Ratio</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd">Normal text (under 18px)</td><td style="padding:8px;border:1px solid #ddd">4.5 : 1</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Large text (18px+ or bold 14px+)</td><td style="padding:8px;border:1px solid #ddd">3 : 1</td></tr>
  </tbody>
</table>
<p>Use the <a href="https://webaim.org/resources/contrastchecker/" target="_blank">WebAIM Contrast Checker</a> tool to test your colors.</p>

<h2>Skip Navigation Link</h2>
<p>Screen reader users navigate the page by keyboard. Without a skip link,
they have to tab through the entire navigation menu on every single page just to reach the main content.</p>
<pre><code>&lt;!-- First element in the body --&gt;
&lt;a href="#main-content" class="skip-link"&gt;Skip to main content&lt;/a&gt;

&lt;!-- CSS: hidden by default, visible on focus --&gt;
&lt;style&gt;
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #0284c7;
  color: white;
  padding: 8px;
  text-decoration: none;
}
.skip-link:focus { top: 0; }
&lt;/style&gt;
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Accessible Web Page Demo</title>
  <style>
    /* Skip navigation link */
    .skip-link {
      position: absolute; top: -50px; left: 0;
      background: #0284c7; color: white;
      padding: 10px 16px; text-decoration: none;
      border-radius: 0 0 8px 0; z-index: 999;
      font-weight: bold;
    }
    .skip-link:focus { top: 0; }

    body { font-family: Arial; max-width: 700px; margin: 20px auto; padding: 20px; }

    /* Always show visible focus indicators */
    :focus {
      outline: 3px solid #0284c7;
      outline-offset: 3px;
    }

    nav ul { list-style: none; display: flex; gap: 16px; padding: 12px; background: #0284c7; border-radius: 8px; }
    nav a { color: white; text-decoration: none; padding: 6px 12px; border-radius: 4px; }
    nav a:hover, nav a:focus { background: rgba(255,255,255,0.2); }

    h2 { margin-top: 28px; color: #1e293b; }
    label { display: block; font-weight: bold; margin-top: 14px; }
    input, textarea { width: 100%; padding: 9px; border: 2px solid #d1d5db; border-radius: 6px; margin-top: 4px; }
    input:focus, textarea:focus { border-color: #0284c7; }
    .hint { font-size: 12px; color: #6b7280; margin-top: 3px; }

    button { margin-top: 16px; padding: 10px 24px; background: #0284c7; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 15px; }

    .contrast-demo { display: flex; gap: 16px; margin-top: 12px; flex-wrap: wrap; }
    .good { background: #1e293b; color: #f8fafc; padding: 12px 16px; border-radius: 6px; flex: 1; }
    .bad { background: #f3f4f6; color: #9ca3af; padding: 12px 16px; border-radius: 6px; flex: 1; }

    .alert-success { background: #dcfce7; border-left: 4px solid #16a34a; padding: 12px; border-radius: 4px; color: #166534; margin: 10px 0; }
    .alert-error   { background: #fee2e2; border-left: 4px solid #dc2626; padding: 12px; border-radius: 4px; color: #991b1b; margin: 10px 0; }
  </style>
</head>
<body>

  <!-- 1. Skip navigation link (for keyboard users) -->
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- 2. Navigation with aria-label -->
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Courses</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  </nav>

  <!-- 3. Main content -->
  <main id="main-content">

    <h1>Accessible Web Page Demo</h1>
    <p>Press <kbd>Tab</kbd> to navigate this page with your keyboard. Watch the blue focus ring move.</p>

    <!-- 4. Color Contrast Examples -->
    <h2>Color Contrast Examples</h2>
    <div class="contrast-demo">
      <div class="good">
        ✅ Good contrast<br>
        <small>Dark background + white text</small>
      </div>
      <div class="bad">
        ❌ Poor contrast<br>
        <small>Light gray text on white</small>
      </div>
    </div>

    <!-- 5. Accessible Alerts -->
    <h2>Accessible Alerts</h2>
    <div class="alert-success" role="alert" aria-live="polite">
      ✅ Your form was submitted successfully!
    </div>
    <div class="alert-error" role="alert">
      ❌ Something went wrong. Please try again.
    </div>

    <!-- 6. Accessible Form -->
    <h2>Accessible Form</h2>

    <form>
      <!-- Input with label + description -->
      <label for="name">
        Full Name <span aria-hidden="true" style="color:red">*</span>
      </label>
      <input
        type="text"
        id="name"
        name="name"
        required
        aria-required="true"
        aria-describedby="name-hint"
        autocomplete="name"
        placeholder="e.g. John Smith"
      >
      <span id="name-hint" class="hint">Enter your first and last name</span>

      <label for="email">
        Email <span aria-hidden="true" style="color:red">*</span>
      </label>
      <input
        type="email"
        id="email"
        name="email"
        required
        aria-required="true"
        autocomplete="email"
        placeholder="you@example.com"
      >

      <!-- Submit button with clear label -->
      <button type="submit" aria-label="Submit the registration form">
        Submit Form
      </button>
    </form>

    <!-- 7. Accessible Image Examples -->
    <h2>Accessible Images</h2>

    <!-- Meaningful image — needs descriptive alt text -->
    <img
      src="https://picsum.photos/400/150"
      alt="A scenic mountain landscape with green trees and blue sky"
      style="border-radius:6px; display:block; max-width:100%;"
    >
    <p class="hint" style="margin-top:5px">↑ This image has a meaningful alt description</p>

    <!-- Decorative image — use empty alt -->
    <img
      src="https://picsum.photos/400/50?grayscale"
      alt=""
      role="presentation"
      style="margin-top:10px; border-radius:4px; display:block; max-width:100%;"
    >
    <p class="hint" style="margin-top:5px">↑ This decorative image has alt="" so screen readers skip it</p>

  </main>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Large companies like Apple, Microsoft, and Google invest heavily in accessibility.
      The Apple VoiceOver screen reader, Microsoft's Narrator, and Android's TalkBack all
      rely on proper HTML semantics and ARIA attributes to work correctly.
      In React, you use the same ARIA attributes in JSX — <code>aria-label</code>,
      <code>aria-hidden</code>, <code>role</code> — the syntax is identical.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always add meaningful <code>alt</code> text to images</li>
        <li>✅ Add <code>alt=""</code> to purely decorative images</li>
        <li>✅ Every form input must have a visible <code>&lt;label&gt;</code></li>
        <li>✅ Your entire website should be navigable by keyboard alone</li>
        <li>✅ Never remove the focus outline without providing an alternative</li>
        <li>✅ Check color contrast with the WebAIM tool</li>
        <li>✅ Add a "Skip to main content" link as the first element</li>
        <li>✅ Use <code>role="alert"</code> on error messages — screen readers announce them</li>
        <li>❌ Never convey information using color alone (color blind users)</li>
        <li>❌ Never use <code>outline: none</code> without a replacement focus style</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What should the alt attribute be for a purely decorative image?',
        options: [
          'alt="decorative"',
          'alt="" (empty string)',
          'Remove the alt attribute',
          'alt="image"'
        ],
        correctAnswer: 1,
        explanation: 'For decorative images that add no information, use alt="" (empty). Screen readers will skip it instead of reading "image" or a filename.'
      },
      {
        question: 'What is the minimum contrast ratio for normal text according to WCAG AA?',
        options: ['2:1', '3:1', '4.5:1', '7:1'],
        correctAnswer: 2,
        explanation: 'WCAG AA requires a minimum contrast ratio of 4.5:1 for normal text. This ensures text is readable for people with low vision.'
      },
      {
        question: 'When should you use aria-label?',
        options: [
          'When you want to style an element',
          'When an element has no visible text label and needs one for screen readers',
          'When you want to show an image',
          'When you want to add a link'
        ],
        correctAnswer: 1,
        explanation: 'Use aria-label to provide a name for screen readers when the element has no visible text — like an icon button that only shows an X.'
      },
      {
        question: 'Why is a "Skip to main content" link important?',
        options: [
          'It makes the page load faster',
          'It lets keyboard users jump directly to the main content without tabbing through the entire navigation first',
          'It hides the navigation',
          'It improves SEO'
        ],
        correctAnswer: 1,
        explanation: 'Without a skip link, keyboard-only users must tab through every navigation link on every page before reaching the actual content.'
      }
    ]
  },

  // =========================================================
  // HTML – SEO BASICS
  // =========================================================
  'html-seo': {
    intro: `
      <p><strong>SEO (Search Engine Optimization)</strong> is the practice of making your
      website appear higher in Google search results.</p>
      <p>Proper HTML is the foundation of good SEO. The way you write your <code>&lt;title&gt;</code>,
      headings, meta tags, and image alt text directly affects how well Google understands and
      ranks your page.</p>
    `,
    diagram: `
graph TD
  A["Google Bot Visits Your Page"] --> B["Reads the HTML"]
  B --> C["title tag - What is this page called?"]
  B --> D["meta description - What is it about?"]
  B --> E["h1 heading - Main topic?"]
  B --> F["Semantic tags - Is it an article? A nav?"]
  B --> G["Image alt text - What are the images?"]
  B --> H["Page load speed - Is it fast?"]
  C --> I["Decides ranking in search results"]
  D --> I
  E --> I
  F --> I
  G --> I
  H --> I
`,
    diagramTitle: 'How Google Reads Your HTML',
    explanation: `
<h2>The Most Important SEO Tags in HTML</h2>

<h3>1. The Title Tag</h3>
<p>The title tag is the <strong>most important</strong> SEO element on your page.
It is the blue clickable text shown in Google search results.</p>
<pre><code>&lt;title&gt;HTML Tutorial for Beginners | MERN Mastery&lt;/title&gt;</code></pre>
<ul>
  <li>Keep it between <strong>50–60 characters</strong></li>
  <li>Put the most important keyword first</li>
  <li>Every page must have a unique title</li>
  <li>Format: <code>Main Keyword | Brand Name</code></li>
</ul>

<h3>2. Meta Description</h3>
<p>The meta description is the grey summary text shown under the title in search results.</p>
<pre><code>&lt;meta name="description"
      content="Learn HTML from scratch in simple English. Covers tags, forms, semantic HTML, and best practices."&gt;</code></pre>
<ul>
  <li>Keep it under <strong>160 characters</strong></li>
  <li>Describe what the page is about clearly</li>
  <li>Include a natural call-to-action when possible</li>
  <li>Does not directly affect ranking — but affects click-through rate</li>
</ul>

<h3>3. Other Important Meta Tags</h3>
<pre><code>&lt;!-- Tells browser to use UTF-8 characters --&gt;
&lt;meta charset="UTF-8"&gt;

&lt;!-- Makes the page responsive on mobile --&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;

&lt;!-- Tell search engines to index this page --&gt;
&lt;meta name="robots" content="index, follow"&gt;

&lt;!-- Tell search engines NOT to index this page --&gt;
&lt;meta name="robots" content="noindex, nofollow"&gt;
</code></pre>

<h2>Heading Structure for SEO</h2>
<p>Google uses your headings to understand the topic and structure of your page:</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Tag</th><th style="padding:8px;border:1px solid #ddd">Use</th><th style="padding:8px;border:1px solid #ddd">Rule</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>&lt;h1&gt;</code></td><td style="padding:8px;border:1px solid #ddd">The main topic of the page</td><td style="padding:8px;border:1px solid #ddd">Only ONE per page</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;h2&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Major sections</td><td style="padding:8px;border:1px solid #ddd">Multiple allowed</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>&lt;h3&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Sub-sections inside h2</td><td style="padding:8px;border:1px solid #ddd">Must follow h2</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>&lt;h4–h6&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Deeper nesting</td><td style="padding:8px;border:1px solid #ddd">Rarely needed</td></tr>
  </tbody>
</table>

<h2>Open Graph Tags — Social Media Sharing</h2>
<p>When someone shares your link on WhatsApp, Facebook, or Twitter,
these tags control the preview that appears:</p>
<pre><code>&lt;meta property="og:title" content="HTML Tutorial | MERN Mastery"&gt;
&lt;meta property="og:description" content="Learn HTML from scratch"&gt;
&lt;meta property="og:image" content="https://yoursite.com/preview-image.jpg"&gt;
&lt;meta property="og:url" content="https://yoursite.com/html"&gt;
&lt;meta property="og:type" content="website"&gt;

&lt;!-- Twitter Card --&gt;
&lt;meta name="twitter:card" content="summary_large_image"&gt;
&lt;meta name="twitter:title" content="HTML Tutorial"&gt;
&lt;meta name="twitter:image" content="https://yoursite.com/preview.jpg"&gt;
</code></pre>

<h2>Canonical URL</h2>
<p>If the same content appears at multiple URLs, tell Google which one is the "official" version:</p>
<pre><code>&lt;link rel="canonical" href="https://yoursite.com/html-basics"&gt;</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- ✅ SEO Title (50-60 characters) -->
  <title>HTML Tutorial for Beginners | MERN Mastery</title>

  <!-- ✅ Meta Description (under 160 characters) -->
  <meta name="description"
        content="Learn HTML from scratch in simple English. Tags, forms, semantic HTML, and best practices. Perfect for beginners.">

  <!-- Author -->
  <meta name="author" content="MERN Mastery">

  <!-- Robots — let Google index this page -->
  <meta name="robots" content="index, follow">

  <!-- Canonical URL — the official URL for this content -->
  <link rel="canonical" href="https://mernmastery.com/html/basics">

  <!-- Open Graph — controls social media share previews -->
  <meta property="og:type" content="article">
  <meta property="og:title" content="HTML Tutorial for Beginners | MERN Mastery">
  <meta property="og:description" content="Complete HTML guide for beginners in simple English">
  <meta property="og:image" content="https://mernmastery.com/og-image.jpg">
  <meta property="og:url" content="https://mernmastery.com/html">
  <meta property="og:site_name" content="MERN Mastery">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="HTML Tutorial for Beginners">
  <meta name="twitter:description" content="Learn HTML from scratch — simple English guide">
  <meta name="twitter:image" content="https://mernmastery.com/twitter-card.jpg">

  <!-- Structured Data (helps Google show rich snippets) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "HTML Tutorial for Beginners",
    "description": "Learn HTML from scratch in simple English",
    "author": {
      "@type": "Organization",
      "name": "MERN Mastery"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MERN Mastery"
    },
    "datePublished": "2024-01-15",
    "dateModified": "2024-06-01"
  }
  </script>

  <style>
    body { font-family: Arial; max-width: 760px; margin: 20px auto; padding: 20px; color: #1e293b; }

    /* Simulate a Google search result */
    .google-preview {
      border: 1px solid #dfe1e5; border-radius: 8px;
      padding: 16px; margin: 20px 0;
      background: white; max-width: 600px;
    }
    .g-title { color: #1a0dab; font-size: 20px; margin-bottom: 2px; cursor: pointer; }
    .g-title:hover { text-decoration: underline; }
    .g-url { color: #006621; font-size: 13px; margin-bottom: 4px; }
    .g-desc { color: #4d5156; font-size: 14px; line-height: 1.5; }

    h2 { margin-top: 32px; color: #0284c7; }
    h3 { margin-top: 20px; }
  </style>
</head>
<body>

  <!-- Correct Heading Structure — One H1, multiple H2, H3 inside H2 -->
  <h1>HTML Tutorial for Beginners</h1>

  <p>This page uses all the proper SEO meta tags. Here is how it would look in Google:</p>

  <!-- Google Search Preview Simulation -->
  <div class="google-preview">
    <div style="font-size:12px;color:#70757a;margin-bottom:8px">Google Search Result Preview:</div>
    <div class="g-title">HTML Tutorial for Beginners | MERN Mastery</div>
    <div class="g-url">mernmastery.com › html › basics</div>
    <div class="g-desc">
      Learn HTML from scratch in simple English. Tags, forms, semantic HTML, and best practices. Perfect for beginners.
    </div>
  </div>

  <h2>Why HTML is Important</h2>
  <p>HTML is the foundation of the web. Every website runs on HTML.</p>

  <h2>What You Will Learn</h2>

  <h3>Basic Tags</h3>
  <p>Headings, paragraphs, links, images, and containers.</p>

  <h3>Forms and Inputs</h3>
  <p>Text fields, dropdowns, checkboxes, and submit buttons.</p>

  <h2>How Long Does it Take?</h2>
  <p>You can learn the basics of HTML in 1–2 weeks with daily practice.</p>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>GeeksforGeeks, MDN Web Docs, and W3Schools all use proper meta tags and heading
      structures — which is a big reason they appear at the top of Google results.
      In React applications, you manage meta tags using libraries like
      <strong>React Helmet</strong> or the built-in <strong>Next.js Head component</strong>,
      but the underlying HTML tags are identical to what you learn here.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Every page needs a unique <code>&lt;title&gt;</code> (50–60 characters)</li>
        <li>✅ Write a clear meta description for every page (under 160 characters)</li>
        <li>✅ Use exactly one <code>&lt;h1&gt;</code> per page</li>
        <li>✅ Keep headings in order: h1 → h2 → h3 (do not skip levels)</li>
        <li>✅ Add descriptive alt text to all images</li>
        <li>✅ Add Open Graph tags so links look good when shared</li>
        <li>✅ Make sure your page loads fast (compress images)</li>
        <li>❌ Do not stuff keywords unnaturally — Google penalizes this</li>
        <li>❌ Do not use duplicate content across multiple pages</li>
        <li>❌ Never use heading tags just to make text bigger — use CSS for that</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is the ideal length for a page title tag?',
        options: ['10–20 characters', '50–60 characters', '100–120 characters', 'No limit'],
        correctAnswer: 1,
        explanation: '50–60 characters fits perfectly in Google search results. Longer titles get cut off with "..."'
      },
      {
        question: 'How many h1 tags should a page have?',
        options: ['As many as you want', '2 or 3', 'Exactly one', 'None'],
        correctAnswer: 2,
        explanation: 'A page should have exactly one h1 tag. It tells Google the main topic of the page. Multiple h1 tags confuse search engines.'
      },
      {
        question: 'What are Open Graph meta tags used for?',
        options: [
          'Making the page load faster',
          'Controlling the preview when your link is shared on social media',
          'Improving Google ranking directly',
          'Adding security to the page'
        ],
        correctAnswer: 1,
        explanation: 'Open Graph tags (og:title, og:description, og:image) control how your link looks when shared on Facebook, WhatsApp, Twitter, and LinkedIn.'
      },
      {
        question: 'What happens if you set robots meta tag to "noindex"?',
        options: [
          'Page loads faster',
          'Google will not show this page in search results',
          'The page becomes secure',
          'Images are optimized'
        ],
        correctAnswer: 1,
        explanation: '"noindex" tells Google and other search engines not to include this page in their search results. Useful for admin pages, thank-you pages, etc.'
      }
    ]
  },

  // =========================================================
  // HTML – WEB COMPONENTS
  // =========================================================
  'html-web-components': {
    intro: `
      <p><strong>Web Components</strong> let you create your own custom HTML tags —
      like <code>&lt;my-card&gt;</code> or <code>&lt;alert-box&gt;</code> — using
      standard browser APIs with no framework needed.</p>
      <p>They are made of three technologies working together:
      <strong>Custom Elements</strong>, <strong>Shadow DOM</strong>, and
      <strong>HTML Templates</strong>. Understanding these concepts will also help you
      understand how React components work under the hood.</p>
    `,
    diagram: `
graph TD
  A["Web Components"] --> B["1. Custom Elements"]
  A --> C["2. Shadow DOM"]
  A --> D["3. HTML Templates"]
  B --> E["Define your own HTML tags"]
  B --> F["my-button, product-card, alert-box"]
  C --> G["Isolated CSS — styles do not leak out"]
  C --> H["Outside styles do not come in"]
  D --> I["Reusable HTML blueprints"]
  D --> J["Not rendered until cloned by JS"]
  A --> K["Lifecycle Methods"]
  K --> L["connectedCallback — element added to DOM"]
  K --> M["disconnectedCallback — element removed"]
  K --> N["attributeChangedCallback — attribute changed"]
`,
    diagramTitle: 'Web Components — Three Core Technologies',
    explanation: `
<h2>Why Learn Web Components?</h2>
<ul>
  <li>They are built into the browser — no library or framework required</li>
  <li>React, Vue, and Angular were all inspired by the ideas behind Web Components</li>
  <li>Understanding them makes React's component lifecycle much easier to grasp</li>
  <li>You can use Web Components in any project, even alongside React</li>
</ul>

<h2>1. Custom Elements — Create Your Own Tags</h2>
<p>You define a JavaScript class that extends <code>HTMLElement</code>,
then register it with a name that contains a hyphen (required):</p>
<pre><code>// Step 1: Define a class for your element
class MyButton extends HTMLElement {
  connectedCallback() {
    // This runs when the element is added to the page
    this.innerHTML = \`
      &lt;button style="background:#0284c7; color:white; padding:8px 16px; border:none; border-radius:6px;"&gt;
        \${this.getAttribute('label') || 'Click Me'}
      &lt;/button&gt;
    \`;
  }
}

// Step 2: Register the custom element
customElements.define('my-button', MyButton);

// Step 3: Use it in HTML like a normal tag
// &lt;my-button label="Submit"&gt;&lt;/my-button&gt;
</code></pre>

<h2>Lifecycle Callbacks — Compared to React</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Web Component</th><th style="padding:8px;border:1px solid #ddd">When it runs</th><th style="padding:8px;border:1px solid #ddd">React Equivalent</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>connectedCallback</code></td><td style="padding:8px;border:1px solid #ddd">Element added to the DOM</td><td style="padding:8px;border:1px solid #ddd"><code>useEffect(() =&gt; {}, [])</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>disconnectedCallback</code></td><td style="padding:8px;border:1px solid #ddd">Element removed from the DOM</td><td style="padding:8px;border:1px solid #ddd">useEffect cleanup function</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>attributeChangedCallback</code></td><td style="padding:8px;border:1px solid #ddd">An attribute value changes</td><td style="padding:8px;border:1px solid #ddd"><code>useEffect(() =&gt; {}, [prop])</code></td></tr>
  </tbody>
</table>

<h2>2. Shadow DOM — Isolated Styling</h2>
<p>Shadow DOM creates a separate, isolated section inside your element.
CSS inside it does not affect the rest of the page, and outside CSS does not come in.</p>
<pre><code>class MyCard extends HTMLElement {
  connectedCallback() {
    // attachShadow creates an isolated DOM inside this element
    const shadow = this.attachShadow({ mode: 'open' });

    shadow.innerHTML = \`
      &lt;style&gt;
        /* This CSS ONLY applies inside this component */
        .card { border-radius: 8px; padding: 16px; background: white; }
        h3 { color: #0284c7; }
      &lt;/style&gt;
      &lt;div class="card"&gt;
        &lt;h3&gt;\${this.getAttribute('title')}&lt;/h3&gt;
        &lt;p&gt;\${this.getAttribute('desc')}&lt;/p&gt;
      &lt;/div&gt;
    \`;
  }
}
customElements.define('my-card', MyCard);
</code></pre>

<h2>3. HTML Templates — Reusable Blueprints</h2>
<p>The <code>&lt;template&gt;</code> tag holds HTML that is parsed but not rendered.
You clone it in JavaScript whenever you need it:</p>
<pre><code>&lt;!-- This is invisible on the page --&gt;
&lt;template id="user-tpl"&gt;
  &lt;div class="user"&gt;
    &lt;strong class="name"&gt;&lt;/strong&gt;
    &lt;span class="role"&gt;&lt;/span&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script&gt;
  const template = document.getElementById('user-tpl');
  const clone = template.content.cloneNode(true); // true = deep copy
  clone.querySelector('.name').textContent = 'Sarah';
  clone.querySelector('.role').textContent = 'Frontend Developer';
  document.body.appendChild(clone);
&lt;/script&gt;
</code></pre>

<h2>Important Rule — Custom Element Names</h2>
<p>Custom element names <strong>must contain a hyphen</strong>.
This prevents conflicts with existing or future HTML tags:</p>
<ul>
  <li>✅ <code>my-button</code></li>
  <li>✅ <code>product-card</code></li>
  <li>✅ <code>app-header</code></li>
  <li>❌ <code>mybutton</code> — no hyphen, will not work</li>
  <li>❌ <code>button</code> — already an HTML tag</li>
</ul>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Web Components Demo</title>
  <style>
    body { font-family: Arial; max-width: 800px; margin: 20px auto; padding: 20px; background: #f8fafc; }
    h2 { color: #0284c7; margin-top: 30px; padding-bottom: 6px; border-bottom: 2px solid #e0f2fe; }
    .demo { background: white; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 12px 0; }
    .cards { display: flex; gap: 14px; flex-wrap: wrap; }
  </style>
</head>
<body>

  <h1>Web Components Demo</h1>

  <!-- ==== 1. Custom Alert Box ==== -->
  <h2>1. Custom &lt;alert-box&gt; Element</h2>
  <div class="demo">
    <alert-box type="success" message="Account created successfully!"></alert-box>
    <alert-box type="warning" message="Your session will expire in 5 minutes."></alert-box>
    <alert-box type="error" message="Failed to save. Please try again."></alert-box>
    <alert-box type="info" message="New version available. Refresh to update."></alert-box>
  </div>

  <!-- ==== 2. Product Cards with Shadow DOM ==== -->
  <h2>2. Custom &lt;product-card&gt; with Shadow DOM</h2>
  <div class="demo cards">
    <product-card name="HTML Course"   price="Free"  tag="Beginner"     color="#059669"></product-card>
    <product-card name="CSS Mastery"   price="$9"    tag="Intermediate" color="#0284c7"></product-card>
    <product-card name="React Pro"     price="$19"   tag="Advanced"     color="#7c3aed"></product-card>
  </div>

  <!-- ==== 3. HTML Template ==== -->
  <h2>3. HTML &lt;template&gt; Tag</h2>
  <div class="demo" id="team-section">
    <p style="color:#6b7280;font-size:13px">Team members rendered from a template:</p>
  </div>

  <!-- Template is invisible — not rendered until cloned -->
  <template id="team-member-tpl">
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #f1f5f9;">
      <div class="avatar" style="width:44px;height:44px;border-radius:50%;background:#0284c7;
           color:white;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;"></div>
      <div>
        <div class="name" style="font-weight:bold;"></div>
        <div class="role" style="font-size:13px;color:#64748b;"></div>
      </div>
    </div>
  </template>

  <script>
    // ============ 1. Alert Box ============
    class AlertBox extends HTMLElement {
      connectedCallback() {
        const type = this.getAttribute('type') || 'info';
        const message = this.getAttribute('message') || '';

        const config = {
          success: { bg: '#dcfce7', border: '#16a34a', icon: '✅', text: '#166534' },
          warning: { bg: '#fef9c3', border: '#ca8a04', icon: '⚠️', text: '#854d0e' },
          error:   { bg: '#fee2e2', border: '#dc2626', icon: '❌', text: '#991b1b' },
          info:    { bg: '#dbeafe', border: '#2563eb', icon: 'ℹ️', text: '#1e40af' }
        };
        const c = config[type] || config.info;

        this.innerHTML = \`
          <div style="
            background: \${c.bg};
            border-left: 4px solid \${c.border};
            color: \${c.text};
            padding: 10px 14px;
            border-radius: 0 6px 6px 0;
            margin: 6px 0;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 14px;
          ">
            <span>\${c.icon}</span>
            <span>\${message}</span>
          </div>
        \`;
      }
    }
    customElements.define('alert-box', AlertBox);

    // ============ 2. Product Card (with Shadow DOM) ============
    class ProductCard extends HTMLElement {
      connectedCallback() {
        const name  = this.getAttribute('name')  || 'Course';
        const price = this.getAttribute('price') || 'Free';
        const tag   = this.getAttribute('tag')   || '';
        const color = this.getAttribute('color') || '#0284c7';

        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = \`
          <style>
            .card {
              width: 180px; padding: 18px; text-align: center;
              border: 1px solid #e2e8f0; border-radius: 10px; background: white;
              transition: transform .2s, box-shadow .2s; cursor: pointer;
            }
            .card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,.1); }
            .icon { font-size: 38px; margin-bottom: 10px; }
            .tag { display: inline-block; font-size: 11px; padding: 2px 10px;
                   border-radius: 20px; background: \${color}22; color: \${color}; margin-bottom: 8px; }
            .name { font-weight: bold; font-size: 15px; color: #1e293b; margin-bottom: 8px; }
            .price { font-size: 22px; font-weight: bold; color: \${color}; }
            button {
              margin-top: 12px; width: 100%; padding: 8px; font-size: 13px;
              background: \${color}; color: white; border: none; border-radius: 6px; cursor: pointer;
            }
            button:hover { opacity: .85; }
          </style>
          <div class="card">
            <div class="icon">📚</div>
            <div class="tag">\${tag}</div>
            <div class="name">\${name}</div>
            <div class="price">\${price}</div>
            <button onclick="alert('Enrolled in: \${name}')">Enroll Now</button>
          </div>
        \`;
      }
    }
    customElements.define('product-card', ProductCard);

    // ============ 3. HTML Template ============
    const teamData = [
      { emoji: '👨‍💻', name: 'Alex Johnson',  role: 'Full Stack Developer' },
      { emoji: '👩‍💻', name: 'Sarah Williams', role: 'React Developer' },
      { emoji: '🧑‍💻', name: 'Raj Patel',      role: 'Node.js Engineer' },
    ];

    const container = document.getElementById('team-section');
    const template  = document.getElementById('team-member-tpl');

    teamData.forEach(member => {
      const clone = template.content.cloneNode(true);
      clone.querySelector('.avatar').textContent = member.emoji;
      clone.querySelector('.name').textContent   = member.name;
      clone.querySelector('.role').textContent   = member.role;
      container.appendChild(clone);
    });
  </script>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>YouTube's video player, GitHub's file viewer, and Salesforce's design system are
      all built with Web Components. The React component model was directly inspired by
      the Custom Elements API. When you write a React component with
      <code>useEffect</code>, you are doing the same thing as <code>connectedCallback</code>
      in a Web Component — just with different syntax.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Custom element names must include a hyphen: <code>my-button</code>, not <code>mybutton</code></li>
        <li>✅ Use Shadow DOM when you need style isolation</li>
        <li>✅ Clean up event listeners in <code>disconnectedCallback</code></li>
        <li>✅ Use <code>&lt;template&gt;</code> for repeating HTML structures</li>
        <li>✅ Declare <code>observedAttributes</code> if you want <code>attributeChangedCallback</code> to fire</li>
        <li>❌ For large, complex applications — use React or Vue instead</li>
        <li>❌ Do not use positive tabindex values (1, 2, 3) — they break keyboard navigation order</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Which custom element name is valid?',
        options: ['mybutton', 'MyButton', 'my-button', 'Button'],
        correctAnswer: 2,
        explanation: 'Custom element names must contain a hyphen. This prevents clashes with existing or future native HTML tags.'
      },
      {
        question: 'What is the main purpose of Shadow DOM?',
        options: [
          'Makes the page load faster',
          'Creates an isolated scope where CSS inside does not leak out and outside CSS does not come in',
          'Makes JavaScript run faster',
          'Improves SEO'
        ],
        correctAnswer: 1,
        explanation: 'Shadow DOM creates a completely isolated DOM subtree. Styles inside stay inside, and outside styles do not affect it. This is how truly encapsulated components work.'
      },
      {
        question: 'When does connectedCallback run?',
        options: [
          'When the page first loads',
          'When the custom element is added to the DOM',
          'When an attribute changes',
          'When the element is removed'
        ],
        correctAnswer: 1,
        explanation: 'connectedCallback fires when your custom element is inserted into the DOM. It is the equivalent of React\'s useEffect with an empty dependency array.'
      },
      {
        question: 'What happens to content inside a <template> tag?',
        options: [
          'It is displayed on the page immediately',
          'It is parsed by the browser but not rendered until cloned by JavaScript',
          'It is hidden with CSS display:none',
          'It is executed as JavaScript'
        ],
        correctAnswer: 1,
        explanation: '<template> content is parsed (so it is valid HTML) but never rendered. You use JavaScript\'s cloneNode() to copy it and append it to the DOM whenever needed.'
      }
    ]
  },

  // =========================================================
  // CSS – BASICS
  // =========================================================
  'css-basics': {
    intro: `
      <p><strong>CSS (Cascading Style Sheets)</strong> is the language used to style HTML.
      While HTML gives your page structure, CSS makes it look good — controlling
      colors, fonts, spacing, sizing, and layout.</p>
      <p>Think of HTML as the skeleton and CSS as the skin and clothes.
      Without CSS, every website would look like a plain black-and-white text document.</p>
    `,
    diagram: `
graph TD
  A["CSS Rule"] --> B["Selector — which element to style"]
  A --> C["Property — what to change"]
  A --> D["Value — what to change it to"]
  B --> E["h1, .card, #header, a:hover"]
  C --> F["color, font-size, margin, background"]
  D --> G["red, 16px, 20px, #0284c7"]
  A --> H["Declaration Block { }"]
  H --> I["Multiple property:value pairs"]
`,
    diagramTitle: 'Anatomy of a CSS Rule',
    explanation: `
<h2>What is CSS?</h2>
<p>CSS stands for <strong>Cascading Style Sheets</strong>.</p>
<ul>
  <li><strong>Cascading</strong> — multiple styles can apply to the same element; rules about which one wins</li>
  <li><strong>Style</strong> — appearance: colors, fonts, layout</li>
  <li><strong>Sheets</strong> — stored in separate <code>.css</code> files</li>
</ul>

<h2>CSS Syntax — How to Write a Rule</h2>
<pre><code>selector {
  property: value;
  property: value;
}</code></pre>
<p>Example:</p>
<pre><code>h1 {
  color: #0284c7;
  font-size: 32px;
  font-weight: bold;
}</code></pre>

<h2>Three Ways to Add CSS</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Method</th><th style="padding:8px;border:1px solid #ddd">How</th><th style="padding:8px;border:1px solid #ddd">When to use</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><strong>Inline</strong></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;p style="color:red"&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Quick testing only — hard to maintain</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>Internal</strong></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;style&gt;</code> tag inside <code>&lt;head&gt;</code></td><td style="padding:8px;border:1px solid #ddd">Single-page demos</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><strong>External ✅</strong></td><td style="padding:8px;border:1px solid #ddd"><code>&lt;link rel="stylesheet" href="style.css"&gt;</code></td><td style="padding:8px;border:1px solid #ddd">All real projects — best practice</td></tr>
  </tbody>
</table>

<h2>The Most Common CSS Properties</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Property</th><th style="padding:8px;border:1px solid #ddd">What it controls</th><th style="padding:8px;border:1px solid #ddd">Example</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>color</code></td><td style="padding:8px;border:1px solid #ddd">Text color</td><td style="padding:8px;border:1px solid #ddd"><code>color: #1e293b;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>background-color</code></td><td style="padding:8px;border:1px solid #ddd">Background fill</td><td style="padding:8px;border:1px solid #ddd"><code>background-color: #f0f9ff;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>font-size</code></td><td style="padding:8px;border:1px solid #ddd">Text size</td><td style="padding:8px;border:1px solid #ddd"><code>font-size: 16px;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>font-family</code></td><td style="padding:8px;border:1px solid #ddd">Typeface</td><td style="padding:8px;border:1px solid #ddd"><code>font-family: Arial, sans-serif;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>font-weight</code></td><td style="padding:8px;border:1px solid #ddd">Bold / normal</td><td style="padding:8px;border:1px solid #ddd"><code>font-weight: bold;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>margin</code></td><td style="padding:8px;border:1px solid #ddd">Space outside the element</td><td style="padding:8px;border:1px solid #ddd"><code>margin: 20px;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>padding</code></td><td style="padding:8px;border:1px solid #ddd">Space inside the element</td><td style="padding:8px;border:1px solid #ddd"><code>padding: 12px 24px;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>border</code></td><td style="padding:8px;border:1px solid #ddd">Element border</td><td style="padding:8px;border:1px solid #ddd"><code>border: 1px solid #ccc;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>border-radius</code></td><td style="padding:8px;border:1px solid #ddd">Rounded corners</td><td style="padding:8px;border:1px solid #ddd"><code>border-radius: 8px;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>width / height</code></td><td style="padding:8px;border:1px solid #ddd">Element size</td><td style="padding:8px;border:1px solid #ddd"><code>width: 300px;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>display</code></td><td style="padding:8px;border:1px solid #ddd">How element is shown</td><td style="padding:8px;border:1px solid #ddd"><code>display: flex;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>text-align</code></td><td style="padding:8px;border:1px solid #ddd">Horizontal text alignment</td><td style="padding:8px;border:1px solid #ddd"><code>text-align: center;</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>opacity</code></td><td style="padding:8px;border:1px solid #ddd">Transparency (0–1)</td><td style="padding:8px;border:1px solid #ddd"><code>opacity: 0.5;</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>cursor</code></td><td style="padding:8px;border:1px solid #ddd">Mouse cursor style</td><td style="padding:8px;border:1px solid #ddd"><code>cursor: pointer;</code></td></tr>
  </tbody>
</table>

<h2>CSS Colors — 4 Ways to Write Them</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#7c3aed;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Format</th><th style="padding:8px;border:1px solid #ddd">Example</th><th style="padding:8px;border:1px solid #ddd">Notes</th></tr>
  </thead>
  <tbody>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">Named</td><td style="padding:8px;border:1px solid #ddd"><code>color: red;</code></td><td style="padding:8px;border:1px solid #ddd">Limited — only ~140 names</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">HEX</td><td style="padding:8px;border:1px solid #ddd"><code>color: #0284c7;</code></td><td style="padding:8px;border:1px solid #ddd">Most common in web dev</td></tr>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">RGB</td><td style="padding:8px;border:1px solid #ddd"><code>color: rgb(2, 132, 199);</code></td><td style="padding:8px;border:1px solid #ddd">Red, Green, Blue (0–255)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">HSL</td><td style="padding:8px;border:1px solid #ddd"><code>color: hsl(199, 98%, 39%);</code></td><td style="padding:8px;border:1px solid #ddd">Hue, Saturation, Lightness</td></tr>
  </tbody>
</table>

<h2>CSS Units — px, %, em, rem</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Unit</th><th style="padding:8px;border:1px solid #ddd">What it means</th><th style="padding:8px;border:1px solid #ddd">Use case</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>px</code></td><td style="padding:8px;border:1px solid #ddd">Pixels — fixed size</td><td style="padding:8px;border:1px solid #ddd">Borders, shadows, small details</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>%</code></td><td style="padding:8px;border:1px solid #ddd">Percentage of parent element</td><td style="padding:8px;border:1px solid #ddd">Fluid widths</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>em</code></td><td style="padding:8px;border:1px solid #ddd">Relative to parent font-size</td><td style="padding:8px;border:1px solid #ddd">Spacing relative to text</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>rem</code></td><td style="padding:8px;border:1px solid #ddd">Relative to root (html) font-size</td><td style="padding:8px;border:1px solid #ddd">Font sizes — predictable scaling</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>vw / vh</code></td><td style="padding:8px;border:1px solid #ddd">% of viewport width / height</td><td style="padding:8px;border:1px solid #ddd">Full-screen sections</td></tr>
  </tbody>
</table>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CSS Basics Demo</title>
  <style>
    /* ===== Reset & Base ===== */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      background-color: #f8fafc;
      color: #1e293b;
      padding: 30px;
      line-height: 1.6;
    }

    /* ===== Headings ===== */
    h1 {
      color: #0284c7;
      font-size: 32px;
      font-weight: bold;
      margin-bottom: 8px;
    }

    h2 {
      color: #374151;
      font-size: 20px;
      margin-top: 28px;
      margin-bottom: 12px;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 6px;
    }

    /* ===== Paragraph ===== */
    p {
      font-size: 16px;
      color: #4b5563;
      margin-bottom: 14px;
    }

    /* ===== Links ===== */
    a {
      color: #0284c7;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
      color: #0369a1;
    }

    /* ===== Buttons ===== */
    .btn {
      display: inline-block;
      padding: 10px 22px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: bold;
      cursor: pointer;
      border: none;
      margin-right: 10px;
      margin-top: 8px;
    }
    .btn-primary   { background-color: #0284c7; color: white; }
    .btn-success   { background-color: #059669; color: white; }
    .btn-outline   { background-color: transparent; color: #0284c7; border: 2px solid #0284c7; }
    .btn:hover     { opacity: 0.85; cursor: pointer; }

    /* ===== Card Component ===== */
    .card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 20px;
      margin: 16px 0;
      width: 280px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    }
    .card-title {
      font-size: 18px;
      font-weight: bold;
      color: #1e293b;
      margin-bottom: 8px;
    }
    .card-text {
      font-size: 14px;
      color: #64748b;
    }

    /* ===== Color Palette Boxes ===== */
    .color-row {
      display: flex;
      gap: 10px;
      margin: 12px 0;
      flex-wrap: wrap;
    }
    .color-box {
      width: 80px;
      height: 60px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: bold;
      color: white;
      text-shadow: 0 1px 2px rgba(0,0,0,0.3);
    }

    /* ===== Text Utilities ===== */
    .text-bold   { font-weight: bold; }
    .text-italic { font-style: italic; }
    .text-center { text-align: center; }
    .text-blue   { color: #0284c7; }
    .text-green  { color: #059669; }
    .highlight   { background: #fef9c3; padding: 2px 6px; border-radius: 3px; }
  </style>
</head>
<body>

  <h1>CSS Basics Demo</h1>
  <p>This page demonstrates the most important CSS properties.</p>

  <!-- Buttons -->
  <h2>Buttons</h2>
  <button class="btn btn-primary">Primary Button</button>
  <button class="btn btn-success">Success Button</button>
  <button class="btn btn-outline">Outline Button</button>

  <!-- Colors -->
  <h2>CSS Colors</h2>
  <div class="color-row">
    <div class="color-box" style="background:#0284c7">HEX</div>
    <div class="color-box" style="background:rgb(5,150,105)">RGB</div>
    <div class="color-box" style="background:hsl(262,80%,50%)">HSL</div>
    <div class="color-box" style="background:tomato">Named</div>
    <div class="color-box" style="background:rgba(2,132,199,0.4);color:#0c4a6e">RGBA</div>
  </div>

  <!-- Typography -->
  <h2>Typography</h2>
  <p class="text-bold">This text is bold.</p>
  <p class="text-italic">This text is italic.</p>
  <p><span class="highlight">This text is highlighted.</span></p>
  <p class="text-blue">This text is blue using a CSS class.</p>
  <p class="text-green">This text is green using a CSS class.</p>

  <!-- Card -->
  <h2>Card Component</h2>
  <div class="card">
    <div class="card-title">CSS is Awesome</div>
    <p class="card-text">
      With just a few lines of CSS, plain HTML becomes a beautiful, styled component.
    </p>
    <a href="#" class="text-blue">Read more →</a>
  </div>

  <!-- Units -->
  <h2>CSS Units</h2>
  <div style="background:white;padding:16px;border-radius:8px;border:1px solid #e2e8f0">
    <p style="font-size:16px">font-size: 16px (pixels — fixed)</p>
    <p style="font-size:1.5rem">font-size: 1.5rem (relative to root)</p>
    <p style="font-size:1.2em">font-size: 1.2em (relative to parent)</p>
    <div style="width:50%;background:#e0f2fe;padding:8px;border-radius:4px;font-size:13px">
      width: 50% (half of parent)
    </div>
  </div>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Every website you see is styled with CSS. Tailwind CSS (which this very platform uses)
      is just a collection of pre-written CSS utility classes. When you write Tailwind like
      <code>text-blue-600 font-bold p-4</code>, it generates CSS like
      <code>color: #2563eb; font-weight: 700; padding: 1rem</code> under the hood.
      Understanding CSS fundamentals makes you far better at using any framework.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use an external <code>.css</code> file — not inline styles</li>
        <li>✅ Add <code>box-sizing: border-box</code> to all elements — saves many headaches</li>
        <li>✅ Use classes for reusable styles, not IDs</li>
        <li>✅ Use <code>rem</code> for font sizes — scales better across devices</li>
        <li>✅ Keep related styles grouped together with comments</li>
        <li>❌ Avoid using <code>!important</code> — it causes hard-to-fix problems later</li>
        <li>❌ Do not repeat the same styles — create a reusable class instead</li>
        <li>❌ Do not use pixel font sizes everywhere — combine px with rem</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does CSS stand for?',
        options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style System', 'Colorful Style Sheets'],
        correctAnswer: 0,
        explanation: 'CSS stands for Cascading Style Sheets. The "cascading" refers to the rules that decide which styles win when multiple rules apply to the same element.'
      },
      {
        question: 'Which is the best way to add CSS to a real project?',
        options: ['Inline styles on every element', 'A <style> tag in <head>', 'A separate .css file linked with <link>', 'JavaScript style object'],
        correctAnswer: 2,
        explanation: 'An external .css file is best because it keeps styling separate from HTML, is reusable across multiple pages, and is easier to maintain.'
      },
      {
        question: 'What CSS unit is relative to the root (html) font size?',
        options: ['px', 'em', 'rem', '%'],
        correctAnswer: 2,
        explanation: 'rem (root em) is relative to the font-size set on the <html> element. This makes it very predictable — 1rem is always the same size regardless of nesting.'
      },
      {
        question: 'Which property adds space INSIDE an element (between content and border)?',
        options: ['margin', 'padding', 'spacing', 'gap'],
        correctAnswer: 1,
        explanation: 'padding adds space inside the element, between its content and its border. margin adds space outside the element.'
      },
      {
        question: 'What does the * selector in CSS select?',
        options: ['Only divs', 'Only headings', 'Every single element on the page', 'Only text elements'],
        correctAnswer: 2,
        explanation: 'The * (universal selector) selects every element on the page. It is commonly used in a CSS reset: * { margin: 0; padding: 0; box-sizing: border-box; }'
      }
    ]
  },


  // =========================================================
  // TAILWIND – SETUP & BASICS
  // =========================================================
  'tailwind-setup': {
    intro: `
      <p><strong>Tailwind CSS</strong> is a utility-first CSS framework. Instead of writing
      custom CSS classes, you style elements by applying small, single-purpose utility classes
      directly in your HTML.</p>
      <p>For example, instead of writing <code>.my-button { background: blue; padding: 8px 16px; }</code>,
      you just write <code>class="bg-blue-500 px-4 py-2"</code> directly on the element.</p>
    `,
    diagram: `
graph TD
  A["Tailwind CSS"] --> B["Utility-First Approach"]
  A --> C["No Custom CSS Needed"]
  A --> D["Install via npm or CDN"]
  B --> E["bg-blue-500 = background-color: #3b82f6"]
  B --> F["px-4 = padding-left/right: 1rem"]
  B --> G["text-xl = font-size: 1.25rem"]
  D --> H["npm install tailwindcss"]
  D --> I["npx tailwindcss init"]
  D --> J["CDN for quick demos"]
`,
    diagramTitle: 'How Tailwind CSS Works',
    explanation: `
<h2>Traditional CSS vs Tailwind</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Traditional CSS</th><th style="padding:8px;border:1px solid #ddd">Tailwind CSS</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Write a class name, then go to CSS file and write styles</td><td style="padding:8px;border:1px solid #ddd">Apply utility classes directly in HTML — no switching files</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">CSS grows bigger over time</td><td style="padding:8px;border:1px solid #ddd">Final CSS is tiny — only used classes are included</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Class names need to be invented (<code>.card-header-blue</code>)</td><td style="padding:8px;border:1px solid #ddd">No naming — just describe the style (<code>bg-blue-600 font-bold</code>)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Risk of breaking other styles when editing</td><td style="padding:8px;border:1px solid #ddd">Each class does one thing — safe to add/remove</td></tr>
  </tbody>
</table>

<h2>Installation — 3 Ways</h2>

<h3>Method 1: CDN (for quick demos — NOT for production)</h3>
<pre><code>&lt;!-- Add this to your HTML head --&gt;
&lt;script src="https://cdn.tailwindcss.com"&gt;&lt;/script&gt;
</code></pre>

<h3>Method 2: npm (for real projects)</h3>
<pre><code># Step 1: Install
npm install -D tailwindcss postcss autoprefixer

# Step 2: Create config file
npx tailwindcss init -p

# Step 3: Configure content paths in tailwind.config.js
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
}

# Step 4: Add to your main CSS file
@tailwind base;
@tailwind components;
@tailwind utilities;

# Step 5: Run the build watcher
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
</code></pre>

<h3>Method 3: Vite + React (most common for MERN)</h3>
<pre><code># Create React app with Vite
npm create vite@latest my-app -- --template react
cd my-app

# Install Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# tailwind.config.js — set content paths
content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]

# src/index.css — add directives
@tailwind base;
@tailwind components;
@tailwind utilities;

# Done! Start dev server
npm run dev
</code></pre>

<h2>How Tailwind Class Names Work</h2>
<p>Most Tailwind classes follow a pattern: <code>property-value</code></p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Tailwind Class</th><th style="padding:8px;border:1px solid #ddd">CSS it generates</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>bg-blue-500</code></td><td style="padding:8px;border:1px solid #ddd"><code>background-color: #3b82f6</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>text-white</code></td><td style="padding:8px;border:1px solid #ddd"><code>color: #ffffff</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>px-4</code></td><td style="padding:8px;border:1px solid #ddd"><code>padding-left: 1rem; padding-right: 1rem</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>py-2</code></td><td style="padding:8px;border:1px solid #ddd"><code>padding-top: 0.5rem; padding-bottom: 0.5rem</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>rounded-lg</code></td><td style="padding:8px;border:1px solid #ddd"><code>border-radius: 0.5rem</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>font-bold</code></td><td style="padding:8px;border:1px solid #ddd"><code>font-weight: 700</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>text-xl</code></td><td style="padding:8px;border:1px solid #ddd"><code>font-size: 1.25rem; line-height: 1.75rem</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>flex</code></td><td style="padding:8px;border:1px solid #ddd"><code>display: flex</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>gap-4</code></td><td style="padding:8px;border:1px solid #ddd"><code>gap: 1rem</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>shadow-md</code></td><td style="padding:8px;border:1px solid #ddd"><code>box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1)...</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>w-full</code></td><td style="padding:8px;border:1px solid #ddd"><code>width: 100%</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>max-w-lg</code></td><td style="padding:8px;border:1px solid #ddd"><code>max-width: 32rem</code></td></tr>
  </tbody>
</table>

<h2>Tailwind's Spacing Scale</h2>
<p>Tailwind uses a consistent spacing scale where each number = 0.25rem (4px):</p>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#7c3aed;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Number</th><th style="padding:8px;border:1px solid #ddd">rem</th><th style="padding:8px;border:1px solid #ddd">px</th></tr>
  </thead>
  <tbody>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">1</td><td style="padding:8px;border:1px solid #ddd">0.25rem</td><td style="padding:8px;border:1px solid #ddd">4px</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">2</td><td style="padding:8px;border:1px solid #ddd">0.5rem</td><td style="padding:8px;border:1px solid #ddd">8px</td></tr>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">4</td><td style="padding:8px;border:1px solid #ddd">1rem</td><td style="padding:8px;border:1px solid #ddd">16px</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">6</td><td style="padding:8px;border:1px solid #ddd">1.5rem</td><td style="padding:8px;border:1px solid #ddd">24px</td></tr>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">8</td><td style="padding:8px;border:1px solid #ddd">2rem</td><td style="padding:8px;border:1px solid #ddd">32px</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">12</td><td style="padding:8px;border:1px solid #ddd">3rem</td><td style="padding:8px;border:1px solid #ddd">48px</td></tr>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">16</td><td style="padding:8px;border:1px solid #ddd">4rem</td><td style="padding:8px;border:1px solid #ddd">64px</td></tr>
  </tbody>
</table>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tailwind CSS Basics</title>
  <!-- CDN for demo — use npm for real projects -->
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-50 font-sans p-8">

  <h1 class="text-3xl font-bold text-blue-600 mb-2">
    Tailwind CSS Basics
  </h1>
  <p class="text-gray-500 mb-8">
    Every style here uses Tailwind utility classes — no custom CSS written.
  </p>

  <!-- Buttons -->
  <div class="mb-8">
    <h2 class="text-xl font-semibold text-gray-700 mb-3">Buttons</h2>
    <div class="flex flex-wrap gap-3">
      <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors">
        Primary
      </button>
      <button class="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors">
        Success
      </button>
      <button class="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-5 py-2 rounded-lg transition-colors">
        Outline
      </button>
      <button class="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-5 py-2 rounded-lg transition-colors">
        Secondary
      </button>
    </div>
  </div>

  <!-- Cards -->
  <div class="mb-8">
    <h2 class="text-xl font-semibold text-gray-700 mb-3">Cards</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">📄</div>
        <h3 class="font-bold text-gray-800 mb-1">HTML</h3>
        <p class="text-sm text-gray-500">Foundation of every webpage</p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">🎨</div>
        <h3 class="font-bold text-gray-800 mb-1">CSS</h3>
        <p class="text-sm text-gray-500">Styling and layout</p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">💨</div>
        <h3 class="font-bold text-gray-800 mb-1">Tailwind</h3>
        <p class="text-sm text-gray-500">Utility-first CSS framework</p>
      </div>
    </div>
  </div>

  <!-- Alert boxes -->
  <div class="mb-8">
    <h2 class="text-xl font-semibold text-gray-700 mb-3">Alerts</h2>
    <div class="space-y-3">
      <div class="bg-green-50 border-l-4 border-green-500 text-green-800 px-4 py-3 rounded-r-lg">
        ✅ Success! Your account was created.
      </div>
      <div class="bg-yellow-50 border-l-4 border-yellow-500 text-yellow-800 px-4 py-3 rounded-r-lg">
        ⚠️ Warning: Your session expires in 5 minutes.
      </div>
      <div class="bg-red-50 border-l-4 border-red-500 text-red-800 px-4 py-3 rounded-r-lg">
        ❌ Error: Something went wrong. Please try again.
      </div>
      <div class="bg-blue-50 border-l-4 border-blue-500 text-blue-800 px-4 py-3 rounded-r-lg">
        ℹ️ Info: New version available. Refresh to update.
      </div>
    </div>
  </div>

  <!-- Badge / Pills -->
  <div class="mb-8">
    <h2 class="text-xl font-semibold text-gray-700 mb-3">Badges</h2>
    <div class="flex flex-wrap gap-2">
      <span class="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">Beginner</span>
      <span class="bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full">Intermediate</span>
      <span class="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">Advanced</span>
      <span class="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">✓ Completed</span>
      <span class="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">New</span>
    </div>
  </div>

  <!-- Simple form -->
  <div class="mb-8 max-w-md">
    <h2 class="text-xl font-semibold text-gray-700 mb-3">Form</h2>
    <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <div class="mb-4">
        <label class="block text-sm font-semibold text-gray-700 mb-1">Email</label>
        <input type="email"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="you@example.com">
      </div>
      <div class="mb-5">
        <label class="block text-sm font-semibold text-gray-700 mb-1">Password</label>
        <input type="password"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="••••••••">
      </div>
      <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors">
        Sign In
      </button>
    </div>
  </div>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Tailwind is used by companies like GitHub, Shopify, and thousands of startups.
      This very platform (MERN Mastery) is built with Tailwind + React.
      Nearly every new React project in 2024 uses Tailwind — it makes you 2–3x faster
      because you never leave your component file to write CSS.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Install via npm for real projects — use CDN only for quick prototypes</li>
        <li>✅ Set up the <code>content</code> array in tailwind.config.js — otherwise classes won't be included in the build</li>
        <li>✅ Use the official Tailwind CSS IntelliSense VS Code extension for autocomplete</li>
        <li>✅ Understand the spacing scale — p-4 = 16px, not 4px</li>
        <li>✅ Group related classes together when reading: layout → spacing → typography → colors</li>
        <li>❌ Don't mix Tailwind with lots of custom CSS — pick one approach per project</li>
        <li>❌ Don't use arbitrary values like <code>w-[347px]</code> for everything — use the scale</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does "utility-first" mean in Tailwind CSS?',
        options: [
          'Tailwind is faster than other frameworks',
          'You style elements using small single-purpose classes directly in HTML',
          'You write CSS utilities in a separate file',
          'Tailwind works only with JavaScript'
        ],
        correctAnswer: 1,
        explanation: 'Utility-first means styling by composing small, single-purpose classes (like bg-blue-500, px-4, rounded) directly on HTML elements instead of writing custom CSS classes.'
      },
      {
        question: 'In Tailwind, what size in pixels does p-4 equal?',
        options: ['4px', '8px', '16px', '24px'],
        correctAnswer: 2,
        explanation: 'Tailwind\'s spacing scale: each unit = 0.25rem = 4px. So p-4 = 4 × 4px = 16px padding on all sides.'
      },
      {
        question: 'Which file do you edit to tell Tailwind which files to scan for classes?',
        options: ['package.json', 'tailwind.config.js — the content array', 'index.css', 'vite.config.js'],
        correctAnswer: 1,
        explanation: 'The content array in tailwind.config.js tells Tailwind which files to scan. Only classes found in those files are included in the final CSS bundle.'
      },
      {
        question: 'What CSS does the class "rounded-lg" generate?',
        options: [
          'border-radius: 2px',
          'border-radius: 4px',
          'border-radius: 0.5rem',
          'border-radius: 50%'
        ],
        correctAnswer: 2,
        explanation: 'rounded-lg generates border-radius: 0.5rem (8px). The scale goes: rounded-sm (2px) → rounded (4px) → rounded-md (6px) → rounded-lg (8px) → rounded-xl (12px) → rounded-full (9999px).'
      }
    ]
  },



  // =========================================================
  // TAILWIND – CORE UTILITIES
  // =========================================================
  'tailwind-utilities': {
    intro: `
      <p>Tailwind gives you hundreds of utility classes covering every CSS property.
      In this lesson you will learn the most important ones — layout, spacing,
      typography, colors, sizing, borders, and effects — with real examples of each.</p>
    `,
    diagram: `
graph TD
  A["Tailwind Core Utilities"] --> B["Layout — flex, grid, block"]
  A --> C["Spacing — p, m, gap"]
  A --> D["Typography — text, font, leading"]
  A --> E["Colors — bg, text, border color"]
  A --> F["Sizing — w, h, max-w, min-h"]
  A --> G["Borders — border, rounded, ring"]
  A --> H["Effects — shadow, opacity, transition"]
  A --> I["State Modifiers — hover, focus, active"]
`,
    diagramTitle: 'Tailwind Utility Categories',
    explanation: `
<h2>1. Layout Utilities</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Class</th><th style="padding:8px;border:1px solid #ddd">CSS</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>flex</code></td><td style="padding:8px;border:1px solid #ddd"><code>display: flex</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>grid</code></td><td style="padding:8px;border:1px solid #ddd"><code>display: grid</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>block</code></td><td style="padding:8px;border:1px solid #ddd"><code>display: block</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>hidden</code></td><td style="padding:8px;border:1px solid #ddd"><code>display: none</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>flex-row</code></td><td style="padding:8px;border:1px solid #ddd"><code>flex-direction: row</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>flex-col</code></td><td style="padding:8px;border:1px solid #ddd"><code>flex-direction: column</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>items-center</code></td><td style="padding:8px;border:1px solid #ddd"><code>align-items: center</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>justify-between</code></td><td style="padding:8px;border:1px solid #ddd"><code>justify-content: space-between</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>justify-center</code></td><td style="padding:8px;border:1px solid #ddd"><code>justify-content: center</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>flex-wrap</code></td><td style="padding:8px;border:1px solid #ddd"><code>flex-wrap: wrap</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>flex-1</code></td><td style="padding:8px;border:1px solid #ddd"><code>flex: 1 1 0%</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>grid-cols-3</code></td><td style="padding:8px;border:1px solid #ddd"><code>grid-template-columns: repeat(3, minmax(0, 1fr))</code></td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>gap-4</code></td><td style="padding:8px;border:1px solid #ddd"><code>gap: 1rem</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>col-span-2</code></td><td style="padding:8px;border:1px solid #ddd"><code>grid-column: span 2 / span 2</code></td></tr>
  </tbody>
</table>

<h2>2. Spacing — Padding and Margin</h2>
<pre><code>p-4     → padding: 1rem (all sides)
px-4    → padding-left + padding-right: 1rem
py-2    → padding-top + padding-bottom: 0.5rem
pt-6    → padding-top: 1.5rem
pr-3    → padding-right: 0.75rem
pb-8    → padding-bottom: 2rem
pl-2    → padding-left: 0.5rem

m-4     → margin: 1rem
mx-auto → margin-left: auto; margin-right: auto (centers block elements)
mt-8    → margin-top: 2rem
mb-4    → margin-bottom: 1rem
space-y-4  → gap between children vertically: 1rem
space-x-3  → gap between children horizontally: 0.75rem
</code></pre>

<h2>3. Typography</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Class</th><th style="padding:8px;border:1px solid #ddd">CSS</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>text-xs</code></td><td style="padding:8px;border:1px solid #ddd">font-size: 0.75rem (12px)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>text-sm</code></td><td style="padding:8px;border:1px solid #ddd">font-size: 0.875rem (14px)</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>text-base</code></td><td style="padding:8px;border:1px solid #ddd">font-size: 1rem (16px)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>text-lg</code></td><td style="padding:8px;border:1px solid #ddd">font-size: 1.125rem (18px)</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>text-xl</code></td><td style="padding:8px;border:1px solid #ddd">font-size: 1.25rem (20px)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>text-2xl</code></td><td style="padding:8px;border:1px solid #ddd">font-size: 1.5rem (24px)</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>text-4xl</code></td><td style="padding:8px;border:1px solid #ddd">font-size: 2.25rem (36px)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>font-normal</code></td><td style="padding:8px;border:1px solid #ddd">font-weight: 400</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>font-semibold</code></td><td style="padding:8px;border:1px solid #ddd">font-weight: 600</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>font-bold</code></td><td style="padding:8px;border:1px solid #ddd">font-weight: 700</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>leading-tight</code></td><td style="padding:8px;border:1px solid #ddd">line-height: 1.25</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>leading-relaxed</code></td><td style="padding:8px;border:1px solid #ddd">line-height: 1.625</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>tracking-wide</code></td><td style="padding:8px;border:1px solid #ddd">letter-spacing: 0.025em</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>text-center</code></td><td style="padding:8px;border:1px solid #ddd">text-align: center</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>uppercase</code></td><td style="padding:8px;border:1px solid #ddd">text-transform: uppercase</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>truncate</code></td><td style="padding:8px;border:1px solid #ddd">overflow: hidden; text-overflow: ellipsis; white-space: nowrap</td></tr>
  </tbody>
</table>

<h2>4. State Modifiers</h2>
<p>Tailwind handles CSS pseudo-classes with a <code>modifier:</code> prefix:</p>
<pre><code>hover:bg-blue-700    → applied on hover
focus:ring-2         → applied on focus
active:scale-95      → applied on click
disabled:opacity-50  → applied when disabled
group-hover:text-white → applied when parent has class "group" and is hovered
</code></pre>

<h2>5. Effects — Shadow, Opacity, Transition</h2>
<pre><code>shadow-sm   → small box shadow
shadow-md   → medium shadow
shadow-lg   → large shadow
shadow-xl   → extra large shadow
shadow-none → removes shadow

opacity-0    → opacity: 0 (invisible)
opacity-50   → opacity: 0.5
opacity-100  → opacity: 1 (fully visible)

transition           → transition all 150ms ease
transition-colors    → transition color/bg/border only
transition-transform → transition transform only
duration-200         → 200ms
duration-300         → 300ms
ease-in-out          → ease-in-out timing
</code></pre>

<h2>6. Sizing</h2>
<pre><code>w-full   → width: 100%
w-1/2    → width: 50%
w-1/3    → width: 33.333%
w-64     → width: 16rem (256px)
w-screen → width: 100vw
h-full   → height: 100%
h-screen → height: 100vh
h-16     → height: 4rem (64px)
min-h-screen → min-height: 100vh
max-w-xl     → max-width: 36rem
max-w-screen-lg → max-width: 1024px
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tailwind Core Utilities</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 p-6 font-sans">

  <h1 class="text-3xl font-bold text-slate-800 mb-1">Tailwind Core Utilities</h1>
  <p class="text-slate-500 mb-8 text-sm">Live demo of the most important utility classes</p>

  <!-- LAYOUT: Flexbox -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-4">
      Flex Layout
    </h2>
    <!-- flex justify-between items-center -->
    <div class="flex justify-between items-center bg-white border border-slate-200 rounded-xl p-4 mb-3">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">A</div>
        <div>
          <p class="font-semibold text-slate-800 text-sm">Alex Johnson</p>
          <p class="text-xs text-slate-400">Full Stack Developer</p>
        </div>
      </div>
      <button class="text-xs bg-blue-50 text-blue-600 font-semibold px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
        Follow
      </button>
    </div>
    <!-- flex-col -->
    <div class="flex gap-3">
      <div class="flex-1 bg-blue-500 text-white text-center py-3 rounded-lg text-sm font-semibold">flex-1</div>
      <div class="flex-1 bg-blue-400 text-white text-center py-3 rounded-lg text-sm font-semibold">flex-1</div>
      <div class="flex-[2] bg-blue-600 text-white text-center py-3 rounded-lg text-sm font-semibold">flex-2 (wider)</div>
    </div>
  </section>

  <!-- LAYOUT: Grid -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-4">Grid Layout</h2>
    <div class="grid grid-cols-4 gap-3">
      <div class="col-span-4 bg-slate-800 text-white text-center py-3 rounded-lg text-sm font-semibold">col-span-4 (full width)</div>
      <div class="col-span-1 bg-slate-200 text-slate-700 text-center py-3 rounded-lg text-sm">1</div>
      <div class="col-span-2 bg-blue-100 text-blue-700 text-center py-3 rounded-lg text-sm font-semibold">col-span-2</div>
      <div class="col-span-1 bg-slate-200 text-slate-700 text-center py-3 rounded-lg text-sm">1</div>
    </div>
  </section>

  <!-- TYPOGRAPHY -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-4">Typography Scale</h2>
    <div class="space-y-2 bg-white border border-slate-200 rounded-xl p-5">
      <p class="text-4xl font-bold text-slate-900">text-4xl font-bold</p>
      <p class="text-2xl font-semibold text-slate-800">text-2xl font-semibold</p>
      <p class="text-xl font-semibold text-slate-700">text-xl font-semibold</p>
      <p class="text-base text-slate-600 leading-relaxed">text-base leading-relaxed — normal body text with comfortable line height for reading longer paragraphs.</p>
      <p class="text-sm text-slate-500">text-sm text-slate-500 — secondary text</p>
      <p class="text-xs text-slate-400 uppercase tracking-widest font-semibold">text-xs uppercase tracking-widest — label style</p>
      <p class="text-sm text-slate-700 truncate max-w-xs">truncate — this is a very long text that gets cut off with an ellipsis when it overflows the container</p>
    </div>
  </section>

  <!-- COLORS -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-4">Color Palette</h2>
    <div class="grid grid-cols-5 gap-2">
      <div class="bg-blue-50  text-blue-900 text-center py-2 rounded text-xs">50</div>
      <div class="bg-blue-200 text-blue-900 text-center py-2 rounded text-xs">200</div>
      <div class="bg-blue-500 text-white     text-center py-2 rounded text-xs">500</div>
      <div class="bg-blue-700 text-white     text-center py-2 rounded text-xs">700</div>
      <div class="bg-blue-900 text-white     text-center py-2 rounded text-xs">900</div>
      <div class="bg-green-50  text-green-900 text-center py-2 rounded text-xs">50</div>
      <div class="bg-green-200 text-green-900 text-center py-2 rounded text-xs">200</div>
      <div class="bg-green-500 text-white      text-center py-2 rounded text-xs">500</div>
      <div class="bg-green-700 text-white      text-center py-2 rounded text-xs">700</div>
      <div class="bg-green-900 text-white      text-center py-2 rounded text-xs">900</div>
    </div>
  </section>

  <!-- HOVER & FOCUS STATE -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-4">State Modifiers</h2>
    <div class="flex flex-wrap gap-3">
      <button class="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-150">
        hover + active
      </button>
      <input
        class="border border-slate-300 px-3 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        placeholder="focus:ring-2 focus:ring-blue-500">
      <button class="bg-slate-200 text-slate-400 px-4 py-2 rounded-lg text-sm cursor-not-allowed" disabled>
        disabled:opacity-50
      </button>
    </div>
  </section>

  <!-- SHADOWS & EFFECTS -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-4">Shadows</h2>
    <div class="flex gap-4 flex-wrap">
      <div class="bg-white shadow-sm    p-4 rounded-lg text-xs text-center text-slate-600 w-20">shadow-sm</div>
      <div class="bg-white shadow-md    p-4 rounded-lg text-xs text-center text-slate-600 w-20">shadow-md</div>
      <div class="bg-white shadow-lg    p-4 rounded-lg text-xs text-center text-slate-600 w-20">shadow-lg</div>
      <div class="bg-white shadow-xl    p-4 rounded-lg text-xs text-center text-slate-600 w-20">shadow-xl</div>
      <div class="bg-white shadow-2xl   p-4 rounded-lg text-xs text-center text-slate-600 w-20">shadow-2xl</div>
    </div>
  </section>

  <!-- GROUP HOVER -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-4">Group Hover</h2>
    <div class="group bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer max-w-xs">
      <div class="flex items-center justify-between">
        <h3 class="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">CSS Grid</h3>
        <span class="text-slate-300 group-hover:text-blue-400 transition-colors text-xl">→</span>
      </div>
      <p class="text-sm text-slate-500 mt-1">Hover the card to see group-hover</p>
    </div>
  </section>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>These are the classes you'll use in 90% of your React components.
      A typical React component looks like: <code>className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"</code>.
      No CSS file needed — everything is right there in the component.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Learn the spacing scale by heart: 1=4px, 2=8px, 4=16px, 6=24px, 8=32px</li>
        <li>✅ Use <code>space-y-4</code> instead of margin on every child element</li>
        <li>✅ Use <code>mx-auto</code> to center containers</li>
        <li>✅ Combine modifiers: <code>hover:bg-blue-700 active:scale-95 transition-all</code></li>
        <li>✅ Use <code>group</code> + <code>group-hover:</code> for hover effects on parent cards</li>
        <li>✅ Install the Tailwind IntelliSense extension to see CSS values while typing</li>
        <li>❌ Don't write very long class strings — extract to a component or use @apply</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does "mx-auto" do in Tailwind?',
        options: [
          'Sets max-width to auto',
          'Sets margin-left and margin-right to auto — centers a block element',
          'Sets margin-x (horizontal) to 0',
          'Applies automatic margin everywhere'
        ],
        correctAnswer: 1,
        explanation: 'mx-auto sets margin-left: auto and margin-right: auto. On a block element with a defined width or max-width, this centers it horizontally within its parent.'
      },
      {
        question: 'Which class makes text disappear with "..." when it overflows?',
        options: ['overflow-hidden', 'text-ellipsis', 'truncate', 'text-clip'],
        correctAnswer: 2,
        explanation: 'truncate is a Tailwind shortcut for: overflow: hidden; text-overflow: ellipsis; white-space: nowrap — all three needed for the "..." effect.'
      },
      {
        question: 'What is the Tailwind class for "display: none"?',
        options: ['none', 'display-none', 'hidden', 'invisible'],
        correctAnswer: 2,
        explanation: 'hidden generates display: none (removes element from layout). invisible generates visibility: hidden (hides but keeps the space).'
      },
      {
        question: 'How do you apply a style only on hover in Tailwind?',
        options: [
          ':hover:bg-blue-700',
          'hover:bg-blue-700',
          'on-hover-bg-blue',
          '@hover bg-blue-700'
        ],
        correctAnswer: 1,
        explanation: 'Tailwind uses a modifier: prefix for pseudo-classes. hover:bg-blue-700 applies background-color: #1d4ed8 only when the element is hovered.'
      }
    ]
  },



  // =========================================================
  // TAILWIND – RESPONSIVE DESIGN
  // =========================================================
  'tailwind-responsive': {
    intro: `
      <p>Tailwind is <strong>mobile-first</strong> by design. Every utility class applies to
      all screen sizes by default. To apply a class only on larger screens, you prefix it
      with a breakpoint like <code>md:</code>, <code>lg:</code>, or <code>xl:</code>.</p>
      <p>This means you build for mobile first, then add larger-screen styles on top —
      exactly the right approach for modern web development.</p>
    `,
    diagram: `
graph LR
  A["No prefix — all screens"] --> B["sm: — 640px and up"]
  B --> C["md: — 768px and up"]
  C --> D["lg: — 1024px and up"]
  D --> E["xl: — 1280px and up"]
  E --> F["2xl: — 1536px and up"]
`,
    diagramTitle: 'Tailwind Breakpoints — Mobile First',
    explanation: `
<h2>The 5 Breakpoints</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr>
      <th style="padding:8px;border:1px solid #ddd">Prefix</th>
      <th style="padding:8px;border:1px solid #ddd">Min-width</th>
      <th style="padding:8px;border:1px solid #ddd">Target Device</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><em>none</em></td><td style="padding:8px;border:1px solid #ddd">0px — all sizes</td><td style="padding:8px;border:1px solid #ddd">Mobile (default)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>sm:</code></td><td style="padding:8px;border:1px solid #ddd">640px</td><td style="padding:8px;border:1px solid #ddd">Large phones / small tablets</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>md:</code></td><td style="padding:8px;border:1px solid #ddd">768px</td><td style="padding:8px;border:1px solid #ddd">Tablets</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>lg:</code></td><td style="padding:8px;border:1px solid #ddd">1024px</td><td style="padding:8px;border:1px solid #ddd">Laptops</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>xl:</code></td><td style="padding:8px;border:1px solid #ddd">1280px</td><td style="padding:8px;border:1px solid #ddd">Desktops</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>2xl:</code></td><td style="padding:8px;border:1px solid #ddd">1536px</td><td style="padding:8px;border:1px solid #ddd">Large monitors</td></tr>
  </tbody>
</table>

<h2>How to Read Responsive Classes</h2>
<pre><code>&lt;p class="text-sm md:text-base lg:text-lg"&gt;
  Responsive text
&lt;/p&gt;

&lt;!--
  Mobile (default)  → text-sm   (14px)
  Tablet  768px+    → text-base (16px)
  Laptop  1024px+   → text-lg   (18px)
--&gt;
</code></pre>

<h2>Responsive Grid — Most Used Pattern</h2>
<pre><code>&lt;!-- 1 column mobile, 2 tablet, 3 laptop, 4 desktop --&gt;
&lt;div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"&gt;
  &lt;div&gt;Card 1&lt;/div&gt;
  &lt;div&gt;Card 2&lt;/div&gt;
  &lt;div&gt;Card 3&lt;/div&gt;
&lt;/div&gt;
</code></pre>

<h2>Responsive Sidebar Layout</h2>
<pre><code>&lt;!-- Stack on mobile, side-by-side on desktop --&gt;
&lt;div class="flex flex-col lg:flex-row gap-6"&gt;
  &lt;aside class="w-full lg:w-64 lg:flex-shrink-0"&gt;Sidebar&lt;/aside&gt;
  &lt;main class="flex-1"&gt;Main Content&lt;/main&gt;
&lt;/div&gt;
</code></pre>

<h2>Responsive Show/Hide</h2>
<pre><code>&lt;!-- Show only on mobile --&gt;
&lt;button class="block md:hidden"&gt;☰ Menu&lt;/button&gt;

&lt;!-- Show only on desktop --&gt;
&lt;nav class="hidden md:flex gap-6"&gt;...&lt;/nav&gt;

&lt;!-- Responsive padding --&gt;
&lt;div class="p-4 md:p-8 lg:p-12"&gt;...&lt;/div&gt;

&lt;!-- Responsive text alignment --&gt;
&lt;h1 class="text-center lg:text-left"&gt;...&lt;/h1&gt;
</code></pre>

<h2>Container with Auto Centering</h2>
<pre><code>&lt;div class="container mx-auto px-4"&gt;
  &lt;!-- Content auto-centered with responsive max-width --&gt;
&lt;/div&gt;

&lt;!--
  The "container" class sets max-width at each breakpoint:
  sm:  640px
  md:  768px
  lg:  1024px
  xl:  1280px
--&gt;
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tailwind Responsive Design</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 font-sans">

  <!-- ── NAVBAR (responsive) ── -->
  <header class="bg-white border-b border-slate-200 sticky top-0 z-10">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

      <!-- Logo — always visible -->
      <a href="#" class="font-bold text-xl text-blue-600">MERN Mastery</a>

      <!-- Nav links — hidden on mobile, flex on md+ -->
      <nav class="hidden md:flex items-center gap-6">
        <a href="#" class="text-sm text-slate-600 hover:text-blue-600 font-medium">HTML</a>
        <a href="#" class="text-sm text-slate-600 hover:text-blue-600 font-medium">CSS</a>
        <a href="#" class="text-sm text-slate-600 hover:text-blue-600 font-medium">JavaScript</a>
        <a href="#" class="text-sm text-slate-600 hover:text-blue-600 font-medium">React</a>
      </nav>

      <!-- CTA button — changes size on mobile -->
      <button class="bg-blue-600 text-white font-semibold px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-xs md:text-sm hover:bg-blue-700 transition-colors">
        Start Learning
      </button>

      <!-- Hamburger — visible only on mobile -->
      <button class="md:hidden p-2 text-slate-600 hover:text-slate-900" aria-label="Menu">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
    </div>
  </header>

  <!-- ── HERO ── -->
  <section class="bg-gradient-to-br from-blue-600 to-violet-600 text-white py-16 md:py-24">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <span class="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block">
        New: Tailwind v3 Content Added
      </span>
      <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
        Learn MERN Stack<br class="hidden md:block"> Development
      </h1>
      <p class="text-blue-100 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
        From absolute beginner to professional developer.
        Interactive code examples, visual diagrams, and quizzes.
      </p>
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <button class="bg-white text-blue-600 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">
          Start for Free
        </button>
        <button class="bg-white/10 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors">
          View Roadmap
        </button>
      </div>
    </div>
  </section>

  <!-- ── RESPONSIVE CARD GRID ── -->
  <main class="max-w-6xl mx-auto px-4 py-12">

    <h2 class="text-2xl font-bold text-slate-800 mb-2 text-center">Curriculum</h2>
    <p class="text-slate-500 text-center mb-8 text-sm">Resize the window to see the responsive grid change</p>

    <!-- 1 col → 2 col (sm) → 3 col (lg) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
      <div class="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">📄</div>
        <h3 class="font-bold text-slate-800 mb-1">HTML</h3>
        <p class="text-sm text-slate-500 leading-relaxed">Structure of the web. Tags, forms, semantic HTML.</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Beginner</span>
          <span class="text-xs text-slate-400">7 topics</span>
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">🎨</div>
        <h3 class="font-bold text-slate-800 mb-1">CSS</h3>
        <p class="text-sm text-slate-500 leading-relaxed">Styling, Flexbox, Grid, animations, variables.</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Beginner</span>
          <span class="text-xs text-slate-400">8 topics</span>
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">💨</div>
        <h3 class="font-bold text-slate-800 mb-1">Tailwind CSS</h3>
        <p class="text-sm text-slate-500 leading-relaxed">Utility-first framework, responsive, dark mode.</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-medium">Intermediate</span>
          <span class="text-xs text-slate-400">5 topics</span>
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">⚡</div>
        <h3 class="font-bold text-slate-800 mb-1">JavaScript</h3>
        <p class="text-sm text-slate-500 leading-relaxed">Variables, DOM, ES6, async/await, closures.</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-medium">Intermediate</span>
          <span class="text-xs text-slate-400">11 topics</span>
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">⚛️</div>
        <h3 class="font-bold text-slate-800 mb-1">React</h3>
        <p class="text-sm text-slate-500 leading-relaxed">JSX, hooks, routing, state management.</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Advanced</span>
          <span class="text-xs text-slate-400">12 topics</span>
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
        <div class="text-3xl mb-3">🍃</div>
        <h3 class="font-bold text-slate-800 mb-1">MongoDB</h3>
        <p class="text-sm text-slate-500 leading-relaxed">CRUD, Mongoose, aggregation pipeline.</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Advanced</span>
          <span class="text-xs text-slate-400">6 topics</span>
        </div>
      </div>
    </div>

    <!-- RESPONSIVE SIDEBAR LAYOUT -->
    <h2 class="text-2xl font-bold text-slate-800 mb-6">Responsive Sidebar Layout</h2>
    <div class="flex flex-col lg:flex-row gap-6">

      <!-- Sidebar — full width mobile, fixed width desktop -->
      <aside class="w-full lg:w-64 lg:flex-shrink-0 bg-white border border-slate-200 rounded-xl p-5">
        <h3 class="font-semibold text-slate-700 text-sm mb-3 uppercase tracking-wider">Topics</h3>
        <ul class="space-y-1">
          <li><a href="#" class="block px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium">Setup & Basics</a></li>
          <li><a href="#" class="block px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 text-sm">Core Utilities</a></li>
          <li><a href="#" class="block px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 text-sm">Responsive Design</a></li>
          <li><a href="#" class="block px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 text-sm">Dark Mode</a></li>
          <li><a href="#" class="block px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 text-sm">Customization</a></li>
        </ul>
      </aside>

      <!-- Main content — grows to fill space -->
      <main class="flex-1 bg-white border border-slate-200 rounded-xl p-6">
        <h3 class="text-xl font-bold text-slate-800 mb-3">Responsive Design with Tailwind</h3>
        <p class="text-slate-600 text-sm leading-relaxed mb-4">
          On desktop, this layout shows a sidebar and main content side by side.
          On mobile (below 1024px), they stack vertically — sidebar on top, content below.
          No media queries written by hand — just Tailwind's responsive prefixes.
        </p>
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-600">
          <p class="mb-1"><span class="text-blue-600">class=</span><span class="text-green-600">"flex flex-col lg:flex-row gap-6"</span></p>
          <p>↳ Mobile: flex-col (stacked)</p>
          <p>↳ Desktop 1024px+: flex-row (side by side)</p>
        </div>
      </main>
    </div>

  </main>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Every React component you build should use Tailwind's responsive prefixes.
      A typical card component might have:
      <code>className="p-4 md:p-6 text-sm md:text-base grid grid-cols-1 md:grid-cols-2"</code>.
      Next.js + Tailwind is the most popular stack in 2024, and responsive Tailwind
      is at the core of every project.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always start with mobile styles — add breakpoint prefixes for larger screens</li>
        <li>✅ Use <code>hidden md:flex</code> to show nav links only on desktop</li>
        <li>✅ Use <code>block md:hidden</code> to show the hamburger only on mobile</li>
        <li>✅ For grids: <code>grid-cols-1 sm:grid-cols-2 lg:grid-cols-3</code></li>
        <li>✅ Use <code>container mx-auto px-4</code> for a properly padded centered layout</li>
        <li>✅ Test at every breakpoint using Chrome DevTools device toolbar</li>
        <li>❌ There is no <code>max-md:</code> in older Tailwind — instead think mobile-first</li>
        <li>❌ Don't use fixed pixel widths on containers — use <code>max-w-</code> classes</li>
      </ul>
    `,
    quiz: [
      {
        question: 'In Tailwind, what does "md:flex" mean?',
        options: [
          'Apply display:flex on mobile devices',
          'Apply display:flex on screens 768px and wider',
          'Apply display:flex only at exactly 768px',
          'Medium flex — a medium-sized flex container'
        ],
        correctAnswer: 1,
        explanation: 'md: is a breakpoint prefix. md:flex applies display:flex only when the screen is 768px or wider. Without a prefix, styles apply to ALL screen sizes.'
      },
      {
        question: 'What class combination shows an element only on mobile and hides it on tablet+?',
        options: [
          'mobile:block desktop:hidden',
          'sm:visible md:invisible',
          'block md:hidden',
          'show-mobile hide-desktop'
        ],
        correctAnswer: 2,
        explanation: 'block makes it visible by default (mobile). md:hidden overrides it with display:none on screens 768px and wider. This is the standard Tailwind hide-on-desktop pattern.'
      },
      {
        question: 'Which class gives you a 1-column grid on mobile and 3-column on desktop?',
        options: [
          'grid responsive-cols-3',
          'grid grid-cols-1 lg:grid-cols-3',
          'grid cols-mobile-1 cols-desktop-3',
          'flex-1 md:flex-3'
        ],
        correctAnswer: 1,
        explanation: 'grid grid-cols-1 sets a single column by default (mobile). lg:grid-cols-3 overrides it to 3 columns on screens 1024px and wider.'
      },
      {
        question: 'Tailwind is mobile-first. What does that mean?',
        options: [
          'You must build the mobile layout first, then delete it',
          'Styles without a prefix apply to ALL sizes. Breakpoint prefixes add styles for LARGER screens only.',
          'Tailwind only works on mobile phones',
          'You must test on mobile before desktop'
        ],
        correctAnswer: 1,
        explanation: 'Mobile-first means unprefixed classes apply everywhere. sm:, md:, lg:, xl: add styles for screens AT THAT SIZE AND UP. You start simple (mobile) and progressively enhance for larger screens.'
      }
    ]
  },



  // =========================================================
  // TAILWIND – DARK MODE
  // =========================================================
  'tailwind-dark-mode': {
    intro: `
      <p>Tailwind makes dark mode incredibly easy with the <code>dark:</code> modifier prefix.
      Just add <code>dark:bg-gray-900 dark:text-white</code> alongside your light styles and
      Tailwind handles the rest. You can trigger dark mode automatically based on the user's
      OS setting, or manually with a toggle button.</p>
    `,
    diagram: `
graph TD
  A["Dark Mode in Tailwind"] --> B["Two Strategies"]
  B --> C["media — auto from OS setting"]
  B --> D["class — manual toggle with JS"]
  C --> E["@media prefers-color-scheme: dark"]
  D --> F["Add 'dark' class to html element"]
  D --> G["document.documentElement.classList.toggle('dark')"]
  A --> H["dark: prefix on any utility"]
  H --> I["dark:bg-gray-900"]
  H --> J["dark:text-white"]
  H --> K["dark:border-gray-700"]
`,
    diagramTitle: 'Tailwind Dark Mode Strategies',
    explanation: `
<h2>Step 1 — Configure Dark Mode in tailwind.config.js</h2>
<pre><code>// tailwind.config.js
module.exports = {
  // "media"  → uses OS dark mode setting (automatic)
  // "class"  → uses a "dark" class on &lt;html&gt; (manual toggle)
  darkMode: 'class',   // recommended for most apps

  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
</code></pre>

<h2>Step 2 — Use dark: Prefix on Any Class</h2>
<pre><code>&lt;body class="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"&gt;

&lt;div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4"&gt;
  &lt;h2 class="text-gray-900 dark:text-white font-bold"&gt;Card Title&lt;/h2&gt;
  &lt;p class="text-gray-600 dark:text-gray-400"&gt;Card description&lt;/p&gt;
&lt;/div&gt;
</code></pre>

<h2>Step 3 — Toggle with JavaScript (class strategy)</h2>
<pre><code>// Toggle dark mode
function toggleDark() {
  document.documentElement.classList.toggle('dark');

  // Save preference to localStorage
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Load saved preference on page load
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (saved === 'dark' || (!saved && prefersDark)) {
  document.documentElement.classList.add('dark');
}
</code></pre>

<h2>Common Dark Mode Pairs</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Light</th><th style="padding:8px;border:1px solid #ddd">Dark</th><th style="padding:8px;border:1px solid #ddd">Purpose</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>bg-white</code></td><td style="padding:8px;border:1px solid #ddd"><code>dark:bg-gray-900</code></td><td style="padding:8px;border:1px solid #ddd">Page background</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>bg-gray-50</code></td><td style="padding:8px;border:1px solid #ddd"><code>dark:bg-gray-800</code></td><td style="padding:8px;border:1px solid #ddd">Card / section bg</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>text-gray-900</code></td><td style="padding:8px;border:1px solid #ddd"><code>dark:text-gray-100</code></td><td style="padding:8px;border:1px solid #ddd">Primary text</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>text-gray-600</code></td><td style="padding:8px;border:1px solid #ddd"><code>dark:text-gray-400</code></td><td style="padding:8px;border:1px solid #ddd">Secondary text</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>border-gray-200</code></td><td style="padding:8px;border:1px solid #ddd"><code>dark:border-gray-700</code></td><td style="padding:8px;border:1px solid #ddd">Borders</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>bg-blue-600</code></td><td style="padding:8px;border:1px solid #ddd"><code>dark:bg-blue-500</code></td><td style="padding:8px;border:1px solid #ddd">Accent (slightly lighter in dark)</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>shadow-sm</code></td><td style="padding:8px;border:1px solid #ddd"><code>dark:shadow-none</code></td><td style="padding:8px;border:1px solid #ddd">Shadows (less visible in dark mode)</td></tr>
  </tbody>
</table>

<h2>Dark Mode with React + Zustand (how MERN apps do it)</h2>
<pre><code>// store/themeStore.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useThemeStore = create(persist(
  (set) => ({
    theme: 'light',
    toggleTheme: () => set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light'
    }))
  }),
  { name: 'theme-storage' }
))

// App.jsx — apply the class to the root div
function App() {
  const { theme } = useThemeStore()
  return (
    &lt;div className={theme}&gt; {/* adds "dark" class when dark mode */}
      &lt;Router&gt;...&lt;/Router&gt;
    &lt;/div&gt;
  )
}

// ThemeToggle.jsx
function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore()
  return (
    &lt;button onClick={toggleTheme}&gt;
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    &lt;/button&gt;
  )
}
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en" class="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tailwind Dark Mode</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = { darkMode: 'class' }
  </script>
</head>

<body class="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300 font-sans">

  <!-- NAVBAR -->
  <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
    <div class="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
      <a href="#" class="font-bold text-blue-600 dark:text-blue-400 text-xl">MERN Mastery</a>

      <nav class="hidden md:flex items-center gap-5">
        <a href="#" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">HTML</a>
        <a href="#" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">CSS</a>
        <a href="#" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">React</a>
      </nav>

      <!-- Dark mode toggle button -->
      <button
        id="themeToggle"
        onclick="toggleDark()"
        class="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
      >
        <span id="themeIcon">🌙</span>
        <span id="themeLabel">Dark Mode</span>
      </button>
    </div>
  </header>

  <!-- MAIN CONTENT -->
  <main class="max-w-5xl mx-auto px-4 py-10">

    <!-- Hero -->
    <div class="text-center mb-10">
      <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-3">
        Dark Mode with Tailwind
      </h1>
      <p class="text-gray-500 dark:text-gray-400 text-base max-w-lg mx-auto">
        Click the toggle in the header. Every color flips instantly using
        Tailwind's <code class="bg-gray-100 dark:bg-gray-800 px-1 rounded text-sm">dark:</code> prefix.
      </p>
    </div>

    <!-- Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm dark:shadow-none">
        <div class="text-2xl mb-3">📄</div>
        <h3 class="font-bold text-gray-800 dark:text-white mb-1">HTML</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Foundation of every website</p>
        <span class="mt-3 inline-block text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full font-medium">Beginner</span>
      </div>
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm dark:shadow-none">
        <div class="text-2xl mb-3">🎨</div>
        <h3 class="font-bold text-gray-800 dark:text-white mb-1">CSS</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Styling and layout</p>
        <span class="mt-3 inline-block text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full font-medium">Beginner</span>
      </div>
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm dark:shadow-none">
        <div class="text-2xl mb-3">💨</div>
        <h3 class="font-bold text-gray-800 dark:text-white mb-1">Tailwind</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Utility-first CSS framework</p>
        <span class="mt-3 inline-block text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-2 py-0.5 rounded-full font-medium">Intermediate</span>
      </div>
    </div>

    <!-- Form -->
    <div class="max-w-md mx-auto mb-10">
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm dark:shadow-none">
        <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-5">Sign In</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input type="email"
              class="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 dark:placeholder-gray-500"
              placeholder="you@example.com">
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input type="password"
              class="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••">
          </div>
          <button class="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors">
            Sign In
          </button>
        </div>
      </div>
    </div>

    <!-- Alert -->
    <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 rounded-xl p-4 text-sm">
      ℹ️ Toggle dark mode above and watch every element adapt instantly.
      This is because every element has both light and dark classes applied.
    </div>

  </main>

  <script>
    // Check saved preference or OS setting on load
    const saved = localStorage.getItem('mern-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
      document.getElementById('themeIcon').textContent = '☀️';
      document.getElementById('themeLabel').textContent = 'Light Mode';
    }

    function toggleDark() {
      const html = document.documentElement;
      const isDark = html.classList.toggle('dark');
      document.getElementById('themeIcon').textContent  = isDark ? '☀️' : '🌙';
      document.getElementById('themeLabel').textContent = isDark ? 'Light Mode' : 'Dark Mode';
      localStorage.setItem('mern-theme', isDark ? 'dark' : 'light');
    }
  </script>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>MERN Mastery (this platform) uses dark mode with Tailwind + Zustand.
      GitHub, Vercel, Linear, and VS Code all use dark mode with CSS class toggling.
      In your React projects, you store the theme preference in Zustand (or localStorage directly),
      toggle a class on the root element, and Tailwind's dark: classes do everything else.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use <code>darkMode: 'class'</code> in config for manual toggle control</li>
        <li>✅ Save the user's preference in <code>localStorage</code></li>
        <li>✅ Also check <code>prefers-color-scheme</code> for first-time visitors</li>
        <li>✅ Add <code>transition-colors duration-300</code> to body for smooth switching</li>
        <li>✅ Always pair light and dark classes together: <code>bg-white dark:bg-gray-900</code></li>
        <li>✅ Use <code>dark:shadow-none</code> — shadows look bad on dark backgrounds</li>
        <li>❌ Don't forget dark mode on form inputs — they need <code>dark:bg-gray-900 dark:text-white dark:border-gray-600</code></li>
        <li>❌ Don't use pure black (#000) for dark backgrounds — use gray-900 or gray-950</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does darkMode: "class" mean in tailwind.config.js?',
        options: [
          'Dark mode is always on',
          'Dark mode activates when the "dark" class is added to the html element',
          'Dark mode uses the OS setting automatically',
          'Dark mode only works with class components in React'
        ],
        correctAnswer: 1,
        explanation: 'With darkMode: "class", Tailwind activates dark: styles when the html element has the class "dark". You control this manually with JavaScript, giving you full control over the toggle.'
      },
      {
        question: 'How do you apply a white background in light mode and dark background in dark mode?',
        options: [
          'bg-white dark-bg-gray-900',
          'bg-white dark:bg-gray-900',
          'light:bg-white dark:bg-gray-900',
          'bg-white; dark-mode: bg-gray-900'
        ],
        correctAnswer: 1,
        explanation: 'bg-white applies in light mode (default). dark:bg-gray-900 applies only when the dark class is on the html element. Both are on the same element, separated by a space.'
      },
      {
        question: 'Where should you save the user\'s dark mode preference?',
        options: [
          'In a cookie',
          'In the URL',
          'In localStorage',
          'In the server database'
        ],
        correctAnswer: 2,
        explanation: 'localStorage is perfect for theme preferences — it persists across page refreshes, works without a server, and is accessible with simple JavaScript.'
      },
      {
        question: 'Why should you avoid pure black (#000000) for dark mode backgrounds?',
        options: [
          'It uses too much battery',
          'It is too harsh and creates too much contrast — gray-900 (#111827) looks more natural',
          'Tailwind does not support #000000',
          'It makes images invisible'
        ],
        correctAnswer: 1,
        explanation: 'Pure black creates very harsh contrast. Real dark mode designs use dark grays (like Tailwind\'s gray-900 #111827 or gray-950 #030712) which are easier on the eyes.'
      }
    ]
  },



  // =========================================================
  // TAILWIND – CUSTOMIZATION
  // =========================================================
  'tailwind-custom': {
    intro: `
      <p>Tailwind's real power comes when you customize it. You can extend the default theme
      with your own colors, fonts, spacing, and breakpoints. You can also create reusable
      component classes with <code>@apply</code>, and install plugins to add new utilities.</p>
    `,
    diagram: `
graph TD
  A["Tailwind Customization"] --> B["tailwind.config.js"]
  B --> C["theme.extend — add without removing defaults"]
  B --> D["theme — full replace defaults"]
  C --> E["Custom colors"]
  C --> F["Custom fonts"]
  C --> G["Custom spacing / breakpoints"]
  A --> H["@apply — extract component classes"]
  A --> I["Plugins — add new utilities"]
  A --> J["Arbitrary values — w-[347px]"]
`,
    diagramTitle: 'Ways to Customize Tailwind',
    explanation: `
<h2>1. Extend the Theme — tailwind.config.js</h2>
<p>Use <code>theme.extend</code> to ADD to the defaults. Use <code>theme</code> to REPLACE them entirely.</p>
<pre><code>// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Custom brand colors
      colors: {
        brand: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          900: '#0c4a6e',
        },
        // Now you can use: bg-brand-500, text-brand-600, etc.
      },

      // Custom fonts
      fontFamily: {
        sans:  ['Inter', 'Arial', 'sans-serif'],
        mono:  ['Fira Code', 'monospace'],
        display: ['Poppins', 'sans-serif'],
        // Now: font-sans, font-mono, font-display
      },

      // Extra spacing
      spacing: {
        '18': '4.5rem',  // p-18, m-18, w-18 etc.
        '88': '22rem',
        '128': '32rem',
      },

      // Custom border radius
      borderRadius: {
        '4xl': '2rem',
      },

      // Custom breakpoints
      screens: {
        'xs': '480px',   // new tiny breakpoint
        '3xl': '1920px', // new ultra-wide breakpoint
      },

      // Custom box shadow
      boxShadow: {
        'card': '0 2px 8px 0 rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 24px 0 rgba(0, 0, 0, 0.12)',
      },

      // Custom animations
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
</code></pre>

<h2>2. @apply — Extract Repeated Classes into a CSS Class</h2>
<p>When you find yourself repeating the same 10 classes, extract them into a CSS class:</p>
<pre><code>/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  /* Now use: class="btn btn-primary" */
  .btn {
    @apply px-4 py-2 rounded-lg font-semibold text-sm
           transition-all duration-200 cursor-pointer
           focus:outline-none focus:ring-2 focus:ring-offset-2;
  }
  .btn-primary {
    @apply bg-blue-600 text-white hover:bg-blue-700
           active:scale-95 focus:ring-blue-500;
  }
  .btn-secondary {
    @apply bg-gray-100 text-gray-700 hover:bg-gray-200
           focus:ring-gray-400;
  }

  /* Card component */
  .card {
    @apply bg-white dark:bg-gray-800
           border border-gray-200 dark:border-gray-700
           rounded-xl p-5 shadow-sm;
  }

  /* Input component */
  .input {
    @apply w-full px-3 py-2 text-sm
           bg-white dark:bg-gray-900
           border border-gray-300 dark:border-gray-600
           text-gray-900 dark:text-gray-100
           rounded-lg outline-none
           focus:ring-2 focus:ring-blue-500 focus:border-transparent
           placeholder-gray-400 dark:placeholder-gray-500;
  }
}
</code></pre>

<h2>3. Arbitrary Values — One-off Custom Values</h2>
<p>Use square brackets for values not in Tailwind's scale:</p>
<pre><code>&lt;!-- Specific pixel values --&gt;
&lt;div class="w-[347px] h-[600px]"&gt;&lt;/div&gt;

&lt;!-- Custom colors --&gt;
&lt;p class="text-[#ff6b6b]"&gt;Custom color&lt;/p&gt;
&lt;div class="bg-[#1a1a2e]"&gt;&lt;/div&gt;

&lt;!-- CSS variables --&gt;
&lt;div class="bg-[var(--brand-color)]"&gt;&lt;/div&gt;

&lt;!-- Arbitrary percentages --&gt;
&lt;div class="w-[33.33%]"&gt;&lt;/div&gt;

&lt;!-- Arbitrary grid --&gt;
&lt;div class="grid-cols-[250px_1fr_2fr]"&gt;&lt;/div&gt;
</code></pre>

<h2>4. Useful Official Plugins</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Plugin</th><th style="padding:8px;border:1px solid #ddd">What it adds</th><th style="padding:8px;border:1px solid #ddd">Install</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>@tailwindcss/typography</code></td><td style="padding:8px;border:1px solid #ddd">Beautiful <code>prose</code> class for markdown/blog content</td><td style="padding:8px;border:1px solid #ddd"><code>npm i @tailwindcss/typography</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>@tailwindcss/forms</code></td><td style="padding:8px;border:1px solid #ddd">Better default form element styles</td><td style="padding:8px;border:1px solid #ddd"><code>npm i @tailwindcss/forms</code></td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><code>@tailwindcss/aspect-ratio</code></td><td style="padding:8px;border:1px solid #ddd">Fixed aspect ratio boxes</td><td style="padding:8px;border:1px solid #ddd"><code>npm i @tailwindcss/aspect-ratio</code></td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>@tailwindcss/line-clamp</code></td><td style="padding:8px;border:1px solid #ddd">Truncate text to N lines</td><td style="padding:8px;border:1px solid #ddd">Built-in from Tailwind v3.3</td></tr>
  </tbody>
</table>
<pre><code>// Add plugins to tailwind.config.js
plugins: [
  require('@tailwindcss/typography'),
  require('@tailwindcss/forms'),
],
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tailwind Customization</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    // Extended Tailwind config
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: {
              50:  '#f0f9ff',
              100: '#e0f2fe',
              400: '#38bdf8',
              500: '#0ea5e9',
              600: '#0284c7',
              700: '#0369a1',
            }
          },
          fontFamily: {
            display: ['Georgia', 'serif'],
          },
          borderRadius: {
            '4xl': '2rem',
          },
          animation: {
            'fade-in':  'fadeIn 0.4s ease-out forwards',
            'slide-up': 'slideUp 0.4s ease-out forwards',
          },
          keyframes: {
            fadeIn:  { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
            slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
          },
          boxShadow: {
            'card':      '0 2px 8px rgba(0,0,0,0.06)',
            'card-hover':'0 8px 24px rgba(0,0,0,0.12)',
          }
        }
      }
    }
  </script>

  <style type="text/tailwindcss">
    /* @apply demo — extract repeated classes */
    @layer components {
      .btn {
        @apply px-4 py-2 rounded-lg font-semibold text-sm
               transition-all duration-150 cursor-pointer focus:outline-none;
      }
      .btn-brand {
        @apply bg-brand-600 text-white hover:bg-brand-700 active:scale-95;
      }
      .btn-outline {
        @apply border-2 border-brand-600 text-brand-600
               hover:bg-brand-600 hover:text-white;
      }
      .btn-ghost {
        @apply text-gray-600 hover:bg-gray-100;
      }
      .card {
        @apply bg-white border border-gray-200 rounded-xl p-5 shadow-card
               hover:shadow-card-hover transition-shadow;
      }
      .input {
        @apply w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
               focus:outline-none focus:ring-2 focus:ring-brand-500
               focus:border-transparent placeholder-gray-400;
      }
      .badge {
        @apply inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full;
      }
    }
  </style>
</head>
<body class="bg-gray-50 p-6 font-sans min-h-screen">

  <h1 class="text-3xl font-bold text-brand-600 mb-1 font-display">
    Tailwind Customization
  </h1>
  <p class="text-gray-500 text-sm mb-8">Custom colors, @apply components, arbitrary values, animations</p>

  <!-- 1. Custom Brand Colors -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">
      Custom Brand Colors (brand-*)
    </h2>
    <div class="flex gap-2 flex-wrap">
      <div class="bg-brand-50  text-brand-900 px-3 py-2 rounded text-xs font-mono">brand-50</div>
      <div class="bg-brand-100 text-brand-900 px-3 py-2 rounded text-xs font-mono">brand-100</div>
      <div class="bg-brand-400 text-white     px-3 py-2 rounded text-xs font-mono">brand-400</div>
      <div class="bg-brand-500 text-white     px-3 py-2 rounded text-xs font-mono">brand-500</div>
      <div class="bg-brand-600 text-white     px-3 py-2 rounded text-xs font-mono">brand-600</div>
      <div class="bg-brand-700 text-white     px-3 py-2 rounded text-xs font-mono">brand-700</div>
    </div>
  </section>

  <!-- 2. @apply Component Classes -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">
      @apply Component Classes — .btn, .card, .input
    </h2>
    <div class="flex gap-2 flex-wrap mb-4">
      <button class="btn btn-brand">btn-brand</button>
      <button class="btn btn-outline">btn-outline</button>
      <button class="btn btn-ghost">btn-ghost</button>
    </div>
    <div class="card max-w-xs mb-4">
      <h3 class="font-bold text-gray-800 mb-1">This is .card</h3>
      <p class="text-sm text-gray-500">Extracted with @apply. Use class="card" anywhere.</p>
    </div>
    <input class="input max-w-xs" placeholder="This is .input class">
  </section>

  <!-- 3. Arbitrary Values -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">
      Arbitrary Values — w-[value]
    </h2>
    <div class="flex gap-3 items-end flex-wrap">
      <div class="w-[80px] h-8 bg-brand-200 rounded flex items-center justify-center text-xs font-mono text-brand-800">w-[80px]</div>
      <div class="w-[140px] h-8 bg-brand-300 rounded flex items-center justify-center text-xs font-mono text-white">w-[140px]</div>
      <div class="w-[220px] h-8 bg-brand-500 rounded flex items-center justify-center text-xs font-mono text-white">w-[220px]</div>
    </div>
    <p class="text-[#e11d48] mt-3 text-sm font-semibold">text-[#e11d48] — arbitrary hex color</p>
    <div class="bg-[#1a1a2e] text-[#e94560] px-3 py-2 rounded-lg mt-2 text-sm font-mono inline-block">
      bg-[#1a1a2e] text-[#e94560]
    </div>
    <!-- Arbitrary grid -->
    <div class="grid grid-cols-[80px_1fr_80px] gap-2 mt-3 max-w-md">
      <div class="bg-gray-200 text-center py-2 rounded text-xs text-gray-600">80px</div>
      <div class="bg-brand-100 text-center py-2 rounded text-xs text-brand-700 font-semibold">1fr</div>
      <div class="bg-gray-200 text-center py-2 rounded text-xs text-gray-600">80px</div>
    </div>
    <p class="text-xs text-gray-400 mt-1">grid-cols-[80px_1fr_80px]</p>
  </section>

  <!-- 4. Custom Animation -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">
      Custom Animations (from config keyframes)
    </h2>
    <div class="flex gap-4 flex-wrap">
      <div class="card w-44 animate-fade-in">
        <p class="text-sm font-semibold text-gray-800">Fade In</p>
        <p class="text-xs text-gray-500">animate-fade-in</p>
      </div>
      <div class="card w-44 animate-slide-up" style="animation-delay:200ms">
        <p class="text-sm font-semibold text-gray-800">Slide Up</p>
        <p class="text-xs text-gray-500">animate-slide-up</p>
      </div>
    </div>
  </section>

  <!-- 5. Custom rounded -->
  <section class="mb-8">
    <h2 class="text-lg font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-4">
      Custom Border Radius (rounded-4xl = 2rem)
    </h2>
    <div class="flex gap-3 flex-wrap">
      <div class="bg-brand-500 text-white px-6 py-3 rounded-none text-sm">rounded-none</div>
      <div class="bg-brand-500 text-white px-6 py-3 rounded-lg text-sm">rounded-lg</div>
      <div class="bg-brand-500 text-white px-6 py-3 rounded-2xl text-sm">rounded-2xl</div>
      <div class="bg-brand-500 text-white px-6 py-3 rounded-4xl text-sm">rounded-4xl</div>
      <div class="bg-brand-500 text-white px-6 py-3 rounded-full text-sm">rounded-full</div>
    </div>
  </section>

</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>Production React apps almost always customize Tailwind. You define brand colors
      (like <code>brand-600</code> instead of <code>blue-600</code>) so changing your
      primary color only requires editing one place in tailwind.config.js.
      <code>@apply</code> is perfect for component libraries. Companies like Vercel,
      GitHub, and Linear all have custom Tailwind configurations that match their design systems.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use <code>theme.extend</code> — not <code>theme</code> — to avoid losing default utilities</li>
        <li>✅ Name brand colors after their role (<code>brand</code>, <code>accent</code>) not their hue (<code>sky</code>)</li>
        <li>✅ Use <code>@apply</code> only for truly repeated patterns — don't recreate CSS the old way</li>
        <li>✅ Use <code>@layer components</code> when using @apply for correct specificity</li>
        <li>✅ Use arbitrary values for genuine one-offs — don't add them to config just for one use</li>
        <li>✅ Install <code>@tailwindcss/typography</code> for any blog or markdown content</li>
        <li>❌ Don't use <code>@apply</code> for everything — it defeats the purpose of utility-first</li>
        <li>❌ Don't put breakpoint or state classes in <code>@apply</code> — they don't work reliably</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is the difference between theme and theme.extend in tailwind.config.js?',
        options: [
          'They are identical',
          'theme replaces all defaults. theme.extend adds to them while keeping defaults.',
          'theme is for colors only. theme.extend is for everything else.',
          'theme.extend is deprecated in Tailwind v3'
        ],
        correctAnswer: 1,
        explanation: 'Using theme: {} directly replaces Tailwind\'s defaults entirely. Using theme: { extend: {} } keeps all the built-in utilities and just adds new ones on top. Almost always use extend.'
      },
      {
        question: 'What does @apply do in Tailwind?',
        options: [
          'Applies JavaScript logic to a CSS class',
          'Extracts Tailwind utility classes into a reusable custom CSS class',
          'Applies styles globally to all elements',
          'Links to an external stylesheet'
        ],
        correctAnswer: 1,
        explanation: '@apply lets you compose Tailwind utilities into a single custom class name. Instead of repeating 8 classes everywhere, you write them once in CSS and use a clean class name in HTML.'
      },
      {
        question: 'How do you use an exact pixel value that is not in Tailwind\'s scale?',
        options: [
          'You cannot — Tailwind only supports its own scale',
          'Add it to tailwind.config.js extending the spacing',
          'Use square bracket notation: w-[347px]',
          'Use a CSS variable'
        ],
        correctAnswer: 2,
        explanation: 'Tailwind supports arbitrary values with square brackets: w-[347px], text-[#ff6b6b], grid-cols-[1fr_2fr]. This lets you use any valid CSS value without editing the config.'
      },
      {
        question: 'Which Tailwind plugin adds beautiful typography styles for blog content?',
        options: [
          '@tailwindcss/forms',
          '@tailwindcss/typography',
          '@tailwindcss/blog',
          '@tailwindcss/prose'
        ],
        correctAnswer: 1,
        explanation: '@tailwindcss/typography adds the prose class which beautifully styles HTML generated from Markdown — headings, paragraphs, code blocks, lists, blockquotes, etc.'
      }
    ]
  },


  // =========================================================
  // JAVASCRIPT – BASICS
  // =========================================================
  'javascript-basics': {
    intro: `
      <p><strong>JavaScript (JS)</strong> is the programming language of the web.
      While HTML gives structure and CSS gives style, JavaScript gives behavior —
      making pages interactive, dynamic, and alive.</p>
      <p>It runs directly in the browser, and also on servers via Node.js.
      Every MERN stack app — React frontend, Node.js backend — is written in JavaScript.</p>
    `,
    diagram: `
graph TD
  A["JavaScript Program"] --> B["Variables — store data"]
  A --> C["Data Types — what kind of data"]
  A --> D["Operators — do things with data"]
  A --> E["Conditionals — make decisions"]
  A --> F["Loops — repeat actions"]
  C --> G["String, Number, Boolean"]
  C --> H["null, undefined, Symbol"]
  C --> I["Object, Array, Function"]
`,
    diagramTitle: 'JavaScript Building Blocks',
    explanation: `
<h2>Variables — 3 Ways to Declare</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Keyword</th><th style="padding:8px;border:1px solid #ddd">Can reassign?</th><th style="padding:8px;border:1px solid #ddd">Scope</th><th style="padding:8px;border:1px solid #ddd">Use when</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>const</code></td><td style="padding:8px;border:1px solid #ddd">❌ No</td><td style="padding:8px;border:1px solid #ddd">Block</td><td style="padding:8px;border:1px solid #ddd">Value never changes — use by default</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>let</code></td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td><td style="padding:8px;border:1px solid #ddd">Block</td><td style="padding:8px;border:1px solid #ddd">Value will change (loop counter, toggle)</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>var</code></td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td><td style="padding:8px;border:1px solid #ddd">Function</td><td style="padding:8px;border:1px solid #ddd">❌ Avoid — confusing behavior</td></tr>
  </tbody>
</table>

<h2>8 Data Types</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#059669;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Type</th><th style="padding:8px;border:1px solid #ddd">Example</th><th style="padding:8px;border:1px solid #ddd">Notes</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><strong>String</strong></td><td style="padding:8px;border:1px solid #ddd"><code>'Hello'</code> or <code>"World"</code></td><td style="padding:8px;border:1px solid #ddd">Text — wrap in quotes</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>Number</strong></td><td style="padding:8px;border:1px solid #ddd"><code>42</code>, <code>3.14</code>, <code>-7</code></td><td style="padding:8px;border:1px solid #ddd">Integers AND decimals</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><strong>Boolean</strong></td><td style="padding:8px;border:1px solid #ddd"><code>true</code> / <code>false</code></td><td style="padding:8px;border:1px solid #ddd">Only two values</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>undefined</strong></td><td style="padding:8px;border:1px solid #ddd"><code>let x;</code> → x is undefined</td><td style="padding:8px;border:1px solid #ddd">Declared but not assigned</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><strong>null</strong></td><td style="padding:8px;border:1px solid #ddd"><code>let x = null;</code></td><td style="padding:8px;border:1px solid #ddd">Intentionally empty</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>Object</strong></td><td style="padding:8px;border:1px solid #ddd"><code>{ name: 'Alex' }</code></td><td style="padding:8px;border:1px solid #ddd">Key-value pairs</td></tr>
    <tr style="background:#f0fdf4"><td style="padding:8px;border:1px solid #ddd"><strong>Array</strong></td><td style="padding:8px;border:1px solid #ddd"><code>[1, 2, 3]</code></td><td style="padding:8px;border:1px solid #ddd">Ordered list (technically an Object)</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><strong>Symbol</strong></td><td style="padding:8px;border:1px solid #ddd"><code>Symbol('id')</code></td><td style="padding:8px;border:1px solid #ddd">Unique identifier — advanced use</td></tr>
  </tbody>
</table>

<h2>Operators</h2>
<pre><code>// Arithmetic
5 + 3   // 8
10 - 4  // 6
4 * 3   // 12
10 / 2  // 5
10 % 3  // 1 (remainder)
2 ** 3  // 8 (power — 2 to the 3rd)

// Comparison — always returns true or false
5 == '5'   // true  (loose — only checks value)
5 === '5'  // false (strict — checks value AND type) ✅ Use this
5 !== '5'  // true  (strictly not equal)
10 > 5     // true
10 <= 10   // true

// Logical
true && false  // false (AND — both must be true)
true || false  // true  (OR  — at least one must be true)
!true          // false (NOT — flips the boolean)

// Assignment
let x = 10;
x += 5;  // x = 15
x -= 3;  // x = 12
x *= 2;  // x = 24
</code></pre>

<h2>Conditionals</h2>
<pre><code>const age = 20;

// if / else if / else
if (age >= 18) {
  console.log('Adult');
} else if (age >= 13) {
  console.log('Teenager');
} else {
  console.log('Child');
}

// Ternary operator — one-line if/else
const status = age >= 18 ? 'Adult' : 'Minor';

// Switch statement
const day = 'Monday';
switch (day) {
  case 'Monday':
    console.log('Start of the week');
    break;
  case 'Friday':
    console.log('Almost weekend!');
    break;
  default:
    console.log('Midweek');
}
</code></pre>

<h2>Loops</h2>
<pre><code>// for loop
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// while loop
let count = 0;
while (count < 3) {
  console.log(count);
  count++;
}

// for...of — iterate over arrays
const fruits = ['apple', 'banana', 'mango'];
for (const fruit of fruits) {
  console.log(fruit);
}

// for...in — iterate over object keys
const user = { name: 'Alex', age: 25 };
for (const key in user) {
  console.log(key, user[key]); // name Alex, age 25
}
</code></pre>

<h2>Type Conversion</h2>
<pre><code>// String to Number
Number('42')      // 42
parseInt('42px')  // 42
parseFloat('3.14')// 3.14
+'42'             // 42 (unary plus shortcut)

// Number to String
String(42)        // '42'
(42).toString()   // '42'
42 + ''           // '42' (concatenation trick)

// Check type
typeof 'hello'    // 'string'
typeof 42         // 'number'
typeof true       // 'boolean'
typeof undefined  // 'undefined'
typeof null       // 'object' ← known JS quirk!
typeof []         // 'object'
Array.isArray([]) // true ← correct way to check arrays
</code></pre>
    `,
    codeExample: `// Run this in the editor — open browser console to see output

// ===== VARIABLES =====
const name = 'Alex';       // string — never changes
let score = 0;              // number — will change
let isLoggedIn = false;    // boolean

console.log('Name:', name);
console.log('Score:', score);
console.log('Logged in:', isLoggedIn);

// ===== DATA TYPES =====
console.log('\\n--- Data Types ---');
console.log(typeof 'Hello');     // string
console.log(typeof 42);          // number
console.log(typeof true);        // boolean
console.log(typeof undefined);   // undefined
console.log(typeof null);        // object (JS quirk!)
console.log(typeof {});          // object
console.log(Array.isArray([]));  // true

// ===== OPERATORS =====
console.log('\\n--- Operators ---');
console.log(10 + 3);    // 13
console.log(10 % 3);    // 1 (remainder)
console.log(2 ** 8);    // 256 (2 to the power 8)
console.log(5 === '5'); // false (strict equality)
console.log(5 == '5');  // true  (loose equality — avoid!)

// ===== CONDITIONALS =====
console.log('\\n--- Conditionals ---');
const age = 20;

if (age >= 18) {
  console.log('Adult');
} else {
  console.log('Minor');
}

// Ternary — same thing, one line
const status = age >= 18 ? 'Adult' : 'Minor';
console.log('Status:', status);

// Nullish coalescing — use default if null/undefined
const username = null;
const displayName = username ?? 'Guest';
console.log('Display name:', displayName); // Guest

// ===== LOOPS =====
console.log('\\n--- Loops ---');

// for loop
for (let i = 1; i <= 3; i++) {
  console.log('for loop:', i);
}

// for...of on array
const colors = ['red', 'green', 'blue'];
for (const color of colors) {
  console.log('Color:', color);
}

// for...in on object
const person = { name: 'Alex', age: 25, city: 'Mumbai' };
for (const key in person) {
  console.log(key + ':', person[key]);
}

// ===== TYPE CONVERSION =====
console.log('\\n--- Type Conversion ---');
console.log(Number('42'));       // 42
console.log(String(100));        // '100'
console.log(Boolean(0));         // false
console.log(Boolean('hello'));   // true
console.log(Boolean(''));        // false
console.log(Boolean(null));      // false`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>These fundamentals power everything in React and Node.js.
      When you write <code>const [count, setCount] = useState(0)</code> in React,
      that is a const declaration and destructuring (ES6). Every API response you handle
      in Node.js involves checking data types, using conditionals, and looping through arrays.
      JavaScript basics are the foundation of the entire MERN stack.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use <code>const</code> by default — switch to <code>let</code> only when you need to reassign</li>
        <li>✅ Always use <code>===</code> (strict equality) — never <code>==</code></li>
        <li>✅ Use <code>Array.isArray()</code> to check if something is an array</li>
        <li>✅ Use the ternary operator for simple if/else assignments</li>
        <li>✅ Use <code>??</code> (nullish coalescing) for default values instead of <code>||</code></li>
        <li>❌ Never use <code>var</code> — it has function scope and hoisting issues</li>
        <li>❌ Don't rely on type coercion (<code>==</code>) — be explicit</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is the difference between == and === in JavaScript?',
        options: [
          'They are identical',
          '== checks value only. === checks both value AND type.',
          '=== checks value only. == checks type only.',
          '=== is used for strings, == for numbers'
        ],
        correctAnswer: 1,
        explanation: '5 == "5" is true (both equal 5 after type conversion). 5 === "5" is false (number vs string). Always use === to avoid unexpected bugs.'
      },
      {
        question: 'What does typeof null return?',
        options: ['null', 'undefined', 'object', 'boolean'],
        correctAnswer: 2,
        explanation: 'typeof null returns "object" — this is a famous JavaScript bug that has existed since 1995 and was never fixed to avoid breaking old code. Use === null to check for null.'
      },
      {
        question: 'Which variable declaration should you use by default?',
        options: ['var', 'let', 'const', 'Any of them'],
        correctAnswer: 2,
        explanation: 'Use const by default — it prevents accidental reassignment and makes code more predictable. Only use let when you know the value needs to change.'
      },
      {
        question: 'What does this print: console.log(2 ** 10)',
        options: ['20', '1024', '210', '100'],
        correctAnswer: 1,
        explanation: '** is the exponentiation operator. 2 ** 10 = 2 to the power of 10 = 1024.'
      },
      {
        question: 'What is the result of: null ?? "default"',
        options: ['null', 'undefined', '"default"', 'Error'],
        correctAnswer: 2,
        explanation: 'The nullish coalescing operator (??) returns the right side only when the left side is null or undefined. Since null is null, it returns "default".'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – FUNCTIONS
  // =========================================================
  'javascript-functions': {
    intro: `
      <p>A <strong>function</strong> is a reusable block of code that performs a specific task.
      Instead of writing the same logic multiple times, you write it once in a function
      and call it whenever you need it.</p>
      <p>Functions are the foundation of JavaScript — everything in React (components,
      hooks, event handlers) is a function.</p>
    `,
    diagram: `
graph TD
  A["JavaScript Functions"] --> B["Function Declaration"]
  A --> C["Function Expression"]
  A --> D["Arrow Function — ES6"]
  A --> E["Parameters and Arguments"]
  A --> F["Return Values"]
  A --> G["Default Parameters"]
  A --> H["Rest Parameters"]
  A --> I["Higher-Order Functions"]
  I --> J["Callback Functions"]
  I --> K["Functions as Arguments"]
`,
    diagramTitle: 'Types of Functions in JavaScript',
    explanation: `
<h2>3 Ways to Write Functions</h2>
<pre><code>// 1. Function Declaration — hoisted (can use before defining)
function greet(name) {
  return 'Hello, ' + name + '!';
}
console.log(greet('Alex')); // Hello, Alex!

// 2. Function Expression — stored in a variable
const greet = function(name) {
  return 'Hello, ' + name + '!';
};

// 3. Arrow Function — modern, concise syntax (ES6)
const greet = (name) => {
  return 'Hello, ' + name + '!';
};

// Arrow function shorthand — single expression, no braces needed
const greet = (name) => 'Hello, ' + name + '!';

// Single parameter — parentheses optional
const double = n => n * 2;
</code></pre>

<h2>Parameters vs Arguments</h2>
<pre><code>// Parameters = variables in function definition
function add(a, b) {  // a and b are PARAMETERS
  return a + b;
}

// Arguments = actual values you pass in
add(5, 3);  // 5 and 3 are ARGUMENTS
</code></pre>

<h2>Default Parameters</h2>
<pre><code>// If no argument passed, use the default value
function greet(name = 'Guest') {
  return 'Hello, ' + name;
}

console.log(greet('Alex'));  // Hello, Alex
console.log(greet());        // Hello, Guest
</code></pre>

<h2>Rest Parameters — Collect Multiple Arguments</h2>
<pre><code>// ...args collects all extra arguments into an array
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3));        // 6
console.log(sum(1, 2, 3, 4, 5)); // 15
</code></pre>

<h2>Return Values</h2>
<pre><code>function multiply(a, b) {
  return a * b;  // stops function and sends back the value
  console.log('This never runs');  // dead code after return
}

const result = multiply(4, 5);
console.log(result); // 20

// Functions without return → return undefined
function sayHello() {
  console.log('Hello!');
  // no return statement
}
const x = sayHello(); // undefined
</code></pre>

<h2>Higher-Order Functions — Functions That Take Functions</h2>
<pre><code>// A function that accepts another function as argument
function doTwice(action) {
  action();
  action();
}

doTwice(() => console.log('Hello!')); // prints Hello! twice

// Built-in array higher-order functions
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(n => console.log(n));     // run for each
const doubled  = numbers.map(n => n * 2);      // [2,4,6,8,10]
const evens    = numbers.filter(n => n % 2 === 0); // [2,4]
const total    = numbers.reduce((sum, n) => sum + n, 0); // 15
</code></pre>

<h2>Immediately Invoked Function Expression (IIFE)</h2>
<pre><code>// Runs immediately — used to create a private scope
(function() {
  const secret = 'hidden';
  console.log('Runs right away!');
})();
// secret is not accessible here
</code></pre>

<h2>Arrow Functions and Regular Functions — Key Difference</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#7c3aed;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Feature</th><th style="padding:8px;border:1px solid #ddd">Regular Function</th><th style="padding:8px;border:1px solid #ddd">Arrow Function</th></tr>
  </thead>
  <tbody>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd"><code>this</code> binding</td><td style="padding:8px;border:1px solid #ddd">Has its own <code>this</code></td><td style="padding:8px;border:1px solid #ddd">Inherits <code>this</code> from parent</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Hoisting</td><td style="padding:8px;border:1px solid #ddd">Yes (declarations)</td><td style="padding:8px;border:1px solid #ddd">No</td></tr>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd"><code>arguments</code> object</td><td style="padding:8px;border:1px solid #ddd">Has it</td><td style="padding:8px;border:1px solid #ddd">Does not have it</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Used as constructor</td><td style="padding:8px;border:1px solid #ddd">Yes (<code>new</code>)</td><td style="padding:8px;border:1px solid #ddd">No</td></tr>
    <tr style="background:#faf5ff"><td style="padding:8px;border:1px solid #ddd">Use in React</td><td style="padding:8px;border:1px solid #ddd">useEffect callbacks</td><td style="padding:8px;border:1px solid #ddd">Event handlers, map, filter</td></tr>
  </tbody>
</table>
    `,
    codeExample: `// ===== FUNCTION BASICS =====
function square(n) {
  return n * n;
}
console.log(square(5));  // 25

// ===== ARROW FUNCTIONS =====
const cube = n => n ** 3;
console.log(cube(3));    // 27

// Multi-line arrow function
const divide = (a, b) => {
  if (b === 0) return 'Cannot divide by zero';
  return a / b;
};
console.log(divide(10, 2));  // 5
console.log(divide(10, 0));  // Cannot divide by zero

// ===== DEFAULT PARAMETERS =====
const greet = (name = 'Guest', greeting = 'Hello') => {
  return greeting + ', ' + name + '!';
};
console.log(greet());              // Hello, Guest!
console.log(greet('Alex'));        // Hello, Alex!
console.log(greet('Alex', 'Hi')); // Hi, Alex!

// ===== REST PARAMETERS =====
const sumAll = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sumAll(1, 2, 3, 4, 5)); // 15

// ===== CALLBACK FUNCTIONS =====
const numbers = [3, 1, 4, 1, 5, 9, 2, 6];

// map — transform each element
const doubled = numbers.map(n => n * 2);
console.log('Doubled:', doubled);

// filter — keep elements that pass the test
const bigNumbers = numbers.filter(n => n > 4);
console.log('Greater than 4:', bigNumbers);

// reduce — combine all elements into one value
const total = numbers.reduce((sum, n) => sum + n, 0);
console.log('Sum:', total);

// find — first element that matches
const firstBig = numbers.find(n => n > 4);
console.log('First > 4:', firstBig);

// every / some
console.log('All positive?', numbers.every(n => n > 0));  // true
console.log('Any > 8?',      numbers.some(n => n > 8));   // true

// ===== HIGHER-ORDER FUNCTIONS =====
function applyTwice(fn, value) {
  return fn(fn(value));
}
const addTen = x => x + 10;
console.log(applyTwice(addTen, 5)); // 25 (5+10=15, 15+10=25)

// ===== FUNCTION RETURNING FUNCTION =====
function multiplier(factor) {
  return n => n * factor;
}
const triple = multiplier(3);
const half   = multiplier(0.5);
console.log(triple(7)); // 21
console.log(half(20));  // 10`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>In React, every component IS a function. Event handlers like
      <code>onClick={() => setCount(count + 1)}</code> are arrow functions.
      <code>array.map(item => &lt;Card key={item.id} {...item} /&gt;)</code> is a
      higher-order function rendering your list. In Node.js, callbacks and arrow functions
      are used in every route handler, middleware, and database query.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Prefer arrow functions for callbacks and short functions</li>
        <li>✅ Use function declarations for main named functions (they are hoisted)</li>
        <li>✅ Use default parameters instead of checking arguments inside the function</li>
        <li>✅ Keep functions small — one function, one job</li>
        <li>✅ Name functions clearly — <code>getUserById</code> not <code>getStuff</code></li>
        <li>✅ Return early to avoid deeply nested if/else</li>
        <li>❌ Don't modify function parameters directly (treat them as read-only)</li>
        <li>❌ Avoid functions longer than 20-30 lines — break them up</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is an arrow function shorthand for a single expression?',
        options: [
          'const add = (a, b) => { return a + b; }',
          'const add = (a, b) => a + b',
          'function add(a, b) => a + b',
          'const add = a, b -> a + b'
        ],
        correctAnswer: 1,
        explanation: 'When an arrow function has a single expression, you can omit the curly braces and the return keyword. The expression is automatically returned.'
      },
      {
        question: 'What does the .map() array method do?',
        options: [
          'Finds one element matching a condition',
          'Creates a new array by transforming every element',
          'Filters out elements that don\'t match',
          'Combines all elements into one value'
        ],
        correctAnswer: 1,
        explanation: '.map() creates a NEW array where each element is the result of calling the callback on each original element. The original array is not changed.'
      },
      {
        question: 'What are rest parameters used for?',
        options: [
          'To pause a function',
          'To collect any number of arguments into an array',
          'To define default values',
          'To return multiple values'
        ],
        correctAnswer: 1,
        explanation: 'Rest parameters (...args) collect all remaining arguments into an array. function sum(...numbers) lets you call sum(1,2,3,4,5) and numbers will be [1,2,3,4,5].'
      },
      {
        question: 'What is a higher-order function?',
        options: [
          'A function with more than 5 parameters',
          'A function that runs faster than others',
          'A function that takes another function as an argument or returns a function',
          'A function defined inside a class'
        ],
        correctAnswer: 2,
        explanation: 'Higher-order functions take functions as arguments or return functions. Examples: .map(), .filter(), .reduce(), and any function that accepts a callback.'
      }
    ]
  },

  // =========================================================
  // JAVASCRIPT – ARRAYS
  // =========================================================
  'javascript-arrays': {
    intro: `
      <p>An <strong>array</strong> is an ordered list of values. It is the most commonly used
      data structure in JavaScript — you will use arrays constantly in React to render lists,
      manage state, and handle API data.</p>
      <p>JavaScript arrays come with powerful built-in methods like
      <code>map</code>, <code>filter</code>, <code>reduce</code>, and many more.</p>
    `,
    diagram: `
graph TD
  A["JavaScript Array"] --> B["Create — literals, new Array"]
  A --> C["Access — index 0,1,2..."]
  A --> D["Modify — push, pop, splice"]
  A --> E["Iterate — forEach, for...of"]
  A --> F["Transform — map, filter, reduce"]
  A --> G["Search — find, indexOf, includes"]
  A --> H["Sort — sort, reverse"]
  A --> I["Combine — concat, spread, flat"]
`,
    diagramTitle: 'Array Methods Overview',
    explanation: `
<h2>Creating Arrays</h2>
<pre><code>// Array literal (most common)
const fruits = ['apple', 'banana', 'mango'];
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, 'hello', true, null]; // mixed types allowed

// Array constructor (rare)
const arr = new Array(3); // [empty, empty, empty]

// Array.from — create from something array-like
const letters = Array.from('hello'); // ['h','e','l','l','o']
const range   = Array.from({ length: 5 }, (_, i) => i + 1); // [1,2,3,4,5]
</code></pre>

<h2>Accessing and Modifying Elements</h2>
<pre><code>const fruits = ['apple', 'banana', 'mango'];

// Access by index (starts at 0)
fruits[0]  // 'apple'
fruits[1]  // 'banana'
fruits[fruits.length - 1]  // 'mango' (last element)
fruits.at(-1)  // 'mango' (newer syntax — negative index)

// Modify
fruits[1] = 'blueberry'; // ['apple', 'blueberry', 'mango']
</code></pre>

<h2>The Most Important Array Methods</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Method</th><th style="padding:8px;border:1px solid #ddd">What it does</th><th style="padding:8px;border:1px solid #ddd">Mutates original?</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>push(x)</code></td><td style="padding:8px;border:1px solid #ddd">Add to end</td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>pop()</code></td><td style="padding:8px;border:1px solid #ddd">Remove from end, returns removed</td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>unshift(x)</code></td><td style="padding:8px;border:1px solid #ddd">Add to beginning</td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>shift()</code></td><td style="padding:8px;border:1px solid #ddd">Remove from beginning</td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>splice(i, n)</code></td><td style="padding:8px;border:1px solid #ddd">Remove/insert at index</td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>map(fn)</code></td><td style="padding:8px;border:1px solid #ddd">Transform each element → new array</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>filter(fn)</code></td><td style="padding:8px;border:1px solid #ddd">Keep elements where fn returns true</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>reduce(fn, init)</code></td><td style="padding:8px;border:1px solid #ddd">Combine all elements into one value</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>find(fn)</code></td><td style="padding:8px;border:1px solid #ddd">First element where fn is true</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>findIndex(fn)</code></td><td style="padding:8px;border:1px solid #ddd">Index of first match</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>includes(x)</code></td><td style="padding:8px;border:1px solid #ddd">Does array contain x? → boolean</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>indexOf(x)</code></td><td style="padding:8px;border:1px solid #ddd">Index of x, -1 if not found</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>slice(s, e)</code></td><td style="padding:8px;border:1px solid #ddd">Extract a portion → new array</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>sort(fn)</code></td><td style="padding:8px;border:1px solid #ddd">Sort in place</td><td style="padding:8px;border:1px solid #ddd">✅ Yes</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>flat(depth)</code></td><td style="padding:8px;border:1px solid #ddd">Flatten nested arrays</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>join(sep)</code></td><td style="padding:8px;border:1px solid #ddd">Array to string</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd"><code>every(fn)</code></td><td style="padding:8px;border:1px solid #ddd">Do ALL elements pass fn?</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd"><code>some(fn)</code></td><td style="padding:8px;border:1px solid #ddd">Do ANY elements pass fn?</td><td style="padding:8px;border:1px solid #ddd">❌ No</td></tr>
  </tbody>
</table>

<h2>Spread Operator with Arrays</h2>
<pre><code>const a = [1, 2, 3];
const b = [4, 5, 6];

// Combine arrays
const combined = [...a, ...b]; // [1,2,3,4,5,6]

// Copy an array
const copy = [...a]; // [1,2,3] — new array, not a reference

// Add elements without mutating
const withFour = [...a, 4]; // [1,2,3,4]

// Pass array as function arguments
Math.max(...a); // 3
</code></pre>

<h2>Destructuring Arrays</h2>
<pre><code>const rgb = [255, 128, 0];

// Old way
const red   = rgb[0];
const green = rgb[1];

// Destructuring
const [red, green, blue] = rgb;
console.log(red, green, blue); // 255 128 0

// Skip elements
const [first, , third] = rgb; // skip index 1

// With rest
const [head, ...tail] = [1, 2, 3, 4];
// head = 1, tail = [2,3,4]

// Swap variables
let x = 1, y = 2;
[x, y] = [y, x]; // x=2, y=1
</code></pre>
    `,
    codeExample: `const products = [
  { id: 1, name: 'Laptop',  price: 999,  category: 'Electronics', inStock: true },
  { id: 2, name: 'Phone',   price: 699,  category: 'Electronics', inStock: false },
  { id: 3, name: 'Desk',    price: 299,  category: 'Furniture',   inStock: true },
  { id: 4, name: 'Chair',   price: 199,  category: 'Furniture',   inStock: true },
  { id: 5, name: 'Monitor', price: 399,  category: 'Electronics', inStock: true },
];

// ===== MAP — transform =====
const names = products.map(p => p.name);
console.log('Names:', names);

const withDiscount = products.map(p => ({
  ...p,
  discountedPrice: (p.price * 0.9).toFixed(2)
}));
console.log('With 10% discount:', withDiscount[0].discountedPrice);

// ===== FILTER — keep matching =====
const inStock = products.filter(p => p.inStock);
console.log('In stock:', inStock.length);

const electronics = products.filter(p => p.category === 'Electronics');
console.log('Electronics:', electronics.map(p => p.name));

// ===== REDUCE — combine =====
const totalValue = products.reduce((sum, p) => sum + p.price, 0);
console.log('Total value: $' + totalValue);

// Group by category using reduce
const byCategory = products.reduce((groups, p) => {
  const key = p.category;
  groups[key] = groups[key] ? [...groups[key], p.name] : [p.name];
  return groups;
}, {});
console.log('By category:', byCategory);

// ===== FIND =====
const laptop = products.find(p => p.name === 'Laptop');
console.log('Found:', laptop.name, '$' + laptop.price);

// ===== SORT =====
const byPrice = [...products].sort((a, b) => a.price - b.price);
console.log('Cheapest first:', byPrice.map(p => p.name + ' $' + p.price));

// ===== CHAIN METHODS =====
// Get names of in-stock electronics sorted by price
const result = products
  .filter(p => p.inStock && p.category === 'Electronics')
  .sort((a, b) => a.price - b.price)
  .map(p => p.name + ' - $' + p.price);

console.log('In-stock electronics by price:', result);

// ===== SPREAD & DESTRUCTURING =====
const [first, ...rest] = products;
console.log('First product:', first.name);
console.log('Remaining count:', rest.length);

const updatedProducts = products.map(p =>
  p.id === 2 ? { ...p, inStock: true } : p
);
console.log('Phone now in stock:', updatedProducts[1].inStock);`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>In React, you use arrays constantly. Rendering a list:
      <code>users.map(user => &lt;UserCard key={user.id} {...user} /&gt;)</code>.
      Filtering a search result: <code>items.filter(i => i.title.includes(query))</code>.
      Updating one item in state without mutating:
      <code>setItems(items.map(i => i.id === id ? {...i, done: true} : i))</code>.
      Every one of these is a JavaScript array method.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Prefer non-mutating methods (map, filter, slice) over mutating ones in React</li>
        <li>✅ Always spread an array before sorting: <code>[...arr].sort()</code></li>
        <li>✅ Provide a comparator to sort: <code>.sort((a,b) => a - b)</code> for numbers</li>
        <li>✅ Chain array methods for readable data transformations</li>
        <li>✅ Use <code>.at(-1)</code> to get the last element</li>
        <li>✅ Use <code>Array.from({length: n}, (_, i) => i)</code> to create ranges</li>
        <li>❌ Never use <code>delete arr[i]</code> — use <code>filter</code> instead</li>
        <li>❌ Avoid mutating arrays directly when using React state</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Which method creates a NEW array without changing the original?',
        options: ['push()', 'splice()', 'map()', 'sort()'],
        correctAnswer: 2,
        explanation: 'map() returns a NEW array with transformed elements — the original is untouched. push() and splice() mutate the original. sort() also mutates in place.'
      },
      {
        question: 'What does [1,2,3].filter(n => n > 1) return?',
        options: ['[1,2,3]', '[2,3]', '[1]', 'true'],
        correctAnswer: 1,
        explanation: 'filter() keeps only elements where the callback returns true. n > 1 is true for 2 and 3, so the result is [2,3].'
      },
      {
        question: 'What does the spread operator do in: const b = [...a]?',
        options: [
          'Makes a reference to the same array',
          'Creates a shallow copy of array a',
          'Reverses the array',
          'Flattens the array'
        ],
        correctAnswer: 1,
        explanation: '[...a] creates a new array with the same elements as a. This is a shallow copy — changing b will not affect a. Important when working with React state.'
      },
      {
        question: 'How do you correctly sort numbers in ascending order?',
        options: [
          '[3,1,2].sort()',
          '[3,1,2].sort((a,b) => a - b)',
          '[3,1,2].sort((a,b) => b - a)',
          '[3,1,2].orderBy()'
        ],
        correctAnswer: 1,
        explanation: '.sort() without a comparator sorts by string value, which gives wrong results for numbers (10 < 9 alphabetically). Always use .sort((a,b) => a - b) for ascending number sort.'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – OBJECTS
  // =========================================================
  'javascript-objects': {
    intro: `
      <p>An <strong>object</strong> is a collection of key-value pairs.
      It is JavaScript's most important data structure — everything in JS is either
      a primitive (string, number, boolean) or an object.</p>
      <p>You will use objects everywhere: API responses, React state, component props,
      MongoDB documents, Express request/response — all are objects.</p>
    `,
    diagram: `
graph TD
  A["JavaScript Object"] --> B["Properties — key: value pairs"]
  A --> C["Methods — functions as values"]
  A --> D["Nested Objects"]
  A --> E["Destructuring — extract values"]
  A --> F["Spread Operator — copy and merge"]
  A --> G["Object Methods — keys, values, entries"]
  A --> H["Optional Chaining ?."]
`,
    diagramTitle: 'JavaScript Objects Overview',
    explanation: `
<h2>Creating Objects</h2>
<pre><code>// Object literal (most common)
const user = {
  name: 'Alex',
  age: 25,
  email: 'alex@example.com',
  isActive: true,
  address: {              // nested object
    city: 'Mumbai',
    country: 'India'
  },
  greet() {               // method shorthand
    return 'Hi, I am ' + this.name;
  }
};
</code></pre>

<h2>Accessing Properties</h2>
<pre><code>// Dot notation (when you know the key name)
user.name        // 'Alex'
user.address.city // 'Mumbai'

// Bracket notation (when key is dynamic or has special chars)
user['name']          // 'Alex'
const key = 'email';
user[key]             // 'alex@example.com'

// Optional chaining — safe access (won't throw if undefined)
user?.address?.zip    // undefined (no error)
user?.phone?.number   // undefined (no error)
</code></pre>

<h2>Modifying Objects</h2>
<pre><code>// Add a property
user.phone = '9876543210';

// Update a property
user.age = 26;

// Delete a property
delete user.isActive;

// Check if property exists
'name' in user       // true
user.hasOwnProperty('name') // true
</code></pre>

<h2>Object Destructuring</h2>
<pre><code>const user = { name: 'Alex', age: 25, city: 'Mumbai' };

// Basic destructuring
const { name, age } = user;
console.log(name, age); // Alex 25

// Rename while destructuring
const { name: fullName } = user;
console.log(fullName); // Alex

// Default values
const { role = 'user' } = user;
console.log(role); // 'user' (default — not in object)

// Nested destructuring
const { address: { city } } = { address: { city: 'Delhi' } };
console.log(city); // Delhi

// In function parameters — very common in React
function showUser({ name, age, role = 'user' }) {
  return name + ' is ' + age + ', role: ' + role;
}
showUser(user);
</code></pre>

<h2>Spread Operator with Objects</h2>
<pre><code>const defaults = { theme: 'light', lang: 'en', notifications: true };
const overrides = { theme: 'dark', fontSize: 16 };

// Merge objects (later properties win)
const settings = { ...defaults, ...overrides };
// { theme:'dark', lang:'en', notifications:true, fontSize:16 }

// Copy an object (shallow)
const copy = { ...user };

// Add/update without mutating (very common in React state)
const updatedUser = { ...user, age: 26 }; // user.age unchanged

// Remove a property without mutating
const { password, ...safeUser } = user; // safeUser has no password
</code></pre>

<h2>Object.keys(), Object.values(), Object.entries()</h2>
<pre><code>const scores = { math: 90, science: 85, english: 78 };

Object.keys(scores)    // ['math', 'science', 'english']
Object.values(scores)  // [90, 85, 78]
Object.entries(scores) // [['math',90], ['science',85], ['english',78]]

// Iterate with entries
for (const [subject, score] of Object.entries(scores)) {
  console.log(subject + ': ' + score);
}

// Convert back from entries
const doubled = Object.fromEntries(
  Object.entries(scores).map(([k, v]) => [k, v * 2])
);
</code></pre>

<h2>Shorthand Property Names (ES6)</h2>
<pre><code>const name = 'Alex';
const age = 25;

// Old way
const user = { name: name, age: age };

// Shorthand (key and variable name are same)
const user = { name, age }; // { name: 'Alex', age: 25 }
</code></pre>

<h2>Computed Property Names</h2>
<pre><code>const field = 'email';
const value = 'alex@example.com';

// Dynamic key
const obj = { [field]: value };  // { email: 'alex@example.com' }

// Useful in React state updates
const handleChange = (field, value) => {
  setState(prev => ({ ...prev, [field]: value }));
};
</code></pre>
    `,
    codeExample: `// ===== CREATING OBJECTS =====
const user = {
  id: 1,
  name: 'Alex Johnson',
  age: 28,
  email: 'alex@example.com',
  skills: ['React', 'Node.js', 'MongoDB'],
  address: {
    city: 'Mumbai',
    country: 'India'
  },
  // Method shorthand
  introduce() {
    return \`Hi! I'm \${this.name}, \${this.age} years old.\`;
  }
};

console.log(user.name);             // Alex Johnson
console.log(user.address.city);     // Mumbai
console.log(user.skills[0]);        // React
console.log(user.introduce());

// ===== OPTIONAL CHAINING =====
console.log(user?.address?.zip);    // undefined (no error)
console.log(user?.phone?.number);   // undefined (no error)

// ===== DESTRUCTURING =====
const { name, age, skills, address: { city } } = user;
console.log(\`\${name}, \${age}, from \${city}\`);

// Function with destructured parameter (React-style)
function UserCard({ name, age, skills = [], role = 'Member' }) {
  return \`[\${role}] \${name} (\${age}) — Skills: \${skills.join(', ')}\`;
}
console.log(UserCard(user));

// ===== SPREAD — non-mutating updates =====
const updatedUser = { ...user, age: 29, role: 'Admin' };
console.log('Original age:', user.age);       // 28 — unchanged
console.log('Updated age:', updatedUser.age); // 29

// Simulate React state update pattern
let state = { count: 0, name: 'Guest', isLoading: false };
state = { ...state, count: state.count + 1 };
console.log('Count:', state.count);  // 1

// ===== Object.keys / values / entries =====
const scores = { math: 92, science: 88, english: 76, history: 81 };

const average = Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length;
console.log('Average score:', average.toFixed(1));

// Find highest score
const highest = Object.entries(scores).reduce(
  (best, [sub, score]) => score > best.score ? { subject: sub, score } : best,
  { subject: '', score: 0 }
);
console.log('Highest:', highest.subject, highest.score);

// ===== COMPUTED PROPERTY NAMES =====
const fields = ['name', 'email', 'age'];
const values = ['Bob', 'bob@test.com', 30];

const record = fields.reduce((obj, field, i) => ({
  ...obj, [field]: values[i]
}), {});
console.log('Record:', record);

// ===== REMOVE PASSWORD (common API pattern) =====
const fullUser = { name: 'Alex', email: 'a@b.com', password: 'secret123' };
const { password, ...publicUser } = fullUser;
console.log('Safe to send:', publicUser); // no password!`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>Objects are everywhere in MERN. An Express request body is an object:
      <code>req.body = { email: 'a@b.com', password: '123' }</code>.
      A MongoDB document is an object. React component props are an object.
      When you do <code>const { name, email } = req.body</code> in a Node.js
      controller, that is object destructuring. When you do
      <code>setState(prev => ({ ...prev, count: prev.count + 1 }))</code>
      in React, that is the object spread pattern.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use object destructuring in function parameters — cleaner than accessing props.x everywhere</li>
        <li>✅ Use spread to update objects without mutation: <code>{ ...old, updated: value }</code></li>
        <li>✅ Use optional chaining <code>?.</code> before accessing deeply nested properties</li>
        <li>✅ Use <code>??</code> for default values: <code>user.role ?? 'guest'</code></li>
        <li>✅ Use shorthand properties when key and variable name match</li>
        <li>✅ Remove sensitive fields before sending API responses: <code>const { password, ...safe } = user</code></li>
        <li>❌ Don't mutate objects directly in React state — always spread first</li>
        <li>❌ Avoid deeply nested objects when possible — flatten your data structure</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does optional chaining (?.) do?',
        options: [
          'Makes a property optional in a class',
          'Safely accesses nested properties — returns undefined instead of throwing an error',
          'Checks if two objects are equal',
          'Creates an optional parameter'
        ],
        correctAnswer: 1,
        explanation: 'obj?.prop returns undefined if obj is null or undefined, instead of throwing a TypeError. user?.address?.city is safe even if address does not exist.'
      },
      {
        question: 'How do you add a new property to an object without mutating it?',
        options: [
          'obj.newProp = value',
          'Object.add(obj, newProp, value)',
          '{ ...obj, newProp: value }',
          'obj.push({ newProp: value })'
        ],
        correctAnswer: 2,
        explanation: 'The spread operator creates a NEW object with all existing properties plus the new one. The original object is unchanged — essential for React state management.'
      },
      {
        question: 'What does Object.entries({ a: 1, b: 2 }) return?',
        options: [
          '["a", "b"]',
          '[1, 2]',
          '[["a",1], ["b",2]]',
          '{ a: 1, b: 2 }'
        ],
        correctAnswer: 2,
        explanation: 'Object.entries() returns an array of [key, value] pairs. It is useful for iterating objects with for...of or transforming with array methods like map.'
      },
      {
        question: 'What is a computed property name?',
        options: [
          'A property whose value is calculated',
          'A property whose KEY is a dynamic variable: { [variable]: value }',
          'A property added by the browser automatically',
          'A read-only property'
        ],
        correctAnswer: 1,
        explanation: 'Computed property names use square brackets to use a variable as a key: const key = "name"; const obj = { [key]: "Alex" } creates { name: "Alex" }.'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – DOM MANIPULATION
  // =========================================================
  'javascript-dom': {
    intro: `
      <p>The <strong>DOM (Document Object Model)</strong> is the browser's
      representation of your HTML page as a JavaScript object tree.
      Using JavaScript, you can read, create, update, and delete any element
      on the page — making it dynamic and interactive.</p>
      <p>Understanding the DOM is essential before learning React, because
      React is essentially a smarter, more efficient way to manipulate the DOM.</p>
    `,
    diagram: `
graph TD
  A["document — root of DOM"] --> B["html"]
  B --> C["head"]
  B --> D["body"]
  D --> E["header"]
  D --> F["main"]
  D --> G["footer"]
  F --> H["h1"]
  F --> I["p"]
  F --> J["div.card"]
  J --> K["img"]
  J --> L["span"]
`,
    diagramTitle: 'DOM Tree Structure',
    explanation: `
<h2>Selecting Elements</h2>
<pre><code>// By ID — returns one element or null
const header = document.getElementById('header');

// By CSS selector — returns first match
const btn = document.querySelector('.btn-primary');
const h1  = document.querySelector('h1');

// By CSS selector — returns ALL matches (NodeList)
const cards = document.querySelectorAll('.card');
const links = document.querySelectorAll('nav a');

// Iterate NodeList
cards.forEach(card => console.log(card.textContent));

// Old methods (still work, but use querySelector instead)
document.getElementsByClassName('btn')  // HTMLCollection
document.getElementsByTagName('p')      // HTMLCollection
</code></pre>

<h2>Reading and Changing Content</h2>
<pre><code>const heading = document.querySelector('h1');

// Read content
heading.textContent  // plain text (no HTML)
heading.innerHTML    // text with HTML tags

// Set content
heading.textContent = 'New Heading';
heading.innerHTML   = '&lt;span&gt;New &lt;em&gt;Heading&lt;/em&gt;&lt;/span&gt;';

// Input values
const input = document.querySelector('#email');
input.value  // read value
input.value = 'test@example.com'; // set value
</code></pre>

<h2>Reading and Changing Styles</h2>
<pre><code>const box = document.querySelector('.box');

// Inline styles (sets style attribute)
box.style.backgroundColor = '#0284c7';
box.style.fontSize = '18px';
box.style.display = 'none';  // hide element

// CSS Classes (recommended over inline styles)
box.classList.add('active');       // add a class
box.classList.remove('hidden');    // remove a class
box.classList.toggle('dark');      // add if absent, remove if present
box.classList.contains('active');  // true/false — check
box.classList.replace('old','new');// swap class
</code></pre>

<h2>Reading and Changing Attributes</h2>
<pre><code>const img = document.querySelector('img');
const link = document.querySelector('a');

// Read
img.getAttribute('src')   // 'photo.jpg'
link.getAttribute('href') // 'https://...'
img.src     // same as getAttribute('src')
link.href   // same

// Set
img.setAttribute('src', 'new-photo.jpg');
img.alt = 'New description';
link.href = 'https://newsite.com';

// Remove
img.removeAttribute('alt');

// Data attributes
// HTML: <div data-user-id="42" data-role="admin">
const div = document.querySelector('[data-user-id]');
div.dataset.userId   // '42'
div.dataset.role     // 'admin'
</code></pre>

<h2>Creating and Inserting Elements</h2>
<pre><code>// Create a new element
const card = document.createElement('div');
card.className = 'card';
card.innerHTML = '&lt;h3&gt;New Card&lt;/h3&gt;&lt;p&gt;Some content&lt;/p&gt;';

// Insert methods
const container = document.querySelector('#container');
container.appendChild(card);              // add as last child
container.prepend(card);                  // add as first child
container.insertBefore(card, otherChild); // insert before specific element

// Modern insertAdjacentElement
container.insertAdjacentElement('beforeend', card);

// Remove element
card.remove();                // remove itself
container.removeChild(card);  // remove specific child
</code></pre>

<h2>Traversing the DOM</h2>
<pre><code>const item = document.querySelector('.item');

item.parentElement        // parent node
item.children             // direct children (HTMLCollection)
item.firstElementChild    // first child element
item.lastElementChild     // last child element
item.nextElementSibling   // next sibling
item.previousElementSibling // previous sibling
item.closest('.card')     // walk up to find matching ancestor
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>DOM Manipulation Demo</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { font-family: Arial; max-width: 700px; margin: 20px auto; padding: 20px; background: #f8fafc; }
    h2 { color: #0284c7; margin-top: 28px; border-bottom: 2px solid #e0f2fe; padding-bottom: 6px; }
    .card { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; margin: 10px 0; }
    .card.highlighted { border-color: #0284c7; background: #f0f9ff; }
    .btn { padding: 8px 16px; border-radius: 6px; border: none; cursor: pointer; font-size: 13px; font-weight: bold; }
    .btn-primary { background: #0284c7; color: white; }
    .btn-danger  { background: #dc2626; color: white; }
    .btn-success { background: #059669; color: white; }
    input { padding: 8px 12px; border: 1.5px solid #d1d5db; border-radius: 6px; width: 200px; }
    input:focus { outline: none; border-color: #0284c7; }
    #counter-display { font-size: 48px; font-weight: bold; color: #0284c7; text-align: center; padding: 20px; }
    #todo-list { list-style: none; padding: 0; }
    #todo-list li { display: flex; justify-content: space-between; align-items: center;
                    padding: 10px 14px; background: white; border: 1px solid #e2e8f0;
                    border-radius: 6px; margin-bottom: 6px; }
    #todo-list li.done span { text-decoration: line-through; color: #94a3b8; }
  </style>
</head>
<body>

  <h1>DOM Manipulation Demo</h1>

  <!-- 1. Change Text Content -->
  <h2>1. Read and Change Text</h2>
  <p id="message" class="card">This is the original message.</p>
  <button class="btn btn-primary" onclick="changeText()">Change Text</button>
  <button class="btn btn-success" onclick="resetText()" style="margin-left:8px">Reset</button>

  <!-- 2. Toggle Class -->
  <h2>2. Toggle CSS Classes</h2>
  <div id="toggle-card" class="card">
    This card can be highlighted. Click the button!
  </div>
  <button class="btn btn-primary" onclick="toggleHighlight()" style="margin-top:8px">
    Toggle Highlight
  </button>

  <!-- 3. Counter -->
  <h2>3. Counter</h2>
  <div id="counter-display">0</div>
  <div style="display:flex;gap:8px;justify-content:center">
    <button class="btn btn-danger"  onclick="changeCount(-1)">− Decrement</button>
    <button class="btn btn-primary" onclick="resetCount()">Reset</button>
    <button class="btn btn-success" onclick="changeCount(1)">+ Increment</button>
  </div>

  <!-- 4. Create and Remove Elements -->
  <h2>4. Add and Remove Elements</h2>
  <div id="cards-container" style="margin-bottom:12px">
    <div class="card">Card 1 (original)</div>
  </div>
  <div style="display:flex;gap:8px">
    <button class="btn btn-success" onclick="addCard()">Add Card</button>
    <button class="btn btn-danger"  onclick="removeLastCard()">Remove Last</button>
  </div>

  <!-- 5. Todo List -->
  <h2>5. Mini Todo App</h2>
  <div style="display:flex;gap:8px;margin-bottom:12px">
    <input type="text" id="todo-input" placeholder="Add a task..." onkeydown="if(event.key==='Enter') addTodo()">
    <button class="btn btn-primary" onclick="addTodo()">Add</button>
  </div>
  <ul id="todo-list"></ul>
  <p id="todo-empty" style="color:#94a3b8;font-size:14px">No tasks yet. Add one above!</p>

  <script>
    // ── 1. Change text ──
    function changeText() {
      const msg = document.getElementById('message');
      msg.textContent = 'Text changed by JavaScript! 🎉';
      msg.style.color = '#059669';
    }
    function resetText() {
      const msg = document.getElementById('message');
      msg.textContent = 'This is the original message.';
      msg.style.color = '';
    }

    // ── 2. Toggle class ──
    function toggleHighlight() {
      document.getElementById('toggle-card').classList.toggle('highlighted');
    }

    // ── 3. Counter ──
    let count = 0;
    function changeCount(delta) {
      count += delta;
      const display = document.getElementById('counter-display');
      display.textContent = count;
      display.style.color = count > 0 ? '#059669' : count < 0 ? '#dc2626' : '#0284c7';
    }
    function resetCount() {
      count = 0;
      const display = document.getElementById('counter-display');
      display.textContent = 0;
      display.style.color = '#0284c7';
    }

    // ── 4. Add / Remove Cards ──
    let cardCount = 1;
    function addCard() {
      cardCount++;
      const container = document.getElementById('cards-container');
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = \`<strong>Card \${cardCount}</strong> (added dynamically)
        <button style="float:right;background:none;border:none;color:#dc2626;cursor:pointer;font-size:14px"
          onclick="this.parentElement.remove()">✕</button>\`;
      container.appendChild(card);
    }
    function removeLastCard() {
      const container = document.getElementById('cards-container');
      const last = container.lastElementChild;
      if (last) last.remove();
    }

    // ── 5. Todo List ──
    const todos = [];
    function addTodo() {
      const input = document.getElementById('todo-input');
      const text = input.value.trim();
      if (!text) return;
      todos.push({ id: Date.now(), text, done: false });
      input.value = '';
      renderTodos();
    }
    function toggleTodo(id) {
      const todo = todos.find(t => t.id === id);
      if (todo) todo.done = !todo.done;
      renderTodos();
    }
    function deleteTodo(id) {
      const index = todos.findIndex(t => t.id === id);
      if (index > -1) todos.splice(index, 1);
      renderTodos();
    }
    function renderTodos() {
      const list  = document.getElementById('todo-list');
      const empty = document.getElementById('todo-empty');
      empty.style.display = todos.length === 0 ? 'block' : 'none';
      list.innerHTML = todos.map(todo => \`
        <li class="\${todo.done ? 'done' : ''}">
          <span onclick="toggleTodo(\${todo.id})" style="cursor:pointer;flex:1">
            \${todo.done ? '✅' : '⬜'} \${todo.text}
          </span>
          <button onclick="deleteTodo(\${todo.id})"
            style="background:none;border:none;color:#dc2626;cursor:pointer;font-size:16px">✕</button>
        </li>
      \`).join('');
    }
  </script>
</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>React is a layer on top of the DOM. When you call <code>setState</code>, React
      figures out what changed and updates only those DOM nodes — this is the Virtual DOM.
      Understanding raw DOM manipulation helps you understand why React exists and what
      it is doing for you. In vanilla JavaScript projects and browser extensions,
      you still use the DOM directly.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use <code>querySelector</code> / <code>querySelectorAll</code> — more flexible than older methods</li>
        <li>✅ Use <code>classList</code> to manage classes — cleaner than toggling inline styles</li>
        <li>✅ Use <code>textContent</code> for plain text (safer than innerHTML)</li>
        <li>✅ Use <code>innerHTML</code> only when you need HTML markup, and only with trusted content</li>
        <li>✅ Use data attributes (<code>data-id</code>) to store extra info on elements</li>
        <li>❌ Never insert user input directly into <code>innerHTML</code> — XSS security risk</li>
        <li>❌ Avoid selecting elements inside loops — cache them in a variable first</li>
        <li>❌ Don't manipulate DOM inside React — let React handle it</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Which method selects the FIRST element matching a CSS selector?',
        options: [
          'document.getElementById()',
          'document.querySelectorAll()',
          'document.querySelector()',
          'document.getElement()'
        ],
        correctAnswer: 2,
        explanation: 'querySelector() returns the first matching element, or null if none found. querySelectorAll() returns ALL matches as a NodeList.'
      },
      {
        question: 'What is the difference between textContent and innerHTML?',
        options: [
          'They are identical',
          'textContent returns plain text only. innerHTML includes HTML tags.',
          'innerHTML is faster than textContent',
          'textContent works only on divs'
        ],
        correctAnswer: 1,
        explanation: 'textContent gets/sets only the text, stripping HTML tags. innerHTML includes the HTML markup. For security, use textContent when setting user-provided content to prevent XSS attacks.'
      },
      {
        question: 'What does classList.toggle("active") do?',
        options: [
          'Always adds the class "active"',
          'Always removes the class "active"',
          'Adds "active" if absent, removes it if present',
          'Checks if "active" class exists'
        ],
        correctAnswer: 2,
        explanation: 'toggle() adds the class if the element does not have it, and removes it if it does. Perfect for show/hide toggles, dark mode switches, and accordion components.'
      },
      {
        question: 'How do you safely insert user input into the DOM?',
        options: [
          'element.innerHTML = userInput',
          'element.textContent = userInput',
          'element.insertHTML(userInput)',
          'element.write(userInput)'
        ],
        correctAnswer: 1,
        explanation: 'textContent treats the input as plain text — any HTML tags are escaped and shown as text, preventing XSS. innerHTML would execute any script tags in the user input.'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – EVENTS
  // =========================================================
  'javascript-events': {
    intro: `
      <p><strong>Events</strong> are signals that something happened — a click, keypress,
      form submission, scroll, mouse movement. JavaScript lets you listen for these events
      and run code when they occur, making your page interactive.</p>
    `,
    diagram: `
graph TD
  A["Browser Event System"] --> B["User Events"]
  A --> C["Event Listener"]
  A --> D["Event Object"]
  A --> E["Event Bubbling"]
  B --> F["click, dblclick, mouseenter"]
  B --> G["keydown, keyup, keypress"]
  B --> H["submit, change, input, focus, blur"]
  B --> I["scroll, resize, load"]
  C --> J["addEventListener method"]
  D --> K["event.target, event.key, event.preventDefault"]
  E --> L["Events bubble up to parents"]
`,
    diagramTitle: 'JavaScript Events Overview',
    explanation: `
<h2>Adding Event Listeners</h2>
<pre><code>const btn = document.querySelector('#myButton');

// Modern way — addEventListener (preferred)
btn.addEventListener('click', function(event) {
  console.log('Button clicked!');
  console.log(event.target); // the element that was clicked
});

// Arrow function (most common)
btn.addEventListener('click', (e) => {
  console.log('Clicked:', e.target.textContent);
});

// Remove listener
const handler = () => console.log('clicked');
btn.addEventListener('click', handler);
btn.removeEventListener('click', handler); // pass same reference
</code></pre>

<h2>The Event Object</h2>
<pre><code>document.addEventListener('click', (event) => {
  event.target          // element that triggered event
  event.currentTarget   // element the listener is on
  event.type            // 'click', 'keydown', etc.
  event.clientX         // mouse X position
  event.clientY         // mouse Y position
  event.key             // key pressed (for keyboard events)
  event.keyCode         // numeric key code (deprecated, use .key)
  event.shiftKey        // was shift held?
  event.ctrlKey         // was ctrl held?
  event.preventDefault()  // prevent default browser action
  event.stopPropagation() // stop event bubbling up
});
</code></pre>

<h2>Common Event Types</h2>
<table style="width:100%;border-collapse:collapse;margin:1rem 0">
  <thead style="background:#0284c7;color:white">
    <tr><th style="padding:8px;border:1px solid #ddd">Category</th><th style="padding:8px;border:1px solid #ddd">Events</th></tr>
  </thead>
  <tbody>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Mouse</td><td style="padding:8px;border:1px solid #ddd">click, dblclick, mouseenter, mouseleave, mousemove, mousedown, mouseup</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Keyboard</td><td style="padding:8px;border:1px solid #ddd">keydown, keyup, keypress (deprecated)</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Form</td><td style="padding:8px;border:1px solid #ddd">submit, change, input, focus, blur, reset</td></tr>
    <tr><td style="padding:8px;border:1px solid #ddd">Window</td><td style="padding:8px;border:1px solid #ddd">load, resize, scroll, beforeunload</td></tr>
    <tr style="background:#f0f9ff"><td style="padding:8px;border:1px solid #ddd">Document</td><td style="padding:8px;border:1px solid #ddd">DOMContentLoaded, visibilitychange</td></tr>
  </tbody>
</table>

<h2>Event Bubbling and Delegation</h2>
<pre><code>// Events bubble UP from child to parent
// Click on button → fires on button → fires on div → fires on body → ...

// Event Delegation — listen on parent, handle children
// INSTEAD of adding listener to every button:
document.querySelector('#list').addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    const id = e.target.dataset.id;
    console.log('Clicked button with id:', id);
  }
});
// This works even for buttons added later (dynamic elements)!

// Stop bubbling
btn.addEventListener('click', (e) => {
  e.stopPropagation(); // event won't reach parent
});
</code></pre>

<h2>Form Events</h2>
<pre><code>const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // stop form from refreshing the page!

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  console.log(data); // { email: '...', password: '...' }
});

// Live input validation
const input = document.querySelector('#email');
input.addEventListener('input', (e) => {
  const valid = e.target.value.includes('@');
  e.target.style.borderColor = valid ? 'green' : 'red';
});

// focus and blur
input.addEventListener('focus', () => input.style.outline = '2px solid blue');
input.addEventListener('blur',  () => input.style.outline = '');
</code></pre>

<h2>Keyboard Events</h2>
<pre><code>document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter')  submitForm();
  if (e.ctrlKey && e.key === 'k') openSearch();
  if (e.ctrlKey && e.key === 's') { e.preventDefault(); save(); }
});
</code></pre>
    `,
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Events Demo</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { font-family: Arial; max-width: 680px; margin: 20px auto; padding: 20px; background: #f8fafc; }
    h2 { color: #0284c7; margin-top: 28px; border-bottom: 2px solid #e0f2fe; padding-bottom: 6px; margin-bottom: 12px; }
    .btn { padding: 8px 16px; border-radius: 6px; border: none; cursor: pointer; font-weight: bold; font-size: 13px; }
    .btn-primary { background: #0284c7; color: white; }
    .card  { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; margin-bottom: 12px; }
    input, textarea { width: 100%; padding: 8px 12px; border: 1.5px solid #d1d5db; border-radius: 6px; font-size: 14px; margin-top: 4px; outline: none; }
    input:focus  { border-color: #0284c7; box-shadow: 0 0 0 3px rgba(2,132,199,0.1); }
    input.valid  { border-color: #059669; }
    input.invalid { border-color: #dc2626; }
    #log { background: #1e293b; color: #e2e8f0; padding: 12px; border-radius: 8px; font-family: monospace; font-size: 12px; min-height: 80px; max-height: 200px; overflow-y: auto; }
    #mouse-tracker { height: 100px; background: #e0f2fe; border-radius: 8px; display: flex; align-items: center; justify-content: center; cursor: crosshair; user-select: none; font-size: 14px; color: #0284c7; font-weight: bold; }
    .tag { display: inline-block; background: #0284c7; color: white; border-radius: 20px; padding: 4px 12px; margin: 4px; font-size: 13px; cursor: pointer; }
    .tag:hover { background: #dc2626; }
    .tag::after { content: ' ✕'; font-size: 11px; opacity: 0.8; }
  </style>
</head>
<body>

<h1>JavaScript Events Demo</h1>

<!-- Event Log -->
<div id="log">Event log will appear here...</div>

<!-- 1. Mouse events -->
<h2>1. Mouse Events</h2>
<div class="card">
  <div id="mouse-tracker">Move your mouse over me</div>
</div>

<!-- 2. Keyboard events -->
<h2>2. Keyboard Events</h2>
<div class="card">
  <label style="font-size:14px;font-weight:bold">Press any key here:</label>
  <input type="text" id="key-input" placeholder="Click here and press keys...">
  <p id="key-info" style="font-size:13px;color:#64748b;margin-top:8px">No key pressed yet</p>
</div>

<!-- 3. Form events with validation -->
<h2>3. Form Events and Validation</h2>
<form id="demo-form" class="card">
  <label style="font-size:13px;font-weight:bold;display:block;margin-bottom:4px">Email</label>
  <input type="text" id="email-input" placeholder="type an email address...">
  <p id="email-hint" style="font-size:12px;color:#94a3b8;margin-top:4px">Type to validate live</p>
  <br>
  <label style="font-size:13px;font-weight:bold;display:block;margin-bottom:4px">Password (min 6 chars)</label>
  <input type="password" id="pw-input" placeholder="type password...">
  <p id="pw-hint" style="font-size:12px;color:#94a3b8;margin-top:4px">Min 6 characters</p>
  <br>
  <button type="submit" class="btn btn-primary" style="margin-top:8px">Submit Form</button>
</form>

<!-- 4. Event Delegation -->
<h2>4. Event Delegation (click parent, not each tag)</h2>
<div class="card">
  <p style="font-size:13px;color:#64748b;margin-bottom:8px">Click any tag to remove it:</p>
  <div id="tags-container">
    <span class="tag">JavaScript</span>
    <span class="tag">React</span>
    <span class="tag">Node.js</span>
    <span class="tag">MongoDB</span>
    <span class="tag">CSS</span>
  </div>
  <p style="font-size:12px;color:#94a3b8;margin-top:8px">One listener on the container handles all tags — including ones added later</p>
</div>

<script>
  // ── Event Log helper ──
  const log = document.getElementById('log');
  function addLog(msg) {
    const line = document.createElement('div');
    line.textContent = '> ' + msg;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
    if (log.children.length > 20) log.firstChild.remove();
  }

  // ── 1. Mouse events ──
  const tracker = document.getElementById('mouse-tracker');
  tracker.addEventListener('mousemove', (e) => {
    const rect = tracker.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    tracker.textContent = \`Mouse: X=\${x}, Y=\${y}\`;
  });
  tracker.addEventListener('mouseleave', () => {
    tracker.textContent = 'Move your mouse over me';
  });
  tracker.addEventListener('click', (e) => {
    addLog(\`Clicked at X=\${e.clientX}, Y=\${e.clientY}\`);
  });

  // ── 2. Keyboard events ──
  const keyInput = document.getElementById('key-input');
  const keyInfo  = document.getElementById('key-info');
  keyInput.addEventListener('keydown', (e) => {
    const modifiers = [
      e.ctrlKey ? 'Ctrl' : '',
      e.shiftKey ? 'Shift' : '',
      e.altKey ? 'Alt' : ''
    ].filter(Boolean).join('+');
    const combo = modifiers ? modifiers + '+' + e.key : e.key;
    keyInfo.textContent = \`Key: "\${combo}" | keyCode: \${e.keyCode}\`;
    addLog(\`keydown: \${combo}\`);

    if (e.key === 'Escape') {
      keyInput.value = '';
      addLog('Escape pressed — input cleared');
    }
  });

  // ── 3. Form validation ──
  const emailInput = document.getElementById('email-input');
  const pwInput    = document.getElementById('pw-input');

  emailInput.addEventListener('input', (e) => {
    const val   = e.target.value;
    const valid = /^[^@]+@[^@]+\.[^@]+$/.test(val);
    const hint  = document.getElementById('email-hint');
    e.target.classList.toggle('valid',   valid);
    e.target.classList.toggle('invalid', val && !valid);
    hint.textContent = !val ? 'Type to validate live' : valid ? '✅ Valid email' : '❌ Invalid email format';
    hint.style.color = !val ? '#94a3b8' : valid ? '#059669' : '#dc2626';
  });

  pwInput.addEventListener('input', (e) => {
    const val  = e.target.value;
    const hint = document.getElementById('pw-hint');
    const ok   = val.length >= 6;
    e.target.classList.toggle('valid',   ok);
    e.target.classList.toggle('invalid', val && !ok);
    hint.textContent = !val ? 'Min 6 characters' : ok ? \`✅ Good (\${val.length} chars)\` : \`❌ Too short (\${val.length}/6)\`;
    hint.style.color = !val ? '#94a3b8' : ok ? '#059669' : '#dc2626';
  });

  document.getElementById('demo-form').addEventListener('submit', (e) => {
    e.preventDefault();  // STOP page refresh
    const email = emailInput.value;
    const pw    = pwInput.value;
    if (!email || !pw) { addLog('Form: empty fields'); return; }
    addLog(\`Form submitted: \${email} (password hidden)\`);
    alert(\`✅ Form submitted!\nEmail: \${email}\`);
  });

  // ── 4. Event Delegation ──
  document.getElementById('tags-container').addEventListener('click', (e) => {
    if (e.target.classList.contains('tag')) {
      addLog(\`Tag removed: "\${e.target.textContent.replace(' ✕','').trim()}"\`);
      e.target.remove();
    }
  });
</script>
</body>
</html>`,
    codeLanguage: 'html',
    realWorld: `
      <p>In React, every event listener is written as a JSX prop:
      <code>onClick={handleClick}</code>, <code>onChange={e => setValue(e.target.value)}</code>,
      <code>onSubmit={handleSubmit}</code>. React wraps native DOM events in its own
      Synthetic Event system for cross-browser consistency, but the event object properties
      (<code>e.target.value</code>, <code>e.preventDefault()</code>) work the same way.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always call <code>e.preventDefault()</code> in form submit handlers</li>
        <li>✅ Use event delegation for dynamic lists — one listener beats many</li>
        <li>✅ Remove event listeners when they are no longer needed (avoid memory leaks)</li>
        <li>✅ Use <code>keydown</code> instead of <code>keypress</code> (keypress is deprecated)</li>
        <li>✅ Use <code>input</code> event for live typing, <code>change</code> for after leaving the field</li>
        <li>❌ Never use inline <code>onclick="..."</code> attribute — use addEventListener</li>
        <li>❌ Avoid heavy computation inside mousemove or scroll events — use debouncing</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does event.preventDefault() do on a form submit?',
        options: [
          'Stops the event from firing',
          'Prevents the page from reloading and the form from sending data to a new URL',
          'Removes the form from the page',
          'Clears the form fields'
        ],
        correctAnswer: 1,
        explanation: 'By default, submitting a form reloads the page. e.preventDefault() stops this, letting you handle the data with JavaScript instead (like an API call).'
      },
      {
        question: 'What is event delegation?',
        options: [
          'Passing an event to another function',
          'Adding a listener to a parent element to handle events from all its children',
          'Delegating events to a Web Worker',
          'Sharing one event between multiple elements'
        ],
        correctAnswer: 1,
        explanation: 'Event delegation puts one listener on a parent. When a child is clicked, the event bubbles up to the parent. You check event.target to know which child was clicked. Great for dynamic lists.'
      },
      {
        question: 'What is event bubbling?',
        options: [
          'Events move from parent to child elements',
          'Events start at the target element and bubble UP through its parent chain',
          'Multiple events firing at the same time',
          'An event that takes a long time to fire'
        ],
        correctAnswer: 1,
        explanation: 'Bubbling means: click fires on the button → then fires on its parent div → then on the section → then body → then document. You can stop it with e.stopPropagation().'
      },
      {
        question: 'Which event fires continuously as you type in an input?',
        options: ['change', 'submit', 'input', 'keypress'],
        correctAnswer: 2,
        explanation: 'The "input" event fires every time the value changes (each keystroke, paste, cut). "change" only fires when you leave the field (blur). Use "input" for live search and real-time validation.'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – ES6+ FEATURES
  // =========================================================
  'javascript-es6': {
    intro: `
      <p><strong>ES6 (ECMAScript 2015)</strong> was a massive update to JavaScript that
      introduced the modern syntax used in every React and Node.js project today.
      Arrow functions, destructuring, template literals, modules — these are all ES6+.</p>
      <p>If you see modern JavaScript code and can't read it, this lesson covers everything you need.</p>
    `,
    diagram: `
graph TD
  A["ES6+ Features"] --> B["let and const"]
  A --> C["Arrow Functions"]
  A --> D["Template Literals"]
  A --> E["Destructuring"]
  A --> F["Spread and Rest"]
  A --> G["Default Parameters"]
  A --> H["Modules — import / export"]
  A --> I["Classes"]
  A --> J["Promises and async/await"]
  A --> K["Optional Chaining and Nullish Coalescing"]
`,
    diagramTitle: 'ES6+ Features Overview',
    explanation: `
<h2>Template Literals — Better Strings</h2>
<pre><code>// Old way — string concatenation
const msg = 'Hello, ' + name + '! You are ' + age + ' years old.';

// Template literal — use backticks and \${expression}
const msg = \`Hello, \${name}! You are \${age} years old.\`;

// Multi-line strings
const html = \`
  &lt;div class="card"&gt;
    &lt;h2&gt;\${title}&lt;/h2&gt;
    &lt;p&gt;\${description}&lt;/p&gt;
  &lt;/div&gt;
\`;

// Any expression works inside \${}
console.log(\`\${2 + 2}\`);               // 4
console.log(\`\${age >= 18 ? 'Adult' : 'Minor'}\`);
console.log(\`\${user.name.toUpperCase()}\`);
</code></pre>

<h2>Destructuring (Recap + Advanced)</h2>
<pre><code>// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
// first=1, second=2, rest=[3,4,5]

// Object destructuring with rename and default
const { name: fullName, age = 18, role = 'user' } = user;

// Nested destructuring
const { address: { city, country = 'India' } } = user;

// Function parameter destructuring (huge in React)
function Profile({ name, age, avatar = '/default.jpg' }) {
  return \`\${name}, \${age}\`;
}
</code></pre>

<h2>Spread and Rest</h2>
<pre><code>// SPREAD — expand iterables
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];      // [1,2,3,4,5]
const obj2 = { ...obj1, extra: 1 }; // copy + add

// REST — collect remaining
const [head, ...tail] = [1, 2, 3, 4]; // tail = [2,3,4]
const { id, ...rest } = user;          // rest has everything except id
function sum(...nums) { return nums.reduce((a,b) => a+b, 0); }
</code></pre>

<h2>ES6 Modules — import and export</h2>
<pre><code>// math.js — named exports
export const PI = 3.14159;
export function add(a, b) { return a + b; }
export function multiply(a, b) { return a * b; }

// utils.js — default export
export default function formatDate(date) {
  return date.toLocaleDateString();
}

// app.js — import
import formatDate from './utils.js';      // default import
import { add, multiply, PI } from './math.js'; // named imports
import { add as sum } from './math.js';   // rename on import
import * as math from './math.js';        // import everything as namespace
</code></pre>

<h2>Classes (ES6 Syntax)</h2>
<pre><code>class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }

  speak() {
    return \`\${this.name} says \${this.sound}\`;
  }

  static describe() {     // static — call on class, not instance
    return 'I am an animal class';
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name, 'Woof!');  // call parent constructor
    this.type = 'dog';
  }

  fetch() {
    return \`\${this.name} fetches the ball!\`;
  }
}

const dog = new Dog('Rex');
dog.speak();   // Rex says Woof!
dog.fetch();   // Rex fetches the ball!
Animal.describe(); // I am an animal class
</code></pre>

<h2>New Useful ES2020+ Features</h2>
<pre><code>// Optional chaining ?.
user?.address?.city   // undefined instead of TypeError

// Nullish coalescing ??
const name = user.name ?? 'Guest'; // default only for null/undefined

// Logical assignment operators
user.role ??= 'user';    // assign only if null/undefined
count ||= 1;             // assign only if falsy
count &&= count + 1;     // assign only if truthy

// Promise.allSettled — wait for all, even if some fail
const results = await Promise.allSettled([fetch(url1), fetch(url2)]);

// Object.hasOwn (safer than hasOwnProperty)
Object.hasOwn(obj, 'key')

// Array.at() — negative indexing
[1,2,3].at(-1)  // 3 (last element)

// structuredClone — deep copy
const deepCopy = structuredClone(nestedObject);
</code></pre>
    `,
    codeExample: `// ===== TEMPLATE LITERALS =====
const name = 'Alex';
const score = 95;
const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : 'C';

console.log(\`Student: \${name}\`);
console.log(\`Score: \${score}/100 — Grade: \${grade}\`);
console.log(\`\${name.toUpperCase()} scored \${score * 0.1} out of 10\`);

// Multi-line with template literals
const report = \`
=== Report Card ===
Name:  \${name}
Score: \${score}
Grade: \${grade}
Pass:  \${score >= 60 ? 'YES' : 'NO'}
==================\`;
console.log(report);

// ===== DESTRUCTURING =====
const user = {
  id: 42,
  name: 'Sarah',
  email: 'sarah@test.com',
  address: { city: 'Delhi', pincode: '110001' }
};

const { id, name: userName, address: { city }, role = 'Student' } = user;
console.log(\`\${userName} from \${city} — role: \${role}\`);

// ===== SPREAD =====
const defaults = { theme: 'light', lang: 'en', notifications: true };
const userPrefs = { theme: 'dark', fontSize: 16 };
const config = { ...defaults, ...userPrefs };
console.log('Config:', config);

// Non-mutating array operations
const items = ['HTML', 'CSS', 'JavaScript'];
const withReact = [...items, 'React'];
const withoutCSS = items.filter(i => i !== 'CSS');
console.log('With React:', withReact);
console.log('Without CSS:', withoutCSS);
console.log('Original unchanged:', items);

// ===== CLASSES =====
class Vehicle {
  #speed = 0;  // private field (ES2022)

  constructor(make, model, year) {
    this.make  = make;
    this.model = model;
    this.year  = year;
  }

  accelerate(amount) {
    this.#speed += amount;
    return this;  // method chaining
  }

  brake(amount) {
    this.#speed = Math.max(0, this.#speed - amount);
    return this;
  }

  get status() {
    return \`\${this.make} \${this.model} (\${this.year}) — Speed: \${this.#speed} km/h\`;
  }

  static compare(v1, v2) {
    return v1.year - v2.year;
  }
}

class ElectricCar extends Vehicle {
  constructor(make, model, year, range) {
    super(make, model, year);
    this.range = range;
  }

  get status() {
    return super.status + \` | Range: \${this.range}km\`;
  }
}

const car = new Vehicle('Toyota', 'Camry', 2022);
car.accelerate(60).accelerate(20).brake(10);
console.log(car.status);

const ev = new ElectricCar('Tesla', 'Model 3', 2023, 500);
ev.accelerate(100);
console.log(ev.status);

// ===== ES2020+ FEATURES =====
const data = { user: { profile: null } };

// Optional chaining — no error
console.log(data?.user?.profile?.name); // undefined

// Nullish coalescing
const displayName = data?.user?.profile?.name ?? 'Anonymous';
console.log('Display:', displayName); // Anonymous

// Array.at() — negative indexing
const scores2 = [88, 92, 78, 95, 83];
console.log('Last score:', scores2.at(-1));   // 83
console.log('2nd last:',  scores2.at(-2));   // 95

// structuredClone — deep copy
const original = { a: 1, nested: { b: 2 } };
const clone = structuredClone(original);
clone.nested.b = 999;
console.log('Original unchanged:', original.nested.b); // 2`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>Every line of modern React uses ES6+.
      <code>const { data, loading } = useQuery()</code> is destructuring.
      <code>const newState = { ...state, count: state.count + 1 }</code> is spread.
      <code>items.map(item => &lt;Item key={item.id} {...item} /&gt;)</code> is arrow functions + spread.
      <code>import React from 'react'</code> is ES6 modules.
      You cannot write modern JavaScript without ES6+.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use template literals for any string that includes variables</li>
        <li>✅ Destructure objects in function parameters — cleaner than <code>props.name</code> everywhere</li>
        <li>✅ Use <code>??</code> for defaults — not <code>||</code> (which also replaces 0 and '')</li>
        <li>✅ Use spread for non-mutating updates: <code>{ ...old, key: newVal }</code></li>
        <li>✅ Use ES6 modules (import/export) — not CommonJS (require) in new projects</li>
        <li>✅ Use private class fields (<code>#field</code>) for encapsulation</li>
        <li>❌ Don't overuse classes in JavaScript — plain objects and functions often work better</li>
        <li>❌ Don't mix <code>||</code> and <code>??</code> without parentheses — ambiguous precedence</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is the output of: `${2 ** 3} items`',
        options: ['23 items', '8 items', '6 items', 'Error'],
        correctAnswer: 1,
        explanation: '2 ** 3 = 2 to the power of 3 = 8. Template literals evaluate any JavaScript expression inside ${}, so this outputs "8 items".'
      },
      {
        question: 'What is the difference between || and ?? for default values?',
        options: [
          'They are identical',
          '|| uses default for any falsy value (0, "", false). ?? only uses default for null/undefined.',
          '?? uses default for any falsy value. || only for null.',
          '|| is for numbers, ?? is for strings'
        ],
        correctAnswer: 1,
        explanation: 'count || 1 replaces 0 with 1 (0 is falsy). count ?? 1 only replaces null or undefined — 0 stays as 0. Use ?? when 0 or "" are valid values you want to keep.'
      },
      {
        question: 'What does "export default" mean in a module?',
        options: [
          'The export is available globally',
          'There can only be one default export per file, and it is imported without curly braces',
          'The export is read-only',
          'The export runs automatically'
        ],
        correctAnswer: 1,
        explanation: 'A file can have ONE default export. It is imported without curly braces: import MyComponent from "./MyComponent". Named exports use curly braces: import { add } from "./math".'
      },
      {
        question: 'What does super() do inside a class constructor?',
        options: [
          'Calls the parent class\'s constructor',
          'Makes the class a superclass',
          'Adds extra methods to the class',
          'Initializes static properties'
        ],
        correctAnswer: 0,
        explanation: 'In a class that extends another class, super() must be called in the constructor before using "this". It runs the parent class\'s constructor code.'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – PROMISES
  // =========================================================
  'javascript-promises': {
    intro: `
      <p>A <strong>Promise</strong> represents a value that is not available yet — it will
      either succeed (resolve) or fail (reject) in the future.</p>
      <p>Promises are the foundation of all asynchronous JavaScript —
      API calls, reading files, database queries. Every <code>fetch()</code> call returns a Promise.</p>
    `,
    diagram: `
graph TD
  A["Promise"] --> B["Pending — not done yet"]
  B --> C["Fulfilled — resolve called"]
  B --> D["Rejected — reject called"]
  C --> E[".then() handler runs"]
  D --> F[".catch() handler runs"]
  E --> G[".finally() always runs"]
  F --> G
  A --> H["Promise Combinators"]
  H --> I["Promise.all — all must succeed"]
  H --> J["Promise.allSettled — wait for all"]
  H --> K["Promise.race — first one wins"]
`,
    diagramTitle: 'Promise States and Flow',
    explanation: `
<h2>Creating a Promise</h2>
<pre><code>const myPromise = new Promise((resolve, reject) => {
  // Async operation here
  const success = true;

  if (success) {
    resolve('Data loaded!');  // success
  } else {
    reject(new Error('Something went wrong')); // failure
  }
});

// Use the promise
myPromise
  .then(data => console.log(data))         // runs on success
  .catch(error => console.error(error))    // runs on failure
  .finally(() => console.log('Done'));     // always runs
</code></pre>

<h2>Chaining .then()</h2>
<pre><code>fetch('https://api.example.com/users')
  .then(response => {
    if (!response.ok) throw new Error('Network error');
    return response.json();   // returns another Promise
  })
  .then(users => {
    console.log(users);       // array of users
    return users.filter(u => u.active);
  })
  .then(activeUsers => {
    console.log('Active:', activeUsers.length);
  })
  .catch(error => {
    console.error('Failed:', error.message);
  })
  .finally(() => {
    setLoading(false);  // always stop the spinner
  });
</code></pre>

<h2>Common Built-in Promise-based APIs</h2>
<pre><code>// fetch — make HTTP requests
fetch(url)                        // GET request
fetch(url, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } })

// Response methods (all return Promises)
response.json()      // parse JSON body
response.text()      // get as string
response.blob()      // get as binary (images, files)
response.ok          // true if status 200-299
response.status      // HTTP status code (200, 404, etc.)
</code></pre>

<h2>Promise Combinators</h2>
<pre><code>// Promise.all — ALL must succeed; fails if any reject
const [users, posts, comments] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/posts').then(r => r.json()),
  fetch('/api/comments').then(r => r.json()),
]);
// All 3 requests run simultaneously — much faster than sequential!

// Promise.allSettled — wait for ALL, even if some fail
const results = await Promise.allSettled([
  fetch('/api/user/1').then(r => r.json()),
  fetch('/api/user/999').then(r => r.json()),  // might fail
]);
results.forEach(result => {
  if (result.status === 'fulfilled') console.log(result.value);
  if (result.status === 'rejected') console.error(result.reason);
});

// Promise.race — first one to finish wins (succeed OR fail)
const fastest = await Promise.race([fetchFromServer1(), fetchFromServer2()]);

// Promise.any — first one to SUCCEED wins
const firstSuccess = await Promise.any([fetch(url1), fetch(url2), fetch(url3)]);
</code></pre>

<h2>Creating Utility Promises</h2>
<pre><code>// Promisified delay (like sleep)
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
await delay(1000); // wait 1 second

// Promisify callback-based functions
function readFilePromise(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf-8', (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}
</code></pre>
    `,
    codeExample: `// Run these in the browser console or Node.js

// ===== BASIC PROMISE =====
const coinFlip = new Promise((resolve, reject) => {
  const heads = Math.random() > 0.5;
  setTimeout(() => {
    if (heads) resolve('Heads! You win!');
    else reject(new Error('Tails! You lose.'));
  }, 1000);
});

console.log('Flipping coin...');
coinFlip
  .then(result => console.log('Result:', result))
  .catch(err   => console.log('Error:', err.message))
  .finally(()  => console.log('Coin flip done!'));

// ===== FETCH — real HTTP call =====
async function loadUser(id) {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);

    if (!response.ok) {
      throw new Error(\`HTTP Error: \${response.status}\`);
    }

    const user = await response.json();
    console.log('User loaded:', user.name, '|', user.email);
    return user;
  } catch (error) {
    console.error('Failed to load user:', error.message);
  }
}

loadUser(1);

// ===== PROMISE CHAINING =====
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(res => {
    console.log('Status:', res.status, res.ok ? '✅' : '❌');
    return res.json();
  })
  .then(post => {
    console.log('Post title:', post.title);
    // Return another promise — chain continues
    return fetch(\`https://jsonplaceholder.typicode.com/users/\${post.userId}\`);
  })
  .then(res => res.json())
  .then(user => console.log('Written by:', user.name))
  .catch(err => console.error('Chain failed:', err.message));

// ===== Promise.all — parallel requests =====
async function loadDashboard() {
  console.log('Loading dashboard data...');

  const [users, posts, todos] = await Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users?_limit=3').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=3').then(r => r.json()),
  ]);

  console.log('Users:', users.map(u => u.name));
  console.log('Posts:', posts.map(p => p.title.slice(0, 30)));
  console.log('Todos done:', todos.filter(t => t.completed).length);
}
loadDashboard();

// ===== delay utility =====
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function countdown() {
  for (let i = 3; i >= 1; i--) {
    console.log(i + '...');
    await delay(500);
  }
  console.log('GO! 🚀');
}
countdown();`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>Every API call in React uses Promises.
      <code>useEffect(() => { fetch('/api/posts').then(r => r.json()).then(setPosts) }, [])</code>
      is a Promise chain in a React hook.
      In Node.js/Express, every database operation (MongoDB, PostgreSQL) returns a Promise.
      <code>const user = await User.findById(id)</code> is an awaited Promise.
      Understanding Promises is non-negotiable for MERN development.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always add <code>.catch()</code> or use try/catch to handle errors</li>
        <li>✅ Use <code>Promise.all()</code> for parallel independent requests — much faster</li>
        <li>✅ Check <code>response.ok</code> after fetch — HTTP errors don't reject by default!</li>
        <li>✅ Use <code>async/await</code> for readability over chained .then()</li>
        <li>✅ Use <code>Promise.allSettled()</code> when you want all results even if some fail</li>
        <li>❌ Never forget error handling — unhandled rejections cause crashes in Node.js</li>
        <li>❌ Don't create "Promise hell" — deeply nested .then() chains like callback hell</li>
        <li>❌ Don't <code>await</code> things inside a loop that could run in parallel</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What are the three states of a Promise?',
        options: [
          'Start, Middle, End',
          'Pending, Fulfilled, Rejected',
          'Loading, Success, Error',
          'Init, Running, Done'
        ],
        correctAnswer: 1,
        explanation: 'A Promise starts as Pending, then either becomes Fulfilled (resolve was called) or Rejected (reject was called). Once settled, the state never changes.'
      },
      {
        question: 'Does fetch() automatically reject on a 404 or 500 error?',
        options: [
          'Yes, any non-200 status rejects the promise',
          'No — fetch only rejects on network failure. You must check response.ok manually.',
          'Yes, but only for 500 errors',
          'No, fetch never rejects'
        ],
        correctAnswer: 1,
        explanation: 'fetch() only rejects on complete network failure (no connection). A 404 or 500 response still RESOLVES. You must check response.ok (true for 200-299) and throw manually if needed.'
      },
      {
        question: 'What is the advantage of Promise.all() over sequential await calls?',
        options: [
          'It is easier to write',
          'All requests run in parallel — total time is the slowest one, not the sum',
          'It handles errors automatically',
          'It returns results in random order'
        ],
        correctAnswer: 1,
        explanation: 'With sequential awaits, 3 x 1-second requests take 3 seconds. With Promise.all, they all run simultaneously and finish in ~1 second. Always use Promise.all for independent parallel operations.'
      },
      {
        question: 'What does .finally() do on a Promise?',
        options: [
          'Runs only when the Promise succeeds',
          'Runs only when the Promise fails',
          'Always runs regardless of success or failure',
          'Cancels the Promise'
        ],
        correctAnswer: 2,
        explanation: '.finally() always runs after .then() or .catch(), regardless of the outcome. Perfect for cleanup tasks like hiding a loading spinner.'
      }
    ]
  },

  // =========================================================
  // JAVASCRIPT – ASYNC/AWAIT
  // =========================================================
  'javascript-async-await': {
    intro: `
      <p><strong>async/await</strong> is the modern way to write asynchronous JavaScript.
      It is built on top of Promises but reads like synchronous code — much easier to
      understand and debug than <code>.then()</code> chains.</p>
      <p>In React, you use async functions in event handlers and useEffect.
      In Node.js, every database and file operation is async/await.</p>
    `,
    diagram: `
graph TD
  A["async / await"] --> B["async function — always returns a Promise"]
  A --> C["await — pause until Promise settles"]
  A --> D["try / catch — error handling"]
  C --> E["Can only use inside async function"]
  B --> F["async function getData()"]
  B --> G["const getData = async () =>"]
  D --> H["catch block handles rejected Promises"]
  D --> I["finally block always runs"]
`,
    diagramTitle: 'async / await Flow',
    explanation: `
<h2>The async Keyword</h2>
<pre><code>// An async function ALWAYS returns a Promise
async function fetchUser() {
  return { name: 'Alex' };  // automatically wrapped in Promise.resolve()
}

fetchUser().then(user => console.log(user)); // { name: 'Alex' }

// Arrow function syntax
const fetchUser = async () => {
  return { name: 'Alex' };
};
</code></pre>

<h2>The await Keyword</h2>
<pre><code>async function loadPost(id) {
  // await PAUSES execution here until the Promise resolves
  const response = await fetch(\`/api/posts/\${id}\`);
  const post = await response.json();
  return post; // returns this wrapped in a Promise
}

// Compare Promise .then() vs async/await — same result:

// WITH .then()
fetch('/api/user')
  .then(res => res.json())
  .then(user => {
    fetch(\`/api/posts?userId=\${user.id}\`)
      .then(res => res.json())
      .then(posts => console.log(posts));
  });

// WITH async/await — much cleaner!
async function loadUserPosts() {
  const res1  = await fetch('/api/user');
  const user  = await res1.json();

  const res2  = await fetch(\`/api/posts?userId=\${user.id}\`);
  const posts = await res2.json();
  console.log(posts);
}
</code></pre>

<h2>Error Handling with try/catch</h2>
<pre><code>async function loadData() {
  try {
    const res = await fetch('https://api.example.com/data');

    if (!res.ok) {
      throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
    }

    const data = await res.json();
    return data;

  } catch (error) {
    console.error('Failed:', error.message);
    // Handle error — show message to user, return default data, etc.
    return null;

  } finally {
    setLoading(false);  // always stop the loading spinner
  }
}
</code></pre>

<h2>Parallel Execution with async/await</h2>
<pre><code>// ❌ SLOW — sequential (each waits for previous)
async function loadSlow() {
  const users = await fetchUsers();    // wait 500ms
  const posts = await fetchPosts();    // wait 500ms
  const todos = await fetchTodos();    // wait 500ms
  // Total: ~1500ms
}

// ✅ FAST — parallel (all run at the same time)
async function loadFast() {
  const [users, posts, todos] = await Promise.all([
    fetchUsers(),   // \
    fetchPosts(),   //  all 3 run simultaneously
    fetchTodos(),   // /
  ]);
  // Total: ~500ms
}
</code></pre>

<h2>Async Patterns in React and Node.js</h2>
<pre><code>// React — async in useEffect
useEffect(() => {
  async function fetchData() {
    try {
      setLoading(true);
      const res  = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  fetchData();
}, []);

// React — async event handler
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) navigate('/dashboard');
    else setError(data.message);
  } catch (err) {
    setError('Network error');
  }
};

// Node.js Express route
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
</code></pre>
    `,
    codeExample: `// ===== BASIC ASYNC/AWAIT =====
async function getUser(id) {
  const res  = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
  const user = await res.json();
  return user;
}

// Calling an async function
getUser(1).then(user => console.log('User:', user.name));

// Or await it inside another async function
(async () => {
  const user = await getUser(2);
  console.log('User 2:', user.name, '|', user.company.name);
})();

// ===== TRY/CATCH ERROR HANDLING =====
async function loadPost(id) {
  try {
    const res = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);

    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

    const post = await res.json();
    console.log('Post:', post.title.slice(0, 40));
    return post;
  } catch (error) {
    console.error('Failed to load post:', error.message);
    return null;
  } finally {
    console.log('loadPost finished (finally block)');
  }
}

loadPost(5);
loadPost(9999); // will fail gracefully

// ===== SEQUENTIAL vs PARALLEL =====
async function demo() {
  console.log('\\n--- Sequential (slow) ---');
  const t1 = Date.now();

  const u1 = await fetch('https://jsonplaceholder.typicode.com/users/1').then(r => r.json());
  const u2 = await fetch('https://jsonplaceholder.typicode.com/users/2').then(r => r.json());
  const u3 = await fetch('https://jsonplaceholder.typicode.com/users/3').then(r => r.json());

  console.log('Sequential time:', Date.now() - t1, 'ms');
  console.log([u1.name, u2.name, u3.name]);

  console.log('\\n--- Parallel (fast) ---');
  const t2 = Date.now();

  const [p1, p2, p3] = await Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users/1').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/users/2').then(r => r.json()),
    fetch('https://jsonplaceholder.typicode.com/users/3').then(r => r.json()),
  ]);

  console.log('Parallel time:', Date.now() - t2, 'ms');
  console.log([p1.name, p2.name, p3.name]);
}
demo();

// ===== SIMULATING LOADING STATE (React pattern) =====
async function simulateReactFetch() {
  let loading = true;
  let data = null;
  let error = null;

  console.log('Loading...', { loading, data, error });

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
    data = await res.json();
    console.log('Success! Posts loaded:', data.length);
  } catch (err) {
    error = err.message;
    console.error('Error:', error);
  } finally {
    loading = false;
    console.log('Done:', { loading, data: data?.length + ' posts', error });
  }
}
simulateReactFetch();`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>In React: <code>const res = await fetch('/api/data'); const json = await res.json();</code>
      is in every project. In Node.js/Express: every route handler that touches the database
      is <code>async (req, res) => { const data = await Model.find(); res.json(data); }</code>.
      In MongoDB: <code>await User.create({ name, email })</code>,
      <code>await Post.findOne({ slug })</code> — all async/await.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Always wrap async calls in try/catch</li>
        <li>✅ Use Promise.all() for parallel requests, not sequential awaits</li>
        <li>✅ Check <code>response.ok</code> after fetch and throw if false</li>
        <li>✅ In React useEffect, define an inner async function and call it</li>
        <li>✅ Always handle the loading, data, and error states in UI</li>
        <li>❌ You cannot make a useEffect callback async directly — define async inside</li>
        <li>❌ Don't use await inside .forEach() — use for...of or Promise.all instead</li>
        <li>❌ Don't silence errors with empty catch blocks — at minimum log them</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does an async function always return?',
        options: [
          'The value directly',
          'A Promise',
          'undefined',
          'A callback'
        ],
        correctAnswer: 1,
        explanation: 'An async function ALWAYS returns a Promise. Even if you write "return 42", it returns Promise.resolve(42). That is why you can .then() on any async function call.'
      },
      {
        question: 'Where can the await keyword be used?',
        options: [
          'Anywhere in JavaScript',
          'Only inside for loops',
          'Only inside async functions',
          'Only at the top level of a file'
        ],
        correctAnswer: 2,
        explanation: 'await can only be used inside an async function (or at the top level of an ES module). Using await outside async causes a SyntaxError.'
      },
      {
        question: 'What is wrong with: data.forEach(async item => { await process(item); })',
        options: [
          'Nothing — this is fine',
          'forEach ignores the async callback — the loop does not actually wait for each item',
          'await cannot be used inside arrow functions',
          'forEach only works with synchronous functions'
        ],
        correctAnswer: 1,
        explanation: 'forEach does not await the callback — it fires all calls and moves on. Use for...of to await sequentially, or Promise.all(data.map(async item => await process(item))) for parallel.'
      },
      {
        question: 'What is the correct way to use async in a React useEffect?',
        options: [
          'useEffect(async () => { await fetch(...) }, [])',
          'async useEffect(() => { }, [])',
          'useEffect(() => { async function load() { await fetch(...) } load(); }, [])',
          'useEffect(await () => { }, [])'
        ],
        correctAnswer: 2,
        explanation: 'useEffect callbacks cannot be async directly (they would return a Promise, not a cleanup function). Instead, define an async function INSIDE useEffect and immediately call it.'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – CLOSURES
  // =========================================================
  'javascript-closures': {
    intro: `
      <p>A <strong>closure</strong> is a function that remembers the variables from its
      outer scope even after that outer function has finished running.</p>
      <p>Closures are what make React hooks like <code>useState</code> work,
      enable private variables in JavaScript, and power patterns like
      debouncing, memoization, and factory functions.</p>
    `,
    diagram: `
graph TD
  A["Outer Function"] --> B["Inner Function (closure)"]
  A --> C["Variables in outer scope"]
  B --> C
  B --> D["Still accesses outer variables after outer function returns"]
  D --> E["Private counter example"]
  D --> F["Event handler remembering state"]
  D --> G["React useState hook internals"]
`,
    diagramTitle: 'How Closures Work',
    explanation: `
<h2>What is a Closure?</h2>
<pre><code>function outer() {
  const message = 'Hello from outer!'; // variable in outer scope

  function inner() {
    // inner function has access to outer's variables
    console.log(message); // 'Hello from outer!'
  }

  return inner; // return the function (not call it)
}

const myFn = outer(); // outer() finishes — message still exists!
myFn(); // 'Hello from outer!' — closure kept message alive
</code></pre>

<h2>Practical Example — Private Counter</h2>
<pre><code>function createCounter() {
  let count = 0; // private — cannot be accessed directly from outside

  return {
    increment() { return ++count; },
    decrement() { return --count; },
    getCount()  { return count; },
    reset()     { count = 0; }
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.increment(); // 3
counter.decrement(); // 2
console.log(counter.getCount()); // 2
console.log(counter.count);      // undefined — private!
</code></pre>

<h2>Closure in Loops — A Classic Bug and Fix</h2>
<pre><code>// ❌ BUG — var shares one variable across all iterations
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // prints 3, 3, 3!
}

// ✅ FIX 1 — let creates a new binding per iteration
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // 0, 1, 2 ✅
}

// ✅ FIX 2 — IIFE to capture the current value
for (var i = 0; i < 3; i++) {
  ((j) => setTimeout(() => console.log(j), 100))(i); // 0, 1, 2 ✅
}
</code></pre>

<h2>Factory Functions Using Closures</h2>
<pre><code>// Create specialized multiplier functions
function multiplier(factor) {
  return n => n * factor; // closes over factor
}

const double = multiplier(2);
const triple = multiplier(3);
const tenX   = multiplier(10);

double(5);  // 10
triple(5);  // 15
tenX(5);    // 50

// Create validators
function makeValidator(min, max) {
  return value => value >= min && value <= max;
}

const isValidAge   = makeValidator(0, 120);
const isValidScore = makeValidator(0, 100);

isValidAge(25);   // true
isValidScore(105); // false
</code></pre>

<h2>Memoization with Closures</h2>
<pre><code>function memoize(fn) {
  const cache = {}; // closed over — persists between calls

  return function(...args) {
    const key = JSON.stringify(args);
    if (cache[key] !== undefined) {
      console.log('Cache hit!');
      return cache[key];
    }
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const expensiveCalc = memoize((n) => {
  console.log('Calculating...');
  return n * n;
});

expensiveCalc(5);  // Calculating... → 25
expensiveCalc(5);  // Cache hit! → 25 (no recalculation)
expensiveCalc(10); // Calculating... → 100
</code></pre>

<h2>Closures in React Hooks</h2>
<pre><code>// useState and useEffect use closures internally
function Counter() {
  const [count, setCount] = useState(0);

  // This click handler is a closure — it "closes over" count
  const handleClick = () => {
    setCount(count + 1); // references count from outer scope
  };

  // STALE CLOSURE issue — common React bug
  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count); // always prints the initial value!
      // This closes over the INITIAL count, not the latest
    }, 1000);
    return () => clearInterval(timer);
  }, []); // ← empty deps = only runs once = stale closure!

  // FIX — add count to dependencies
  useEffect(() => {
    // Now this always has the latest count
  }, [count]);
}
</code></pre>
    `,
    codeExample: `// ===== BASIC CLOSURE =====
function greetingFactory(greeting) {
  // greeting is closed over
  return function(name) {
    return \`\${greeting}, \${name}!\`;
  };
}

const sayHello = greetingFactory('Hello');
const sayHi    = greetingFactory('Hi');
const sayHola  = greetingFactory('Hola');

console.log(sayHello('Alex'));  // Hello, Alex!
console.log(sayHi('Sarah'));    // Hi, Sarah!
console.log(sayHola('Carlos')); // Hola, Carlos!

// ===== PRIVATE COUNTER =====
function createCounter(initialValue = 0) {
  let count = initialValue;
  const history = [];

  return {
    increment(step = 1) {
      count += step;
      history.push(\`+\${step} = \${count}\`);
      return count;
    },
    decrement(step = 1) {
      count -= step;
      history.push(\`-\${step} = \${count}\`);
      return count;
    },
    reset() {
      history.push(\`reset from \${count}\`);
      count = initialValue;
      return count;
    },
    getCount()   { return count; },
    getHistory() { return [...history]; }
  };
}

const counter = createCounter(10);
counter.increment();    // 11
counter.increment(5);   // 16
counter.decrement(3);   // 13
counter.reset();        // 10
console.log('Count:', counter.getCount());    // 10
console.log('History:', counter.getHistory());
console.log('Direct access:', counter.count); // undefined — PRIVATE!

// ===== MEMOIZATION =====
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Fibonacci without memoization — exponentially slow
function slowFib(n) {
  if (n <= 1) return n;
  return slowFib(n - 1) + slowFib(n - 2);
}

// With memoization — fast!
const fastFib = memoize(function(n) {
  if (n <= 1) return n;
  return fastFib(n - 1) + fastFib(n - 2);
});

console.log('\\nFibonacci:');
console.log('fib(10):', fastFib(10));  // 55
console.log('fib(20):', fastFib(20));  // 6765
console.log('fib(30):', fastFib(30));  // 832040

// ===== DEBOUNCE (used in search inputs) =====
function debounce(fn, delay) {
  let timer; // closed over — persists between calls

  return function(...args) {
    clearTimeout(timer); // cancel previous timer
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const searchAPI = (query) => console.log('Searching for:', query);
const debouncedSearch = debounce(searchAPI, 500);

// Simulate rapid typing — only last call fires after 500ms
debouncedSearch('r');
debouncedSearch('re');
debouncedSearch('rea');
debouncedSearch('reac');
debouncedSearch('react');
// Only one console.log fires: "Searching for: react"

// ===== CLOSURE IN LOOP (var bug vs let fix) =====
console.log('\\nVar bug:');
const varFns = [];
for (var i = 0; i < 3; i++) {
  varFns.push(() => i); // all close over SAME i
}
console.log(varFns.map(f => f())); // [3, 3, 3] — bug!

console.log('Let fix:');
const letFns = [];
for (let j = 0; j < 3; j++) {
  letFns.push(() => j); // each iteration has its OWN j
}
console.log(letFns.map(f => f())); // [0, 1, 2] — correct!`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>React hooks use closures extensively. <code>useState</code> stores state in a closure.
      Every event handler in React is a closure over component state.
      The <code>useCallback</code> hook is specifically for managing stale closures.
      Debounce and throttle utilities (used in every search box) are built with closures.
      Module pattern (private variables in Node.js modules) uses closures.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use closures for private state (counter, cache, timer)</li>
        <li>✅ Use closures for factory functions that create customized versions of functions</li>
        <li>✅ Use <code>let</code> in loops — <code>var</code> causes the stale closure bug</li>
        <li>✅ Use debounce (closure) for search inputs and resize handlers</li>
        <li>✅ In React, add all values used inside useEffect to the dependency array</li>
        <li>❌ Watch for memory leaks — closures keep outer variables alive in memory</li>
        <li>❌ Stale closures in React hooks are a common bug — understand the dependency array</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What is a closure?',
        options: [
          'A function with no parameters',
          'A function that is immediately invoked',
          'A function that remembers variables from its outer scope even after the outer function returns',
          'A function that prevents changes to an object'
        ],
        correctAnswer: 2,
        explanation: 'A closure is formed when an inner function captures (closes over) variables from its outer scope. The inner function can still access those variables even after the outer function has finished executing.'
      },
      {
        question: 'Why does the var loop bug print "3, 3, 3" instead of "0, 1, 2"?',
        options: [
          'setTimeout is broken',
          'var has function scope — all callbacks share the SAME i variable, which is 3 by the time they run',
          'The loop runs backwards',
          'This is correct behavior'
        ],
        correctAnswer: 1,
        explanation: 'var is function-scoped, not block-scoped. All 3 setTimeout callbacks close over the SAME i variable. By the time the callbacks run (after 100ms), the loop has finished and i is 3. Use let to create a new binding per iteration.'
      },
      {
        question: 'What is memoization?',
        options: [
          'Storing results in memory to avoid recomputation',
          'Memorizing code syntax',
          'A way to write functions without closures',
          'Saving files to disk'
        ],
        correctAnswer: 0,
        explanation: 'Memoization caches the results of function calls. On subsequent calls with the same arguments, it returns the cached result instead of recalculating — dramatically speeding up expensive recursive functions.'
      },
      {
        question: 'What does a debounce function do?',
        options: [
          'Makes a function run immediately',
          'Prevents a function from running at all',
          'Delays function execution — cancels and restarts the timer if called again before it fires',
          'Runs a function multiple times rapidly'
        ],
        correctAnswer: 2,
        explanation: 'Debounce delays execution until the function has not been called for a certain time. Perfect for search inputs — you wait until the user stops typing before making an API call.'
      }
    ]
  },



  // =========================================================
  // JAVASCRIPT – PROTOTYPES
  // =========================================================
  'javascript-prototypes': {
    intro: `
      <p><strong>Prototypes</strong> are JavaScript's mechanism for inheritance.
      Every object has a hidden link to another object called its prototype.
      When you access a property that doesn't exist on an object, JavaScript automatically
      looks up the prototype chain to find it.</p>
      <p>Understanding prototypes explains how <code>.map()</code>, <code>.filter()</code>,
      and all other array methods work — they live on <code>Array.prototype</code>.</p>
    `,
    diagram: `
graph TD
  A["myArray = [1,2,3]"] --> B["myArray.__proto__"]
  B --> C["Array.prototype"]
  C --> D[".map()"]
  C --> E[".filter()"]
  C --> F[".reduce()"]
  C --> G["Array.prototype.__proto__"]
  G --> H["Object.prototype"]
  H --> I[".toString()"]
  H --> J[".hasOwnProperty()"]
  H --> K["null — end of chain"]
`,
    diagramTitle: 'The Prototype Chain',
    explanation: `
<h2>How the Prototype Chain Works</h2>
<pre><code>const arr = [1, 2, 3];

// arr doesn't have a .map property directly
arr.hasOwnProperty('map') // false

// But Array.prototype does!
Array.prototype.hasOwnProperty('map') // true

// JavaScript automatically walks up the chain:
// arr → Array.prototype → Object.prototype → null
arr.map(x => x * 2)  // works because of prototype chain!
</code></pre>

<h2>Object.prototype — Every Object's Ancestor</h2>
<pre><code>// These methods come from Object.prototype — every object has them
const user = { name: 'Alex' };

user.toString()             // '[object Object]'
user.hasOwnProperty('name') // true
user.hasOwnProperty('map')  // false — not on the object itself

// Check prototype
Object.getPrototypeOf(user) === Object.prototype // true
Object.getPrototypeOf([]) === Array.prototype     // true
Object.getPrototypeOf(() => {}) === Function.prototype // true
</code></pre>

<h2>Constructor Functions (Old Way — Before Classes)</h2>
<pre><code>// Constructor function — capitalize by convention
function Person(name, age) {
  this.name = name;
  this.age  = age;
}

// Add methods to prototype — shared across ALL instances
Person.prototype.greet = function() {
  return \`Hi, I'm \${this.name}\`;
};

Person.prototype.isAdult = function() {
  return this.age >= 18;
};

const alex  = new Person('Alex', 25);
const sarah = new Person('Sarah', 17);

alex.greet();    // Hi, I'm Alex
sarah.isAdult(); // false

// Both share the SAME greet function from prototype
alex.greet === sarah.greet // true — same function reference!
</code></pre>

<h2>ES6 Class vs Prototype — Under the Hood</h2>
<pre><code>// CLASS syntax (ES6 — syntactic sugar over prototypes)
class Person {
  constructor(name, age) {
    this.name = name;
    this.age  = age;
  }
  greet()   { return \`Hi, I'm \${this.name}\`; }
  isAdult() { return this.age >= 18; }
}

// This is EXACTLY the same as the constructor function above!
// Methods go on Person.prototype automatically.
// ES6 classes are just prettier syntax for the same prototype system.

// Verify:
const alex = new Person('Alex', 25);
Object.getPrototypeOf(alex) === Person.prototype  // true
alex.hasOwnProperty('name')  // true  — own property
alex.hasOwnProperty('greet') // false — on prototype
</code></pre>

<h2>Prototype Inheritance</h2>
<pre><code>class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name} makes a noise.\`; }
}

class Dog extends Animal {
  constructor(name) { super(name); }
  speak() { return \`\${this.name} barks!\`; }
  fetch() { return \`\${this.name} fetches the ball.\`; }
}

const dog = new Dog('Rex');
dog.speak();  // Rex barks! (own prototype)
dog.fetch();  // Rex fetches the ball. (own prototype)

// Prototype chain:
// dog → Dog.prototype → Animal.prototype → Object.prototype → null
</code></pre>

<h2>Extending Built-in Prototypes (and why NOT to)</h2>
<pre><code>// ❌ NEVER do this in production
Array.prototype.sum = function() {
  return this.reduce((a, b) => a + b, 0);
};
[1,2,3].sum(); // 6 — works but causes problems!
// Problem: pollutes ALL arrays, conflicts with future JS features

// ✅ Instead: create a utility function
const sum = arr => arr.reduce((a, b) => a + b, 0);
sum([1, 2, 3]); // 6 — clean!
</code></pre>
    `,
    codeExample: `// ===== PROTOTYPE CHAIN EXPLORATION =====
const arr = ['a', 'b', 'c'];
const str = 'hello';
const num = 42;

console.log('Array methods are on Array.prototype:');
console.log(arr.hasOwnProperty('map'));         // false
console.log(Array.prototype.hasOwnProperty('map'));  // true

console.log('\\nPrototype chain:');
console.log(Object.getPrototypeOf(arr) === Array.prototype);   // true
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // true

// ===== CREATING OBJECTS WITH PROTOTYPES =====
function Shape(color) {
  this.color = color;
}
Shape.prototype.describe = function() {
  return \`A \${this.color} shape\`;
};
Shape.prototype.toString = function() {
  return \`[\${this.color}]\`;
};

function Circle(color, radius) {
  Shape.call(this, color); // call parent constructor
  this.radius = radius;
}
// Set up inheritance
Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

Circle.prototype.area = function() {
  return +(Math.PI * this.radius ** 2).toFixed(2);
};
Circle.prototype.describe = function() {
  return \`A \${this.color} circle with radius \${this.radius}\`;
};

const c1 = new Circle('red', 5);
const c2 = new Circle('blue', 3);

console.log('\\nCircle demo:');
console.log(c1.describe()); // A red circle with radius 5
console.log(c1.area());     // 78.54
console.log(c1.toString()); // [red] — from Shape.prototype

// Own vs inherited
console.log(c1.hasOwnProperty('color'));    // true  — own
console.log(c1.hasOwnProperty('area'));     // false — prototype
console.log(c1 instanceof Circle);          // true
console.log(c1 instanceof Shape);           // true (inherited)

// Both share the same prototype methods
console.log(c1.area === c2.area); // true — same function!

// ===== ES6 CLASS (same thing, cleaner syntax) =====
class Vehicle {
  #mileage = 0; // private field

  constructor(make, model) {
    this.make  = make;
    this.model = model;
  }

  drive(km) {
    this.#mileage += km;
    return this;
  }

  get info() {
    return \`\${this.make} \${this.model} — \${this.#mileage}km\`;
  }

  static compare(a, b) {
    return a.make.localeCompare(b.make);
  }
}

class ElectricVehicle extends Vehicle {
  #charge = 100;

  constructor(make, model, range) {
    super(make, model);
    this.range = range;
  }

  get info() {
    return super.info + \` | Charge: \${this.#charge}%\`;
  }
}

const car = new Vehicle('Toyota', 'Camry');
car.drive(100).drive(50);
console.log('\\nVehicle:', car.info);

const ev = new ElectricVehicle('Tesla', 'Model 3', 500);
ev.drive(200);
console.log('EV:', ev.info);

// Prototype chain for class
console.log('\\nClass prototype chain:');
console.log(Object.getPrototypeOf(ev) === ElectricVehicle.prototype); // true
console.log(ev instanceof ElectricVehicle);  // true
console.log(ev instanceof Vehicle);          // true`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>You use prototypes every time you call a method. <code>[].map()</code> works because
      <code>map</code> is on <code>Array.prototype</code>. <code>"hello".toUpperCase()</code>
      works because <code>toUpperCase</code> is on <code>String.prototype</code>.
      React class components are built on prototypes.
      Understanding prototypes helps you understand error stack traces, debug
      <code>Cannot read properties of undefined</code> errors, and write better code.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use ES6 classes for new code — cleaner syntax over constructor functions</li>
        <li>✅ Put shared methods on the prototype (class methods do this automatically)</li>
        <li>✅ Use <code>instanceof</code> to check if an object is an instance of a class</li>
        <li>✅ Use <code>hasOwnProperty</code> to check if a property is directly on the object</li>
        <li>❌ Never modify built-in prototypes (Array.prototype, String.prototype, etc.)</li>
        <li>❌ Avoid very deep prototype chains — 2-3 levels is enough</li>
      </ul>
    `,
    quiz: [
      {
        question: 'Why can you call .map() on an array even though you did not define it?',
        options: [
          'map() is a keyword built into JavaScript syntax',
          'map() is defined on Array.prototype and JavaScript walks the prototype chain to find it',
          'map() is copied onto every array when it is created',
          'map() is a global function'
        ],
        correctAnswer: 1,
        explanation: 'JavaScript looks for a property on the object itself first. If not found, it walks up to the object\'s prototype (Array.prototype for arrays), then to Object.prototype. map() lives on Array.prototype.'
      },
      {
        question: 'What does "new" do when calling a constructor function?',
        options: [
          'Just calls the function normally',
          'Creates a new empty object, sets its prototype, runs the function with "this" = new object, returns the object',
          'Makes the function run in strict mode',
          'Creates a copy of the function'
        ],
        correctAnswer: 1,
        explanation: '"new" does 4 things: creates a new object, sets its __proto__ to the constructor\'s .prototype, runs the constructor with "this" pointing to the new object, and returns the new object.'
      },
      {
        question: 'Are ES6 classes fundamentally different from prototype-based inheritance?',
        options: [
          'Yes — classes use a completely different system',
          'No — classes are syntactic sugar over prototypes. The same prototype chain is used.',
          'Classes are faster than prototypes',
          'Classes cannot be used with inheritance'
        ],
        correctAnswer: 1,
        explanation: 'ES6 classes are "syntactic sugar" — they look different but compile to the same prototype-based system. Methods defined in a class are placed on the class\'s .prototype property.'
      }
    ]
  },

  // =========================================================
  // JAVASCRIPT – THIS KEYWORD
  // =========================================================
  'javascript-this': {
    intro: `
      <p>The <code>this</code> keyword refers to the current execution context —
      the object that is "calling" the current function. Its value depends entirely
      on <em>how</em> a function is called, not where it is defined.</p>
      <p>Understanding <code>this</code> is essential for working with classes,
      event handlers, and React class components. It is also one of the most
      common sources of bugs in JavaScript.</p>
    `,
    diagram: `
graph TD
  A["this — depends on call context"] --> B["Global — window or undefined strict"]
  A --> C["Method call — the object before the dot"]
  A --> D["Constructor — new empty object"]
  A --> E["Arrow function — inherits from parent"]
  A --> F["Explicit binding — call, apply, bind"]
  A --> G["Event handler — the DOM element"]
`,
    diagramTitle: '"this" in Different Contexts',
    explanation: `
<h2>Rule 1 — Global Context</h2>
<pre><code>// In browser (non-strict mode)
console.log(this); // window

// In strict mode
'use strict';
function test() {
  console.log(this); // undefined
}
</code></pre>

<h2>Rule 2 — Method Call (object.method())</h2>
<pre><code>const user = {
  name: 'Alex',
  greet() {
    console.log(this.name); // 'Alex' — this = user object
  }
};

user.greet(); // ✅ this = user

// ❌ PROBLEM: extracting the method loses the context
const fn = user.greet;
fn(); // this = undefined (strict) or window — BROKEN
</code></pre>

<h2>Rule 3 — Arrow Functions Inherit this</h2>
<pre><code>const user = {
  name: 'Alex',
  friends: ['Bob', 'Carol'],

  // Regular function — this = user ✅
  listFriends() {
    this.friends.forEach(function(friend) {
      // ❌ 'this' here is undefined — new function context!
      console.log(this.name + ' knows ' + friend);
    });
  },

  // Arrow function fix — inherits this from outer method ✅
  listFriendsFixed() {
    this.friends.forEach(friend => {
      // ✅ Arrow inherits 'this' from listFriendsFixed
      console.log(this.name + ' knows ' + friend);
    });
  }
};

user.listFriendsFixed(); // Alex knows Bob, Alex knows Carol
</code></pre>

<h2>Rule 4 — Explicit Binding: call, apply, bind</h2>
<pre><code>function greet(greeting, punctuation) {
  return greeting + ', ' + this.name + punctuation;
}

const user = { name: 'Alex' };

// call — invoke immediately with specific this and args
greet.call(user, 'Hello', '!');   // 'Hello, Alex!'

// apply — same as call but args as array
greet.apply(user, ['Hello', '!']); // 'Hello, Alex!'

// bind — returns a NEW function with this permanently set
const greetAlex = greet.bind(user);
greetAlex('Hi', '.'); // 'Hi, Alex.'
// Useful for event handlers that need a specific context
</code></pre>

<h2>Rule 5 — Constructor (new)</h2>
<pre><code>function Person(name) {
  this.name = name; // this = the new empty object
  this.greet = function() {
    return 'Hi, I am ' + this.name;
  };
}

const alex = new Person('Alex');
alex.greet(); // 'Hi, I am Alex' — this = alex
</code></pre>

<h2>Rule 6 — Event Listeners</h2>
<pre><code>const btn = document.querySelector('button');

// Regular function — this = the DOM element
btn.addEventListener('click', function() {
  console.log(this);         // &lt;button&gt; element
  this.textContent = 'Clicked!';
});

// Arrow function — this = outer scope (NOT the element)
btn.addEventListener('click', () => {
  console.log(this); // window — NOT the button!
  // Use event.target instead
});

btn.addEventListener('click', (e) => {
  e.target.textContent = 'Clicked!'; // ✅ correct way
});
</code></pre>

<h2>this in Classes</h2>
<pre><code>class Timer {
  constructor() {
    this.seconds = 0;
  }

  // ❌ Regular method — 'this' is lost in setTimeout
  startBroken() {
    setInterval(function() {
      this.seconds++; // TypeError: Cannot read 'seconds'
    }, 1000);
  }

  // ✅ Arrow function — inherits 'this' from constructor
  start() {
    setInterval(() => {
      this.seconds++; // works! this = timer instance
      console.log(this.seconds);
    }, 1000);
  }

  // ✅ Or bind in constructor (React class component pattern)
  handleClick = () => {  // class field arrow function
    console.log(this.seconds); // always correct this
  }
}
</code></pre>
    `,
    codeExample: `// ===== this IN DIFFERENT CONTEXTS =====

// 1. Object method
const calculator = {
  value: 0,
  add(n)      { this.value += n; return this; },
  subtract(n) { this.value -= n; return this; },
  multiply(n) { this.value *= n; return this; },
  result()    { return this.value; }
};

// Method chaining works because each method returns 'this'
const result = calculator.add(10).multiply(3).subtract(5).result();
console.log('Calculator result:', result); // (0+10)*3-5 = 25

// 2. Arrow vs regular in objects
const counter = {
  count: 0,
  items: ['a', 'b', 'c'],

  // Arrow function: this = counter object (inherits)
  processItems() {
    return this.items.map(item => {
      this.count++; // ✅ this = counter
      return item.toUpperCase() + this.count;
    });
  }
};
console.log('\\nProcessed:', counter.processItems()); // ['A1','B2','C3']
console.log('Count:', counter.count);                 // 3

// 3. call, apply, bind
function introduce(lang, role) {
  return \`\${this.name} works with \${lang} as a \${role}\`;
}

const dev1 = { name: 'Alex' };
const dev2 = { name: 'Sarah' };

console.log('\\ncall:', introduce.call(dev1, 'JavaScript', 'developer'));
console.log('apply:', introduce.apply(dev2, ['Python', 'data scientist']));

const alexIntroduces = introduce.bind(dev1);
console.log('bind:', alexIntroduces('React', 'frontend dev'));

// 4. 'this' lost problem and solutions
class EventEmitter {
  constructor(name) {
    this.name = name;
    this.events = [];
  }

  // Arrow class field — this is always bound correctly
  handleEvent = (eventName) => {
    this.events.push(eventName);
    console.log(\`\${this.name} received: \${eventName}\`);
  }

  getEvents() {
    return this.events;
  }
}

const emitter = new EventEmitter('MyEmitter');

// Simulate passing method as callback (this would be lost with regular method)
const handler = emitter.handleEvent; // extract the method
handler('click');   // works! Arrow keeps 'this' = emitter
handler('keydown'); // works!
console.log('Events:', emitter.getEvents());

// 5. Class with inheritance
class Animal {
  constructor(name, sound) {
    this.name  = name;
    this.sound = sound;
  }
  speak = () => \`\${this.name} says \${this.sound}\`;
}

class Dog extends Animal {
  constructor(name) {
    super(name, 'Woof!');
    this.tricks = [];
  }
  learn = (trick) => {
    this.tricks.push(trick);
    return this; // for chaining
  }
  showOff = () => \`\${this.name} can: \${this.tricks.join(', ')}\`;
}

const dog = new Dog('Rex');
dog.learn('sit').learn('shake').learn('roll over');
console.log('\\n' + dog.speak());
console.log(dog.showOff());

// Extract methods — still work because arrow class fields
const speak   = dog.speak;
const showOff = dog.showOff;
console.log(speak());   // Rex says Woof! ✅
console.log(showOff()); // Rex can: sit, shake, roll over ✅`,
    codeLanguage: 'javascript',
    realWorld: `
      <p>In React class components, you had to write <code>this.handleClick = this.handleClick.bind(this)</code>
      in the constructor to fix <code>this</code>. Modern React uses arrow function class fields
      (<code>handleClick = () => {}</code>) which automatically bind <code>this</code>.
      In React hooks (functional components), this problem mostly disappears because you
      don't use <code>this</code> at all — closures handle the context instead.</p>
    `,
    bestPractices: `
      <ul>
        <li>✅ Use arrow functions for callbacks inside methods — avoids losing <code>this</code></li>
        <li>✅ Use arrow class fields for event handlers in class components</li>
        <li>✅ Use <code>bind(this)</code> in constructors if you can't use arrow functions</li>
        <li>✅ Use method chaining by returning <code>this</code> from methods</li>
        <li>✅ In event listeners, use <code>e.target</code> instead of <code>this</code> for the element</li>
        <li>✅ Prefer functional components in React — avoid <code>this</code> entirely</li>
        <li>❌ Never use arrow functions as object prototype methods (they don't have their own <code>this</code>)</li>
        <li>❌ Don't extract a method from an object and call it separately — <code>this</code> will be lost</li>
      </ul>
    `,
    quiz: [
      {
        question: 'What does "this" refer to inside a regular method call like user.greet()?',
        options: [
          'The global window object',
          'undefined',
          'The user object (the object to the left of the dot)',
          'The function itself'
        ],
        correctAnswer: 2,
        explanation: 'In a method call, "this" refers to the object before the dot. user.greet() → this = user. obj.method() → this = obj. This is the most common rule.'
      },
      {
        question: 'What does an arrow function do with "this"?',
        options: [
          'Sets this to undefined',
          'Sets this to window',
          'Does not have its own this — inherits it from the surrounding scope',
          'Changes this based on how it is called'
        ],
        correctAnswer: 2,
        explanation: 'Arrow functions do not have their own "this". They inherit it from the enclosing scope (lexical this). This is why they are used in forEach callbacks and React event handlers to keep the correct context.'
      },
      {
        question: 'What is the difference between .call() and .bind()?',
        options: [
          'They are identical',
          '.call() invokes the function immediately. .bind() returns a new function with "this" permanently set.',
          '.bind() invokes immediately. .call() returns a new function.',
          '.call() is for arrays, .bind() is for objects'
        ],
        correctAnswer: 1,
        explanation: '.call(obj, args) immediately calls the function with obj as "this". .bind(obj) returns a NEW function with "this" permanently bound to obj — you call it later.'
      },
      {
        question: 'Why does "this" break when you extract a method: const fn = obj.method; fn();',
        options: [
          'It does not break',
          'The function is copied, not referenced',
          'The function loses its connection to the object — this becomes undefined in strict mode',
          'The method cannot be stored in a variable'
        ],
        correctAnswer: 2,
        explanation: 'obj.method() sets this=obj. But const fn = obj.method; fn() is a plain function call — there is no object to the left of the dot, so this becomes undefined (strict mode) or window.'
      }
    ]
  },


  'react-intro': {
    intro: `<p>React is a JavaScript library for building user interfaces.</p>`,
    diagram: `graph TD\n  A[React App] --> B[Components]\n  B --> C[Props]\n  B --> D[State]`,
    diagramTitle: 'React Core Concepts',
    explanation: `<h2>What is React?</h2><p>Component-based UI library made by Facebook.</p>`,
    codeExample: `function Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}`,
    codeLanguage: 'javascript',
    realWorld: `<p>Facebook, Instagram, Netflix use React.</p>`,
    bestPractices: `<ul><li>✅ Use functional components with hooks</li></ul>`,
    quiz: [
      { question: 'What is JSX?', options: ['A new language', 'JS syntax extension', 'A CSS framework', 'A database'], correctAnswer: 1, explanation: 'JSX is a syntax extension for writing HTML in JavaScript.' }
    ]
  }
}


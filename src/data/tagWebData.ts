export type TechId = 'html' | 'css' | 'js';

export interface TechTopic {
  id: string;
  title: string;
  summary: string;
  snippet: string;
}

export interface TechnologyTrack {
  id: TechId;
  code: string;
  name: string;
  role: string;
  description: string;
  accentBg: string;
  accentFg: string;
  surfaceTag: string;
  topics: TechTopic[];
}

export interface ApproachPillar {
  index: string;
  title: string;
  body: string;
  contrastNote: string;
}

export interface SandboxPreset {
  id: string;
  label: string;
  focus: TechId;
  summary: string;
  html: string;
  css: string;
  js: string;
}

export const TAG_WEB_URL = 'https://app-tagweb.vercel.app';

export const NAV_LINKS = [
  { label: 'Technologies', href: '#technologies' },
  { label: 'Why Tag Web', href: '#approach' },
  { label: 'Sandbox', href: '#sandbox' },
  { label: 'Curriculum', href: '#curriculum' },
] as const;

export const TECHNOLOGIES: TechnologyTrack[] = [
  {
    id: 'html',
    code: 'HTML',
    name: 'Structure of the Web',
    role: 'Markup & Meaning',
    description:
      'Every webpage begins with plain HTML tags. Learn how headings, links, lists, forms, and semantic landmarks give content structure before a single style is applied.',
    accentBg: '#FF6B35',
    accentFg: '#0A0A0A',
    surfaceTag: '01 · Structure',
    topics: [
      {
        id: 'html-semantics',
        title: 'Semantic Landmarks',
        summary:
          'Use <header>, <main>, <article>, and <footer> instead of anonymous <div> stacks so browsers and screen readers understand your page.',
        snippet: `<main>\n  <article>\n    <h1>Box Model Basics</h1>\n    <p>Structure comes first.</p>\n  </article>\n</main>`,
      },
      {
        id: 'html-links-media',
        title: 'Links, Lists & Media',
        summary:
          'Connect pages together with anchor tags, build readable ordered and unordered lists, and attach descriptive alt text to images.',
        snippet: `<nav aria-label="Topics">\n  <ul>\n    <li><a href="#html">HTML Tags</a></li>\n    <li><a href="#css">CSS Layout</a></li>\n  </ul>\n</nav>`,
      },
      {
        id: 'html-forms',
        title: 'Accessible Forms & Inputs',
        summary:
          'Pair <label> elements with input types, buttons, and clear validation rules so visitors can submit information reliably.',
        snippet: `<form>\n  <label for="topic">Topic</label>\n  <input id="topic" type="text" required />\n  <button type="submit">Save</button>\n</form>`,
      },
    ],
  },
  {
    id: 'css',
    code: 'CSS',
    name: 'Design and Styling',
    role: 'Layout & Visual Rules',
    description:
      'CSS turns raw document structure into deliberate typography, spacing, and responsive grids. Understand how the box model, Flexbox, and CSS Grid actually calculate layout.',
    accentBg: '#1D5FD6',
    accentFg: '#FFFFFF',
    surfaceTag: '02 · Presentation',
    topics: [
      {
        id: 'css-box-model',
        title: 'The CSS Box Model',
        summary:
          'See how content, padding, borders, and margin interact on every HTML element, and why box-sizing: border-box keeps math predictable.',
        snippet: `.card {\n  box-sizing: border-box;\n  padding: 20px;\n  border: 2px solid #0A0A0A;\n  margin-bottom: 16px;\n}`,
      },
      {
        id: 'css-flexbox',
        title: 'Flexbox & Grid Alignment',
        summary:
          'Align navigation bars along a single axis with Flexbox and arrange multi-column layouts with CSS Grid without fragile float hacks.',
        snippet: `.track-row {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}`,
      },
      {
        id: 'css-type-color',
        title: 'Typography & Contrast',
        summary:
          'Control hierarchy using scale, line-height, custom properties, and accessible foreground-to-background contrast pairs.',
        snippet: `:root {\n  --ink: #0A0A0A;\n  --paper: #FFFFFF;\n}\nbody {\n  color: var(--ink);\n  line-height: 1.55;\n}`,
      },
    ],
  },
  {
    id: 'js',
    code: 'JS',
    name: 'Logic and Interactivity',
    role: 'Behavior & State',
    description:
      'JavaScript reads user input, updates the DOM, and turns static pages into interactive tools. Learn variables, functions, and event listeners one small step at a time.',
    accentBg: '#F5C400',
    accentFg: '#0A0A0A',
    surfaceTag: '03 · Behavior',
    topics: [
      {
        id: 'js-dom',
        title: 'Selecting & Updating the DOM',
        summary:
          'Query elements from the page and update text, attributes, or classes cleanly in response to user actions.',
        snippet: `const heading = document.querySelector('h1');\nheading.textContent = 'Built with JavaScript';`,
      },
      {
        id: 'js-events',
        title: 'Events & Button Triggers',
        summary:
          'Listen for clicks, keyboard input, and form submissions with addEventListener so every button does real work.',
        snippet: `const btn = document.querySelector('#run');\nbtn.addEventListener('click', () => {\n  output.textContent = 'Clicked!';\n});`,
      },
      {
        id: 'js-functions',
        title: 'Functions, Arrays & State',
        summary:
          'Keep track of values in small variables and write clear, reusable functions instead of duplicating logic.',
        snippet: `function nextStep(current, total) {\n  return (current + 1) % total;\n}`,
      },
    ],
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    index: '01',
    title: 'Learn concepts step by step',
    body: 'Topics follow the natural order of the web itself: document structure in HTML first, layout and visual systems in CSS second, and interactive behavior in JavaScript third.',
    contrastNote: 'No skipping foundational steps.',
  },
  {
    index: '02',
    title: 'Understand code instead of copying it',
    body: 'Each example breaks down why a tag, property, or event listener exists. When you know what a line does, you can adapt it to your own projects without guessing.',
    contrastNote: 'Clarity over memorized snippets.',
  },
  {
    index: '03',
    title: 'Explore organized learning topics',
    body: 'No sprawling wall of unrelated links. Concepts are grouped into focused modules—tags, box model, Flexbox, DOM events—with direct paths from one idea to the next.',
    contrastNote: 'Zero sign-in required to begin.',
  },
  {
    index: '04',
    title: 'Connect theory with practical examples',
    body: 'Reading an explanation is only half the lesson. Tag Web pairs concise notes with live browser sandboxes so you see how code behaves the moment you edit it.',
    contrastNote: 'Immediate feedback in your browser.',
  },
];

export const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'semantic-card',
    label: '01 · HTML Structure',
    focus: 'html',
    summary: 'Edit semantic HTML tags and see how headings, lists, and buttons form a clean document.',
    html: `<article class="lesson-card">
  <p class="eyebrow">HTML Module 01</p>
  <h2>Semantic Tags Matter</h2>
  <p>
    Using <strong>article</strong>, <strong>h2</strong>, and <strong>ul</strong>
    gives your content real meaning before styling begins.
  </p>
  <ul>
    <li>Readable document outline</li>
    <li>Built-in keyboard &amp; screen-reader support</li>
  </ul>
  <button id="mark-btn" type="button">Mark Lesson Read</button>
</article>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #f5f5f2;
  color: #0a0a0a;
  padding: 20px;
  margin: 0;
}

.lesson-card {
  background: #ffffff;
  border: 2px solid #0a0a0a;
  box-shadow: 4px 4px 0 #0a0a0a;
  padding: 20px;
}

.eyebrow {
  font-family: monospace;
  font-size: 12px;
  font-weight: 700;
  background: #ff6b35;
  display: inline-block;
  padding: 2px 8px;
  border: 1px solid #0a0a0a;
  margin: 0 0 10px;
}

h2 {
  margin: 0 0 8px;
  font-size: 20px;
}

ul {
  padding-left: 20px;
  margin: 12px 0 16px;
}

button {
  background: #0a0a0a;
  color: #ffffff;
  border: 2px solid #0a0a0a;
  padding: 8px 14px;
  font-weight: 600;
  cursor: pointer;
}`,
    js: `const btn = document.getElementById('mark-btn');
btn.addEventListener('click', () => {
  const done = btn.dataset.done === 'true';
  btn.dataset.done = String(!done);
  btn.textContent = done ? 'Mark Lesson Read' : 'Completed!';
  btn.style.background = done ? '#0a0a0a' : '#22c98a';
  btn.style.color = done ? '#ffffff' : '#0a0a0a';
});`,
  },
  {
    id: 'css-flexbox',
    label: '02 · CSS Box & Flex',
    focus: 'css',
    summary: 'Experiment with Flexbox alignment, borders, and spacing inside a Neo-Brutalist layout bar.',
    html: `<section class="flex-stage">
  <div class="box box-a">01 · Header</div>
  <div class="box box-b">02 · Content</div>
  <div class="box box-c">03 · Action</div>
</section>
<p class="hint">Try changing flex-direction or gap in the CSS tab.</p>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #ffffff;
  color: #0a0a0a;
  padding: 20px;
  margin: 0;
}

.flex-stage {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px;
  border: 2px solid #0a0a0a;
  background: #f5f5f2;
}

.box {
  flex: 1 1 110px;
  padding: 16px 12px;
  border: 2px solid #0a0a0a;
  box-shadow: 3px 3px 0 #0a0a0a;
  font-weight: 700;
  font-size: 14px;
  text-align: center;
}

.box-a { background: #ff6b35; }
.box-b { background: #1d5fd6; color: #ffffff; }
.box-c { background: #f5c400; }

.hint {
  margin-top: 14px;
  font-size: 13px;
  font-family: monospace;
}`,
    js: `// Click any box to inspect its computed width
document.querySelectorAll('.box').forEach((box) => {
  box.addEventListener('click', () => {
    const w = Math.round(box.getBoundingClientRect().width);
    box.setAttribute('title', 'Width: ' + w + 'px');
    document.querySelector('.hint').textContent =
      box.textContent + ' -> rendered width: ' + w + 'px';
  });
});`,
  },
  {
    id: 'js-counter',
    label: '03 · JS Logic & DOM',
    focus: 'js',
    summary: 'Modify JavaScript event handlers and watch state update the DOM in real time.',
    html: `<div class="counter-panel">
  <p class="label">Interactive Counter</p>
  <div id="count" class="value">0</div>
  <div class="controls">
    <button id="dec" type="button">-1</button>
    <button id="reset" type="button">Reset</button>
    <button id="inc" type="button">+1</button>
  </div>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #f5f5f2;
  color: #0a0a0a;
  padding: 20px;
  margin: 0;
}

.counter-panel {
  background: #ffffff;
  border: 2px solid #0a0a0a;
  box-shadow: 4px 4px 0 #0a0a0a;
  padding: 20px;
  text-align: center;
}

.label {
  font-family: monospace;
  font-size: 12px;
  font-weight: 700;
  margin: 0 0 8px;
}

.value {
  font-size: 48px;
  font-weight: 800;
  margin: 8px 0 16px;
  background: #f5c400;
  border: 2px solid #0a0a0a;
  padding: 8px;
}

.controls {
  display: flex;
  gap: 8px;
  justify-content: center;
}

button {
  background: #ffffff;
  color: #0a0a0a;
  border: 2px solid #0a0a0a;
  box-shadow: 2px 2px 0 #0a0a0a;
  padding: 8px 16px;
  font-weight: 700;
  cursor: pointer;
}

button:active {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0 #0a0a0a;
}`,
    js: `let count = 0;
const display = document.getElementById('count');

function render() {
  display.textContent = String(count);
}

document.getElementById('inc').addEventListener('click', () => {
  count += 1;
  render();
});

document.getElementById('dec').addEventListener('click', () => {
  count -= 1;
  render();
});

document.getElementById('reset').addEventListener('click', () => {
  count = 0;
  render();
});`,
  },
];

export const CURRICULUM_MODULES = [
  {
    track: 'HTML' as const,
    color: '#FF6B35',
    textColor: '#0A0A0A',
    items: [
      'Document Anatomy & Boilerplate',
      'Headings, Paragraphs & Hierarchy',
      'Links, Navigation & Lists',
      'Images & Accessible Alt Text',
      'Semantic Landmarks & Sections',
      'Forms, Labels & Input Types',
    ],
  },
  {
    track: 'CSS' as const,
    color: '#1D5FD6',
    textColor: '#FFFFFF',
    items: [
      'Selectors, Specificity & Cascade',
      'Box Model: Margin, Border, Padding',
      'Typography, Scale & Line Height',
      'Colors, Contrast & CSS Variables',
      'Flexbox Axis Alignment',
      'Responsive CSS Grid Systems',
    ],
  },
  {
    track: 'JavaScript' as const,
    color: '#F5C400',
    textColor: '#0A0A0A',
    items: [
      'Variables, Types & Expressions',
      'Functions & Return Values',
      'Arrays & Loops',
      'Querying & Updating the DOM',
      'Click & Keyboard Event Listeners',
      'Building Small Interactive Widgets',
    ],
  },
];

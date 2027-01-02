// web-deep-data.js
// Excellent Institute - Deep Mode (HTML5, CSS3 & JavaScript)

const webDeepData = [
    // ==========================================
    // MODULE 1: HTML FOUNDATIONS (Lessons 1-4)
    // ==========================================
    {
        moduleTitle: "Module 1: HTML Foundations",
        track: "HTML",
        lessons: [
            {
                title: "HTML Introduction & Document Structure",
                defaultTab: "html",
                explanation: "<strong>HTML (HyperText Markup Language)</strong> is the skeleton of every web page, and it is also where you <strong>connect your CSS and JavaScript files</strong>:<br><br><ul><li><code>&lt;!DOCTYPE html&gt;</code> tells the browser this is modern HTML5.</li><li><code>&lt;html lang=\"en\"&gt;</code> wraps the entire document.</li><li><code>&lt;head&gt;</code> holds page settings (<code>charset</code>, <code>viewport</code>, <code>&lt;title&gt;</code>) and links external CSS via <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>.</li><li><code>&lt;body&gt;</code> holds everything visible on screen, plus <code>&lt;script src=\"script.js\" defer&gt;&lt;/script&gt;</code> to connect JavaScript.</li></ul>",
                playground: {
                    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First Web Page</title>
  <!-- Connects external CSS file (CSS tab) -->
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello, Web World!</h1>
  <p id="msg">This page is built with clean HTML5 structure.</p>

  <!-- Connects external JavaScript file (JS tab) -->
  <script src="script.js" defer><\/script>
</body>
</html>`,
                    css: `body { background: #f8fafc; }
h1 { color: #4f46e5; }`,
                    js: `console.log("index.html + style.css + script.js are all connected!");`
                },
                proTip: "Always keep <code>&lt;!DOCTYPE html&gt;</code> on line 1, and put <code>index.html</code>, <code>style.css</code>, and <code>script.js</code> inside the <strong>same folder</strong> on your PC. Click the <strong>🔗 Full File</strong> tab in any lesson to view the complete linked file!",
                quiz: {
                    question: "Which declaration must appear on the very first line of an HTML5 document?",
                    options: ["<html5>", "<!DOCTYPE html>", "<head version='5'>", "<document type='html'>"],
                    answer: 1,
                    explanation: "<code>&lt;!DOCTYPE html&gt;</code> instructs the browser to render the page in modern HTML5 standards mode."
                }
            },
            {
                title: "HTML Elements, Nesting & Empty Tags",
                defaultTab: "html",
                explanation: "An <strong>HTML element</strong> consists of a start tag, content, and an end tag: <code>&lt;tag&gt;Content&lt;/tag&gt;</code>.<br><br>Elements can be <strong>nested</strong> inside one another (always close the inner tag before the outer tag). Some elements have no content and no closing tag—called <strong>void (empty) elements</strong>, such as <code>&lt;br&gt;</code> (line break) and <code>&lt;hr&gt;</code> (horizontal divider).",
                playground: {
                    html: `<div>
  <h2>Nesting Example</h2>
  <p>You can place <strong>bold text inside a paragraph</strong> safely.</p>
  <hr>
  <p>Line one<br>Line two after a break tag.</p>
</div>`,
                    css: `div { background: #eef2ff; padding: 16px; border-radius: 10px; }
hr { border: none; border-top: 2px solid #6366f1; margin: 14px 0; }`,
                    js: ``
                },
                proTip: "Never overlap tags like <code>&lt;p&gt;&lt;b&gt;Text&lt;/p&gt;&lt;/b&gt;</code>. Always close tags in reverse order: <code>&lt;p&gt;&lt;b&gt;Text&lt;/b&gt;&lt;/p&gt;</code>.",
                quiz: {
                    question: "Which of the following is a void (empty) HTML element with no closing tag?",
                    options: ["<p>", "<div>", "<hr>", "<strong>"],
                    answer: 2,
                    explanation: "<code>&lt;hr&gt;</code> (horizontal rule) and <code>&lt;br&gt;</code> are void elements that cannot wrap content and need no closing tag."
                }
            },
            {
                title: "HTML Attributes",
                defaultTab: "html",
                explanation: "<strong>Attributes</strong> provide extra information about HTML elements. They are always written inside the <strong>opening tag</strong> as <code>name=\"value\"</code> pairs.<br><br>Common attributes include <code>href</code> (link URL), <code>src</code> (image/media path), <code>alt</code> (fallback description), <code>title</code> (hover tooltip), and <code>lang</code> (document language).",
                playground: {
                    html: `<h2 title="Hovering shows this tooltip!">Hover Over This Heading</h2>
<p lang="en">Attributes configure how elements behave.</p>
<a href="https://example.com" target="_blank" title="Opens in a new tab">Visit Example.com</a>`,
                    css: `h2 { color: #0f172a; cursor: help; }
a { display: inline-block; margin-top: 8px; color: #4f46e5; font-weight: 600; }`,
                    js: ``
                },
                proTip: "Always wrap attribute values in double quotes (<code>\"...\"</code>) and write attribute names in lowercase for clean HTML5 code.",
                quiz: {
                    question: "Where are HTML attributes placed?",
                    options: ["Inside the closing tag", "Inside the opening tag", "Between the opening and closing tags", "Inside the CSS file only"],
                    answer: 1,
                    explanation: "Attributes always go inside the opening tag, for example <code>&lt;a href=\"https://example.com\"&gt;</code>."
                }
            },
            {
                title: "Headings, Paragraphs & Preformatted Text",
                defaultTab: "html",
                explanation: "HTML offers six heading levels from <code>&lt;h1&gt;</code> (most important) to <code>&lt;h6&gt;</code> (least important). Search engines use headings to index page structure.<br><br>Inside normal <code>&lt;p&gt;</code> tags, browsers collapse extra spaces and line breaks into a single space. Use <code>&lt;pre&gt;</code> when you want to preserve exact spaces and line breaks (such as poems or code).",
                playground: {
                    html: `<h1>Main Page Title (h1)</h1>
<h2>Section Heading (h2)</h2>
<h3>Sub-Section Heading (h3)</h3>
<p>Extra     spaces and
line breaks inside a paragraph collapse automatically.</p>
<pre>
Line 1:   Exact spaces stay!
Line 2:   Exact indentation stays!
</pre>`,
                    css: `pre { background: #1e293b; color: #38bdf8; padding: 12px; border-radius: 8px; }`,
                    js: ``
                },
                proTip: "Use only one <code>&lt;h1&gt;</code> per page for the main title, and never pick a heading tag just to make text bigger—use CSS <code>font-size</code> for styling.",
                quiz: {
                    question: "Which tag preserves both spaces and line breaks exactly as typed?",
                    options: ["<p>", "<pre>", "<br>", "<text>"],
                    answer: 1,
                    explanation: "The <code>&lt;pre&gt;</code> (preformatted text) element displays text in a fixed-width font and preserves all whitespace."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 2: TEXT FORMATTING & SEMANTICS (Lessons 5-8)
    // ==========================================
    {
        moduleTitle: "Module 2: Text Formatting & Semantics",
        track: "HTML",
        lessons: [
            {
                title: "Text Formatting Tags",
                defaultTab: "html",
                explanation: "HTML provides dedicated tags for text emphasis and meaning:<br><br><ul><li><code>&lt;strong&gt;</code> — important bold text; <code>&lt;em&gt;</code> — emphasised italic text.</li><li><code>&lt;mark&gt;</code> — highlighted text; <code>&lt;small&gt;</code> — smaller side notes.</li><li><code>&lt;del&gt;</code> — struck-through deleted text; <code>&lt;ins&gt;</code> — underlined inserted text.</li><li><code>&lt;sub&gt;</code> — subscript (H<sub>2</sub>O); <code>&lt;sup&gt;</code> — superscript (10<sup>2</sup>).</li></ul>",
                playground: {
                    html: `<p>Course Fee: <del>₹6,000</del> <ins>₹4,500</ins> <mark>Limited Offer!</mark></p>
<p><strong>Important:</strong> Water formula is H<sub>2</sub>O and area is r<sup>2</sup>.</p>
<p><em>Note:</em> <small>Terms and conditions apply.</small></p>`,
                    css: `p { font-size: 16px; line-height: 1.8; }
mark { background: #fef08a; padding: 2px 6px; border-radius: 4px; }`,
                    js: ``
                },
                proTip: "Prefer <code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code> over <code>&lt;b&gt;</code> and <code>&lt;i&gt;</code> when the words carry real importance—screen readers stress them properly.",
                quiz: {
                    question: "Which tag displays the '2' properly in the chemical formula H2O?",
                    options: ["<sup>", "<sub>", "<small>", "<down>"],
                    answer: 1,
                    explanation: "<code>&lt;sub&gt;</code> renders subscript text slightly below the baseline, ideal for chemical formulas like H<sub>2</sub>O."
                }
            },
            {
                title: "Quotations, Abbreviations & Comments",
                defaultTab: "html",
                explanation: "Semantic quote and annotation tags help browsers and readers understand cited text:<br><br><ul><li><code>&lt;blockquote&gt;</code> indents a multi-line quotation from another source.</li><li><code>&lt;q&gt;</code> wraps a short inline quote with automatic quotation marks.</li><li><code>&lt;abbr title=\"...\"&gt;</code> shows the full expansion of an acronym on hover.</li><li><code>&lt;!-- comment --&gt;</code> leaves notes for developers that never appear on screen.</li></ul>",
                playground: {
                    html: `<!-- Developer Note: Quote section starts here -->
<blockquote>
  "First, solve the problem. Then, write the code."
</blockquote>
<p>Our goal is to <q>build fast, clean websites</q>.</p>
<p>Learn <abbr title="HyperText Markup Language">HTML</abbr> and <abbr title="Cascading Style Sheets">CSS</abbr> step by step.</p>`,
                    css: `blockquote {
  border-left: 4px solid #4f46e5;
  background: #eef2ff;
  padding: 12px 16px;
  margin: 0 0 12px 0;
  font-style: italic;
}
abbr { text-decoration: underline dotted #4f46e5; cursor: help; }`,
                    js: ``
                },
                proTip: "Comments are also great for temporarily disabling a block of HTML while debugging—just wrap it in <code>&lt;!-- ... --&gt;</code>.",
                quiz: {
                    question: "What is the correct syntax for an HTML comment?",
                    options: ["// This is a comment", "/* This is a comment */", "<!-- This is a comment -->", "# This is a comment"],
                    answer: 2,
                    explanation: "HTML comments always start with <code>&lt;!--</code> and end with <code>--&gt;</code>."
                }
            },
            {
                title: "Inline Styles & HTML Colors",
                defaultTab: "html",
                explanation: "Every visible HTML element supports the <code>style</code> attribute for quick inline styling: <code>style=\"property: value;\"</code>.<br><br>Colors in HTML/CSS can be written as:<br><ul><li><strong>Color Names:</strong> <code>tomato</code>, <code>navy</code></li><li><strong>HEX Codes:</strong> <code>#4f46e5</code> (6-digit Red-Green-Blue hex)</li><li><strong>RGB / RGBA:</strong> <code>rgb(79, 70, 229)</code> or <code>rgba(79, 70, 229, 0.2)</code> with transparency.</li></ul>",
                playground: {
                    html: `<div style="background-color: #1e293b; color: #ffffff; padding: 18px; border-radius: 10px;">
  <h2 style="color: #38bdf8; margin-top: 0;">Inline Styled Banner</h2>
  <p style="background-color: rgba(56, 189, 248, 0.15); padding: 10px; border-radius: 6px;">
    Using RGBA adds smooth transparency!
  </p>
</div>`,
                    css: ``,
                    js: ``
                },
                proTip: "Inline styles are useful for quick tests or HTML emails, but for full websites keep styles in an external CSS file so they are easy to maintain.",
                quiz: {
                    question: "In rgba(255, 0, 0, 0.5), what does the 0.5 value control?",
                    options: ["Red intensity", "Brightness", "Opacity (transparency)", "Border thickness"],
                    answer: 2,
                    explanation: "The fourth value (Alpha) ranges from <code>0.0</code> (fully transparent) to <code>1.0</code> (fully opaque)."
                }
            },
            {
                title: "HTML Entities & Special Symbols",
                defaultTab: "html",
                explanation: "Characters like <code>&lt;</code> and <code>&gt;</code> are reserved in HTML because browsers treat them as tags. To display them as text—or print symbols not on your keyboard—use <strong>HTML Entities</strong>:<br><br><ul><li><code>&amp;lt;</code> → &lt; &nbsp;|&nbsp; <code>&amp;gt;</code> → &gt; &nbsp;|&nbsp; <code>&amp;amp;</code> → &amp;</li><li><code>&amp;copy;</code> → &copy; &nbsp;|&nbsp; <code>&amp;nbsp;</code> → non-breaking space</li><li><code>&amp;#8377;</code> → &#8377; (Indian Rupee symbol)</li></ul>",
                playground: {
                    html: `<h3>Displaying Code Safely</h3>
<p>To create a paragraph, type &lt;p&gt;Hello&lt;/p&gt;.</p>
<p>Course Price: &#8377;2,500 only!</p>
<p>&copy; 2026 Excellent&nbsp;Institute &mdash; All Rights Reserved.</p>`,
                    css: `p { font-size: 16px; background: #f1f5f9; padding: 10px 14px; border-radius: 8px; }`,
                    js: ``
                },
                proTip: "Use <code>&amp;nbsp;</code> between two words (like <code>10&amp;nbsp;km</code>) when you never want the browser to split them onto separate lines.",
                quiz: {
                    question: "Which HTML entity displays the '<' (less-than) sign on a webpage?",
                    options: ["&less;", "&lt;", "&gt;", "&open;"],
                    answer: 1,
                    explanation: "<code>&amp;lt;</code> stands for 'less than' and prevents the browser from mistaking <code>&lt;</code> for the start of an HTML tag."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 3: LINKS, IMAGES & MEDIA (Lessons 9-12)
    // ==========================================
    {
        moduleTitle: "Module 3: Links, Images & Media",
        track: "HTML",
        lessons: [
            {
                title: "Hyperlinks & Page Bookmarks",
                defaultTab: "html",
                explanation: "The <code>&lt;a&gt;</code> (anchor) tag creates clickable links using the <code>href</code> attribute.<br><br><ul><li><code>target=\"_blank\"</code> opens the link in a new tab (pair with <code>rel=\"noopener\"</code> for security).</li><li><code>href=\"#section-id\"</code> jumps smoothly to an element on the same page (bookmark).</li><li><code>href=\"mailto:email@example.com\"</code> opens the user's email app; <code>tel:</code> dials a number on phones.</li></ul>",
                playground: {
                    html: `<nav>
  <a href="#bottom-info">Jump to Bottom ↓</a> |
  <a href="mailto:info@example.com">Email Us</a> |
  <a href="https://example.com" target="_blank" rel="noopener">External Site ↗</a>
</nav>

<div style="height: 180px; margin-top: 14px; padding: 12px; background: #f8fafc; border-radius: 8px;">
  Scroll area... click "Jump to Bottom" above!
</div>

<div id="bottom-info" style="padding: 14px; background: #dcfce7; border-radius: 8px;">
  🎯 You jumped right to the #bottom-info bookmark!
</div>`,
                    css: `html { scroll-behavior: smooth; }
a { color: #4f46e5; font-weight: 600; text-decoration: none; }
a:hover { text-decoration: underline; }`,
                    js: ``
                },
                proTip: "Adding <code>html { scroll-behavior: smooth; }</code> in CSS turns instant bookmark jumps into smooth scrolling animations.",
                quiz: {
                    question: "Which attribute value opens a hyperlink in a new browser tab?",
                    options: ["target='_self'", "target='_newtab'", "target='_blank'", "open='tab'"],
                    answer: 2,
                    explanation: "<code>target=\"_blank\"</code> tells the browser to open the linked document in a new tab or window."
                }
            },
            {
                title: "Images, Alt Text & Figures",
                defaultTab: "html",
                explanation: "The void element <code>&lt;img&gt;</code> embeds graphics using two essential attributes:<br><br><ul><li><code>src</code> — path or URL to the image file.</li><li><code>alt</code> — alternative text shown if the image fails to load and read aloud by screen readers.</li></ul>Wrap images with captions inside semantic <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code> tags.",
                playground: {
                    html: `<figure>
  <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='140'><rect width='320' height='140' rx='12' fill='%234f46e5'/><circle cx='70' cy='70' r='36' fill='%2338bdf8'/><text x='125' y='78' fill='white' font-family='sans-serif' font-size='22' font-weight='bold'>HTML5 Image</text></svg>"
       alt="Blue banner showing HTML5 Image graphic"
       width="320" height="140">
  <figcaption>Fig 1.1 — Embedded graphic with semantic figcaption.</figcaption>
</figure>`,
                    css: `figure { margin: 0; text-align: center; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid #e2e8f0; }
img { max-width: 100%; height: auto; border-radius: 8px; }
figcaption { margin-top: 8px; font-size: 13px; color: #64748b; }`,
                    js: ``
                },
                proTip: "Always set <code>width</code> and <code>height</code> attributes on <code>&lt;img&gt;</code> tags so the browser reserves space before loading and avoids layout jumps.",
                quiz: {
                    question: "Why is the 'alt' attribute important on an <img> tag?",
                    options: ["It changes the image color", "It provides fallback text if the image fails to load and aids accessibility", "It makes the image load faster", "It sets the image border width"],
                    answer: 1,
                    explanation: "Screen readers read the <code>alt</code> text to visually impaired users, and browsers display it if the image URL is broken."
                }
            },
            {
                title: "HTML5 Audio & Video",
                defaultTab: "html",
                explanation: "HTML5 lets you play media natively without third-party plugins using <code>&lt;audio&gt;</code> and <code>&lt;video&gt;</code>.<br><br>Key attributes:<br><ul><li><code>controls</code> — displays Play, Pause, and Volume buttons.</li><li><code>autoplay</code> &amp; <code>muted</code> — browsers require <code>muted</code> for autoplay to work.</li><li><code>loop</code> — replays media automatically; <code>poster</code> — sets a video thumbnail image.</li></ul>",
                playground: {
                    html: `<h3>HTML5 Media Elements</h3>
<audio controls>
  <source src="sample.mp3" type="audio/mpeg">
  Your browser does not support the audio element.
</audio>

<br><br>
<video width="300" height="150" controls muted
       poster="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='150'><rect width='300' height='150' fill='%230f172a'/><polygon points='130,50 130,100 175,75' fill='%2310b981'/><text x='90' y='132' fill='%2394a3b8' font-family='sans-serif' font-size='13'>Video Poster Preview</text></svg>">
  <source src="lesson.mp4" type="video/mp4">
  Your browser does not support HTML5 video.
</video>`,
                    css: `video { border-radius: 10px; border: 2px solid #cbd5e1; }`,
                    js: ``
                },
                proTip: "Place multiple <code>&lt;source&gt;</code> tags (like <code>.mp4</code> and <code>.webm</code>) inside <code>&lt;video&gt;</code> so the browser automatically picks the first format it supports.",
                quiz: {
                    question: "Which attribute must be added to <video> so the user sees Play and Volume buttons?",
                    options: ["buttons", "player", "controls", "ui"],
                    answer: 2,
                    explanation: "The boolean <code>controls</code> attribute instructs the browser to render its built-in media controls."
                }
            },
            {
                title: "HTML Iframes",
                defaultTab: "html",
                explanation: "An <strong>iframe</strong> (<code>&lt;iframe&gt;</code>) embeds another HTML document inside the current webpage—commonly used for Google Maps, YouTube videos, or live code previews.<br><br>Use <code>src</code> for an external URL or <code>srcdoc</code> for inline HTML content. Always include a descriptive <code>title</code> attribute for screen readers.",
                playground: {
                    html: `<h3>Embedded Mini-Page via Iframe</h3>
<iframe
  title="Student Welcome Card"
  width="100%"
  height="150"
  srcdoc="<body style='font-family:sans-serif;background:#eef2ff;padding:16px;margin:0;'><h3 style='color:#4f46e5;margin:0 0 8px 0;'>Inside the Iframe!</h3><p style='margin:0;'>This is a completely separate HTML document running inside a frame.</p></body>">
</iframe>`,
                    css: `iframe { border: 2px solid #4f46e5; border-radius: 10px; }`,
                    js: ``
                },
                proTip: "Add <code>loading=\"lazy\"</code> to iframes located further down a page so they only load when the user scrolls near them.",
                quiz: {
                    question: "Which attribute lets you pass direct HTML code into an <iframe> without an external URL?",
                    options: ["innerhtml", "srcdoc", "code", "embed"],
                    answer: 1,
                    explanation: "<code>srcdoc</code> specifies the inline HTML content to display inside the iframe."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 4: LISTS, TABLES & LAYOUT (Lessons 13-16)
    // ==========================================
    {
        moduleTitle: "Module 4: Lists, Tables & Layout",
        track: "HTML",
        lessons: [
            {
                title: "Ordered, Unordered & Description Lists",
                defaultTab: "html",
                explanation: "HTML supports three distinct list structures:<br><br><ul><li><code>&lt;ul&gt;</code> — Unordered (bullet) list with <code>&lt;li&gt;</code> items.</li><li><code>&lt;ol&gt;</code> — Ordered (numbered/lettered) list; supports <code>type=\"A\"</code>, <code>type=\"I\"</code>, and <code>start=\"5\"</code>.</li><li><code>&lt;dl&gt;</code> — Description list pairing <code>&lt;dt&gt;</code> (term) with <code>&lt;dd&gt;</code> (definition).</li></ul>",
                playground: {
                    html: `<h3>Ordered List (Roman Numerals)</h3>
<ol type="I">
  <li>Plan the layout</li>
  <li>Write semantic HTML</li>
  <li>Style with CSS</li>
</ol>

<h3>Description List (Glossary)</h3>
<dl>
  <dt><strong>HTML</strong></dt>
  <dd>Defines the structure of web pages.</dd>
  <dt><strong>CSS</strong></dt>
  <dd>Controls visual design and layout.</dd>
</dl>`,
                    css: `dt { color: #4f46e5; margin-top: 8px; }
dd { margin-left: 16px; color: #475569; }`,
                    js: ``
                },
                proTip: "You can nest a <code>&lt;ul&gt;</code> inside an <code>&lt;li&gt;</code> to create multi-level navigation menus and outlines.",
                quiz: {
                    question: "Which three tags form an HTML Description List?",
                    options: ["<ul>, <ol>, <li>", "<dl>, <dt>, <dd>", "<list>, <term>, <desc>", "<def>, <item>, <val>"],
                    answer: 1,
                    explanation: "<code>&lt;dl&gt;</code> defines the description list, <code>&lt;dt&gt;</code> defines each term, and <code>&lt;dd&gt;</code> describes it."
                }
            },
            {
                title: "HTML Tables & Semantic Sections",
                defaultTab: "html",
                explanation: "HTML tables organise tabular data into rows and columns. Professional tables group rows into three semantic sections:<br><br><ul><li><code>&lt;thead&gt;</code> — column header row(s) using <code>&lt;th&gt;</code>.</li><li><code>&lt;tbody&gt;</code> — main data rows using <code>&lt;td&gt;</code>.</li><li><code>&lt;tfoot&gt;</code> — summary or totals row at the bottom.</li></ul>",
                playground: {
                    html: `<table>
  <caption>PGDCA Marks Summary</caption>
  <thead>
    <tr><th>Student</th><th>Subject</th><th>Marks</th></tr>
  </thead>
  <tbody>
    <tr><td>Aarav</td><td>HTML &amp; CSS</td><td>92</td></tr>
    <tr><td>Priya</td><td>JavaScript</td><td>96</td></tr>
  </tbody>
  <tfoot>
    <tr><td colspan="2"><strong>Average Score</strong></td><td><strong>94</strong></td></tr>
  </tfoot>
</table>`,
                    css: `table { width: 100%; border-collapse: collapse; font-size: 14px; }
caption { font-weight: 700; margin-bottom: 8px; color: #4f46e5; }
th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
thead { background: #1e293b; color: white; }
tfoot { background: #eef2ff; }`,
                    js: ``
                },
                proTip: "Always add <code>border-collapse: collapse;</code> in CSS so adjacent table cell borders merge into crisp single lines instead of double boxes.",
                quiz: {
                    question: "Which tag adds a semantic title directly above an HTML table?",
                    options: ["<title>", "<thead-title>", "<caption>", "<label>"],
                    answer: 2,
                    explanation: "<code>&lt;caption&gt;</code> must be placed right after the opening <code>&lt;table&gt;</code> tag to describe the table's contents."
                }
            },
            {
                title: "Colspan & Rowspan (Merging Cells)",
                defaultTab: "html",
                explanation: "Sometimes a single cell needs to stretch across multiple columns or rows (just like Merge Cells in Excel):<br><br><ul><li><code>colspan=\"N\"</code> merges <strong>N columns</strong> horizontally.</li><li><code>rowspan=\"N\"</code> merges <strong>N rows</strong> vertically.</li></ul>Remember to omit the extra <code>&lt;td&gt;</code> cells that are already occupied by a merged cell!",
                playground: {
                    html: `<table>
  <tr>
    <th>Day</th>
    <th colspan="2">Lab Schedule</th>
  </tr>
  <tr>
    <td rowspan="2"><strong>Monday</strong></td>
    <td>10:00 AM</td>
    <td>HTML5 Practice</td>
  </tr>
  <tr>
    <td>11:30 AM</td>
    <td>CSS Grid Lab</td>
  </tr>
</table>`,
                    css: `table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #94a3b8; padding: 10px; text-align: center; }
th { background: #4f46e5; color: #fff; }`,
                    js: ``
                },
                proTip: "If a table looks lopsided after adding <code>rowspan</code>, count cells in the next row—you probably forgot to remove one <code>&lt;td&gt;</code>!",
                quiz: {
                    question: "Which attribute makes a table cell span across 3 horizontal columns?",
                    options: ["rowspan='3'", "colspan='3'", "merge-cols='3'", "span='3'"],
                    answer: 1,
                    explanation: "<code>colspan</code> merges cells horizontally across columns, while <code>rowspan</code> merges vertically across rows."
                }
            },
            {
                title: "Block vs Inline, Div, Span, Class & ID",
                defaultTab: "html",
                explanation: "Every HTML element has a default display behaviour:<br><br><ul><li><strong>Block elements</strong> (<code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>) start on a new line and stretch full width.</li><li><strong>Inline elements</strong> (<code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;strong&gt;</code>) sit side-by-side and only take as much width as needed.</li></ul>Use <code>class</code> to group <strong>multiple</strong> elements for styling, and <code>id</code> to uniquely identify <strong>one</strong> specific element.",
                playground: {
                    html: `<div id="featured-card" class="info-box">
  Block container with a <span class="badge">Span Badge</span> inline!
</div>
<div class="info-box">
  Second box reusing the same <code>.info-box</code> class.
</div>`,
                    css: `.info-box {
  background: #f1f5f9; padding: 14px; border-radius: 8px; margin-bottom: 10px;
}
#featured-card { border-left: 5px solid #4f46e5; }
.badge {
  background: #4f46e5; color: #fff; padding: 2px 8px;
  border-radius: 12px; font-size: 13px;
}`,
                    js: ``
                },
                proTip: "An element can have multiple classes separated by spaces (<code>class=\"btn primary large\"</code>), but an <code>id</code> name must be unique on the entire page.",
                quiz: {
                    question: "What is the key rule separating an HTML 'id' from a 'class'?",
                    options: ["Classes cannot be styled with CSS", "An id must be unique per page, whereas a class can be reused on many elements", "Ids only work on <div> tags", "Classes only work in JavaScript"],
                    answer: 1,
                    explanation: "An <code>id</code> identifies one unique element (<code>#id</code>), while a <code>class</code> (<code>.class</code>) can be applied to any number of elements."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 5: HTML5 FORMS & INPUTS (Lessons 17-20)
    // ==========================================
    {
        moduleTitle: "Module 5: HTML5 Forms & Inputs",
        track: "HTML",
        lessons: [
            {
                title: "Forms, Labels & Text Inputs",
                defaultTab: "html",
                explanation: "The <code>&lt;form&gt;</code> element collects user input and sends it to a server via <code>action</code> (URL) and <code>method</code> (<code>GET</code> or <code>POST</code>).<br><br>Always pair each <code>&lt;input&gt;</code> with a <code>&lt;label for=\"inputId\"&gt;</code>—clicking the label automatically focuses the input box and makes the form accessible.",
                playground: {
                    html: `<form onsubmit="event.preventDefault(); console.log('Submitted:', fullName.value, email.value);">
  <label for="fullName">Full Name</label>
  <input id="fullName" name="fullName" type="text" placeholder="e.g., Rahul Das" required>

  <label for="email">Email Address</label>
  <input id="email" name="email" type="email" placeholder="rahul@example.com" required>

  <label for="pwd">Password</label>
  <input id="pwd" name="pwd" type="password" placeholder="Enter password">

  <button type="submit">Register Student</button>
</form>`,
                    css: `form { display: flex; flex-direction: column; gap: 8px; max-width: 320px; }
label { font-weight: 600; font-size: 13px; color: #334155; }
input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }
button { margin-top: 6px; padding: 10px; background: #4f46e5; color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; }`,
                    js: ``
                },
                proTip: "Never forget the <code>name</code> attribute on form fields—without a <code>name</code>, the input's value is ignored when the form is submitted.",
                quiz: {
                    question: "How do you link a <label> to an <input> so clicking the label focuses the input?",
                    options: ["Match label's 'for' attribute to input's 'id'", "Match label's 'class' to input's 'type'", "Put the label after the form", "Set label's 'href' to input's 'name'"],
                    answer: 0,
                    explanation: "Setting <code>&lt;label for=\"email\"&gt;</code> connects it directly to <code>&lt;input id=\"email\"&gt;</code>."
                }
            },
            {
                title: "Radio Buttons, Checkboxes & Dropdowns",
                defaultTab: "html",
                explanation: "Use choice controls when users select from predefined options:<br><br><ul><li><strong>Radio buttons</strong> (<code>type=\"radio\"</code>): allow choosing <strong>only one</strong> option when they share the same <code>name</code>.</li><li><strong>Checkboxes</strong> (<code>type=\"checkbox\"</code>): allow picking <strong>zero or more</strong> options.</li><li><strong>Dropdown</strong> (<code>&lt;select&gt;</code> + <code>&lt;option&gt;</code>) and multi-line <code>&lt;textarea&gt;</code>.</li></ul>",
                playground: {
                    html: `<fieldset>
  <legend>Choose Course &amp; Batch</legend>
  <label><input type="radio" name="batch" value="Morning" checked> Morning</label>
  <label><input type="radio" name="batch" value="Evening"> Evening</label>
  <br><br>
  <label><input type="checkbox" checked> HTML5</label>
  <label><input type="checkbox" checked> CSS3</label>
  <label><input type="checkbox"> JavaScript</label>
  <br><br>
  <select>
    <optgroup label="Diploma Courses">
      <option>PGDCA</option>
      <option>DCA</option>
    </optgroup>
    <optgroup label="Programming">
      <option>Full Stack Web</option>
    </optgroup>
  </select>
</fieldset>`,
                    css: `fieldset { border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px; }
legend { font-weight: 700; color: #4f46e5; padding: 0 6px; }
label { margin-right: 12px; cursor: pointer; }
select { padding: 6px 10px; border-radius: 6px; border: 1px solid #94a3b8; }`,
                    js: ``
                },
                proTip: "Wrap related radio buttons inside <code>&lt;fieldset&gt;</code> with a <code>&lt;legend&gt;</code> to group them visually and semantically.",
                quiz: {
                    question: "What makes multiple radio buttons mutually exclusive (only one selectable at a time)?",
                    options: ["Giving them the same id", "Giving them the same name attribute", "Putting them in a div", "Giving them the same value"],
                    answer: 1,
                    explanation: "Radio buttons that share the exact same <code>name</code> attribute belong to the same group, so selecting one unselects the others."
                }
            },
            {
                title: "Modern HTML5 Input Types & Datalist",
                defaultTab: "html",
                explanation: "HTML5 introduced smart native inputs that show specialised pickers on desktop and mobile keyboards without any JavaScript:<br><br><code>type=\"date\"</code>, <code>type=\"color\"</code>, <code>type=\"range\"</code>, <code>type=\"number\"</code>, and <code>&lt;datalist&gt;</code> (which adds autocomplete suggestions to a text input).",
                playground: {
                    html: `<div class="grid">
  <label>Date of Birth: <input type="date"></label>
  <label>Theme Color: <input type="color" value="#4f46e5"></label>
  <label>Skill Level: <input type="range" min="1" max="10" value="7" oninput="out.value=this.value"> <output id="out">7</output>/10</label>
  <label>City (Autocomplete):
    <input list="cities" placeholder="Type B or C...">
    <datalist id="cities">
      <option value="Bhubaneswar">
      <option value="Bhanjanagar">
      <option value="Cuttack">
      <option value="Puri">
    </datalist>
  </label>
</div>`,
                    css: `.grid { display: flex; flex-direction: column; gap: 12px; max-width: 340px; }
label { display: flex; flex-direction: column; gap: 4px; font-weight: 600; font-size: 13px; }
input[type="date"], input[list] { padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }`,
                    js: ``
                },
                proTip: "Unlike <code>&lt;select&gt;</code>, a <code>&lt;datalist&gt;</code> suggests options while still allowing the user to type a custom value.",
                quiz: {
                    question: "Which HTML5 element provides autocomplete suggestions for an <input> box?",
                    options: ["<autocomplete>", "<datalist>", "<suggest>", "<optionlist>"],
                    answer: 1,
                    explanation: "Connect an <code>&lt;input list=\"id\"&gt;</code> to a <code>&lt;datalist id=\"id\"&gt;</code> to show built-in dropdown suggestions."
                }
            },
            {
                title: "Built-in HTML5 Form Validation",
                defaultTab: "html",
                explanation: "HTML5 validates forms directly in the browser before submission using declarative attributes:<br><br><ul><li><code>required</code> — field cannot be empty.</li><li><code>min</code> / <code>max</code> — numeric or date boundaries.</li><li><code>minlength</code> / <code>maxlength</code> — character count limits.</li><li><code>pattern</code> — Regular Expression format check (e.g., 6-digit Indian PIN code <code>[0-9]{6}</code>).</li><li><code>readonly</code> vs <code>disabled</code> — <code>readonly</code> is submitted; <code>disabled</code> is skipped.</li></ul>",
                playground: {
                    html: `<form onsubmit="event.preventDefault(); console.log('Valid form submitted!');">
  <label>Roll No (readonly):
    <input type="text" value="PGDCA-2026-01" readonly>
  </label>
  <label>Age (18 to 60):
    <input type="number" min="18" max="60" required placeholder="e.g., 21">
  </label>
  <label>PIN Code (6 digits):
    <input type="text" pattern="[0-9]{6}" title="Enter a 6-digit PIN code" required placeholder="751001">
  </label>
  <button type="submit">Validate &amp; Submit</button>
</form>`,
                    css: `form { display: flex; flex-direction: column; gap: 10px; max-width: 300px; }
label { display: flex; flex-direction: column; font-size: 13px; font-weight: 600; gap: 4px; }
input { padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }
input:invalid:focus { border-color: #ef4444; outline: none; }
input:valid:focus { border-color: #10b981; outline: none; }
button { padding: 10px; background: #10b981; color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; }`,
                    js: ``
                },
                proTip: "Always pair <code>pattern</code> with a clear <code>title</code> attribute—browsers display the <code>title</code> text to explain what format is expected.",
                quiz: {
                    question: "What is the difference between 'readonly' and 'disabled' on a form input?",
                    options: ["They behave identically", "readonly values are sent on submit, while disabled values are not sent", "disabled inputs can still be edited", "readonly only works on passwords"],
                    answer: 1,
                    explanation: "A <code>readonly</code> field cannot be edited by the user, but its value is still included when the form submits; a <code>disabled</code> field is ignored."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 6: SEMANTIC HTML5, META & ACCESSIBILITY (Lessons 21-24)
    // ==========================================
    {
        moduleTitle: "Module 6: Semantic HTML5 & Accessibility",
        track: "HTML",
        lessons: [
            {
                title: "Semantic HTML5 Page Layout",
                defaultTab: "html",
                explanation: "Instead of building everything with meaningless <code>&lt;div&gt;</code> soup, HTML5 gives you <strong>semantic landmark tags</strong> that describe their purpose to both developers and search engines:<br><br><code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, and <code>&lt;footer&gt;</code>.",
                playground: {
                    html: `<header>🏫 Excellent Institute Portal</header>
<nav>Home • Courses • Exam • Contact</nav>
<main>
  <article>
    <h3>Why Semantic HTML Matters</h3>
    <p>Search engines (SEO) and screen readers immediately understand page regions.</p>
  </article>
  <aside>📌 Notice: PGDCA practicals start Monday.</aside>
</main>
<footer>© 2026 Excellent Institute</footer>`,
                    css: `header, nav, article, aside, footer { padding: 12px; border-radius: 8px; margin-bottom: 8px; }
header { background: #1e293b; color: #fff; font-weight: 700; }
nav { background: #e0e7ff; color: #3730a3; font-weight: 600; font-size: 14px; }
main { display: flex; gap: 10px; }
article { flex: 2; background: #f8fafc; border: 1px solid #cbd5e1; }
aside { flex: 1; background: #fef9c3; border: 1px solid #fde047; font-size: 14px; }
footer { background: #f1f5f9; text-align: center; font-size: 13px; color: #475569; }`,
                    js: ``
                },
                proTip: "A page should have only one visible <code>&lt;main&gt;</code> landmark wrapping its primary content.",
                quiz: {
                    question: "Which semantic HTML5 tag is meant for a self-contained piece of content like a blog post or news story?",
                    options: ["<div>", "<article>", "<aside>", "<span>"],
                    answer: 1,
                    explanation: "<code>&lt;article&gt;</code> represents independent, self-contained content such as a blog post, news article, or product card."
                }
            },
            {
                title: "Interactive HTML5 Elements (Details, Progress, Meter)",
                defaultTab: "html",
                explanation: "HTML5 includes interactive UI widgets that work with <strong>zero JavaScript</strong>:<br><br><ul><li><code>&lt;details&gt;</code> + <code>&lt;summary&gt;</code> — native collapsible FAQ accordion.</li><li><code>&lt;progress value=\"70\" max=\"100\"&gt;</code> — shows task completion progress.</li><li><code>&lt;meter&gt;</code> — displays a measurement within a known range (e.g., disk usage or score).</li></ul>",
                playground: {
                    html: `<details open>
  <summary>What is the duration of PGDCA?</summary>
  <p>PGDCA is a 1-year (2-semester) postgraduate diploma covering office tools, web design, DBMS, and programming.</p>
</details>

<details>
  <summary>Do I need JavaScript for this accordion?</summary>
  <p>No! Native HTML5 <code>&lt;details&gt;</code> toggles open and closed automatically.</p>
</details>

<p>Course Progress: <progress value="75" max="100"></progress> 75%</p>
<p>Storage Used: <meter value="0.8" min="0" max="1" high="0.75"></meter> 80%</p>`,
                    css: `details { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px 14px; margin-bottom: 10px; }
summary { font-weight: 700; color: #4f46e5; cursor: pointer; }`,
                    js: ``
                },
                proTip: "Add the boolean <code>open</code> attribute to <code>&lt;details open&gt;</code> if you want an accordion item expanded by default.",
                quiz: {
                    question: "Which tag defines the visible clickable heading inside a <details> accordion?",
                    options: ["<legend>", "<caption>", "<summary>", "<header>"],
                    answer: 2,
                    explanation: "<code>&lt;summary&gt;</code> acts as the clickable toggle label for its parent <code>&lt;details&gt;</code> element."
                }
            },
            {
                title: "The Head Element, Meta Tags & Viewport",
                defaultTab: "html",
                explanation: "The <code>&lt;head&gt;</code> section configures how browsers, mobile devices, and Google read your website:<br><br><ul><li><code>&lt;meta charset=\"UTF-8\"&gt;</code> — supports all languages, Hindi/Odia scripts, and emojis.</li><li><code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;</code> — essential for mobile responsive design.</li><li><code>&lt;meta name=\"description\" content=\"...\"&gt;</code> — sets the snippet Google shows in search results.</li></ul>",
                playground: {
                    html: `<div class="card">
  <h3>Essential &lt;head&gt; Boilerplate</h3>
  <pre>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;meta name="description" content="Learn Web Design at Excellent Institute"&gt;
  &lt;title&gt;Excellent Institute&lt;/title&gt;
&lt;/head&gt;</pre>
  <p>UTF-8 supports emojis 🚀 and Indian scripts like नमस्ते &amp; ନମସ୍କାର!</p>
</div>`,
                    css: `.card { background: #eef2ff; padding: 16px; border-radius: 10px; }
pre { background: #0f172a; color: #a5f3fc; padding: 12px; border-radius: 8px; overflow-x: auto; font-size: 13px; }`,
                    js: ``
                },
                proTip: "Without the <code>viewport</code> meta tag, mobile phones zoom out and display your site like a tiny shrunk desktop page.",
                quiz: {
                    question: "Which meta tag is required for responsive web design on smartphones?",
                    options: ["<meta name='mobile'>", "<meta name='viewport' content='width=device-width, initial-scale=1.0'>", "<meta charset='mobile'>", "<meta responsive='true'>"],
                    answer: 1,
                    explanation: "The <code>viewport</code> meta tag tells mobile browsers to match the page width to the device's actual screen width."
                }
            },
            {
                title: "Web Accessibility (A11y) & Inline SVG",
                defaultTab: "html",
                explanation: "<strong>Accessibility</strong> ensures everyone—including keyboard-only and screen-reader users—can use your site:<br><br><ul><li>Use native <code>&lt;button&gt;</code> instead of clickable <code>&lt;div&gt;</code>s.</li><li>Add <code>aria-label</code> to icon-only buttons.</li></ul><strong>Inline SVG</strong> (<code>&lt;svg&gt;</code>) draws crisp vector graphics that never blur when zoomed.",
                playground: {
                    html: `<button class="icon-btn" aria-label="Play Lesson" onclick="console.log('Accessible button clicked!')">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="6,4 20,12 6,20"></polygon>
  </svg>
</button>

<svg width="240" height="90" style="display:block; margin-top:14px;">
  <rect x="4" y="4" width="232" height="82" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
  <circle cx="48" cy="45" r="24" fill="#10b981"/>
  <text x="86" y="51" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1e293b">Crisp Vector SVG</text>
</svg>`,
                    css: `.icon-btn {
  background: #4f46e5; color: #fff; border: none; padding: 10px 14px;
  border-radius: 8px; cursor: pointer; display: inline-flex; align-items: center;
}
.icon-btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }`,
                    js: ``
                },
                proTip: "Put <code>aria-hidden=\"true\"</code> on decorative icons inside buttons so screen readers announce only the button's <code>aria-label</code>.",
                quiz: {
                    question: "Which attribute gives an accessible name to an icon-only button that has no visible text?",
                    options: ["alt", "aria-label", "placeholder", "name"],
                    answer: 1,
                    explanation: "<code>aria-label</code> supplies an invisible label read by screen readers for icon-only buttons and controls."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 7: CSS FUNDAMENTALS & SELECTORS (Lessons 25-28)
    // ==========================================
    {
        moduleTitle: "Module 7: CSS Fundamentals & Selectors",
        track: "CSS",
        lessons: [
            {
                title: "CSS Syntax & Three Ways to Add CSS",
                defaultTab: "css",
                explanation: "A CSS rule has two parts: a <strong>Selector</strong> (which HTML element to style) and a <strong>Declaration Block</strong> (<code>property: value;</code> pairs inside curly braces).<br><br>Three ways to connect CSS to your HTML file (check both the <strong>HTML</strong> and <strong>CSS</strong> tabs below!):<br><ul><li><strong>External CSS (Best Practice):</strong> Put CSS in <code>style.css</code> and call it inside <code>&lt;head&gt;</code> with <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>.</li><li><strong>Internal CSS:</strong> Write CSS inside a <code>&lt;style&gt;...&lt;/style&gt;</code> tag in the page <code>&lt;head&gt;</code>.</li><li><strong>Inline CSS:</strong> Write directly inside an element's <code>style=\"...\"</code> attribute.</li></ul>",
                playground: {
                    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>3 Ways to Connect CSS</title>
  <!-- 1. External CSS: calls style.css (CSS tab) -->
  <link rel="stylesheet" href="style.css">
  <!-- 2. Internal CSS -->
  <style>
    .internal-note { background: #dcfce7; color: #166534; padding: 8px 12px; border-radius: 6px; }
  </style>
</head>
<body>
  <h2>CSS Rule Anatomy (External style.css)</h2>
  <p>This paragraph is styled using the external CSS tab via &lt;link&gt;.</p>
  <p class="internal-note">This line uses Internal CSS inside &lt;style&gt;.</p>
  <p style="color: #dc2626; font-weight: bold;">This line uses Inline CSS, which overrides both!</p>
</body>
</html>`,
                    css: `/* Saved as style.css and linked via <link rel="stylesheet" href="style.css"> */
h2 {
  color: #4f46e5;
  border-bottom: 2px solid #c7d2fe;
  padding-bottom: 6px;
}

p {
  color: #334155;
  font-size: 16px;
  line-height: 1.6;
}`,
                    js: ``
                },
                proTip: "Always end every CSS declaration with a semicolon (<code>;</code>). Missing a semicolon causes the browser to ignore the next property too.",
                quiz: {
                    question: "Which HTML tag is used inside <head> to connect an external CSS file?",
                    options: ["<css href='style.css'>", "<style src='style.css'>", "<link rel='stylesheet' href='style.css'>", "<script href='style.css'>"],
                    answer: 2,
                    explanation: "<code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code> loads an external stylesheet into an HTML document."
                }
            },
            {
                title: "Basic Selectors (Element, Class, ID, Grouping)",
                defaultTab: "css",
                explanation: "Selectors target exact elements on the page:<br><br><ul><li><strong>Element selector</strong> (<code>p</code>): targets all matching tags.</li><li><strong>Class selector</strong> (<code>.card</code>): targets every element with <code>class=\"card\"</code>.</li><li><strong>ID selector</strong> (<code>#hero</code>): targets the single unique element with <code>id=\"hero\"</code>.</li><li><strong>Universal selector</strong> (<code>*</code>): matches every element on the page.</li><li><strong>Grouping</strong> (<code>h1, h2</code>): applies the same rule to multiple selectors separated by commas.</li></ul>",
                playground: {
                    html: `<h1 id="main-title">CSS Selectors Lab</h1>
<h2>Grouped Heading</h2>
<p class="highlight">Styled with the .highlight class.</p>
<p class="highlight">Reused on a second paragraph!</p>`,
                    css: `* {
  box-sizing: border-box;
}

h1, h2 {
  color: #0f172a;
  margin: 0 0 10px 0;
}

#main-title {
  color: #4f46e5;
}

.highlight {
  background: #fef9c3;
  padding: 10px 14px;
  border-left: 4px solid #eab308;
  border-radius: 6px;
}`,
                    js: ``
                },
                proTip: "Use classes (<code>.btn</code>, <code>.card</code>) for almost all styling and reserve IDs (<code>#id</code>) for JavaScript hooks or page bookmarks.",
                quiz: {
                    question: "Which CSS selector targets every element that has class=\"notice\"?",
                    options: ["#notice", ".notice", "notice", "*notice"],
                    answer: 1,
                    explanation: "A leading dot (<code>.</code>) selects elements by their <code>class</code> attribute; a hash (<code>#</code>) selects by <code>id</code>."
                }
            },
            {
                title: "Combinators & Attribute Selectors",
                defaultTab: "css",
                explanation: "Combinators let you select elements based on their relationship to other elements:<br><br><ul><li><code>div p</code> (Descendant): any <code>&lt;p&gt;</code> nested anywhere inside a <code>&lt;div&gt;</code>.</li><li><code>div &gt; p</code> (Direct Child): only <code>&lt;p&gt;</code> directly inside <code>&lt;div&gt;</code>.</li><li><code>h3 + p</code> (Adjacent Sibling): the first <code>&lt;p&gt;</code> immediately after <code>&lt;h3&gt;</code>.</li><li><code>input[type=\"email\"]</code> (Attribute): targets elements by attribute value.</li></ul>",
                playground: {
                    html: `<div class="box">
  <h3>Student Form</h3>
  <p>First paragraph right after h3 (adjacent sibling).</p>
  <p>Second normal paragraph inside .box.</p>
  <input type="text" placeholder="Full Name">
  <input type="email" placeholder="Email (targeted by attribute selector)">
</div>`,
                    css: `.box > p {
  color: #334155;
  margin: 6px 0;
}

h3 + p {
  color: #4f46e5;
  font-weight: 700;
}

input {
  display: block; width: 100%; max-width: 280px;
  padding: 8px; margin-top: 8px; border-radius: 6px; border: 1px solid #cbd5e1;
}

input[type="email"] {
  border: 2px solid #0284c7;
  background: #f0f9ff;
}`,
                    js: ``
                },
                proTip: "Attribute selectors also support partial matching: <code>a[href^=\"https\"]</code> matches links starting with https, and <code>a[href$=\".pdf\"]</code> matches links ending in .pdf.",
                quiz: {
                    question: "Which selector targets only <p> elements that are direct children of a <section>?",
                    options: ["section p", "section > p", "section + p", "section ~ p"],
                    answer: 1,
                    explanation: "The child combinator (<code>&gt;</code>) matches only immediate direct children, ignoring deeper nested descendants."
                }
            },
            {
                title: "Cascade, Specificity & Inheritance",
                defaultTab: "css",
                explanation: "When two CSS rules target the same element, the browser resolves conflicts using <strong>Specificity</strong> (highest wins):<br><br><strong>Inline Style (1000)</strong> &gt; <strong>ID Selector (100)</strong> &gt; <strong>Class / Pseudo-class (10)</strong> &gt; <strong>Element Tag (1)</strong>.<br><br>If two rules have equal specificity, the rule written <strong>later</strong> wins (the Cascade). Text properties like <code>color</code> and <code>font-family</code> are inherited by child elements automatically.",
                playground: {
                    html: `<div class="parent">
  <p id="special" class="text">Which color wins? Check the CSS!</p>
  <span>I inherit the dark font color from .parent.</span>
</div>`,
                    css: `.parent {
  color: #334155;
  font-family: sans-serif;
  padding: 14px;
  background: #f8fafc;
  border-radius: 8px;
}

p { color: gray; }              /* Specificity: 1 */
.text { color: #0284c7; }       /* Specificity: 10 */
#special { color: #10b981; }    /* Specificity: 100 (WINS!) */
.text { color: #ef4444; }       /* Still 10 — cannot beat #special */`,
                    js: ``
                },
                proTip: "Avoid overusing <code>!important</code>—it breaks the natural cascade and makes future edits painful. Fix specificity cleanly instead.",
                quiz: {
                    question: "Which selector has the highest CSS specificity?",
                    options: ["p", ".card .title", "#header", "div > p"],
                    answer: 2,
                    explanation: "An ID selector (<code>#header</code> = 100) outranks element tags (1) and class selectors (10 each, so <code>.card .title</code> = 20)."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 8: COLORS, BACKGROUNDS & BORDERS (Lessons 29-32)
    // ==========================================
    {
        moduleTitle: "Module 8: Colors, Backgrounds & Borders",
        track: "CSS",
        lessons: [
            {
                title: "CSS Colors, Opacity & Gradients",
                defaultTab: "css",
                explanation: "Beyond flat HEX and RGB colors, CSS3 lets you generate smooth multi-color <strong>Gradients</strong> without image files:<br><br><ul><li><code>linear-gradient(direction, color1, color2)</code> — blends colors along a straight line or angle (e.g., <code>135deg</code>).</li><li><code>radial-gradient(circle, color1, color2)</code> — radiates outward from the center.</li><li><code>opacity</code> — fades an entire element (and its children) from <code>0</code> to <code>1</code>.</li></ul>",
                playground: {
                    html: `<div class="linear-banner">Linear Gradient Hero (135deg)</div>
<div class="radial-badge">Radial Glow</div>`,
                    css: `.linear-banner {
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
  color: white;
  padding: 28px;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 14px;
}

.radial-badge {
  background: radial-gradient(circle, #fde047, #f97316);
  color: #1e293b;
  padding: 18px;
  border-radius: 12px;
  font-weight: 700;
  text-align: center;
}`,
                    js: ``
                },
                proTip: "To make only the background semi-transparent while keeping text sharp, use <code>background: rgba(0, 0, 0, 0.5)</code> instead of <code>opacity: 0.5</code>.",
                quiz: {
                    question: "What happens when you apply opacity: 0.5 to a parent <div> containing text?",
                    options: ["Only the background becomes 50% transparent", "Both the div and all text/children inside it become 50% transparent", "Only the border becomes transparent", "Nothing changes until hovered"],
                    answer: 1,
                    explanation: "<code>opacity</code> affects the entire element and all its descendants. Use <code>rgba()</code> or <code>hsla()</code> for background-only transparency."
                }
            },
            {
                title: "CSS Backgrounds (Cover, Repeat & Position)",
                defaultTab: "css",
                explanation: "CSS gives full control over background images and patterns:<br><br><ul><li><code>background-image: url(...)</code> — sets an image or gradient.</li><li><code>background-size: cover</code> — scales the image to fill the container cleanly without stretching.</li><li><code>background-position: center</code> — keeps the focal point centered.</li><li><code>background-repeat: no-repeat</code> — stops small images from tiling.</li></ul>",
                playground: {
                    html: `<div class="hero-bg">
  <h2>Responsive Background Cover</h2>
  <p>Clean layered gradient + geometric pattern.</p>
</div>`,
                    css: `.hero-bg {
  color: white;
  padding: 36px 24px;
  border-radius: 12px;
  text-align: center;
  background-color: #0f172a;
  background-image:
    linear-gradient(rgba(15, 23, 42, 0.65), rgba(79, 70, 229, 0.75)),
    radial-gradient(#38bdf8 1.5px, transparent 1.5px);
  background-size: cover, 22px 22px;
  background-position: center;
}
.hero-bg h2 { margin: 0 0 8px 0; }
.hero-bg p { margin: 0; color: #e2e8f0; }`,
                    js: ``
                },
                proTip: "Layering a dark <code>linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))</code> before a <code>url(...)</code> image guarantees white hero text stays readable.",
                quiz: {
                    question: "Which background-size value scales an image to completely fill its container while preserving aspect ratio?",
                    options: ["stretch", "cover", "fill-box", "100%"],
                    answer: 1,
                    explanation: "<code>background-size: cover</code> crops any excess edges so the image always covers the entire box without distortion."
                }
            },
            {
                title: "Borders, Border-Radius & Outlines",
                defaultTab: "css",
                explanation: "Every element can be framed with a <strong>border</strong> using shorthand: <code>border: width style color;</code> (e.g., <code>2px solid #4f46e5</code>).<br><br><ul><li><code>border-radius</code> rounds corners (<code>50%</code> turns a square into a circle; <code>999px</code> creates a pill).</li><li><code>outline</code> draws a line <em>outside</em> the border without taking up layout space—ideal for keyboard focus rings.</li></ul>",
                playground: {
                    html: `<div class="row">
  <div class="box solid">Solid Card</div>
  <div class="box dashed">Dashed Box</div>
  <div class="box circle">50%</div>
  <button class="pill-btn">Pill Button</button>
</div>`,
                    css: `.row { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
.box { padding: 16px; font-weight: 600; background: #f8fafc; }
.solid { border: 2px solid #4f46e5; border-radius: 10px; }
.dashed { border: 2px dashed #0284c7; border-radius: 10px; }
.circle {
  width: 72px; height: 72px; border-radius: 50%;
  border: 3px solid #10b981; display: flex; align-items: center; justify-content: center;
}
.pill-btn {
  padding: 10px 22px; border-radius: 999px; border: none;
  background: #4f46e5; color: #fff; font-weight: 700; cursor: pointer;
}
.pill-btn:focus { outline: 3px solid #f59e0b; outline-offset: 3px; }`,
                    js: ``
                },
                proTip: "Unlike <code>border</code>, adding an <code>outline</code> on <code>:focus</code> or <code>:hover</code> never shifts neighbouring elements around.",
                quiz: {
                    question: "How does a CSS outline differ from a CSS border?",
                    options: ["Outlines can only be dotted", "Outlines do not take up layout space and sit outside the border", "Borders cannot have colors", "Outlines only work on tables"],
                    answer: 1,
                    explanation: "An <code>outline</code> is drawn outside the border edge without altering the element's dimensions or pushing adjacent items."
                }
            },
            {
                title: "Box Shadow & Text Shadow",
                defaultTab: "css",
                explanation: "Shadows add realistic depth and elevation to modern cards and buttons:<br><br><code>box-shadow: offsetX offsetY blurRadius spreadRadius color;</code><br><code>text-shadow: offsetX offsetY blurRadius color;</code><br><br>Use subtle low-opacity blacks (like <code>rgba(0, 0, 0, 0.1)</code>) for clean UI cards, or add <code>inset</code> for pressed inner shadows.",
                playground: {
                    html: `<div class="elevated-card">
  <h2 class="glow-title">Elevated UI Card</h2>
  <p>Soft layered shadows make cards float cleanly off the page.</p>
</div>`,
                    css: `.elevated-card {
  background: #ffffff;
  padding: 24px;
  border-radius: 14px;
  max-width: 340px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 10px 25px -5px rgba(79, 70, 229, 0.25),
              0 4px 10px -2px rgba(0, 0, 0, 0.08);
}

.glow-title {
  margin: 0 0 8px 0;
  color: #4f46e5;
  text-shadow: 0 2px 6px rgba(79, 70, 229, 0.25);
}`,
                    js: ``
                },
                proTip: "You can apply multiple shadows to one element by separating them with commas—combining one tight shadow and one wide soft shadow looks most natural.",
                quiz: {
                    question: "In box-shadow: 4px 8px 12px rgba(0,0,0,0.2), what does 12px control?",
                    options: ["Horizontal offset", "Vertical offset", "Blur radius", "Border width"],
                    answer: 2,
                    explanation: "The first value is horizontal offset (<code>4px</code>), the second is vertical offset (<code>8px</code>), and the third is the blur radius (<code>12px</code>)."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 9: THE BOX MODEL & TYPOGRAPHY (Lessons 33-36)
    // ==========================================
    {
        moduleTitle: "Module 9: The Box Model & Typography",
        track: "CSS",
        lessons: [
            {
                title: "The CSS Box Model & box-sizing",
                defaultTab: "css",
                explanation: "Every HTML element is a rectangular box made of four layers from inside out: <strong>Content → Padding → Border → Margin</strong>.<br><br>By default (<code>content-box</code>), adding padding or border <em>increases</em> the element's total width. Setting <code>box-sizing: border-box;</code> includes padding and border <strong>inside</strong> the declared width—making math effortless.",
                playground: {
                    html: `<div class="box content-box">content-box (200px + 40px padding + 8px border = 248px!)</div>
<div class="box border-box">border-box (Always stays exactly 200px wide!)</div>`,
                    css: `.box {
  width: 200px;
  padding: 20px;
  border: 4px solid #4f46e5;
  margin-bottom: 14px;
  background: #eef2ff;
  font-size: 13px;
  font-weight: 600;
}

.content-box { box-sizing: content-box; border-color: #ef4444; background: #fee2e2; }
.border-box  { box-sizing: border-box;  border-color: #10b981; background: #dcfce7; }`,
                    js: ``
                },
                proTip: "Put <code>* { box-sizing: border-box; }</code> at the top of every CSS file so widths behave predictably across your whole project.",
                quiz: {
                    question: "If a div has width: 200px, padding: 20px, border: 5px solid, and box-sizing: border-box, what is its total rendered width?",
                    options: ["250px", "225px", "200px", "240px"],
                    answer: 2,
                    explanation: "With <code>box-sizing: border-box</code>, padding and borders shrink the inner content area so the total outer width stays exactly <code>200px</code>."
                }
            },
            {
                title: "Margins, Padding & Centering Boxes",
                defaultTab: "css",
                explanation: "<strong>Padding</strong> creates space <em>inside</em> the border (around content); <strong>Margin</strong> creates space <em>outside</em> the border (between separate elements).<br><br>Shorthand follows a clockwise clock: <code>padding: top right bottom left;</code> (or 2 values: <code>vertical horizontal</code>). Use <code>margin: 0 auto;</code> on a fixed-width block to center it horizontally.",
                playground: {
                    html: `<div class="centered-box">
  <h3>Centered with margin: 0 auto</h3>
  <p>Inside space = Padding. Outside space = Margin.</p>
</div>`,
                    css: `.centered-box {
  width: 300px;
  margin: 16px auto;      /* 16px top/bottom, auto left/right */
  padding: 20px 24px;     /* 20px top/bottom, 24px left/right */
  background: #1e293b;
  color: #f8fafc;
  border-radius: 12px;
  text-align: center;
}
h3 { margin: 0 0 8px 0; color: #38bdf8; }
p { margin: 0; font-size: 14px; }`,
                    js: ``
                },
                proTip: "Vertical margins between two stacked blocks collapse into the larger single margin—don't be surprised when two <code>20px</code> margins stay <code>20px</code> apart instead of <code>40px</code>.",
                quiz: {
                    question: "In padding: 10px 20px 30px 40px, which side receives 20px of padding?",
                    options: ["Top", "Right", "Bottom", "Left"],
                    answer: 1,
                    explanation: "Four-value shorthand always goes clockwise starting from 12 o'clock: Top (10px), Right (20px), Bottom (30px), Left (40px)."
                }
            },
            {
                title: "CSS Units (px, %, rem, em, vw, vh) & Min/Max",
                defaultTab: "css",
                explanation: "Choosing the right unit makes websites adapt cleanly across phones and desktops:<br><br><ul><li><code>px</code> — fixed pixels (great for borders/shadows).</li><li><code>%</code> — percentage relative to the parent container.</li><li><code>rem</code> — relative to root <code>&lt;html&gt;</code> font size (usually <code>1rem = 16px</code>; best for typography).</li><li><code>vw / vh</code> — percentage of the browser viewport width/height.</li><li><code>max-width</code> — lets boxes shrink on small screens without overflowing.</li></ul>",
                playground: {
                    html: `<div class="responsive-panel">
  <h2>Responsive Sizing</h2>
  <p>This card uses <code>width: 90%</code> with <code>max-width: 380px</code> so it fits every phone and laptop screen!</p>
</div>`,
                    css: `.responsive-panel {
  width: 90%;
  max-width: 380px;
  margin: 0 auto;
  padding: 1.25rem;
  background: #eef2ff;
  border: 2px solid #6366f1;
  border-radius: 0.75rem;
}
h2 { font-size: 1.4rem; margin: 0 0 0.5rem 0; color: #4f46e5; }
p { font-size: 1rem; line-height: 1.6; margin: 0; }`,
                    js: ``
                },
                proTip: "Use <code>max-width</code> instead of fixed <code>width</code> on containers and images to eliminate unwanted horizontal scrollbars on mobile phones.",
                quiz: {
                    question: "What is the CSS 'rem' unit relative to?",
                    options: ["The parent element's width", "The root <html> element's font-size", "The browser window height", "Always fixed at 10 pixels"],
                    answer: 1,
                    explanation: "<code>rem</code> stands for 'root em' and scales relative to the <code>&lt;html&gt;</code> element's font size (default 16px)."
                }
            },
            {
                title: "Typography & Text Styling",
                defaultTab: "css",
                explanation: "Good typography makes any webpage look instantly professional. Key CSS text properties:<br><br><ul><li><code>font-family</code> — provide a fallback stack ending in <code>sans-serif</code>, <code>serif</code>, or <code>monospace</code>.</li><li><code>font-weight</code> — thickness from <code>300</code> (light) to <code>700</code> (bold).</li><li><code>line-height</code> — vertical spacing between lines (<code>1.5</code> to <code>1.8</code> is ideal for body text).</li><li><code>text-transform</code> (<code>uppercase</code>, <code>capitalize</code>), <code>letter-spacing</code>, and <code>text-decoration</code>.</li></ul>",
                playground: {
                    html: `<article class="typo-card">
  <span class="eyebrow">web typography</span>
  <h2>Readable Design Matters</h2>
  <p>Generous line-height and clear hierarchy make long articles effortless to read on both laptops and smartphones.</p>
</article>`,
                    css: `.typo-card {
  font-family: 'Inter', system-ui, sans-serif;
  max-width: 380px;
}
.eyebrow {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #4f46e5;
}
h2 { margin: 6px 0 10px 0; font-size: 24px; color: #0f172a; }
p { margin: 0; font-size: 16px; line-height: 1.7; color: #475569; }`,
                    js: ``
                },
                proTip: "Write <code>line-height: 1.6;</code> without a unit (not <code>24px</code>) so it scales proportionally whenever font size changes.",
                quiz: {
                    question: "Which CSS property converts lowercase text like 'hello world' into 'HELLO WORLD'?",
                    options: ["font-case: upper", "text-transform: uppercase", "text-style: caps", "font-variant: big"],
                    answer: 1,
                    explanation: "<code>text-transform: uppercase;</code> displays text in all capitals without altering the underlying HTML."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 10: DISPLAY, POSITIONING & EFFECTS (Lessons 37-40)
    // ==========================================
    {
        moduleTitle: "Module 10: Display, Positioning & Effects",
        track: "CSS",
        lessons: [
            {
                title: "Display Property & Visibility",
                defaultTab: "css",
                explanation: "The <code>display</code> property changes how an element flows in the layout:<br><br><ul><li><code>block</code> — starts on a new line, accepts <code>width</code> &amp; <code>height</code>.</li><li><code>inline</code> — flows with text, ignores <code>width</code> &amp; <code>height</code>.</li><li><code>inline-block</code> — flows side-by-side <em>and</em> respects <code>width</code>, <code>height</code>, and vertical margins.</li><li><code>display: none</code> removes the element completely from layout, whereas <code>visibility: hidden</code> hides it while leaving an empty gap.</li></ul>",
                playground: {
                    html: `<span class="pill">HTML</span>
<span class="pill">CSS</span>
<span class="pill ghost">Hidden Gap</span>
<span class="pill">JS</span>`,
                    css: `.pill {
  display: inline-block;
  width: 90px;
  padding: 10px 0;
  text-align: center;
  background: #4f46e5;
  color: white;
  border-radius: 8px;
  font-weight: 700;
  margin: 4px;
}
/* Try changing visibility: hidden to display: none! */
.ghost {
  visibility: hidden;
}`,
                    js: ``
                },
                proTip: "Turn inline <code>&lt;a&gt;</code> links into neat clickable buttons with <code>display: inline-block;</code> so vertical padding works properly.",
                quiz: {
                    question: "What is the difference between display: none and visibility: hidden?",
                    options: ["No difference at all", "display: none removes the element's space from layout; visibility: hidden keeps the empty space", "visibility: hidden deletes the HTML tag", "display: none only hides text"],
                    answer: 1,
                    explanation: "<code>display: none</code> collapses the box completely, while <code>visibility: hidden</code> makes it invisible but preserves its occupied space."
                }
            },
            {
                title: "CSS Positioning (Relative, Absolute, Fixed, Sticky)",
                defaultTab: "css",
                explanation: "The <code>position</code> property lets you place elements precisely using <code>top</code>, <code>right</code>, <code>bottom</code>, and <code>left</code>:<br><br><ul><li><code>relative</code> — stays in normal flow, nudged from its original spot (and acts as an anchor for absolute children).</li><li><code>absolute</code> — positioned relative to the nearest positioned ancestor.</li><li><code>fixed</code> — stays pinned to the browser viewport even while scrolling.</li><li><code>sticky</code> — scrolls normally until it hits a threshold (e.g., <code>top: 0</code>), then sticks!</li></ul>",
                playground: {
                    html: `<div class="product-card">
  <span class="sale-badge">20% OFF</span>
  <h3>PGDCA Study Kit</h3>
  <p>Notice how the badge is pinned to the top-right corner of this relative card!</p>
</div>`,
                    css: `.product-card {
  position: relative;   /* Anchor for the absolute badge */
  background: #f8fafc;
  border: 2px solid #cbd5e1;
  border-radius: 12px;
  padding: 22px;
  max-width: 300px;
  margin-top: 12px;
}

.sale-badge {
  position: absolute;
  top: -12px;
  right: 14px;
  background: #ef4444;
  color: white;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
}`,
                    js: ``
                },
                proTip: "Whenever you use <code>position: absolute</code> on a child badge or icon, remember to put <code>position: relative</code> on its parent container—otherwise it jumps to the corners of the whole page!",
                quiz: {
                    question: "To position an absolute badge inside a card's corner, what position should the parent card have?",
                    options: ["position: static", "position: relative", "position: float", "position: block"],
                    answer: 1,
                    explanation: "An <code>absolute</code> element anchors to its nearest ancestor that has a non-static position (most commonly <code>position: relative</code>)."
                }
            },
            {
                title: "Z-Index & Overflow Control",
                defaultTab: "css",
                explanation: "When positioned boxes overlap, <code>z-index</code> decides which sits on top (higher numbers win; only works on positioned or flex/grid items).<br><br>When content is taller than its box, <code>overflow</code> controls what happens: <code>visible</code> (spills out), <code>hidden</code> (clips cleanly), <code>scroll</code> (always shows scrollbars), or <code>auto</code> (shows scrollbars only when needed).",
                playground: {
                    html: `<div class="stack">
  <div class="layer back">Back (z-index: 1)</div>
  <div class="layer front">Front (z-index: 5)</div>
</div>

<div class="scroll-box">
  <strong>Overflow: auto</strong><br>
  Line 1 — Extra content stays neatly inside this fixed-height box.<br>
  Line 2 — Scroll down to read the rest!<br>
  Line 3 — No messy text spilling over other cards.<br>
  Line 4 — Clean and contained.
</div>`,
                    css: `.stack { position: relative; height: 95px; margin-bottom: 14px; }
.layer { position: absolute; padding: 14px 18px; border-radius: 8px; color: #fff; font-weight: 700; }
.back  { top: 0; left: 0; background: #0284c7; z-index: 1; }
.front { top: 26px; left: 55px; background: #4f46e5; z-index: 5; box-shadow: 0 6px 14px rgba(0,0,0,0.2); }

.scroll-box {
  height: 85px;
  overflow: auto;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  padding: 10px 14px;
  border-radius: 8px;
  line-height: 1.6;
}`,
                    js: ``
                },
                proTip: "If <code>z-index</code> seems to do nothing, check whether the element still has the default <code>position: static</code>—add <code>position: relative</code> to activate it.",
                quiz: {
                    question: "Which overflow value adds scrollbars ONLY when the content actually exceeds the container size?",
                    options: ["overflow: visible", "overflow: scroll", "overflow: auto", "overflow: clip"],
                    answer: 2,
                    explanation: "<code>overflow: auto</code> keeps the box clean when content fits, and automatically shows scrollbars only when content overflows."
                }
            },
            {
                title: "Pseudo-Classes & Pseudo-Elements",
                defaultTab: "css",
                explanation: "<strong>Pseudo-classes</strong> (single colon <code>:</code>) style an element in a special state:<br><code>:hover</code>, <code>:focus</code>, <code>:active</code>, <code>:first-child</code>, and <code>:nth-child(even)</code>.<br><br><strong>Pseudo-elements</strong> (double colon <code>::</code>) style or insert virtual parts of an element, like <code>::before</code>, <code>::after</code>, and <code>::first-letter</code>.",
                playground: {
                    html: `<ul class="zebra-list">
  <li>Lesson 1: HTML Basics</li>
  <li>Lesson 2: CSS Selectors</li>
  <li>Lesson 3: Flexbox &amp; Grid</li>
  <li>Lesson 4: JavaScript DOM</li>
</ul>`,
                    css: `.zebra-list { list-style: none; padding: 0; margin: 0; max-width: 300px; }
.zebra-list li {
  padding: 10px 14px;
  border-radius: 6px;
  margin-bottom: 4px;
  cursor: pointer;
  transition: 0.2s;
}
.zebra-list li:nth-child(even) { background: #f1f5f9; }
.zebra-list li:hover { background: #e0e7ff; color: #4f46e5; padding-left: 20px; }
.zebra-list li::before { content: "✦ "; color: #4f46e5; font-weight: bold; }`,
                    js: ``
                },
                proTip: "<code>::before</code> and <code>::after</code> will not render unless you include the <code>content</code> property (even an empty string like <code>content: \"\";</code>).",
                quiz: {
                    question: "Which property is mandatory for ::before and ::after pseudo-elements to appear?",
                    options: ["display", "content", "position", "visibility"],
                    answer: 1,
                    explanation: "Without a <code>content</code> property (for example <code>content: \"\";</code> or <code>content: \"★\";</code>), browsers do not generate <code>::before</code> or <code>::after</code>."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 11: MODERN LAYOUTS — FLEXBOX & GRID (Lessons 41-44)
    // ==========================================
    {
        moduleTitle: "Module 11: Flexbox & CSS Grid",
        track: "CSS",
        lessons: [
            {
                title: "Flexbox Container (Alignment & Direction)",
                defaultTab: "css",
                explanation: "<strong>Flexbox</strong> (<code>display: flex</code>) is built for 1-dimensional layouts (a single row or column). Control child alignment from the parent container:<br><br><ul><li><code>flex-direction</code>: <code>row</code> (default) or <code>column</code>.</li><li><code>justify-content</code>: aligns items along the <strong>main axis</strong> (<code>flex-start</code>, <code>center</code>, <code>space-between</code>, <code>space-around</code>).</li><li><code>align-items</code>: aligns items along the <strong>cross axis</strong> (<code>stretch</code>, <code>center</code>, <code>flex-end</code>).</li></ul>",
                playground: {
                    html: `<header class="flex-nav">
  <div class="brand">ExcellentLab</div>
  <div class="menu">
    <a href="#">HTML</a>
    <a href="#">CSS</a>
    <a href="#">JS</a>
  </div>
</header>`,
                    css: `.flex-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1e293b;
  color: white;
  padding: 14px 20px;
  border-radius: 10px;
}
.brand { font-weight: 700; font-size: 18px; color: #38bdf8; }
.menu { display: flex; gap: 16px; }
.menu a { color: #e2e8f0; text-decoration: none; font-weight: 600; font-size: 14px; }
.menu a:hover { color: #38bdf8; }`,
                    js: ``
                },
                proTip: "To dead-center anything horizontally AND vertically inside a box, just give the parent <code>display: flex; justify-content: center; align-items: center;</code>.",
                quiz: {
                    question: "In a default row Flexbox container, which property centers items horizontally along the main axis?",
                    options: ["align-items: center", "justify-content: center", "flex-align: center", "text-align: middle"],
                    answer: 1,
                    explanation: "<code>justify-content</code> controls alignment along the main axis (horizontal in <code>row</code>), while <code>align-items</code> controls the cross axis."
                }
            },
            {
                title: "Flexbox Items (Wrap, Gap, Flex-Grow)",
                defaultTab: "css",
                explanation: "Control how individual flex children size and wrap:<br><br><ul><li><code>flex-wrap: wrap;</code> lets items move to a new line instead of squishing on small screens.</li><li><code>gap: 12px;</code> adds clean spacing between items without messy edge margins.</li><li><code>flex: 1;</code> lets items grow equally to fill all remaining space (<code>flex: 2</code> takes double share).</li></ul>",
                playground: {
                    html: `<div class="flex-row">
  <div class="item">flex: 1</div>
  <div class="item wide">flex: 2 (Double Width)</div>
  <div class="item">flex: 1</div>
</div>`,
                    css: `.flex-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.item {
  flex: 1;
  min-width: 90px;
  padding: 20px 10px;
  background: #4f46e5;
  color: white;
  border-radius: 10px;
  text-align: center;
  font-weight: 700;
}
.wide {
  flex: 2;
  background: #10b981;
}`,
                    js: ``
                },
                proTip: "Prefer <code>gap</code> over margins between flex/grid items—it never leaves awkward extra space on the first or last item.",
                quiz: {
                    question: "Which Flexbox container property allows flex items to flow onto multiple lines instead of overflowing one line?",
                    options: ["flex-flow: multi", "flex-wrap: wrap", "flex-break: auto", "overflow: wrap"],
                    answer: 1,
                    explanation: "By default Flexbox uses <code>nowrap</code>; setting <code>flex-wrap: wrap;</code> lets items wrap cleanly onto new rows."
                }
            },
            {
                title: "CSS Grid Basics (Columns, Rows & fr Units)",
                defaultTab: "css",
                explanation: "<strong>CSS Grid</strong> (<code>display: grid</code>) is built for 2-dimensional layouts (rows AND columns simultaneously).<br><br><ul><li><code>grid-template-columns</code> defines column widths.</li><li>The <code>fr</code> (fraction) unit divides available space evenly—<code>repeat(3, 1fr)</code> creates 3 equal columns cleanly.</li><li><code>gap</code> sets row and column gutters in one line.</li></ul>",
                playground: {
                    html: `<div class="grid-demo">
  <div class="cell">1</div>
  <div class="cell">2</div>
  <div class="cell">3</div>
  <div class="cell">4</div>
  <div class="cell">5</div>
  <div class="cell">6</div>
</div>`,
                    css: `.grid-demo {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.cell {
  background: #0284c7;
  color: white;
  padding: 22px;
  border-radius: 10px;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
}`,
                    js: ``
                },
                proTip: "Use <strong>Flexbox</strong> for 1D toolbars/navbars and <strong>CSS Grid</strong> for 2D page layouts, dashboards, and card galleries.",
                quiz: {
                    question: "What does grid-template-columns: repeat(4, 1fr); create?",
                    options: ["4 stacked rows", "4 equal-width columns sharing available space", "1 column repeated 4px apart", "4 fixed 100px columns"],
                    answer: 1,
                    explanation: "<code>repeat(4, 1fr)</code> is shorthand for <code>1fr 1fr 1fr 1fr</code>, creating four equal fractional columns."
                }
            },
            {
                title: "Grid Spanning & Auto-Fit Responsive Galleries",
                defaultTab: "css",
                explanation: "Individual grid items can stretch across tracks using <code>grid-column: span 2;</code> or <code>grid-row: span 2;</code>.<br><br>For a <strong>zero-media-query responsive gallery</strong>, combine <code>auto-fit</code> and <code>minmax()</code>:<br><code>grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));</code> — cards automatically reflow to fit any screen size!",
                playground: {
                    html: `<div class="bento-grid">
  <div class="tile featured">Featured Banner (span 2)</div>
  <div class="tile">HTML5</div>
  <div class="tile">CSS3</div>
  <div class="tile">JavaScript</div>
  <div class="tile">Projects</div>
</div>`,
                    css: `.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}
.tile {
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  color: #3730a3;
  padding: 22px 12px;
  border-radius: 10px;
  text-align: center;
  font-weight: 700;
}
.featured {
  grid-column: span 2;
  background: #4f46e5;
  color: white;
}`,
                    js: ``
                },
                proTip: "<code>repeat(auto-fit, minmax(220px, 1fr))</code> is one of the most useful one-liners in modern CSS—it handles mobile, tablet, and desktop grids automatically.",
                quiz: {
                    question: "Which CSS rule makes a single grid item stretch across 2 columns?",
                    options: ["colspan: 2;", "grid-column: span 2;", "column-width: 2;", "flex-span: 2;"],
                    answer: 1,
                    explanation: "<code>grid-column: span 2;</code> tells the grid item to occupy two column tracks horizontally."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 12: RESPONSIVE DESIGN, ANIMATIONS & VARIABLES (Lessons 45-48)
    // ==========================================
    {
        moduleTitle: "Module 12: Animations, Variables & RWD",
        track: "CSS",
        lessons: [
            {
                title: "CSS Transitions & Micro-Interactions",
                defaultTab: "css",
                explanation: "<strong>CSS Transitions</strong> smoothly animate property changes over time instead of snapping abruptly:<br><br><code>transition: property duration timing-function delay;</code><br>Example: <code>transition: transform 0.25s ease, background-color 0.25s ease;</code>.<br><br>Always place <code>transition</code> on the <strong>base rule</strong> (not only on <code>:hover</code>) so the animation plays smoothly both on hover-in and hover-out.",
                playground: {
                    html: `<button class="smooth-btn">Hover &amp; Press Me!</button>`,
                    css: `.smooth-btn {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 700;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
}

.smooth-btn:hover {
  background: #10b981;
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(16, 185, 129, 0.35);
}

.smooth-btn:active {
  transform: translateY(0px) scale(0.97);
}`,
                    js: ``
                },
                proTip: "Animating <code>transform</code> and <code>opacity</code> is GPU-accelerated and runs at silky 60 FPS on mobile devices.",
                quiz: {
                    question: "Where should you declare the transition property so an element animates smoothly both entering AND leaving :hover?",
                    options: ["Only inside :hover", "On the element's base selector rule", "Inside @keyframes", "Inside the HTML style attribute only"],
                    answer: 1,
                    explanation: "Declaring <code>transition</code> on the base rule ensures smooth interpolation both when entering and exiting <code>:hover</code>."
                }
            },
            {
                title: "CSS 2D Transforms (Translate, Scale, Rotate)",
                defaultTab: "css",
                explanation: "The <code>transform</code> property moves, resizes, rotates, or skews an element visually without shifting surrounding layout:<br><br><ul><li><code>translate(x, y)</code> — moves horizontally/vertically.</li><li><code>scale(1.1)</code> — enlarges by 10% (<code>0.9</code> shrinks).</li><li><code>rotate(15deg)</code> — spins clockwise (negative rotates counter-clockwise).</li></ul>Combine multiple transforms in one line separated by spaces.",
                playground: {
                    html: `<div class="stage">
  <div class="tbox move">Translate</div>
  <div class="tbox grow">Scale</div>
  <div class="tbox spin">Rotate</div>
</div>`,
                    css: `.stage { display: flex; gap: 18px; flex-wrap: wrap; padding: 16px; }
.tbox {
  width: 90px; height: 90px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  color: white; font-weight: 700; cursor: pointer;
  transition: transform 0.3s ease;
}
.move { background: #4f46e5; }
.move:hover { transform: translateY(-10px); }

.grow { background: #10b981; }
.grow:hover { transform: scale(1.15); }

.spin { background: #f59e0b; }
.spin:hover { transform: rotate(25deg) scale(1.08); }`,
                    js: ``
                },
                proTip: "When combining transforms on hover, repeat every transform function together (e.g., <code>transform: rotate(15deg) scale(1.1);</code>), otherwise the second declaration overwrites the first.",
                quiz: {
                    question: "Which CSS property rotates an element by 45 degrees clockwise?",
                    options: ["rotate: 45px;", "transform: rotate(45deg);", "spin: 45deg;", "angle: 45;"],
                    answer: 1,
                    explanation: "<code>transform: rotate(45deg);</code> rotates an element 45 degrees clockwise around its center."
                }
            },
            {
                title: "CSS Keyframe Animations (@keyframes)",
                defaultTab: "css",
                explanation: "While transitions react to state changes like hover, <strong>Keyframe Animations</strong> play automatically and can loop forever.<br><br>1. Define steps inside <code>@keyframes name { 0% { ... } 50% { ... } 100% { ... } }</code>.<br>2. Attach it with <code>animation: name duration timing-function iteration-count;</code>.",
                playground: {
                    html: `<div class="loader-wrap">
  <div class="spinner"></div>
  <div class="pulse-badge">LIVE</div>
</div>`,
                    css: `.loader-wrap { display: flex; align-items: center; gap: 24px; padding: 16px; }

.spinner {
  width: 46px; height: 46px;
  border: 5px solid #e2e8f0;
  border-top-color: #4f46e5;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.pulse-badge {
  background: #ef4444; color: #fff; font-weight: 800;
  padding: 6px 16px; border-radius: 20px; letter-spacing: 1px;
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%      { transform: scale(1.1); opacity: 0.75; }
}`,
                    js: ``
                },
                proTip: "Use <code>animation-direction: alternate;</code> so a looping animation glides smoothly back and forth without jumping at the end.",
                quiz: {
                    question: "Which CSS at-rule defines the intermediate steps of a custom animation?",
                    options: ["@animate", "@frames", "@keyframes", "@motion"],
                    answer: 2,
                    explanation: "<code>@keyframes</code> defines animation stages (<code>from/to</code> or percentages like <code>0%</code>, <code>50%</code>, <code>100%</code>)."
                }
            },
            {
                title: "Media Queries & CSS Variables (:root)",
                defaultTab: "css",
                explanation: "<strong>CSS Custom Properties (Variables)</strong> store reusable colors and sizes inside <code>:root</code> using <code>--name</code> and read them with <code>var(--name)</code>—making dark mode and rebranding effortless.<br><br><strong>Media Queries</strong> (<code>@media (max-width: 600px)</code>) apply different styles based on screen width so layouts stay mobile-friendly.",
                playground: {
                    html: `<div class="theme-card">
  <h3>CSS Variables + Media Query</h3>
  <p>Resize your browser window below 500px (or test on mobile) to see the layout adapt!</p>
</div>`,
                    css: `:root {
  --brand: #4f46e5;
  --card-bg: #eef2ff;
  --radius: 12px;
}

.theme-card {
  background: var(--card-bg);
  border-left: 6px solid var(--brand);
  border-radius: var(--radius);
  padding: 20px;
}
.theme-card h3 { margin: 0 0 8px 0; color: var(--brand); }
.theme-card p { margin: 0; color: #334155; }

/* Mobile screen override */
@media (max-width: 500px) {
  .theme-card {
    --brand: #059669;
    --card-bg: #dcfce7;
    padding: 14px;
  }
}`,
                    js: ``
                },
                proTip: "You can even update CSS variables dynamically with JavaScript (<code>document.documentElement.style.setProperty('--brand', '#e11d48')</code>) to switch themes instantly!",
                quiz: {
                    question: "How do you use a CSS custom property named --primary-color inside a rule?",
                    options: ["color: $primary-color;", "color: var(--primary-color);", "color: @primary-color;", "color: get(--primary-color);"],
                    answer: 1,
                    explanation: "CSS variables are declared with double dashes (<code>--primary-color</code>) and accessed with the <code>var()</code> function."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 13: JAVASCRIPT BASICS & OPERATORS (Lessons 49-52)
    // ==========================================
    {
        moduleTitle: "Module 13: JS Basics & Operators",
        track: "JS",
        lessons: [
            {
                title: "JavaScript Introduction, Placement & Output",
                defaultTab: "js",
                explanation: "<strong>JavaScript (JS)</strong> brings webpages to life—handling clicks, validating forms, updating HTML dynamically, and fetching live data.<br><br>How to connect JavaScript to <code>index.html</code> (switch to the <strong>HTML</strong> or <strong>🔗 Full File</strong> tab to see it!):<br><ul><li><strong>External JS (Best Practice):</strong> Put JS in <code>script.js</code> and call it in <code>&lt;head&gt;</code> using <code>&lt;script src=\"script.js\" defer&gt;&lt;/script&gt;</code> (or right before <code>&lt;/body&gt;</code>).</li><li><strong>Internal JS:</strong> Place code directly between <code>&lt;script&gt;...&lt;/script&gt;</code> right before <code>&lt;/body&gt;</code>.</li><li><strong>Output Methods:</strong> Use <code>console.log()</code> for debugging and <code>element.textContent</code> / <code>innerHTML</code> to update the page.</li></ul>",
                playground: {
                    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JS Connected to HTML</title>
  <link rel="stylesheet" href="style.css">
  <!-- Connects script.js (JS tab) & waits for HTML to load -->
  <script src="script.js" defer><\/script>
</head>
<body>
  <h2 id="title">Waiting for JavaScript...</h2>
  <p id="status"></p>
</body>
</html>`,
                    css: `h2 { color: #4f46e5; margin: 0 0 8px 0; }
p { color: #059669; font-weight: 600; }`,
                    js: `// Saved as script.js and linked via <script src="script.js" defer>
// 1. Output to the webpage DOM
document.getElementById("title").textContent = "Hello from JavaScript! ⚡";
document.getElementById("status").innerHTML = "JS executed <strong>successfully</strong>.";

// 2. Output to the Console panel below
console.log("JavaScript is running!");
console.log("25 + 75 =", 25 + 75);`
                },
                proTip: "Add the <code>defer</code> attribute to <code>&lt;script src=\"script.js\" defer&gt;&lt;/script&gt;</code> in your <code>&lt;head&gt;</code> so the script waits until the HTML finishes loading before running.",
                quiz: {
                    question: "Which method is best for printing developer debugging messages without interrupting the user?",
                    options: ["alert()", "console.log()", "document.write()", "prompt()"],
                    answer: 1,
                    explanation: "<code>console.log()</code> logs values silently to the console without blocking the page with popup boxes."
                }
            },
            {
                title: "Variables: let, const & var",
                defaultTab: "js",
                explanation: "Variables store data values in memory. Modern JavaScript uses two block-scoped keywords:<br><br><ul><li><code>const</code> — for values that should <strong>not</strong> be reassigned (use this by default).</li><li><code>let</code> — for values that will change later (like scores or counters).</li><li><code>var</code> — legacy keyword with function scope (avoid in modern code).</li></ul>Variable names are case-sensitive and usually written in <code>camelCase</code> (e.g., <code>studentScore</code>).",
                playground: {
                    html: `<div id="out">Click Run / Preview to inspect variables.</div>`,
                    css: `#out { padding: 14px; background: #eef2ff; border-radius: 8px; font-weight: 600; color: #1e293b; }`,
                    js: `const instituteName = "Excellent Institute";
let score = 80;

// Reassigning a 'let' variable works fine
score = score + 15;

console.log("Institute:", instituteName);
console.log("Updated Score:", score);

document.getElementById("out").textContent = instituteName + " — Score: " + score;`
                },
                proTip: "Default to <code>const</code> for every variable, and only switch to <code>let</code> when you know the value needs to be reassigned.",
                quiz: {
                    question: "What happens if you try to reassign a variable declared with const?",
                    options: ["It updates silently", "JavaScript throws a TypeError", "It turns into a string", "It deletes the variable"],
                    answer: 1,
                    explanation: "Variables declared with <code>const</code> cannot be reassigned—attempting to do so throws a <code>TypeError</code>."
                }
            },
            {
                title: "JavaScript Data Types & typeof",
                defaultTab: "js",
                explanation: "JavaScript is dynamically typed—a variable's type comes from the value stored in it. Core primitive types:<br><br><ul><li><strong>String:</strong> Text in quotes (<code>\"Odisha\"</code>)</li><li><strong>Number:</strong> Integers and decimals (<code>42</code>, <code>99.5</code>)</li><li><strong>Boolean:</strong> <code>true</code> or <code>false</code></li><li><strong>Undefined:</strong> Declared variable with no value yet</li><li><strong>Null:</strong> Intentional empty value</li></ul>Use the <code>typeof</code> operator to check any value's type.",
                playground: {
                    html: `<p>Check the <strong>Console Output</strong> panel below to see each value's data type.</p>`,
                    css: ``,
                    js: `const course = "PGDCA";
const fee = 4500.50;
const isActive = true;
let certificateId;
const discount = null;

console.log(course, "->", typeof course);
console.log(fee, "->", typeof fee);
console.log(isActive, "->", typeof isActive);
console.log(certificateId, "->", typeof certificateId);
console.log(discount, "->", typeof discount);`
                },
                proTip: "A famous quirk from 1995: <code>typeof null</code> returns <code>\"object\"</code> even though <code>null</code> is a primitive! Always check for null using <code>value === null</code>.",
                quiz: {
                    question: "What does typeof true evaluate to in JavaScript?",
                    options: ["\"string\"", "\"bool\"", "\"boolean\"", "\"truthy\""],
                    answer: 2,
                    explanation: "<code>typeof true</code> and <code>typeof false</code> both return the lowercase string <code>\"boolean\"</code>."
                }
            },
            {
                title: "Operators (Arithmetic, Comparison & Logical)",
                defaultTab: "js",
                explanation: "Operators compute and compare values:<br><br><ul><li><strong>Arithmetic:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code> (remainder), <code>**</code> (power).</li><li><strong>Comparison:</strong> <code>===</code> (strict equal: checks value AND type) vs <code>==</code> (loose equal: converts types). Always prefer <code>===</code> and <code>!==</code>!</li><li><strong>Logical:</strong> <code>&amp;&amp;</code> (AND), <code>||</code> (OR), <code>!</code> (NOT).</li></ul>",
                playground: {
                    html: `<p>Inspect arithmetic, strict equality, and logical checks in the console below.</p>`,
                    css: ``,
                    js: `console.log("Remainder 17 % 5 =", 17 % 5);
console.log("Power 2 ** 4 =", 2 ** 4);

// Loose (==) vs Strict (===)
console.log('5 == "5"  ->', 5 == "5");   // true (coerces type)
console.log('5 === "5" ->', 5 === "5");  // false (different types!)

// Logical operators
const age = 20;
const hasId = true;
console.log("Can enter exam:", age >= 18 && hasId);`
                },
                proTip: "Always use strict equality (<code>===</code> and <code>!==</code>) so bugs like <code>0 == \"\"</code> or <code>\"5\" == 5</code> never sneak into your logic.",
                quiz: {
                    question: "What does (10 === \"10\") evaluate to?",
                    options: ["true", "false", "undefined", "NaN"],
                    answer: 1,
                    explanation: "Strict equality (<code>===</code>) checks both value and type. Because <code>10</code> is a number and <code>\"10\"</code> is a string, the result is <code>false</code>."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 14: CONTROL FLOW & LOOPS (Lessons 53-56)
    // ==========================================
    {
        moduleTitle: "Module 14: Control Flow & Loops",
        track: "JS",
        lessons: [
            {
                title: "Conditionals (if / else if / else) & Ternary",
                defaultTab: "js",
                explanation: "Conditional statements run different blocks of code based on whether a condition is <code>true</code> or <code>false</code>.<br><br>For short two-way decisions, use the <strong>Ternary Operator</strong>:<br><code>condition ? valueIfTrue : valueIfFalse</code>.",
                playground: {
                    html: `<div id="grade-card"></div>`,
                    css: `#grade-card { padding: 16px; border-radius: 10px; background: #dcfce7; color: #166534; font-weight: 700; font-size: 16px; }`,
                    js: `const marks = 84;
let grade;

if (marks >= 90) {
  grade = "A+ (Outstanding)";
} else if (marks >= 75) {
  grade = "A (Distinction)";
} else if (marks >= 40) {
  grade = "B (Pass)";
} else {
  grade = "F (Needs Practice)";
}

// Ternary shortcut
const status = marks >= 40 ? "PASSED ✅" : "FAILED ❌";

console.log("Marks:", marks, "| Grade:", grade);
document.getElementById("grade-card").textContent = status + " — Grade: " + grade;`
                },
                proTip: "Order <code>else if</code> checks from highest to lowest (90 → 75 → 40), otherwise an earlier broader condition like <code>&gt;= 40</code> would match 95 first!",
                quiz: {
                    question: "What is the value of result in: const result = 15 > 20 ? 'Yes' : 'No';",
                    options: ["'Yes'", "'No'", "true", "15"],
                    answer: 1,
                    explanation: "Since <code>15 &gt; 20</code> is <code>false</code>, the ternary operator returns the expression after the colon (<code>'No'</code>)."
                }
            },
            {
                title: "The switch Statement & Truthy/Falsy Values",
                defaultTab: "js",
                explanation: "When comparing one value against many fixed choices, <code>switch</code> is cleaner than a long <code>if / else if</code> chain. Always end each <code>case</code> with <code>break;</code> to prevent falling into the next case.<br><br><strong>Falsy values</strong> in JS are only: <code>false</code>, <code>0</code>, <code>\"\"</code>, <code>null</code>, <code>undefined</code>, and <code>NaN</code>. Everything else is <strong>truthy</strong>.",
                playground: {
                    html: `<div id="course-info"></div>`,
                    css: `#course-info { padding: 14px; background: #eef2ff; border-left: 4px solid #4f46e5; border-radius: 6px; font-weight: 600; }`,
                    js: `const courseCode = "PGDCA";
let duration;

switch (courseCode) {
  case "DCA":
    duration = "6 Months";
    break;
  case "PGDCA":
    duration = "12 Months (2 Semesters)";
    break;
  case "TALLY":
    duration = "3 Months";
    break;
  default:
    duration = "Contact office for details";
}

console.log(courseCode + " Duration:", duration);
console.log('Boolean(""):', Boolean(""), '| Boolean("Hi"):', Boolean("Hi"));
document.getElementById("course-info").textContent = courseCode + ": " + duration;`
                },
                proTip: "Remember that <code>switch</code> uses strict comparison (<code>===</code>), so <code>case 1:</code> will not match the string <code>\"1\"</code>.",
                quiz: {
                    question: "What happens if you omit 'break;' at the end of a matching switch case?",
                    options: ["Syntax error", "Execution falls through into the next case block automatically", "The browser freezes", "Only default runs"],
                    answer: 1,
                    explanation: "Without <code>break;</code>, JavaScript continues executing subsequent case blocks until it hits a <code>break</code> or the end of the <code>switch</code>."
                }
            },
            {
                title: "The for Loop",
                defaultTab: "js",
                explanation: "A <code>for</code> loop repeats a block of code a known number of times using three expressions:<br><br><code>for (initialization; condition; update) { ... }</code><br><br>1. <strong>Initialization</strong> runs once at the start (<code>let i = 1</code>).<br>2. <strong>Condition</strong> is checked before every iteration (<code>i &lt;= 5</code>).<br>3. <strong>Update</strong> runs after each iteration (<code>i++</code>).",
                playground: {
                    html: `<h3>Multiplication Table of 7</h3>
<ul id="table-list"></ul>`,
                    css: `ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; max-width: 280px; }
li { background: #f1f5f9; padding: 8px 12px; border-radius: 6px; font-family: monospace; font-weight: 700; }`,
                    js: `const num = 7;
let itemsHtml = "";
let sum = 0;

for (let i = 1; i <= 10; i++) {
  const product = num * i;
  sum += product;
  itemsHtml += "<li>" + num + " × " + i + " = " + product + "</li>";
}

document.getElementById("table-list").innerHTML = itemsHtml;
console.log("Sum of 7×1 to 7×10 =", sum);`
                },
                proTip: "Build your HTML string inside the loop and set <code>innerHTML</code> once after the loop finishes—updating the DOM repeatedly inside a loop is much slower.",
                quiz: {
                    question: "How many times will this loop execute? for (let i = 0; i < 5; i++) { ... }",
                    options: ["4 times", "5 times", "6 times", "Infinite times"],
                    answer: 1,
                    explanation: "<code>i</code> takes the values <code>0, 1, 2, 3, 4</code>—that is 5 total iterations before <code>i &lt; 5</code> becomes false."
                }
            },
            {
                title: "while, do...while, break & continue",
                defaultTab: "js",
                explanation: "Use <code>while (condition)</code> when you don't know the exact iteration count ahead of time. A <code>do...while</code> loop always runs its body <strong>at least once</strong> before checking the condition.<br><br><ul><li><code>break</code> — immediately exits the entire loop.</li><li><code>continue</code> — skips only the current iteration and jumps to the next one.</li></ul>",
                playground: {
                    html: `<p>Check the console output to see <code>while</code>, <code>continue</code>, and <code>break</code> in action.</p>`,
                    css: ``,
                    js: `// while loop countdown
let count = 3;
while (count > 0) {
  console.log("Countdown:", count);
  count--;
}

// continue skips 3, break stops at 6
for (let n = 1; n <= 8; n++) {
  if (n === 3) continue; // skip 3
  if (n === 6) break;    // stop loop at 6
  console.log("Number:", n);
}`
                },
                proTip: "Always make sure a <code>while</code> loop modifies the condition variable inside its body—otherwise you create an infinite loop that freezes the tab!",
                quiz: {
                    question: "Which statement skips the rest of the current loop iteration and moves straight to the next iteration?",
                    options: ["break", "skip", "continue", "return"],
                    answer: 2,
                    explanation: "<code>continue</code> skips the remaining code in the current cycle and continues with the next iteration, whereas <code>break</code> terminates the loop."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 15: FUNCTIONS & SCOPE (Lessons 57-60)
    // ==========================================
    {
        moduleTitle: "Module 15: Functions & Scope",
        track: "JS",
        lessons: [
            {
                title: "Function Declarations, Parameters & return",
                defaultTab: "js",
                explanation: "A <strong>function</strong> is a reusable block of code designed to perform a specific task.<br><br><ul><li><strong>Parameters</strong> are placeholder names listed in the function definition.</li><li><strong>Arguments</strong> are the real values passed when calling the function.</li><li><code>return</code> sends a result back to the caller and immediately stops the function.</li></ul>",
                playground: {
                    html: `<div id="bill"></div>`,
                    css: `#bill { padding: 16px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; line-height: 1.7; }`,
                    js: `function calculateTotalWithGST(price, gstPercent) {
  const gstAmount = (price * gstPercent) / 100;
  return price + gstAmount;
}

const laptopBill = calculateTotalWithGST(45000, 18);
const mouseBill = calculateTotalWithGST(500, 18);

console.log("Laptop Total (18% GST): ₹" + laptopBill);
console.log("Mouse Total (18% GST): ₹" + mouseBill);

document.getElementById("bill").innerHTML =
  "<strong>Laptop Bill:</strong> ₹" + laptopBill + "<br>" +
  "<strong>Mouse Bill:</strong> ₹" + mouseBill;`
                },
                proTip: "A function without a <code>return</code> statement automatically returns <code>undefined</code>.",
                quiz: {
                    question: "What does a function return if it has no return statement?",
                    options: ["0", "null", "undefined", "false"],
                    answer: 2,
                    explanation: "In JavaScript, any function that finishes without hitting a <code>return</code> statement implicitly returns <code>undefined</code>."
                }
            },
            {
                title: "Arrow Functions & Default Parameters",
                defaultTab: "js",
                explanation: "ES6 introduced <strong>Arrow Functions</strong> (<code>=&gt;</code>) for shorter, cleaner syntax:<br><br><code>const add = (a, b) =&gt; a + b;</code> (single-expression arrow functions return automatically without curly braces!).<br><br><strong>Default Parameters</strong> let you provide fallback values whenever an argument is omitted: <code>function greet(name = \"Student\")</code>.",
                playground: {
                    html: `<p>Run to test Arrow Functions and Default Parameters in the console.</p>`,
                    css: ``,
                    js: `// Concise arrow function (implicit return)
const square = n => n * n;
const add = (a, b) => a + b;

// Default parameter
const greet = (name = "Guest", course = "Web Design") => {
  return "Welcome " + name + " to " + course + "!";
};

console.log("square(9) =", square(9));
console.log("add(12, 8) =", add(12, 8));
console.log(greet("Priya", "PGDCA"));
console.log(greet()); // uses both defaults!`
                },
                proTip: "If an arrow function has only one parameter and no default value, you can omit the parentheses: <code>x =&gt; x * 2</code>.",
                quiz: {
                    question: "Which arrow function correctly returns the cube of x using implicit return?",
                    options: ["const cube = x => { x * x * x };", "const cube = x => x * x * x;", "const cube = (x) -> x ** 3;", "function cube => x * x * x;"],
                    answer: 1,
                    explanation: "Omitting curly braces creates an implicit return. If you add <code>{ ... }</code>, you must explicitly write the <code>return</code> keyword."
                }
            },
            {
                title: "Scope (Global, Function, Block) & Hoisting",
                defaultTab: "js",
                explanation: "<strong>Scope</strong> defines where a variable can be accessed:<br><br><ul><li><strong>Global Scope:</strong> Declared outside all blocks/functions—accessible everywhere.</li><li><strong>Block Scope:</strong> <code>let</code> and <code>const</code> declared inside <code>{ ... }</code> only exist inside those braces.</li></ul><strong>Hoisting:</strong> Function declarations can be called before their line in the file, whereas <code>let</code> and <code>const</code> cannot be used before declaration.",
                playground: {
                    html: `<p>Inspect block scope vs global scope in the console below.</p>`,
                    css: ``,
                    js: `// Function declarations are hoisted—works before definition!
console.log(sayHi());

const globalVar = "Visible everywhere";

if (true) {
  let blockSecret = "Only inside this if-block";
  console.log("Inside block:", blockSecret);
  console.log("Global inside block:", globalVar);
}

console.log("Outside block, globalVar:", globalVar);
console.log("typeof blockSecret outside:", typeof blockSecret);

function sayHi() {
  return "Hoisted function worked!";
}`
                },
                proTip: "Keep variables in the smallest scope possible—avoid cluttering the global scope so different scripts don't accidentally overwrite each other's variables.",
                quiz: {
                    question: "Which keywords create block-scoped variables limited to the { } braces where they are declared?",
                    options: ["var only", "let and const", "var and let", "global and local"],
                    answer: 1,
                    explanation: "Both <code>let</code> and <code>const</code> are block-scoped, while legacy <code>var</code> ignores <code>if</code> and <code>for</code> block boundaries."
                }
            },
            {
                title: "Timers: setTimeout & setInterval",
                defaultTab: "js",
                explanation: "JavaScript lets you schedule code to run later using browser timer functions (time is always in <strong>milliseconds</strong>, where <code>1000ms = 1 second</code>):<br><br><ul><li><code>setTimeout(fn, ms)</code> — runs <strong>once</strong> after the delay.</li><li><code>setInterval(fn, ms)</code> — runs <strong>repeatedly</strong> every interval until stopped with <code>clearInterval(id)</code>.</li></ul>",
                playground: {
                    html: `<div class="timer-box">
  <div id="clock">0s</div>
  <button onclick="startTimer()">▶ Start</button>
  <button onclick="stopTimer()">⏹ Stop</button>
  <button onclick="showDelayedMsg()">⏳ 1s Notice</button>
</div>
<p id="msg"></p>`,
                    css: `.timer-box { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
#clock { font-size: 28px; font-weight: 800; color: #4f46e5; min-width: 60px; }
button { padding: 8px 14px; border: none; border-radius: 6px; background: #1e293b; color: #fff; font-weight: 600; cursor: pointer; }`,
                    js: `let seconds = 0;
let timerId = null;

function startTimer() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    seconds++;
    document.getElementById("clock").textContent = seconds + "s";
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function showDelayedMsg() {
  document.getElementById("msg").textContent = "Waiting 1 second...";
  setTimeout(() => {
    document.getElementById("msg").textContent = "✅ 1 second passed via setTimeout!";
  }, 1000);
}`
                },
                proTip: "Always save the ID returned by <code>setInterval()</code> and check <code>if (timerId !== null) return;</code> before starting so clicking Start twice doesn't create overlapping timers.",
                quiz: {
                    question: "How many milliseconds should you pass to setTimeout() for a 2.5-second delay?",
                    options: ["2.5", "25", "250", "2500"],
                    answer: 3,
                    explanation: "JavaScript timers measure delay in milliseconds (1 second = 1000 ms), so 2.5 seconds = <code>2500</code>."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 16: STRINGS, NUMBERS, MATH & DATES (Lessons 61-64)
    // ==========================================
    {
        moduleTitle: "Module 16: Strings, Numbers, Math & Dates",
        track: "JS",
        lessons: [
            {
                title: "String Methods & Template Literals",
                defaultTab: "js",
                explanation: "Strings are immutable sequences of characters packed with handy built-in methods:<br><br><code>.length</code>, <code>.trim()</code>, <code>.toUpperCase()</code>, <code>.includes()</code>, <code>.slice(start, end)</code>, <code>.replace()</code>, and <code>.split()</code>.<br><br><strong>Template Literals</strong> use backticks (<code>`...`</code>) to embed variables cleanly with <code>${expression}</code>.",
                playground: {
                    html: `<p>Check the Console Output below to see string methods and template literals.</p>`,
                    css: ``,
                    js: `const rawInput = "  excellent institute odisha  ";
const clean = rawInput.trim().toUpperCase();

console.log("Cleaned:", clean);
console.log("Length:", clean.length);
console.log("Contains ODISHA?", clean.includes("ODISHA"));
console.log("Words array:", clean.split(" "));

const student = "Ananya";
const score = 95;
const summary = \`Student \${student} scored \${score}/100 (\${score >= 90 ? "A+" : "A"})\`;
console.log(summary);`
                },
                proTip: "Strings never change in place—<code>str.toUpperCase()</code> returns a <em>new</em> string, so always store the result in a variable.",
                quiz: {
                    question: "Which string method removes extra whitespace from both the start and end of a string?",
                    options: ["clean()", "strip()", "trim()", "slice()"],
                    answer: 2,
                    explanation: "<code>trim()</code> removes leading and trailing spaces, tabs, and newlines—very useful for cleaning user form inputs."
                }
            },
            {
                title: "Numbers, Parsing & Currency Formatting",
                defaultTab: "js",
                explanation: "HTML form inputs always return <strong>strings</strong> (like <code>\"250\"</code>). Convert them to numbers using <code>Number()</code>, <code>parseInt()</code>, or <code>parseFloat()</code>.<br><br><ul><li><code>num.toFixed(2)</code> formats to 2 decimal places (returns a string).</li><li><code>Number.isNaN(val)</code> safely checks for <code>NaN</code> (Not-a-Number).</li><li><code>num.toLocaleString(\"en-IN\")</code> formats numbers in Lakhs/Crores!</li></ul>",
                playground: {
                    html: `<div id="money"></div>`,
                    css: `#money { padding: 14px; background: #dcfce7; color: #14532d; border-radius: 8px; font-weight: 700; }`,
                    js: `const priceText = "125000.5";
const price = parseFloat(priceText);

console.log("String '10' + 5 =", "10" + 5);
console.log("Number('10') + 5 =", Number("10") + 5);
console.log("Fixed 2 decimals:", (19.9).toFixed(2));
console.log("Is 'abc' * 2 NaN?", Number.isNaN("abc" * 2));

const formattedINR = "₹" + price.toLocaleString("en-IN");
console.log("Indian Format:", formattedINR);
document.getElementById("money").textContent = "Formatted Amount: " + formattedINR;`
                },
                proTip: "Adding a string and a number (<code>\"10\" + 5</code>) joins them into <code>\"105\"</code>! Always convert form input values with <code>Number(input.value)</code> before doing math.",
                quiz: {
                    question: "What does \"20\" + 5 evaluate to in JavaScript?",
                    options: ["25", "\"205\"", "NaN", "Error"],
                    answer: 1,
                    explanation: "When either side of <code>+</code> is a string, JavaScript performs string concatenation, producing <code>\"205\"</code>."
                }
            },
            {
                title: "The Math Object & Random Numbers",
                defaultTab: "js",
                explanation: "JavaScript's built-in <code>Math</code> object provides constants and helpers:<br><br><ul><li><code>Math.round()</code>, <code>Math.floor()</code> (round down), <code>Math.ceil()</code> (round up).</li><li><code>Math.max()</code>, <code>Math.min()</code>, <code>Math.sqrt()</code>, <code>Math.abs()</code>.</li><li><code>Math.random()</code> returns a decimal from <code>0</code> (inclusive) up to <code>1</code> (exclusive).</li></ul>To get a random integer from <code>min</code> to <code>max</code>: <code>Math.floor(Math.random() * (max - min + 1)) + min</code>.",
                playground: {
                    html: `<div class="dice-box">
  <span id="dice">🎲</span>
  <button onclick="rollDice()">Roll Dice (1–6)</button>
</div>`,
                    css: `.dice-box { display: flex; align-items: center; gap: 16px; }
#dice { font-size: 36px; font-weight: 800; color: #4f46e5; min-width: 50px; text-align: center; }
button { padding: 10px 18px; background: #4f46e5; color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; }`,
                    js: `function rollDice() {
  const roll = Math.floor(Math.random() * 6) + 1;
  document.getElementById("dice").textContent = "🎲 " + roll;
  console.log("Rolled:", roll);
}

console.log("Math.floor(4.9) =", Math.floor(4.9));
console.log("Math.ceil(4.1)  =", Math.ceil(4.1));
console.log("Math.max(12, 45, 7) =", Math.max(12, 45, 7));`
                },
                proTip: "<code>Math.random()</code> never reaches <code>1.0</code>—multiplying by <code>6</code> gives <code>0</code> to <code>5.999...</code>, so <code>Math.floor(...) + 1</code> guarantees an exact integer from 1 to 6.",
                quiz: {
                    question: "Which expression generates a random integer between 1 and 10 (inclusive)?",
                    options: ["Math.random() * 10", "Math.floor(Math.random() * 10)", "Math.floor(Math.random() * 10) + 1", "Math.round(Math.random() * 10) + 1"],
                    answer: 2,
                    explanation: "<code>Math.floor(Math.random() * 10)</code> produces <code>0</code> through <code>9</code>; adding <code>1</code> shifts the range cleanly to <code>1</code> through <code>10</code>."
                }
            },
            {
                title: "Working with JavaScript Date Objects",
                defaultTab: "js",
                explanation: "Create a snapshot of the current date and time with <code>new Date()</code>. Useful getter methods:<br><br><ul><li><code>getFullYear()</code> — 4-digit year (e.g., 2026).</li><li><code>getMonth()</code> — <strong>zero-indexed!</strong> January is <code>0</code>, December is <code>11</code>.</li><li><code>getDate()</code> — day of month (1–31); <code>getDay()</code> — weekday (0 = Sunday).</li><li><code>toLocaleDateString(\"en-IN\")</code> — clean DD/MM/YYYY Indian format.</li></ul>",
                playground: {
                    html: `<div id="date-card"></div>`,
                    css: `#date-card { padding: 16px; background: #1e293b; color: #f8fafc; border-radius: 10px; font-family: monospace; line-height: 1.8; }`,
                    js: `const now = new Date();
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
const timeStr = now.toLocaleTimeString("en-IN");

console.log("Year:", now.getFullYear());
console.log("Month (1-12):", now.getMonth() + 1);
console.log("Weekday:", days[now.getDay()]);

document.getElementById("date-card").innerHTML =
  "📅 Date: " + dateStr + " (" + days[now.getDay()] + ")<br>" +
  "⏰ Time: " + timeStr;`
                },
                proTip: "Never forget to add <code>+ 1</code> when displaying <code>date.getMonth()</code> to humans—month <code>0</code> is January!",
                quiz: {
                    question: "What does new Date(2026, 0, 15).getMonth() return?",
                    options: ["1 (January)", "0 (January)", "12 (December)", "15"],
                    answer: 1,
                    explanation: "JavaScript months are zero-indexed (<code>0</code> = January, <code>11</code> = December)."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 17: ARRAYS & OBJECTS (Lessons 65-68)
    // ==========================================
    {
        moduleTitle: "Module 17: Arrays & Objects",
        track: "JS",
        lessons: [
            {
                title: "Arrays & Core Methods (push, pop, splice)",
                defaultTab: "js",
                explanation: "An <strong>Array</strong> stores an ordered list of values inside square brackets <code>[...]</code>, starting at index <code>0</code>.<br><br><ul><li><code>push(item)</code> / <code>pop()</code> — add/remove at the <strong>end</strong>.</li><li><code>unshift(item)</code> / <code>shift()</code> — add/remove at the <strong>start</strong>.</li><li><code>includes(val)</code> — checks if an item exists; <code>join(\", \")</code> turns an array into a string.</li></ul>",
                playground: {
                    html: `<p>Check the console to trace each array mutation step by step.</p>`,
                    css: ``,
                    js: `const skills = ["HTML", "CSS", "JavaScript"];

skills.push("React");       // add to end
skills.unshift("Git");      // add to start
console.log("After adding:", skills);

const removed = skills.pop(); // remove last item
console.log("Removed:", removed);
console.log("Has CSS?", skills.includes("CSS"));
console.log("Joined:", skills.join(" • "));`
                },
                proTip: "Access the very last element of any array cleanly with <code>skills.at(-1)</code> (modern ES2022) instead of <code>skills[skills.length - 1]</code>.",
                quiz: {
                    question: "Which method adds a new item to the END of a JavaScript array?",
                    options: ["unshift()", "push()", "pop()", "append()"],
                    answer: 1,
                    explanation: "<code>push()</code> adds elements to the end of an array, while <code>unshift()</code> adds them to the beginning."
                }
            },
            {
                title: "Array Iteration: map, filter & reduce",
                defaultTab: "js",
                explanation: "Modern JavaScript processes lists cleanly without manual index loops using higher-order array methods (none of them mutate the original array):<br><br><ul><li><code>map()</code> — transforms every item into a new array of the same length.</li><li><code>filter()</code> — keeps only items that pass a condition.</li><li><code>reduce()</code> — combines all items into one single value (like a sum).</li></ul>",
                playground: {
                    html: `<div id="stats"></div>`,
                    css: `#stats { padding: 14px; background: #eef2ff; border-radius: 8px; line-height: 1.7; font-weight: 600; }`,
                    js: `const marks = [35, 72, 88, 28, 94, 65];

// 1. Keep only passing marks (>= 40)
const passed = marks.filter(m => m >= 40);

// 2. Add 5 bonus marks to each passing score
const withBonus = passed.map(m => Math.min(100, m + 5));

// 3. Sum all passing marks
const total = passed.reduce((acc, curr) => acc + curr, 0);

console.log("Passed:", passed);
console.log("With +5 Bonus:", withBonus);
console.log("Total of Passed:", total);

document.getElementById("stats").innerHTML =
  "Passed Students: " + passed.join(", ") + "<br>" +
  "Average Passed Score: " + (total / passed.length).toFixed(1);`
                },
                proTip: "You can chain them together cleanly: <code>marks.filter(m =&gt; m &gt;= 40).map(m =&gt; m + 5)</code>.",
                quiz: {
                    question: "Which array method returns a NEW array containing only elements that pass a test condition?",
                    options: ["map()", "forEach()", "filter()", "push()"],
                    answer: 2,
                    explanation: "<code>filter()</code> tests every element with a callback and returns a new array of only the elements where the callback returned <code>true</code>."
                }
            },
            {
                title: "Objects, Properties, Methods & this",
                defaultTab: "js",
                explanation: "An <strong>Object</strong> groups related data as <code>key: value</code> pairs inside curly braces <code>{ ... }</code>. Functions stored inside objects are called <strong>Methods</strong>.<br><br>Access properties via dot notation (<code>student.name</code>) or bracket notation (<code>student[\"name\"]</code>). Inside a regular method, <code>this</code> refers to the object itself.",
                playground: {
                    html: `<div id="profile"></div>`,
                    css: `#profile { padding: 16px; background: #f8fafc; border-left: 5px solid #4f46e5; border-radius: 8px; line-height: 1.7; }`,
                    js: `const student = {
  name: "Rohan Sahoo",
  course: "PGDCA",
  city: "Bhubaneswar",
  marks: 91,
  introduce() {
    return \`Hi, I'm \${this.name} from \${this.city}, studying \${this.course} (\${this.marks}%).\`;
  }
};

// Update & add properties dynamically
student.marks = 94;
student.grade = "A+";

console.log(student.introduce());
console.log("Keys:", Object.keys(student));
document.getElementById("profile").textContent = student.introduce();`
                },
                proTip: "Avoid using arrow functions (<code>=&gt;</code>) for object methods that rely on <code>this</code>—arrow functions do not bind their own <code>this</code>.",
                quiz: {
                    question: "Inside a regular object method, what does the 'this' keyword refer to?",
                    options: ["The previous variable", "The object that owns the method", "Always null", "The CSS stylesheet"],
                    answer: 1,
                    explanation: "When called as <code>student.introduce()</code>, <code>this</code> points to the <code>student</code> object."
                }
            },
            {
                title: "Destructuring, Spread (...) & JSON",
                defaultTab: "js",
                explanation: "Three essential ES6+ tools used in every real-world web app:<br><br><ul><li><strong>Destructuring:</strong> Unpack object/array values into variables in one line: <code>const { name, city } = user;</code>.</li><li><strong>Spread (<code>...</code>):</strong> Clone or merge arrays/objects cleanly without mutating originals.</li><li><strong>JSON:</strong> Convert objects to text with <code>JSON.stringify()</code> and back with <code>JSON.parse()</code>.</li></ul>",
                playground: {
                    html: `<p>Check the console to see Destructuring, Spread, and JSON conversion.</p>`,
                    css: ``,
                    js: `const user = { name: "Sneha", role: "Developer", city: "Cuttack" };

// 1. Object destructuring
const { name, city } = user;
console.log("Unpacked:", name, "from", city);

// 2. Spread operator to clone & merge
const base = ["HTML", "CSS"];
const fullStack = [...base, "JavaScript", "Node.js"];
console.log("Merged array:", fullStack);

// 3. JSON stringify & parse
const jsonText = JSON.stringify(user);
console.log("JSON text:", jsonText);
const parsedObj = JSON.parse(jsonText);
console.log("Parsed back role:", parsedObj.role);`
                },
                proTip: "Remember: valid JSON requires <strong>double quotes</strong> around all property keys and string values, and allows no trailing commas.",
                quiz: {
                    question: "Which method converts a JavaScript object into a JSON string for storage or API transfer?",
                    options: ["JSON.parse()", "JSON.stringify()", "JSON.toText()", "Object.toJSON()"],
                    answer: 1,
                    explanation: "<code>JSON.stringify(obj)</code> serialises a JS object into a JSON string; <code>JSON.parse(str)</code> converts JSON text back into a JS object."
                }
            }
        ]
    },

    // ==========================================
    // MODULE 18: DOM, EVENTS & BROWSER APIs (Lessons 69-72)
    // ==========================================
    {
        moduleTitle: "Module 18: DOM, Events & Browser APIs",
        track: "JS",
        lessons: [
            {
                title: "DOM Selection & classList Toggling",
                defaultTab: "js",
                explanation: "The <strong>DOM (Document Object Model)</strong> represents your HTML page as a live tree of JavaScript objects.<br><br><ul><li><code>document.querySelector(\".card\")</code> grabs the first element matching any CSS selector.</li><li><code>document.querySelectorAll(\"li\")</code> grabs all matching elements.</li><li><code>el.classList.toggle(\"dark\")</code> adds a CSS class if absent or removes it if present—much cleaner than editing inline styles!</li></ul>",
                playground: {
                    html: `<div id="card" class="box">
  <h3>Interactive Theme Card</h3>
  <p id="mode-text">Current Theme: Light Mode ☀️</p>
  <button id="theme-btn">Toggle Dark Mode 🌙</button>
</div>`,
                    css: `.box {
  padding: 20px; border-radius: 12px; background: #f8fafc;
  color: #0f172a; border: 2px solid #cbd5e1; transition: 0.3s;
}
.box.dark {
  background: #0f172a; color: #f8fafc; border-color: #38bdf8;
}
button {
  padding: 9px 16px; border: none; border-radius: 6px;
  background: #4f46e5; color: #fff; font-weight: 700; cursor: pointer;
}`,
                    js: `const card = document.querySelector("#card");
const modeText = document.querySelector("#mode-text");
const btn = document.querySelector("#theme-btn");

btn.addEventListener("click", () => {
  const isDark = card.classList.toggle("dark");
  modeText.textContent = isDark ? "Current Theme: Dark Mode 🌙" : "Current Theme: Light Mode ☀️";
  console.log("Dark mode active:", isDark);
});`
                },
                proTip: "Prefer <code>textContent</code> over <code>innerHTML</code> whenever displaying user-typed text—it prevents accidental HTML injection (XSS security bugs).",
                quiz: {
                    question: "Which DOM method selects the first HTML element matching any CSS selector like '.nav > a'?",
                    options: ["document.getElementByClass()", "document.querySelector()", "document.findCSS()", "document.selectFirst()"],
                    answer: 1,
                    explanation: "<code>document.querySelector()</code> accepts any valid CSS selector and returns the first matching element (or <code>null</code>)."
                }
            },
            {
                title: "Creating & Removing Elements Dynamically",
                defaultTab: "js",
                explanation: "JavaScript can build new HTML elements on the fly and remove old ones without reloading the page:<br><br>1. <code>const li = document.createElement(\"li\");</code><br>2. Set its text/classes (<code>li.textContent = \"...\"</code>).<br>3. Attach it to a parent with <code>parent.appendChild(li)</code>.<br>4. Delete any element with <code>element.remove()</code>.",
                playground: {
                    html: `<div class="todo-bar">
  <input id="task-input" type="text" placeholder="Enter a study task...">
  <button id="add-btn">Add +</button>
</div>
<ul id="task-list"></ul>`,
                    css: `.todo-bar { display: flex; gap: 8px; margin-bottom: 12px; }
input { flex: 1; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }
#add-btn { padding: 8px 16px; background: #10b981; color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 0; }
li { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #f1f5f9; border-radius: 6px; margin-bottom: 6px; }
.del { background: #ef4444; color: #fff; border: none; border-radius: 4px; padding: 3px 8px; cursor: pointer; }`,
                    js: `const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");

function addTask(text) {
  if (!text.trim()) return;
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "✕";
  delBtn.className = "del";
  delBtn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(delBtn);
  list.appendChild(li);
}

document.querySelector("#add-btn").addEventListener("click", () => {
  addTask(input.value);
  input.value = "";
  input.focus();
});

// Pre-load 2 starter tasks
addTask("Revise HTML5 Semantic Tags");
addTask("Practice CSS Grid & Flexbox");`
                },
                proTip: "Calling <code>li.remove()</code> directly removes the element from the DOM cleanly—no need for the older <code>parent.removeChild(li)</code> syntax.",
                quiz: {
                    question: "Which DOM method creates a brand-new HTML element node in memory before adding it to the page?",
                    options: ["document.newTag()", "document.createElement()", "document.addHTML()", "document.makeNode()"],
                    answer: 1,
                    explanation: "<code>document.createElement(\"li\")</code> creates a new element node, which you then insert into the page using <code>appendChild()</code> or <code>append()</code>."
                }
            },
            {
                title: "Event Listeners (click, input & submit)",
                defaultTab: "js",
                explanation: "Instead of inline <code>onclick=\"...\"</code> attributes in HTML, modern apps attach listeners in JS with <code>element.addEventListener(\"eventName\", callback)</code>.<br><br>Key events:<br><ul><li><code>click</code> — button or element clicked.</li><li><code>input</code> — fires on every single keystroke inside a text box.</li><li><code>submit</code> — fires when a form submits (call <code>e.preventDefault()</code> to stop page reload).</li></ul>",
                playground: {
                    html: `<form id="note-form">
  <label for="bio"><strong>Live Character Counter (max 60):</strong></label>
  <input id="bio" type="text" maxlength="60" placeholder="Type something live...">
  <div id="counter">0 / 60 characters</div>
  <button type="submit">Save Bio</button>
</form>`,
                    css: `form { display: flex; flex-direction: column; gap: 8px; max-width: 340px; }
input { padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px; }
#counter { font-size: 13px; color: #64748b; font-weight: 600; }
button { padding: 10px; background: #4f46e5; color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; }`,
                    js: `const form = document.querySelector("#note-form");
const bio = document.querySelector("#bio");
const counter = document.querySelector("#counter");

bio.addEventListener("input", (e) => {
  const len = e.target.value.length;
  counter.textContent = len + " / 60 characters";
  counter.style.color = len > 50 ? "#ef4444" : "#059669";
});

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stops page refresh!
  console.log("Saved bio:", bio.value || "(empty)");
});`
                },
                proTip: "<code>addEventListener</code> allows attaching multiple independent listeners to the same element without overwriting previous ones.",
                quiz: {
                    question: "Why do we call event.preventDefault() inside a form's submit listener?",
                    options: ["To delete the form", "To stop the browser from reloading/navigating the page", "To clear all input fields", "To hide console logs"],
                    answer: 1,
                    explanation: "By default, submitting a form reloads the page. Calling <code>event.preventDefault()</code> lets your JavaScript handle the data smoothly without a reload."
                }
            },
            {
                title: "Error Handling (try/catch), localStorage & Async/Await",
                defaultTab: "js",
                explanation: "Production web apps handle failures gracefully and work with storage and async tasks:<br><br><ul><li><code>try { ... } catch (err) { ... }</code> — catches runtime errors (like bad JSON) without crashing the page.</li><li><code>localStorage.setItem(k, v)</code> / <code>getItem(k)</code> — saves data in the browser even after reload.</li><li><code>async / await</code> + <code>Promise</code> — handles delayed tasks (like fetching API data) cleanly without nested callbacks.</li></ul>",
                playground: {
                    html: `<button id="fetch-btn">Simulate Async Data Fetch ⏳</button>
<div id="api-result">Click the button above to run an async/await Promise.</div>`,
                    css: `button { padding: 10px 18px; background: #4f46e5; color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; margin-bottom: 12px; }
#api-result { padding: 14px; background: #f1f5f9; border-radius: 8px; font-weight: 600; }`,
                    js: `// 1. Safe error handling with try / catch
try {
  JSON.parse("{ invalid json }");
} catch (err) {
  console.log("Caught safely:", err.message);
}

// 2. Simulated async API call with Promise + async/await
function fetchStudentResult() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "Pradeep", status: "Distinction", score: 96 });
    }, 800);
  });
}

document.querySelector("#fetch-btn").addEventListener("click", async () => {
  const box = document.querySelector("#api-result");
  box.textContent = "Loading result...";
  const data = await fetchStudentResult();
  box.textContent = \`✅ \${data.name}: \${data.score}% (\${data.status})\`;
  console.log("Async data received:", data);
});`
                },
                proTip: "<code>localStorage</code> only stores strings—always wrap objects with <code>JSON.stringify()</code> when saving and <code>JSON.parse()</code> inside a <code>try/catch</code> when reading.",
                quiz: {
                    question: "Inside which type of function can you use the 'await' keyword to wait for a Promise?",
                    options: ["Any normal function", "Only inside an async function", "Only inside a for loop", "Only inside CSS"],
                    answer: 1,
                    explanation: "The <code>await</code> keyword pauses execution until a Promise settles and is valid inside functions marked with <code>async</code> (or top-level ES modules)."
                }
            }
        ]
    }
];

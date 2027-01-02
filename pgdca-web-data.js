// pgdca-web-data.js
// Excellent Institute - Interactive Web Design (HTML, CSS, JS)

const webBookData = [
    // ==========================================
    // MODULE 1: THE SKELETON (HTML)
    // ==========================================
    {
        id: "module1",
        title: "Module 1: The Skeleton (HTML)",
        topics: [
            {
                heading: "What is Web Design?",
                text: "Welcome to the Matrix! Building a website is exactly like building a robot.<br><br>💀 <strong>HTML</strong> is the skeleton. It gives the robot its shape.<br>👕 <strong>CSS</strong> is the skin and clothes. It makes the robot look beautiful.<br>🧠 <strong>JavaScript</strong> is the brain and muscles. It makes the robot jump, talk, and think!",
                shortcut: "Every single website on the planet is built using these 3 languages."
            },
            {
                heading: "Basics of HTML and Core Tags",
                text: "HTML uses 'Tags' to tell the browser what to do. Tags act like sandwich bread; they wrap around your text. <br><br>Every real webpage starts with <code>&lt;!DOCTYPE html&gt;</code>, has a <code>&lt;head&gt;</code> (for the title and CSS links), and a <code>&lt;body&gt;</code> (for everything visible on screen). The <code>&lt;h1&gt;</code> tag makes a main headline, and <code>&lt;p&gt;</code> makes a normal paragraph.",
                shortcut: "Click the tabs below (HTML ➔ 🔗 Full File ➔ ▶ Preview) to see both the body snippet and the complete HTML5 page!",
                interactiveCode: {
                    html: `<h1>Welcome to Excellent Institute!</h1>
<p>This is my very first website. I am learning HTML tags!</p>
<p><strong>This text is bold</strong>, and <em>this is italic</em>.</p>`,
                    css: ``,
                    js: ``
                }
            },
            {
                heading: "How HTML, CSS & JavaScript Connect (3 Files, 1 Folder)",
                text: "When you build a website on your computer in Notepad or VS Code, you create <strong>3 files inside the SAME folder</strong>: <code>index.html</code>, <code>style.css</code>, and <code>script.js</code>.<br><br>HTML is the master file that calls the other two:<br>1. <strong>Call CSS inside <code>&lt;head&gt;</code>:</strong> <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code><br>2. <strong>Call JavaScript inside <code>&lt;head&gt;</code> (with <code>defer</code>) or right before <code>&lt;/body&gt;</code>:</strong> <code>&lt;script src=\"script.js\" defer&gt;&lt;/script&gt;</code><br><br>Check the <strong>HTML</strong>, <strong>CSS</strong>, <strong>JS</strong>, and <strong>🔗 Full File</strong> tabs below to see the exact connection!",
                shortcut: "Without <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> inside <code>index.html</code>, the browser will NEVER know your <code>style.css</code> or <code>script.js</code> files exist!",
                interactiveCode: {
                    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Connected Website</title>
  <!-- 1. Connects style.css to this HTML page -->
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="welcome-card">
    <h2 id="greeting">HTML + CSS + JS Connected!</h2>
    <button onclick="sayHello()">Test JS Connection</button>
  </div>

  <!-- 2. Connects script.js right before </body> -->
  <script src="script.js" defer><\/script>
</body>
</html>`,
                    css: `.welcome-card {
  background: #eef2ff;
  border-left: 5px solid #4f46e5;
  padding: 20px;
  border-radius: 10px;
}
button {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}`,
                    js: `function sayHello() {
  document.getElementById("greeting").textContent = "✅ style.css & script.js are both linked!";
}`
                }
            },
            {
                heading: "Lists and Organization",
                text: "When you want to display points or steps, do not just type them in a paragraph. We use Lists!<br><br>There are two types:<br>1. <strong>Unordered List (&lt;ul&gt;)</strong>: Gives you bullet points.<br>2. <strong>Ordered List (&lt;ol&gt;)</strong>: Gives you numbers (1, 2, 3).<br>Inside both, every single item must be wrapped in a List Item tag <code>&lt;li&gt;</code>.",
                shortcut: "Slide to the Preview to see the difference between numbers and bullets.",
                interactiveCode: {
                    html: `<h3>My Web Design Shopping List</h3>
<ul>
  <li>HTML Skeleton</li>
  <li>CSS Paint</li>
</ul>

<h3>Steps to Learn</h3>
<ol>
  <li>Open Notepad</li>
  <li>Write Code</li>
  <li>Save as index.html</li>
</ol>`,
                    css: ``,
                    js: ``
                }
            },
            {
                heading: "Tables (Grids of Data)",
                text: "To display data neatly, we use Tables. <br>The <code>&lt;table&gt;</code> tag wraps everything. <br><code>&lt;tr&gt;</code> makes a Table Row (left to right). <br><code>&lt;th&gt;</code> makes a bold Table Header. <br><code>&lt;td&gt;</code> holds the actual Table Data inside the row.",
                shortcut: "Without CSS, a table has no visible lines. Look at the CSS tab to see how we added borders!",
                interactiveCode: {
                    html: `<table>
  <tr>
    <th>Student Name</th>
    <th>Course</th>
  </tr>
  <tr>
    <td>Rahul</td>
    <td>PGDCA</td>
  </tr>
  <tr>
    <td>Priya</td>
    <td>Tally</td>
  </tr>
</table>`,
                    css: `table, th, td {
  border: 1px solid black;
  border-collapse: collapse;
  padding: 10px;
  text-align: left;
}`,
                    js: ``
                }
            },
            {
                heading: "Forms and Input Elements",
                text: "Websites need to talk to users. We use Forms to create Login boxes, search bars, and message boxes. A form is like a digital envelope. Notice how changing the 'type' to password hides your text as little black dots!",
                shortcut: "Slide to the Preview to try typing in the boxes!",
                interactiveCode: {
                    html: `<h2>Student Login Box</h2>
<form>
  <label>Username:</label>
  <input type="text" placeholder="Enter your name..."><br><br>
  
  <label>Secret Password:</label>
  <input type="password" placeholder="Shhh..."><br><br>
  
  <label>Course:</label>
  <select>
    <option>Web Design</option>
    <option>Tally</option>
  </select><br><br>
  
  <button type="button">Login Now</button>
</form>`,
                    css: ``,
                    js: ``
                }
            }
        ]
    },

    // ==========================================
    // MODULE 2: PAINTING THE ROBOT (CSS)
    // ==========================================
    {
        id: "module2",
        title: "Module 2: Painting the Robot (CSS)",
        topics: [
            {
                heading: "Types of CSS (Inline, Internal, External)",
                text: "HTML alone is plain black-and-white. We connect CSS (Cascading Style Sheets) in 3 ways:<br><br>1. <strong>External CSS (Best Practice):</strong> Put CSS in a separate <code>style.css</code> file and link it inside <code>&lt;head&gt;</code> using <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>.<br>2. <strong>Internal CSS:</strong> Write CSS inside a <code>&lt;style&gt;...&lt;/style&gt;</code> tag in the page's <code>&lt;head&gt;</code>.<br>3. <strong>Inline CSS:</strong> Write directly inside one tag using <code>style=\"color: red;\"</code> (quick override, but messy for big sites).",
                shortcut: "External CSS lets you change the design of 100 web pages at once by editing just ONE style.css file! Check HTML ➔ CSS ➔ ▶ Preview below.",
                interactiveCode: {
                    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>3 Ways to Connect CSS</title>
  <!-- 1. External CSS (connects style.css from the CSS tab) -->
  <link rel="stylesheet" href="style.css">
  <!-- 2. Internal CSS -->
  <style>
    .internal-box { background: #dcfce7; color: #166534; padding: 10px; border-radius: 6px; margin: 8px 0; }
  </style>
</head>
<body>
  <div class="external-box">1. Styled by External CSS (style.css via &lt;link&gt;)</div>
  <div class="internal-box">2. Styled by Internal CSS (&lt;style&gt; in &lt;head&gt;)</div>
  <p style="color: #dc2626; font-weight: bold;">3. Styled by Inline CSS (style="..." attribute)</p>
</body>
</html>`,
                    css: `.external-box {
  background: #e0e7ff;
  color: #3730a3;
  padding: 12px;
  border-radius: 6px;
  font-weight: bold;
}`,
                    js: ``
                }
            },
            {
                heading: "Typography & Backgrounds",
                text: "You can change how words look and feel. You can change the <code>font-family</code> (Arial, Times New Roman), the <code>font-size</code>, and the <code>text-align</code>. You can also give the entire background a color or even a background image!",
                shortcut: "In CSS, we use HEX codes (like #FF0000) for exact, professional colors instead of just typing 'red'.",
                interactiveCode: {
                    html: `<div class="fancy-box">
  <h1>Excellent Typography</h1>
  <p>This text is centered, white, and using a modern sans-serif font over a dark background.</p>
</div>`,
                    css: `.fancy-box {
  background-color: #1e293b;
  color: white;
  text-align: center;
  font-family: Arial, sans-serif;
  padding: 40px;
  border-radius: 12px;
}
.fancy-box h1 {
  font-size: 32px;
  letter-spacing: 2px;
  color: #10b981;
}`,
                    js: ``
                }
            },
            {
                heading: "Colors, Borders, and Magic Buttons",
                text: "In CSS, every element is secretly a box. You can change its background, give it rounded corners (border-radius), and make the text glow! Let's transform a boring HTML button into a beautiful, professional web button.",
                shortcut: "Slide through HTML ➔ CSS ➔ Preview to see how the ':hover' effect makes the button jump!",
                interactiveCode: {
                    html: `<button class="magic-btn">Hover Over Me!</button>`,
                    css: `.magic-btn {
  background-color: #10b981;
  color: white;
  padding: 15px 30px;
  font-size: 18px;
  font-weight: bold;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: 0.3s;
}

.magic-btn:hover {
  background-color: #059669;
  box-shadow: 0px 5px 15px rgba(16, 185, 129, 0.5);
  transform: translateY(-3px);
}`,
                    js: ``
                }
            },
            {
                heading: "Drawing Shapes with CSS",
                text: "Did you know you can draw pictures using only CSS math? We don't always need images. By playing with the <code>width</code>, <code>height</code>, and <code>border-radius</code>, you can turn a square HTML <code>&lt;div&gt;</code> into a perfect circle, an oval, or even a pill shape!",
                shortcut: "If you set width and height the same, and border-radius to 50%, you get a perfect circle.",
                interactiveCode: {
                    html: `<h3>CSS Shapes</h3>
<div class="square">Square</div><br>
<div class="circle">Circle</div><br>
<div class="pill">Pill Shape</div>`,
                    css: `.square {
  width: 80px; height: 80px;
  background: #3b82f6; color: white;
  line-height: 80px; text-align: center;
}
.circle {
  width: 80px; height: 80px;
  background: #f43f5e; color: white;
  border-radius: 50%;
  line-height: 80px; text-align: center;
}
.pill {
  width: 150px; height: 50px;
  background: #eab308; color: black;
  border-radius: 25px; /* Half of the height */
  line-height: 50px; text-align: center;
}`,
                    js: ``
                }
            }
        ]
    },

    // ==========================================
    // MODULE 3: MASTER OF LAYOUTS
    // ==========================================
    {
        id: "module3",
        title: "Module 3: Layout Design (Flexbox & Grid)",
        topics: [
            {
                heading: "The Power of Flexbox",
                text: "Before Flexbox, putting two boxes side-by-side on a website was a nightmare. Flexbox makes it mathematically perfect with just 3 lines of code! It is best used for 1-Dimensional layouts (like a navigation bar or a single row of images).<br><br>By using <code>justify-content</code>, you can push boxes to the edges, center them, or space them perfectly.",
                shortcut: "Flexbox aligns items perfectly across a single row or a single column.",
                interactiveCode: {
                    html: `<div class="navbar">
  <div class="logo">MySite</div>
  <div class="links">
    <span>Home</span>
    <span>About</span>
    <span>Contact</span>
  </div>
</div>`,
                    css: `.navbar {
  display: flex;
  justify-content: space-between; /* Pushes Logo to left, Links to right */
  align-items: center; /* Centers them vertically */
  background: #1e293b; color: white;
  padding: 15px 30px; border-radius: 8px;
}
.links span { margin-left: 15px; cursor: pointer; color: #38bdf8; }`,
                    js: ``
                }
            },
            {
                heading: "CSS Grid (Building Galleries)",
                text: "While Flexbox is for rows, CSS Grid is for 2-Dimensional layouts (Rows AND Columns at the same time!). It is perfect for building photo galleries, complex dashboard layouts, or calculators. Look at how easily we can create a grid of colored cards by just telling CSS we want exactly 3 columns!",
                shortcut: "Check the CSS code to see the magic 'grid-template-columns' property!",
                interactiveCode: {
                    html: `<div class="gallery">
  <div class="card card1">Box 1</div>
  <div class="card card2">Box 2</div>
  <div class="card card3">Box 3</div>
  <div class="card card4">Box 4</div>
</div>`,
                    css: `.gallery {
  display: grid;
  grid-template-columns: auto auto auto; /* Creates exactly 3 columns! */
  gap: 15px;
}
.card {
  padding: 30px; color: white; text-align: center;
  font-weight: bold; border-radius: 10px;
}
.card1 { background: #f43f5e; }
.card2 { background: #3b82f6; }
.card3 { background: #eab308; }
.card4 { background: #10b981; }`,
                    js: ``
                }
            }
        ]
    },

    // ==========================================
    // MODULE 4: THE BRAIN (JAVASCRIPT)
    // ==========================================
    {
        id: "module4",
        title: "Module 4: JavaScript & Interactivity",
        topics: [
            {
                heading: "How to Connect JavaScript to HTML (<script> & defer)",
                text: "Just like CSS uses <code>&lt;link&gt;</code>, HTML connects JavaScript using the <strong><code>&lt;script&gt;</code></strong> tag in two main ways:<br><br>1. <strong>External JS (Professional Way):</strong> Save your JS in <code>script.js</code> and call it from <code>index.html</code> using <code>&lt;script src=\"script.js\" defer&gt;&lt;/script&gt;</code> inside <code>&lt;head&gt;</code> (or right before <code>&lt;/body&gt;</code>).<br>2. <strong>Internal JS:</strong> Write code directly between <code>&lt;script&gt;...&lt;/script&gt;</code> right before <code>&lt;/body&gt;</code>.<br><br><strong>Why <code>defer</code> matters:</strong> If you put <code>&lt;script&gt;</code> in <code>&lt;head&gt;</code> <em>without</em> <code>defer</code>, JS runs before HTML tags exist and <code>getElementById()</code> fails with <code>null</code>!",
                shortcut: "Golden Rule: Always use <code>&lt;script src=\"script.js\" defer&gt;&lt;/script&gt;</code> (or place <code>&lt;script&gt;</code> right before <code>&lt;/body&gt;</code>) so HTML loads first!",
                interactiveCode: {
                    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Linking JavaScript</title>
  <!-- External JS with 'defer' waits for HTML to load first -->
  <script src="script.js" defer><\/script>
</head>
<body>
  <h2 id="js-status">Loading...</h2>
</body>
</html>`,
                    css: `#js-status { color: #059669; font-family: sans-serif; }`,
                    js: `// Runs safely after HTML loads thanks to 'defer'!
document.getElementById("js-status").textContent = "⚡ script.js connected and running!";`
                }
            },
            {
                heading: "Variables and Data Types",
                text: "HTML and CSS just sit there. JavaScript is the brain! <br><br><strong>Variables</strong> are like labeled containers that hold information. We create changeable variables with <code>let</code> and fixed constants with <code>const</code>. A variable can hold Text (String), Numbers, or True/False (Boolean).",
                shortcut: "Modern JS updates HTML via getElementById(...).innerHTML instead of old document.write() (which can accidentally wipe the page!). Click ▶ Preview to test!",
                interactiveCode: {
                    html: `<h2>JavaScript Math:</h2>
<div id="math-output"></div>`,
                    css: `h2 { color: #333; font-family: sans-serif; margin-bottom: 8px; }
#math-output { padding: 12px; background: #eef2ff; border-radius: 8px; font-weight: 600; line-height: 1.6; }`,
                    js: `const studentName = "Priya"; // String (fixed)
let age = 22;               // Number
let isEnrolled = true;      // Boolean

let mathScore = 85;
let scienceScore = 90;
let total = mathScore + scienceScore;

document.getElementById("math-output").innerHTML =
  "Student: " + studentName + " (Age: " + age + ")<br>" +
  "Total Marks: " + total;`
                }
            },
            {
                heading: "Logic (If / Else) & Arrays",
                text: "Computers are smart because they can make decisions using <strong>If/Else</strong> statements.<br>We also use <strong>Arrays</strong>, which are special lists that hold multiple items in one single variable bucket. (e.g., a list of groceries).",
                shortcut: "In JavaScript arrays, we start counting from ZERO, not one!",
                interactiveCode: {
                    html: `<div id="result"></div>`,
                    css: `#result { padding: 20px; background: #e0e7ff; color: #3730a3; font-weight: bold; border-radius: 8px; }`,
                    js: `let marks = 75;
let message = "";

// The Brain making a decision
if (marks >= 60) {
  message = "Congratulations! You passed the exam.";
} else {
  message = "Work harder next time!";
}

// Arrays (A list of items)
let courses = ["Web Design", "Tally", "C++"];
let firstCourse = courses[0]; // Gets "Web Design"

document.getElementById("result").innerHTML = message + "<br>Your first class is: " + firstCourse;`
                }
            },
            {
                heading: "Event Handling & The DOM",
                text: "The DOM (Document Object Model) is how JavaScript reads your HTML. JavaScript can grab any HTML tag using <code>getElementById</code> and change it LIVE on the screen without reloading the page! <br><br>Let's use an 'Event' (clicking a button) to trigger a 'Function' that changes the DOM.",
                shortcut: "Slide to Preview, and click the button to see JavaScript manipulate the HTML live!",
                interactiveCode: {
                    html: `<div id="status-box" class="box">System is Waiting...</div>
<br>
<button onclick="activateSystem()" class="btn">Activate System</button>`,
                    css: `.box {
  padding: 20px; background: #334155; color: white;
  font-family: monospace; font-size: 18px;
  text-align: center; border-radius: 8px;
}
.btn {
  background: #3b82f6; color: white; border: none; 
  padding: 10px 20px; border-radius: 5px; cursor: pointer;
}`,
                    js: `// This is the JavaScript Function!
function activateSystem() {
  // 1. Grab the HTML box by its ID
  let box = document.getElementById('status-box');
  
  // 2. Change the text inside the box
  box.innerText = "System Activated! Access Granted.";
  
  // 3. Change the CSS color of the box
  box.style.background = "#10b981";
}`
                }
            }
        ]
    },

    // ==========================================
    // MODULE 5: FUN ACTIVITY
    // ==========================================
    {
        id: "module5",
        title: "Module 5: Fun Animations!",
        topics: [
            {
                heading: "The Bouncing Ping-Pong Ball",
                text: "Let's combine everything we have learned! <br><br>1. We will use HTML to create a ball and a button.<br>2. We will use CSS to make the ball round, red, and add a smooth 'transition'.<br>3. We will use JavaScript to make the ball jump up into the air when the button is clicked! This is how basic video games are made on the web.",
                shortcut: "Slide to the Preview and click 'Bounce!' to play with the code.",
                interactiveCode: {
                    html: `<div id="game-area">
  <div id="ball"></div>
</div>
<br>
<button onclick="bounce()" class="btn">Bounce!</button>`,
                    css: `#game-area {
  height: 150px;
  border-bottom: 4px solid #0f172a;
  position: relative;
  overflow: hidden;
}
#ball {
  width: 40px; height: 40px;
  background-color: #ef4444;
  border-radius: 50%;
  position: absolute;
  bottom: 0; left: 50%;
  transform: translateX(-50%);
  /* The magic animation line */
  transition: bottom 0.4s ease-out; 
}
.btn {
  padding: 10px 20px; background: #0f172a; 
  color: white; cursor: pointer; border-radius: 5px; font-weight: bold;
}`,
                    js: `function bounce() {
  let ball = document.getElementById('ball');
  
  // Shoot the ball up to 100px
  ball.style.bottom = "100px";
  
  // Wait half a second, then bring it back down
  setTimeout(function() {
    ball.style.bottom = "0px";
  }, 400);
}`
                }
            }
        ]
    },

    // ==========================================
    // MODULE 6: GOING LIVE TO THE WORLD
    // ==========================================
    {
        id: "module6",
        title: "Module 6: Responsive Hosting",
        topics: [
            {
                heading: "Responsive Design (Viewport + Media Queries)",
                text: "A website needs TWO things to be truly mobile-friendly:<br><br>1. <strong>Viewport Meta Tag inside HTML <code>&lt;head&gt;</code>:</strong> <code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;</code> (tells phones to match screen width instead of shrinking the desktop page).<br>2. <strong>CSS Media Queries (<code>@media</code>):</strong> Automatically switches a side-by-side desktop row into a stacked mobile column on narrow screens!",
                shortcut: "Click HTML ➔ CSS ➔ 🔗 Full File ➔ ▶ Preview to see how the viewport tag and @media query work together!",
                interactiveCode: {
                    html: `<div class="responsive-row">
  <div class="r-box">Box 1 (Left on PC)</div>
  <div class="r-box">Box 2 (Right on PC)</div>
</div>`,
                    css: `.responsive-row {
  display: flex;
  gap: 12px;
}
.r-box {
  flex: 1;
  padding: 20px;
  background: #4f46e5;
  color: white;
  font-weight: bold;
  text-align: center;
  border-radius: 8px;
}
/* Stacks vertically on small screens (<= 480px) */
@media (max-width: 480px) {
  .responsive-row { flex-direction: column; }
  .r-box { background: #10b981; }
}`,
                    js: ``
                }
            },
            {
                heading: "Hosting Your Website for Free (Netlify)",
                text: "Right now, your beautiful website only lives on your local 'C: Drive'. Nobody else in the world can see it. You need a <strong>Server</strong>.<br><br><strong>Netlify Drop</strong> is an incredible, free web server tool. You literally open their website, drag the folder containing your <code>index.html</code>, <code>style.css</code>, and <code>script.js</code> files, and drop it on the screen.<br><br>Within 10 seconds, Netlify will generate a live, global web link that you can share with your friends and family on WhatsApp!",
                shortcut: "Congratulations! You have officially coded, styled, animated, and deployed a live website to the internet."
            }
        ]
    },

    // ==========================================
    // MODULE 7: DEEP MODE (HTML, CSS & JS COURSE)
    // ==========================================
    {
        id: "module7",
        title: "Module 7: Deep Mode",
        topics: [
            {
                heading: "Interactive Web Design Course (HTML5 • CSS3 • JavaScript)",
                text: "Master HTML5, CSS3, and JavaScript step by step with live editable code sandboxes, instant previews, console output, and interactive quizzes.",
                shortcut: "Open Deep Mode to practice 72 hands-on HTML, CSS, and JavaScript lessons."
            }
        ]
    }
];

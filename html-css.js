const questions = [
  {
    category: "basics",
    question: "How will you start an ordered list from 10?",
    answer:
      "Use the 'start' attribute in the <ol> tag:<div class='code-example'>&lt;ol start=\"10\"&gt;<br>&nbsp;&nbsp;&lt;li&gt;Item 10&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;Item 11&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;Item 12&lt;/li&gt;<br>&lt;/ol&gt;</div>",
  },
  {
    category: "forms",
    question: "What input type will you use to upload an image?",
    answer:
      'Use input type=\'file\' with accept attribute:<div class=\'code-example\'>&lt;input type="file" accept="image/*"&gt;</div>You can also specify specific image formats:<div class=\'code-example\'>&lt;input type="file" accept=".jpg,.jpeg,.png,.gif"&gt;</div>',
  },
  {
    category: "html5",
    question: "Name any 5 HTML5 tags",
    answer:
      "Here are 5 important HTML5 tags:<br>1. <strong>&lt;section&gt;</strong> - Defines a section in a document<br>2. <strong>&lt;article&gt;</strong> - Defines independent, self-contained content<br>3. <strong>&lt;header&gt;</strong> - Defines a header for a document or section<br>4. <strong>&lt;footer&gt;</strong> - Defines a footer for a document or section<br>5. <strong>&lt;nav&gt;</strong> - Defines navigation links",
  },
  {
    category: "advanced",
    question: "What is DNS and when does it come into picture?",
    answer:
      "DNS (Domain Name System) is like the phonebook of the internet. It translates domain names (like www.example.com) into IP addresses (like 192.168.1.1) that computers can understand. DNS comes into picture when:<br>• You type a URL in your browser<br>• The browser needs to find the server's IP address<br>• Before establishing any connection to a web server",
  },
  {
    category: "basics",
    question: "What is Markup?",
    answer:
      "Markup is a system of annotating text to indicate its structure, formatting, and presentation. In HTML, markup consists of tags that define elements. For example:<div class='code-example'>&lt;p&gt;This is a paragraph&lt;/p&gt;<br>&lt;h1&gt;This is a heading&lt;/h1&gt;</div>The tags (&lt;p&gt;, &lt;h1&gt;) are the markup that tells the browser how to display the content.",
  },
  {
    category: "advanced",
    question: "How will you open another window using anchor tag?",
    answer:
      "Use the 'target' attribute with value '_blank':<div class='code-example'>&lt;a href=\"https://example.com\" target=\"_blank\"&gt;Open in new window&lt;/a&gt;</div>For better security, also add rel='noopener':<div class='code-example'>&lt;a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\"&gt;Secure link&lt;/a&gt;</div>",
  },
  {
    category: "advanced",
    question: "What does viewport meta tag do?",
    answer:
      'The viewport meta tag controls how a webpage is displayed on mobile devices:<div class=\'code-example\'>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</div>It tells the browser:<br>• width=device-width: Use the screen width of the device<br>• initial-scale=1.0: Set initial zoom level to 100%<br>This ensures responsive design works correctly on mobile devices.',
  },
  {
    category: "basics",
    question: "What are Attributes in HTML?",
    answer:
      'Attributes provide additional information about HTML elements. They are written inside the opening tag:<div class=\'code-example\'>&lt;img src="image.jpg" alt="Description" width="300"&gt;<br>&lt;a href="https://example.com" target="_blank"&gt;Link&lt;/a&gt;</div>Common attributes include:<br>• id - unique identifier<br>• class - CSS class name<br>• src - source for images/scripts<br>• href - link destination<br>• alt - alternative text',
  },
  {
    category: "advanced",
    question: "What is an IP address?",
    answer:
      "An IP (Internet Protocol) address is a unique numerical identifier assigned to every device connected to the internet. It consists of four numbers separated by dots (IPv4) or eight groups of hexadecimal digits (IPv6).<br><br>Examples:<br>• IPv4: 192.168.1.1<br>• IPv6: 2001:0db8:85a3:0000:0000:8a2e:0370:7334<br><br>IP addresses allow devices to find and communicate with each other over the internet.",
  },
  {
    category: "advanced",
    question: "What is localhost?",
    answer:
      "Localhost refers to the local computer you're currently working on. It's commonly accessed via:<br>• IP address: 127.0.0.1<br>• Hostname: localhost<br><br>It's used for:<br>• Testing web applications locally<br>• Development purposes<br>• Accessing local servers<br>• Network troubleshooting",
  },
  {
    category: "html5",
    question: "HTML5 vs HTML4 - Key Differences",
    answer:
      "Major differences between HTML5 and HTML4:<br><br><strong>HTML5 Features:</strong><br>• New semantic tags (&lt;header&gt;, &lt;nav&gt;, &lt;section&gt;)<br>• Built-in audio/video support<br>• Canvas for graphics<br>• Local storage capabilities<br>• Form validation<br>• Geolocation API<br><br><strong>HTML4:</strong><br>• Required DOCTYPE declaration<br>• Limited multimedia support<br>• No semantic elements<br>• No offline storage",
  },
  {
    category: "tags",
    question: "What are semantic tags?",
    answer:
      "Semantic tags clearly describe their meaning to both browser and developer. They provide structure and meaning to content:<br><br><strong>Examples:</strong><br>• &lt;header&gt; - Page or section header<br>• &lt;nav&gt; - Navigation links<br>• &lt;main&gt; - Main content<br>• &lt;article&gt; - Independent content<br>• &lt;section&gt; - Content sections<br>• &lt;aside&gt; - Sidebar content<br>• &lt;footer&gt; - Page or section footer<br><br>Benefits: Better SEO, accessibility, and code maintainability.",
  },
  {
    category: "tags",
    question: "Difference between div and span",
    answer:
      "<strong>div (block-level element):</strong><br>• Takes full width available<br>• Starts on a new line<br>• Can contain other block and inline elements<br>• Used for layout structure<br><br><strong>span (inline element):</strong><br>• Takes only necessary width<br>• Doesn't start on new line<br>• Can only contain inline elements<br>• Used for styling small portions of text<br><br>Example:<div class='code-example'>&lt;div&gt;Block element&lt;/div&gt;<br>&lt;span&gt;Inline element&lt;/span&gt;</div>",
  },
  {
    category: "basics",
    question: "Difference between class and IDs",
    answer:
      '<strong>Class:</strong><br>• Can be used multiple times<br>• Selected with . (dot) in CSS<br>• Lower specificity<br>• Used for styling groups of elements<br><br><strong>ID:</strong><br>• Should be unique on a page<br>• Selected with # (hash) in CSS<br>• Higher specificity<br>• Used for unique elements<br><br>Example:<div class=\'code-example\'>&lt;div class="highlight"&gt;Class example&lt;/div&gt;<br>&lt;div id="unique"&gt;ID example&lt;/div&gt;</div>',
  },
  {
    category: "tags",
    question: "What are self-closing tags?",
    answer:
      'Self-closing tags don\'t require a closing tag because they don\'t contain content:<br><br><strong>Common self-closing tags:</strong><br>• &lt;img&gt; - Images<br>• &lt;br&gt; - Line breaks<br>• &lt;hr&gt; - Horizontal rules<br>• &lt;input&gt; - Form inputs<br>• &lt;meta&gt; - Metadata<br>• &lt;link&gt; - External resources<br><br>Example:<div class=\'code-example\'>&lt;img src="image.jpg" alt="Description"&gt;<br>&lt;br&gt;<br>&lt;input type="text" name="username"&gt;</div>',
  },
  {
    category: "tags",
    question:
      "How many types of headings are there? How to decide which to use where?",
    answer:
      "HTML has 6 heading levels (h1 to h6):<br><br><strong>Usage Guidelines:</strong><br>• &lt;h1&gt; - Main page title (only one per page)<br>• &lt;h2&gt; - Major section headings<br>• &lt;h3&gt; - Subsection headings<br>• &lt;h4&gt;-&lt;h6&gt; - Further subdivisions<br><br>Example:<div class='code-example'>&lt;h1&gt;Main Title&lt;/h1&gt;<br>&lt;h2&gt;Chapter Title&lt;/h2&gt;<br>&lt;h3&gt;Section Title&lt;/h3&gt;</div>Follow hierarchical order for better SEO and accessibility.",
  },
  {
    category: "basics",
    question: "Difference between block and inline elements",
    answer:
      "<strong>Block Elements:</strong><br>• Take full width available<br>• Start on new line<br>• Can set width, height, margins<br>• Examples: div, p, h1-h6, ul, li<br><br><strong>Inline Elements:</strong><br>• Take only necessary width<br>• Don't start on new line<br>• Can't set width, height<br>• Examples: span, a, strong, em<br><br><strong>Inline-block:</strong><br>• Combines both behaviors<br>• Flows inline but allows width/height",
  },
  {
    category: "tags",
    question: "Difference between em and strong",
    answer:
      "<strong>&lt;em&gt; (emphasis):</strong><br>• Semantic meaning: stressed emphasis<br>• Default styling: italic<br>• Screen readers change intonation<br><br><strong>&lt;strong&gt; (importance):</strong><br>• Semantic meaning: strong importance<br>• Default styling: bold<br>• Screen readers speak more forcefully<br><br>Example:<div class='code-example'>&lt;p&gt;I &lt;em&gt;really&lt;/em&gt; think this is &lt;strong&gt;important&lt;/strong&gt;.&lt;/p&gt;</div>Use these instead of &lt;i&gt; and &lt;b&gt; for better semantics.",
  },
  {
    category: "tags",
    question: "Write code to create an ordered list with roman numbers",
    answer:
      "Use the 'type' attribute with value 'I' for uppercase or 'i' for lowercase roman numerals:<div class='code-example'>&lt;ol type=\"I\"&gt;<br>&nbsp;&nbsp;&lt;li&gt;First item&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;Second item&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;Third item&lt;/li&gt;<br>&lt;/ol&gt;</div>This will display as I, II, III. Use type='i' for i, ii, iii.",
  },
  {
    category: "tags",
    question: "Write code to create an unordered list with circle",
    answer:
      "Use the 'type' attribute or CSS to style bullet points:<div class='code-example'>&lt;ul style=\"list-style-type: circle;\"&gt;<br>&nbsp;&nbsp;&lt;li&gt;First item&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;Second item&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;Third item&lt;/li&gt;<br>&lt;/ul&gt;</div>Alternative CSS method:<div class='code-example'>ul { list-style-type: circle; }</div>",
  },
  {
    category: "tags",
    question: "Write code to create a link to https://www.prepbytes.com",
    answer:
      'Use the anchor (&lt;a&gt;) tag with href attribute:<div class=\'code-example\'>&lt;a href="https://www.prepbytes.com"&gt;Visit PrepBytes&lt;/a&gt;</div>For opening in new window:<div class=\'code-example\'>&lt;a href="https://www.prepbytes.com" target="_blank"&gt;Visit PrepBytes&lt;/a&gt;</div>',
  },
  {
    category: "tags",
    question: "Write a code to insert an image",
    answer:
      'Use the &lt;img&gt; tag with src and alt attributes:<div class=\'code-example\'>&lt;img src="image.jpg" alt="Description of image"&gt;</div>With additional attributes:<div class=\'code-example\'>&lt;img src="image.jpg" alt="Description" width="300" height="200"&gt;</div>The \'alt\' attribute is important for accessibility.',
  },
  {
    category: "tags",
    question:
      "Write HTML code to create a 2×2 table with name and salary columns",
    answer:
      "Here's a complete table structure:<div class='code-example'>&lt;table border=\"1\"&gt;<br>&nbsp;&nbsp;&lt;thead&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;th&gt;Name&lt;/th&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;th&gt;Salary&lt;/th&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;/thead&gt;<br>&nbsp;&nbsp;&lt;tbody&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;John Doe&lt;/td&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;$50,000&lt;/td&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;Jane Smith&lt;/td&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;$55,000&lt;/td&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;/tbody&gt;<br>&lt;/table&gt;</div>",
  },
  {
    category: "forms",
    question: "Create a form with input fields: name, age, email, and contact",
    answer:
      'Here\'s a complete form structure:<div class=\'code-example\'>&lt;form action="/submit" method="POST"&gt;<br>&nbsp;&nbsp;&lt;label for="name"&gt;Name:&lt;/label&gt;<br>&nbsp;&nbsp;&lt;input type="text" id="name" name="name" required&gt;&lt;br&gt;&lt;br&gt;<br><br>&nbsp;&nbsp;&lt;label for="age"&gt;Age:&lt;/label&gt;<br>&nbsp;&nbsp;&lt;input type="number" id="age" name="age" min="1" max="120"&gt;&lt;br&gt;&lt;br&gt;<br><br>&nbsp;&nbsp;&lt;label for="email"&gt;Email:&lt;/label&gt;<br>&nbsp;&nbsp;&lt;input type="email" id="email" name="email" required&gt;&lt;br&gt;&lt;br&gt;<br><br>&nbsp;&nbsp;&lt;label for="contact"&gt;Contact:&lt;/label&gt;<br>&nbsp;&nbsp;&lt;input type="tel" id="contact" name="contact"&gt;&lt;br&gt;&lt;br&gt;<br><br>&nbsp;&nbsp;&lt;input type="submit" value="Submit"&gt;<br>&lt;/form&gt;</div>',
  },
  {
    category: "tags",
    question: "Create a table and explain colspan",
    answer:
      'Colspan allows a cell to span multiple columns:<div class=\'code-example\'>&lt;table border="1"&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;th colspan="2"&gt;Employee Details&lt;/th&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;Name&lt;/td&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;John Doe&lt;/td&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;Position&lt;/td&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;Developer&lt;/td&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&lt;/table&gt;</div>The first cell spans across 2 columns. Similarly, rowspan spans multiple rows.',
  },
  {
    category: "forms",
    question: "Create radio buttons and checkboxes, explain the difference",
    answer:
      '<strong>Radio Buttons (single selection):</strong><div class=\'code-example\'>&lt;input type="radio" id="mern" name="course" value="mern"&gt;<br>&lt;label for="mern"&gt;MERN&lt;/label&gt;&lt;br&gt;<br>&lt;input type="radio" id="mean" name="course" value="mean"&gt;<br>&lt;label for="mean"&gt;MEAN&lt;/label&gt;</div><br><strong>Checkboxes (multiple selection):</strong><div class=\'code-example\'>&lt;input type="checkbox" id="html" name="tech" value="html"&gt;<br>&lt;label for="html"&gt;HTML&lt;/label&gt;&lt;br&gt;<br>&lt;input type="checkbox" id="css" name="tech" value="css"&gt;<br>&lt;label for="css"&gt;CSS&lt;/label&gt;</div><br><strong>Difference:</strong> Radio buttons allow only one selection per group, checkboxes allow multiple selections.',
  },
  {
    category: "html5",
    question: "What is the canvas element in HTML5?",
    answer:
      "The &lt;canvas&gt; element is used to draw graphics via JavaScript. It provides a drawing surface for creating dynamic, interactive graphics:<div class='code-example'>&lt;canvas id=\"myCanvas\" width=\"200\" height=\"100\"&gt;&lt;/canvas&gt;<br><br>&lt;script&gt;<br>var canvas = document.getElementById('myCanvas');<br>var ctx = canvas.getContext('2d');<br>ctx.fillStyle = 'red';<br>ctx.fillRect(10, 10, 50, 50);<br>&lt;/script&gt;</div>Uses: games, data visualization, image editing, animations.",
  },
  {
    category: "html5",
    question: "What is SVG?",
    answer:
      'SVG (Scalable Vector Graphics) is an XML-based vector image format. Unlike canvas, SVG graphics are scalable without quality loss:<div class=\'code-example\'>&lt;svg width="100" height="100"&gt;<br>&nbsp;&nbsp;&lt;circle cx="50" cy="50" r="40" fill="red" /&gt;<br>&nbsp;&nbsp;&lt;text x="50" y="50" text-anchor="middle"&gt;Hi&lt;/text&gt;<br>&lt;/svg&gt;</div><strong>Canvas vs SVG:</strong><br>• Canvas: Pixel-based, JavaScript required<br>• SVG: Vector-based, HTML/CSS styleable',
  },
  {
    category: "html5",
    question: "What are the different new form element types in HTML5?",
    answer:
      'HTML5 introduced many new input types:<br><br>• email - Email validation<br>• url - URL validation<br>• number - Numeric input<br>• range - Slider control<br>• date - Date picker<br>• time - Time picker<br>• color - Color picker<br>• search - Search box<br>• tel - Telephone input<br><br>Example:<div class=\'code-example\'>&lt;input type="email" placeholder="Enter email"&gt;<br>&lt;input type="date"&gt;<br>&lt;input type="range" min="1" max="100"&gt;</div>',
  },
  {
    category: "html5",
    question: "What is the use of the required attribute in HTML5?",
    answer:
      'The \'required\' attribute makes form fields mandatory. The form won\'t submit until required fields are filled:<div class=\'code-example\'>&lt;input type="text" name="username" required&gt;<br>&lt;input type="email" name="email" required&gt;<br>&lt;textarea name="message" required&gt;&lt;/textarea&gt;</div>Benefits:<br>• Client-side validation<br>• Better user experience<br>• Automatic error messages<br>• No JavaScript needed',
  },
  {
    category: "basics",
    question: "Is HTML case-sensitive?",
    answer:
      "No, HTML is NOT case-sensitive. However, it's best practice to use lowercase:<div class='code-example'>// These are all valid:<br>&lt;HTML&gt;&lt;/HTML&gt;<br>&lt;html&gt;&lt;/html&gt;<br>&lt;Html&gt;&lt;/Html&gt;<br><br>// Recommended:<br>&lt;html&gt;&lt;/html&gt;</div>XHTML is case-sensitive and requires lowercase tags.",
  },
  {
    category: "basics",
    question: "When are comments used in HTML?",
    answer:
      "HTML comments are used to add notes in code that won't display on the webpage:<div class='code-example'>&lt;!-- This is a comment --&gt;<br>&lt;p&gt;This paragraph will show&lt;/p&gt;<br>&lt;!-- This comment won't show --&gt;</div>Uses:<br>• Code documentation<br>• Temporarily hiding code<br>• Team communication<br>• Debugging assistance",
  },
  {
    category: "forms",
    question: "What do you mean by 'for' attribute in label tag?",
    answer:
      'The \'for\' attribute associates a label with a form control, improving accessibility:<div class=\'code-example\'>&lt;label for="username"&gt;Username:&lt;/label&gt;<br>&lt;input type="text" id="username" name="username"&gt;</div>Benefits:<br>• Clicking label focuses the input<br>• Better screen reader support<br>• Improved user experience<br>• Required for accessibility compliance',
  },
  {
    category: "basics",
    question: "What do you mean by MARKUP language and hypertext in HTML?",
    answer:
      "<strong>Markup Language:</strong><br>A system of annotating text to describe its structure and presentation using tags.<br><br><strong>Hypertext:</strong><br>Text that contains links to other texts, creating a web of interconnected documents.<br><br><strong>HTML (HyperText Markup Language):</strong><br>Combines both concepts - uses markup tags to structure content and hyperlinks to connect documents.",
  },
  {
    category: "css",
    question: "How are active links different from normal links?",
    answer:
      "Link states in CSS:<br><br>• <strong>:link</strong> - Unvisited link (normal)<br>• <strong>:visited</strong> - Previously visited link<br>• <strong>:hover</strong> - Link being hovered<br>• <strong>:active</strong> - Link being clicked<br><br>Example:<div class='code-example'>a:link { color: blue; }<br>a:visited { color: purple; }<br>a:hover { color: red; }<br>a:active { color: orange; }</div>Active links are styled during the brief moment they're being clicked.",
  },
  {
    category: "tags",
    question: "What are the limits of the text field size?",
    answer:
      'Text field size limits:<br><br><strong>Visual size (characters displayed):</strong><div class=\'code-example\'>&lt;input type="text" size="20"&gt;</div><br><strong>Maximum length (characters allowed):</strong><div class=\'code-example\'>&lt;input type="text" maxlength="50"&gt;</div><br><strong>For textarea:</strong><div class=\'code-example\'>&lt;textarea rows="4" cols="50" maxlength="200"&gt;&lt;/textarea&gt;</div>Browser limits vary, but typically support very large values (thousands of characters).',
  },
  {
    category: "tags",
    question: "What is Cell Spacing and Cell Padding?",
    answer:
      "<strong>Cell Spacing:</strong> Space between table cells<div class='code-example'>&lt;table cellspacing=\"10\"&gt;</div><br><strong>Cell Padding:</strong> Space between cell border and content<div class='code-example'>&lt;table cellpadding=\"10\"&gt;</div><br><strong>Modern CSS approach:</strong><div class='code-example'>table { border-spacing: 10px; }<br>td { padding: 10px; }</div>CSS is preferred over HTML attributes for styling.",
  },
  {
    category: "advanced",
    question: "What is the difference between HTML and XHTML?",
    answer:
      "<strong>HTML:</strong><br>• Case-insensitive<br>• Allows unclosed tags<br>• More forgiving syntax<br>• SGML-based<br><br><strong>XHTML:</strong><br>• Case-sensitive (lowercase required)<br>• All tags must be closed<br>• Stricter syntax rules<br>• XML-based<br>• Self-closing tags need /><br><br>Example:<div class='code-example'>// HTML (allowed):<br>&lt;BR&gt;<br>&lt;p&gt;Text<br><br>// XHTML (required):<br>&lt;br /&gt;<br>&lt;p&gt;Text&lt;/p&gt;</div>",
  },
  {
    category: "css",
    question: "How many types of CSS can be included in HTML?",
    answer:
      "There are 3 ways to include CSS in HTML:<br><br><strong>1. Inline CSS:</strong><div class='code-example'>&lt;p style=\"color: red; font-size: 16px;\"&gt;Text&lt;/p&gt;</div><br><strong>2. Internal CSS:</strong><div class='code-example'>&lt;style&gt;<br>p { color: blue; }<br>&lt;/style&gt;</div><br><strong>3. External CSS:</strong><div class='code-example'>&lt;link rel=\"stylesheet\" href=\"styles.css\"&gt;</div>Priority: Inline > Internal > External (though specificity also matters)",
  },
  {
    category: "tags",
    question: "What are logical and physical tags in HTML?",
    answer:
      "<strong>Physical Tags (appearance-based):</strong><br>• &lt;b&gt; - Bold<br>• &lt;i&gt; - Italic<br>• &lt;u&gt; - Underline<br>• &lt;big&gt; - Bigger text<br>• &lt;small&gt; - Smaller text<br><br><strong>Logical Tags (meaning-based):</strong><br>• &lt;strong&gt; - Important (usually bold)<br>• &lt;em&gt; - Emphasis (usually italic)<br>• &lt;cite&gt; - Citation<br>• &lt;code&gt; - Code snippet<br><br>Logical tags are preferred for better semantics and accessibility.",
  },
  {
    category: "advanced",
    question: "How can you apply JavaScript to a web page?",
    answer:
      "JavaScript can be added in 3 ways:<br><br><strong>1. Inline JavaScript:</strong><div class='code-example'>&lt;button onclick=\"alert('Hello!')\"&gt;Click me&lt;/button&gt;</div><br><strong>2. Internal JavaScript:</strong><div class='code-example'>&lt;script&gt;<br>function myFunction() {<br>&nbsp;&nbsp;alert('Hello!');<br>}<br>&lt;/script&gt;</div><br><strong>3. External JavaScript:</strong><div class='code-example'>&lt;script src=\"script.js\"&gt;&lt;/script&gt;</div>Best practice: Use external files for maintainability.",
  },
  {
    category: "html5",
    question: "What is the use of figure tag in HTML5?",
    answer:
      'The &lt;figure&gt; tag represents self-contained content like images, diagrams, or code listings:<div class=\'code-example\'>&lt;figure&gt;<br>&nbsp;&nbsp;&lt;img src="chart.jpg" alt="Sales Chart"&gt;<br>&nbsp;&nbsp;&lt;figcaption&gt;Q1 Sales Report&lt;/figcaption&gt;<br>&lt;/figure&gt;</div>Benefits:<br>• Semantic grouping of content<br>• Better accessibility<br>• Can be moved without affecting main flow<br>• Works with figcaption for descriptions',
  },
  {
    category: "html5",
    question: "What is the use of figcaption tag in HTML5?",
    answer:
      'The &lt;figcaption&gt; tag provides a caption for &lt;figure&gt; elements:<div class=\'code-example\'>&lt;figure&gt;<br>&nbsp;&nbsp;&lt;img src="photo.jpg" alt="Sunset"&gt;<br>&nbsp;&nbsp;&lt;figcaption&gt;Beautiful sunset at the beach&lt;/figcaption&gt;<br>&lt;/figure&gt;</div>Features:<br>• Must be first or last child of &lt;figure&gt;<br>• Provides accessible description<br>• Can contain HTML elements<br>• Improves SEO and screen reader experience',
  },
  {
    category: "forms",
    question: "What is button tag?",
    answer:
      'The &lt;button&gt; tag creates clickable buttons with more flexibility than &lt;input&gt;:<div class=\'code-example\'>&lt;button type="submit"&gt;Submit Form&lt;/button&gt;<br>&lt;button type="button" onclick="myFunction()"&gt;Click Me&lt;/button&gt;<br>&lt;button type="reset"&gt;Reset Form&lt;/button&gt;</div>Advantages over &lt;input type=\'button\'&gt;:<br>• Can contain HTML content<br>• Better styling options<br>• More semantic<br>• Can include images and icons',
  },
  {
    category: "html5",
    question: "What is the use of details and summary tags?",
    answer:
      "These tags create collapsible content sections:<div class='code-example'>&lt;details&gt;<br>&nbsp;&nbsp;&lt;summary&gt;Click to expand&lt;/summary&gt;<br>&nbsp;&nbsp;&lt;p&gt;This content is hidden by default&lt;/p&gt;<br>&nbsp;&nbsp;&lt;p&gt;Click the summary to show/hide&lt;/p&gt;<br>&lt;/details&gt;</div>Features:<br>• Native browser functionality<br>• No JavaScript required<br>• Keyboard accessible<br>• Great for FAQs and help sections<br>• Use 'open' attribute to start expanded",
  },
  {
    category: "html5",
    question: "What is datalist tag?",
    answer:
      'The &lt;datalist&gt; tag provides autocomplete options for input elements:<div class=\'code-example\'>&lt;input list="browsers" name="browser"&gt;<br>&lt;datalist id="browsers"&gt;<br>&nbsp;&nbsp;&lt;option value="Chrome"&gt;<br>&nbsp;&nbsp;&lt;option value="Firefox"&gt;<br>&nbsp;&nbsp;&lt;option value="Safari"&gt;<br>&nbsp;&nbsp;&lt;option value="Edge"&gt;<br>&lt;/datalist&gt;</div>Benefits:<br>• Enhanced user experience<br>• Reduces typing errors<br>• Still allows custom input<br>• Native browser support',
  },
  {
    category: "advanced",
    question: "What is an image map?",
    answer:
      'Image maps allow you to create clickable areas within an image:<div class=\'code-example\'>&lt;img src="map.jpg" alt="World Map" usemap="#worldmap"&gt;<br><br>&lt;map name="worldmap"&gt;<br>&nbsp;&nbsp;&lt;area shape="rect" coords="0,0,100,100" href="usa.html" alt="USA"&gt;<br>&nbsp;&nbsp;&lt;area shape="circle" coords="200,200,50" href="europe.html" alt="Europe"&gt;<br>&lt;/map&gt;</div>Shapes available:<br>• rect - Rectangle<br>• circle - Circle<br>• poly - Polygon<br>• default - Entire image',
  },
  {
    category: "advanced",
    question: "How to insert a copyright symbol on a browser page?",
    answer:
      "Multiple ways to add copyright symbol (©):<br><br><strong>HTML Entity Name:</strong><div class='code-example'>&amp;copy;</div><br><strong>HTML Entity Number:</strong><div class='code-example'>&amp;#169;</div><br><strong>Direct Unicode:</strong><div class='code-example'>©</div><br><strong>CSS Content:</strong><div class='code-example'>.copyright::before { content: '©'; }</div>All methods display: ©",
  },
  {
    category: "advanced",
    question: "What is the use of Iframe tag and how to create it?",
    answer:
      'The &lt;iframe&gt; tag embeds another HTML page within the current page:<div class=\'code-example\'>&lt;iframe src="https://www.example.com" <br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;width="600" <br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;height="400"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;frameborder="0"&gt;<br>&lt;/iframe&gt;</div><br><strong>Important attributes:</strong><br>• src - URL to embed<br>• width, height - Dimensions<br>• frameborder - Border display<br>• allowfullscreen - Full screen capability<br>• sandbox - Security restrictions',
  },
  {
    category: "advanced",
    question: "What is a marquee?",
    answer:
      "The &lt;marquee&gt; tag creates scrolling text (deprecated in HTML5):<div class='code-example'>&lt;marquee direction=\"left\" behavior=\"scroll\"&gt;<br>&nbsp;&nbsp;This text will scroll<br>&lt;/marquee&gt;</div><br><strong>Modern CSS alternative:</strong><div class='code-example'>@keyframes scroll {<br>&nbsp;&nbsp;0% { transform: translateX(100%); }<br>&nbsp;&nbsp;100% { transform: translateX(-100%); }<br>}<br>.scroll-text {<br>&nbsp;&nbsp;animation: scroll 10s linear infinite;<br>}</div>CSS animations are preferred over marquee.",
  },
  {
    category: "css",
    question: "How to make a picture the background image of a web page?",
    answer:
      "Use CSS background-image property:<div class='code-example'>body {<br>&nbsp;&nbsp;background-image: url('background.jpg');<br>&nbsp;&nbsp;background-repeat: no-repeat;<br>&nbsp;&nbsp;background-size: cover;<br>&nbsp;&nbsp;background-position: center;<br>}</div><br><strong>Or shorthand:</strong><div class='code-example'>body {<br>&nbsp;&nbsp;background: url('bg.jpg') no-repeat center cover;<br>}</div><br>Options: repeat, no-repeat, cover, contain, fixed, scroll",
  },
  {
    category: "tags",
    question: "What are empty elements?",
    answer:
      "Empty elements (void elements) don't have closing tags and don't contain content:<br><br><strong>Common empty elements:</strong><br>• &lt;br&gt; - Line break<br>• &lt;hr&gt; - Horizontal rule<br>• &lt;img&gt; - Image<br>• &lt;input&gt; - Form input<br>• &lt;meta&gt; - Metadata<br>• &lt;link&gt; - External resource<br>• &lt;area&gt; - Image map area<br>• &lt;base&gt; - Base URL<br><br>In XHTML, they must be self-closed: &lt;br /&gt;",
  },
  {
    category: "tags",
    question: "What are the entities in HTML?",
    answer:
      "HTML entities represent special characters that can't be typed directly:<br><br><strong>Common entities:</strong><br>• &amp;lt; displays &lt;<br>• &amp;gt; displays &gt;<br>• &amp;amp; displays &amp;<br>• &amp;quot; displays \"<br>• &amp;copy; displays ©<br>• &amp;nbsp; displays non-breaking space<br>• &amp;#169; displays © (numeric)<br><br>Format: &amp;entityname; or &amp;#number;",
  },
  {
    category: "advanced",
    question: "Why is a URL encoded in HTML?",
    answer:
      "URL encoding converts special characters to percent-encoded format for safe transmission:<br><br><strong>Reasons:</strong><br>• Some characters have special meaning in URLs<br>• Ensures proper data transmission<br>• Handles international characters<br>• Prevents parsing errors<br><br><strong>Examples:</strong><br>• Space becomes %20<br>• & becomes %26<br>• # becomes %23<br>• ? becomes %3F<br><br>JavaScript: encodeURIComponent() function",
  },
  {
    category: "html5",
    question: "What type of video formats are supported by HTML5?",
    answer:
      'HTML5 video tag supports multiple formats:<div class=\'code-example\'>&lt;video controls&gt;<br>&nbsp;&nbsp;&lt;source src="movie.mp4" type="video/mp4"&gt;<br>&nbsp;&nbsp;&lt;source src="movie.webm" type="video/webm"&gt;<br>&nbsp;&nbsp;&lt;source src="movie.ogg" type="video/ogg"&gt;<br>&nbsp;&nbsp;Your browser doesn\'t support video.<br>&lt;/video&gt;</div><br><strong>Supported formats:</strong><br>• MP4 (H.264) - Widely supported<br>• WebM (VP8/VP9) - Open source<br>• Ogg (Theora) - Open source<br><br>Use multiple sources for cross-browser compatibility.',
  },
  {
    category: "html5",
    question: "Is audio tag supported in HTML5?",
    answer:
      'Yes, HTML5 has native audio support:<div class=\'code-example\'>&lt;audio controls&gt;<br>&nbsp;&nbsp;&lt;source src="audio.mp3" type="audio/mpeg"&gt;<br>&nbsp;&nbsp;&lt;source src="audio.ogg" type="audio/ogg"&gt;<br>&nbsp;&nbsp;Your browser doesn\'t support audio.<br>&lt;/audio&gt;</div><br><strong>Supported formats:</strong><br>• MP3 - Widely supported<br>• OGG - Open source<br>• WAV - Uncompressed<br>• AAC - Advanced audio coding<br><br><strong>Attributes:</strong> controls, autoplay, loop, muted, preload',
  },
  {
    category: "html5",
    question: "What is the difference between progress and meter tags?",
    answer:
      '<strong>&lt;progress&gt; - Shows completion progress:</strong><div class=\'code-example\'>&lt;progress value="70" max="100"&gt;70%&lt;/progress&gt;</div>Use for: Loading bars, form completion, downloads<br><br><strong>&lt;meter&gt; - Shows scalar measurement:</strong><div class=\'code-example\'>&lt;meter value="8" min="0" max="10"&gt;8 out of 10&lt;/meter&gt;</div>Use for: Ratings, scores, gauges, disk usage<br><br><strong>Key difference:</strong> Progress shows ongoing tasks, meter shows static measurements.',
  },

  // JavaScript Basics
  {
    category: "basics",
    question: "What is JavaScript?",
    answer:
      "JavaScript is a high-level, interpreted programming language primarily used for web development. It enables interactive web pages and is an essential part of web applications.<br><br><strong>Key features:</strong><br>• Client-side and server-side scripting<br>• Dynamic typing<br>• Prototype-based object-oriented<br>• First-class functions<br>• Event-driven programming<br><br>JavaScript runs in browsers and on servers (Node.js).",
  },
  {
    category: "basics",
    question: "What are the different data types in JavaScript?",
    answer:
      "<strong>Primitive Types:</strong><br>• String - Text data<br>• Number - Numeric values<br>• Boolean - true/false<br>• Undefined - Variable declared but not assigned<br>• Null - Intentional absence of value<br>• Symbol - Unique identifier (ES6)<br>• BigInt - Large integers (ES2020)<br><br><strong>Reference Type:</strong><br>• Object - Collections of key-value pairs<br>• Array - Ordered collections<br>• Function - Callable objects",
  },
  {
    category: "basics",
    question: "What is the difference between var, let, and const?",
    answer:
      "<strong>var:</strong><br>• Function-scoped<br>• Can be re-declared<br>• Hoisted with undefined<br><br><strong>let:</strong><br>• Block-scoped<br>• Cannot be re-declared<br>• Hoisted but not initialized (TDZ)<br><br><strong>const:</strong><br>• Block-scoped<br>• Cannot be re-declared or reassigned<br>• Must be initialized<br><br>Example:<div class='code-example'>var x = 1; // function scope<br>let y = 2; // block scope<br>const z = 3; // block scope, immutable binding</div>",
  },
  {
    category: "basics",
    question: "What is hoisting in JavaScript?",
    answer:
      "Hoisting is JavaScript's behavior of moving declarations to the top of their scope before code execution.<br><br><strong>Variable hoisting:</strong><div class='code-example'>console.log(x); // undefined<br>var x = 5;</div><br><strong>Function hoisting:</strong><div class='code-example'>sayHi(); // Works!<br>function sayHi() {<br>&nbsp;&nbsp;console.log('Hi');<br>}</div><br>Note: let and const are hoisted but not initialized (Temporal Dead Zone).",
  },
  {
    category: "basics",
    question: "What are template literals?",
    answer:
      "Template literals are string literals allowing embedded expressions and multi-line strings using backticks (`):<div class='code-example'>const name = 'John';<br>const age = 30;<br><br>// Expression interpolation<br>const msg = `Hello, ${name}!`;<br><br>// Multi-line strings<br>const text = `This is<br>a multi-line<br>string`;<br><br>// Expression evaluation<br>const sum = `2 + 2 = ${2 + 2}`;</div>",
  },

  // Functions
  {
    category: "functions",
    question:
      "What is the difference between function declaration and function expression?",
    answer:
      "<strong>Function Declaration:</strong><div class='code-example'>function greet() {<br>&nbsp;&nbsp;return 'Hello';<br>}<br>// Hoisted, can be called before declaration</div><br><strong>Function Expression:</strong><div class='code-example'>const greet = function() {<br>&nbsp;&nbsp;return 'Hello';<br>};<br>// Not hoisted, must be defined before use</div><br><strong>Arrow Function:</strong><div class='code-example'>const greet = () => 'Hello';</div>",
  },
  {
    category: "functions",
    question: "What are arrow functions?",
    answer:
      "Arrow functions provide shorter syntax and don't have their own 'this' binding:<div class='code-example'>// Traditional function<br>function add(a, b) {<br>&nbsp;&nbsp;return a + b;<br>}<br><br>// Arrow function<br>const add = (a, b) => a + b;<br><br>// With single parameter<br>const square = x => x * x;<br><br>// With multiple statements<br>const greet = name => {<br>&nbsp;&nbsp;const msg = `Hello ${name}`;<br>&nbsp;&nbsp;return msg;<br>};</div>",
  },
  {
    category: "functions",
    question: "What is a callback function?",
    answer:
      "A callback is a function passed as an argument to another function, to be executed later:<div class='code-example'>// Callback example<br>function processData(data, callback) {<br>&nbsp;&nbsp;// Process data<br>&nbsp;&nbsp;const result = data * 2;<br>&nbsp;&nbsp;callback(result);<br>}<br><br>processData(5, function(result) {<br>&nbsp;&nbsp;console.log(result); // 10<br>});<br><br>// Array methods use callbacks<br>[1, 2, 3].forEach(num => {<br>&nbsp;&nbsp;console.log(num);<br>});</div>",
  },
  {
    category: "functions",
    question: "What is a closure?",
    answer:
      "A closure is a function that has access to variables in its outer (enclosing) scope, even after the outer function has returned:<div class='code-example'>function outer() {<br>&nbsp;&nbsp;const name = 'John';<br>&nbsp;&nbsp;<br>&nbsp;&nbsp;function inner() {<br>&nbsp;&nbsp;&nbsp;&nbsp;console.log(name); // Access outer variable<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;<br>&nbsp;&nbsp;return inner;<br>}<br><br>const closure = outer();<br>closure(); // 'John'</div>Uses: Data privacy, function factories, event handlers.",
  },
  {
    category: "functions",
    question: "What is the difference between call, apply, and bind?",
    answer:
      "All three are used to set 'this' context:<br><br><strong>call() - Arguments passed individually:</strong><div class='code-example'>func.call(thisArg, arg1, arg2)</div><br><strong>apply() - Arguments passed as array:</strong><div class='code-example'>func.apply(thisArg, [arg1, arg2])</div><br><strong>bind() - Returns new function:</strong><div class='code-example'>const newFunc = func.bind(thisArg, arg1)<br>newFunc()</div><br>bind() doesn't immediately invoke the function.",
  },

  // Arrays
  {
    category: "arrays",
    question: "What are array methods in JavaScript?",
    answer:
      "<strong>Common array methods:</strong><br>• push() - Add to end<br>• pop() - Remove from end<br>• shift() - Remove from start<br>• unshift() - Add to start<br>• slice() - Extract portion<br>• splice() - Add/remove elements<br>• concat() - Merge arrays<br>• join() - Create string<br>• indexOf() - Find index<br>• includes() - Check existence<br>• reverse() - Reverse order<br>• sort() - Sort elements",
  },
  {
    category: "arrays",
    question: "What is the difference between map, filter, and reduce?",
    answer:
      "<strong>map() - Transform each element:</strong><div class='code-example'>[1, 2, 3].map(x => x * 2)<br>// [2, 4, 6]</div><br><strong>filter() - Select elements:</strong><div class='code-example'>[1, 2, 3, 4].filter(x => x > 2)<br>// [3, 4]</div><br><strong>reduce() - Accumulate to single value:</strong><div class='code-example'>[1, 2, 3].reduce((sum, x) => sum + x, 0)<br>// 6</div>",
  },
  {
    category: "arrays",
    question: "What is the spread operator?",
    answer:
      "The spread operator (...) expands iterables into individual elements:<div class='code-example'>// Array spreading<br>const arr1 = [1, 2, 3];<br>const arr2 = [...arr1, 4, 5]; // [1,2,3,4,5]<br><br>// Copying arrays<br>const copy = [...arr1];<br><br>// Function arguments<br>const nums = [1, 2, 3];<br>Math.max(...nums); // 3<br><br>// Object spreading<br>const obj = {a: 1, ...{b: 2}};</div>",
  },
  {
    category: "arrays",
    question: "What is array destructuring?",
    answer:
      "Destructuring extracts values from arrays into variables:<div class='code-example'>// Basic destructuring<br>const [a, b] = [1, 2];<br>console.log(a); // 1<br><br>// Skip elements<br>const [first, , third] = [1, 2, 3];<br><br>// Rest operator<br>const [head, ...tail] = [1, 2, 3, 4];<br>// head = 1, tail = [2, 3, 4]<br><br>// Default values<br>const [x = 0, y = 0] = [1];<br>// x = 1, y = 0</div>",
  },

  // Objects
  {
    category: "objects",
    question: "What is an object in JavaScript?",
    answer:
      "Objects are collections of key-value pairs (properties and methods):<div class='code-example'>// Object literal<br>const person = {<br>&nbsp;&nbsp;name: 'John',<br>&nbsp;&nbsp;age: 30,<br>&nbsp;&nbsp;greet: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return `Hi, I'm ${this.name}`;<br>&nbsp;&nbsp;}<br>};<br><br>// Accessing properties<br>person.name; // 'John'<br>person['age']; // 30<br>person.greet(); // 'Hi, I'm John'</div>",
  },
  {
    category: "objects",
    question: "What is object destructuring?",
    answer:
      "Object destructuring extracts properties into variables:<div class='code-example'>const person = {<br>&nbsp;&nbsp;name: 'John',<br>&nbsp;&nbsp;age: 30,<br>&nbsp;&nbsp;city: 'NYC'<br>};<br><br>// Basic destructuring<br>const {name, age} = person;<br><br>// Rename variables<br>const {name: fullName} = person;<br><br>// Default values<br>const {country = 'USA'} = person;<br><br>// Nested destructuring<br>const {address: {street}} = obj;</div>",
  },
  {
    category: "objects",
    question: "What is the 'this' keyword?",
    answer:
      "'this' refers to the object that is executing the current function:<br><br><strong>In method:</strong> 'this' refers to the object<br><strong>Alone:</strong> 'this' refers to global object<br><strong>In function:</strong> 'this' refers to global object<br><strong>In event:</strong> 'this' refers to element<br><br>Example:<div class='code-example'>const obj = {<br>&nbsp;&nbsp;name: 'John',<br>&nbsp;&nbsp;greet: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;console.log(this.name);<br>&nbsp;&nbsp;}<br>};<br>obj.greet(); // 'John'</div>",
  },
  {
    category: "objects",
    question: "What are getters and setters?",
    answer:
      "Getters and setters allow controlled access to object properties:<div class='code-example'>const person = {<br>&nbsp;&nbsp;firstName: 'John',<br>&nbsp;&nbsp;lastName: 'Doe',<br>&nbsp;&nbsp;<br>&nbsp;&nbsp;get fullName() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return `${this.firstName} ${this.lastName}`;<br>&nbsp;&nbsp;},<br>&nbsp;&nbsp;<br>&nbsp;&nbsp;set fullName(name) {<br>&nbsp;&nbsp;&nbsp;&nbsp;[this.firstName, this.lastName] = name.split(' ');<br>&nbsp;&nbsp;}<br>};<br><br>console.log(person.fullName); // 'John Doe'<br>person.fullName = 'Jane Smith';</div>",
  },

  // ES6+
  {
    category: "es6",
    question: "What are Promises?",
    answer:
      "Promises represent eventual completion or failure of an asynchronous operation:<div class='code-example'>const promise = new Promise((resolve, reject) => {<br>&nbsp;&nbsp;setTimeout(() => {<br>&nbsp;&nbsp;&nbsp;&nbsp;resolve('Success!');<br>&nbsp;&nbsp;}, 1000);<br>});<br><br>promise<br>&nbsp;&nbsp;.then(result => console.log(result))<br>&nbsp;&nbsp;.catch(error => console.error(error))<br>&nbsp;&nbsp;.finally(() => console.log('Done'));</div>States: pending, fulfilled, rejected",
  },
  {
    category: "es6",
    question: "What is async/await?",
    answer:
      "Async/await provides cleaner syntax for working with Promises:<div class='code-example'>// Async function<br>async function fetchData() {<br>&nbsp;&nbsp;try {<br>&nbsp;&nbsp;&nbsp;&nbsp;const response = await fetch(url);<br>&nbsp;&nbsp;&nbsp;&nbsp;const data = await response.json();<br>&nbsp;&nbsp;&nbsp;&nbsp;return data;<br>&nbsp;&nbsp;} catch (error) {<br>&nbsp;&nbsp;&nbsp;&nbsp;console.error(error);<br>&nbsp;&nbsp;}<br>}<br><br>// Usage<br>fetchData().then(data => console.log(data));</div>async always returns a Promise.",
  },
  {
    category: "es6",
    question: "What are classes in JavaScript?",
    answer:
      "Classes are templates for creating objects with ES6 syntax:<div class='code-example'>class Person {<br>&nbsp;&nbsp;constructor(name, age) {<br>&nbsp;&nbsp;&nbsp;&nbsp;this.name = name;<br>&nbsp;&nbsp;&nbsp;&nbsp;this.age = age;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;<br>&nbsp;&nbsp;greet() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return `Hi, I'm ${this.name}`;<br>&nbsp;&nbsp;}<br>}<br><br>const john = new Person('John', 30);<br>john.greet(); // 'Hi, I'm John'</div>Classes are syntactic sugar over prototypes.",
  },
  {
    category: "es6",
    question: "What is inheritance in JavaScript?",
    answer:
      "Inheritance allows classes to inherit properties and methods from other classes:<div class='code-example'>class Animal {<br>&nbsp;&nbsp;constructor(name) {<br>&nbsp;&nbsp;&nbsp;&nbsp;this.name = name;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;speak() {<br>&nbsp;&nbsp;&nbsp;&nbsp;console.log(`${this.name} makes sound`);<br>&nbsp;&nbsp;}<br>}<br><br>class Dog extends Animal {<br>&nbsp;&nbsp;speak() {<br>&nbsp;&nbsp;&nbsp;&nbsp;console.log(`${this.name} barks`);<br>&nbsp;&nbsp;}<br>}<br><br>const dog = new Dog('Rex');<br>dog.speak(); // 'Rex barks'</div>",
  },
  {
    category: "es6",
    question: "What are modules in JavaScript?",
    answer:
      "Modules allow code organization and reusability using import/export:<div class='code-example'>// math.js - Export<br>export const add = (a, b) => a + b;<br>export const PI = 3.14159;<br><br>export default function multiply(a, b) {<br>&nbsp;&nbsp;return a * b;<br>}<br><br>// app.js - Import<br>import multiply, {add, PI} from './math.js';<br><br>console.log(add(2, 3)); // 5<br>console.log(multiply(2, 3)); // 6</div>",
  },

  // DOM Manipulation
  {
    category: "dom",
    question: "What is the DOM?",
    answer:
      "DOM (Document Object Model) is a programming interface for HTML/XML documents. It represents the page structure as a tree of objects:<br><br><strong>Key concepts:</strong><br>• Document - Root object<br>• Elements - HTML tags<br>• Nodes - Every part of document<br>• Tree structure - Parent-child relationships<br><br>JavaScript can manipulate DOM to:<br>• Change HTML content<br>• Modify attributes<br>• Change CSS styles<br>• Add/remove elements<br>• React to events",
  },
  {
    category: "dom",
    question: "How do you select elements in JavaScript?",
    answer:
      "Multiple methods to select DOM elements:<div class='code-example'>// By ID<br>document.getElementById('myId');<br><br>// By class name<br>document.getElementsByClassName('myClass');<br><br>// By tag name<br>document.getElementsByTagName('div');<br><br>// Query selector (CSS selector)<br>document.querySelector('.myClass');<br>document.querySelectorAll('div.myClass');<br><br>// Modern preferred: querySelector</div>",
  },
  {
    category: "dom",
    question: "How do you create and add elements to the DOM?",
    answer:
      "Create and insert elements using JavaScript:<div class='code-example'>// Create element<br>const div = document.createElement('div');<br>div.textContent = 'Hello';<br>div.className = 'my-class';<br>div.id = 'my-id';<br><br>// Add to DOM<br>document.body.appendChild(div);<br><br>// Insert before<br>parent.insertBefore(newNode, refNode);<br><br>// Modern methods<br>parent.append(div); // end<br>parent.prepend(div); // start<br>element.after(div); // after<br>element.before(div); // before</div>",
  },
  {
    category: "dom",
    question: "What are event listeners?",
    answer:
      "Event listeners wait for and respond to user interactions:<div class='code-example'>// Add event listener<br>element.addEventListener('click', function(e) {<br>&nbsp;&nbsp;console.log('Clicked!', e);<br>});<br><br>// Arrow function<br>btn.addEventListener('click', (e) => {<br>&nbsp;&nbsp;e.preventDefault();<br>&nbsp;&nbsp;console.log('Button clicked');<br>});<br><br>// Remove listener<br>btn.removeEventListener('click', handler);</div>Common events: click, submit, keydown, mouseenter, change",
  },
  {
    category: "dom",
    question: "What is event bubbling and capturing?",
    answer:
      "<strong>Event Bubbling:</strong> Event propagates from target to root (default)<br><br><strong>Event Capturing:</strong> Event propagates from root to target<div class='code-example'>// Bubbling (default)<br>element.addEventListener('click', handler);<br><br>// Capturing<br>element.addEventListener('click', handler, true);<br><br>// Stop propagation<br>event.stopPropagation();<br><br>// Prevent default<br>event.preventDefault();</div>Order: Capturing → Target → Bubbling",
  },

  // Advanced Concepts
  {
    category: "advanced",
    question: "What is the difference between == and ===?",
    answer:
      "<strong>== (Loose equality):</strong><br>• Compares values with type coercion<br>• Converts types before comparison<br><br><strong>=== (Strict equality):</strong><br>• Compares values without type coercion<br>• Must be same type and value<br><br>Examples:<div class='code-example'>5 == '5'  // true (coercion)<br>5 === '5' // false (different types)<br><br>null == undefined  // true<br>null === undefined // false</div>Best practice: Always use ===",
  },
  {
    category: "advanced",
    question: "What is event delegation?",
    answer:
      "Event delegation uses a single event listener on a parent to handle events for multiple children:<div class='code-example'>// Instead of multiple listeners<br>items.forEach(item => {<br>&nbsp;&nbsp;item.addEventListener('click', handler);<br>});<br><br>// Use one parent listener<br>parent.addEventListener('click', (e) => {<br>&nbsp;&nbsp;if (e.target.matches('.item')) {<br>&nbsp;&nbsp;&nbsp;&nbsp;// Handle click<br>&nbsp;&nbsp;}<br>});</div>Benefits: Better performance, handles dynamic elements",
  },
  {
    category: "advanced",
    question: "What is the difference between null and undefined?",
    answer:
      "<strong>undefined:</strong><br>• Variable declared but not assigned<br>• Default return value<br>• Missing function parameters<br>• Type: undefined<br><br><strong>null:</strong><br>• Intentional absence of value<br>• Must be explicitly assigned<br>• Represents 'no object'<br>• Type: object (historical bug)<br><br>Example:<div class='code-example'>let x; // undefined<br>let y = null; // null<br><br>typeof x; // 'undefined'<br>typeof y; // 'object'</div>",
  },
  {
    category: "advanced",
    question: "What is a higher-order function?",
    answer:
      "A higher-order function either takes functions as arguments or returns a function:<div class='code-example'>// Takes function as argument<br>function repeat(n, action) {<br>&nbsp;&nbsp;for (let i = 0; i < n; i++) {<br>&nbsp;&nbsp;&nbsp;&nbsp;action(i);<br>&nbsp;&nbsp;}<br>}<br><br>repeat(3, console.log); // 0, 1, 2<br><br>// Returns function<br>function multiplier(factor) {<br>&nbsp;&nbsp;return x => x * factor;<br>}<br><br>const double = multiplier(2);<br>double(5); // 10</div>",
  },
  {
    category: "advanced",
    question: "What is JSON?",
    answer:
      "JSON (JavaScript Object Notation) is a text format for data exchange:<div class='code-example'>// JavaScript object<br>const obj = {name: 'John', age: 30};<br><br>// Convert to JSON string<br>const json = JSON.stringify(obj);<br>// '{\"name\":\"John\",\"age\":30}'<br><br>// Parse JSON string<br>const parsed = JSON.parse(json);<br>// {name: 'John', age: 30}<br><br>// With formatting<br>JSON.stringify(obj, null, 2);</div>",
  },
  {
    category: "advanced",
    question: "What is strict mode?",
    answer:
      "Strict mode makes JavaScript code more secure and optimized:<div class='code-example'>'use strict';<br><br>// Prevents implicit globals<br>x = 10; // Error<br><br>// No duplicate parameters<br>function sum(a, a, c) {} // Error<br><br>// Can't delete variables<br>delete x; // Error<br><br>// 'this' is undefined in functions<br>function test() {<br>&nbsp;&nbsp;console.log(this); // undefined<br>}</div>Enable at file or function start.",
  },
  {
    category: "advanced",
    question:
      "What is the difference between synchronous and asynchronous code?",
    answer:
      "<strong>Synchronous:</strong><br>• Code executes line by line<br>• Blocks execution<br>• Waits for operation to complete<br><br><strong>Asynchronous:</strong><br>• Non-blocking execution<br>• Uses callbacks, promises, async/await<br>• Doesn't wait for completion<br><br>Example:<div class='code-example'>// Synchronous<br>console.log('1');<br>console.log('2');<br><br>// Asynchronous<br>setTimeout(() => console.log('1'), 1000);<br>console.log('2'); // Prints first</div>",
  },
  {
    category: "advanced",
    question: "What is the Event Loop?",
    answer:
      "The Event Loop handles asynchronous operations in JavaScript:<br><br><strong>Components:</strong><br>• Call Stack - Executes code<br>• Web APIs - Handle async operations<br>• Callback Queue - Stores callbacks<br>• Event Loop - Moves callbacks to stack<br><br>Flow:<br>1. Code executes on call stack<br>2. Async operations go to Web APIs<br>3. Callbacks move to queue<br>4. Event loop checks if stack is empty<br>5. Moves callbacks from queue to stack",
  },
  {
    category: "advanced",
    question: "What is debouncing and throttling?",
    answer:
      "<strong>Debouncing:</strong> Execute after delay, reset on new call<div class='code-example'>function debounce(func, delay) {<br>&nbsp;&nbsp;let timer;<br>&nbsp;&nbsp;return function(...args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;clearTimeout(timer);<br>&nbsp;&nbsp;&nbsp;&nbsp;timer = setTimeout(() => func(...args), delay);<br>&nbsp;&nbsp;};<br>}</div><br><strong>Throttling:</strong> Execute at most once per interval<div class='code-example'>function throttle(func, limit) {<br>&nbsp;&nbsp;let inThrottle;<br>&nbsp;&nbsp;return function(...args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;if (!inThrottle) {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;func(...args);<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;inThrottle = true;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;setTimeout(() => inThrottle = false, limit);<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>&nbsp;&nbsp;};<br>}</div>",
  },
  {
    category: "advanced",
    question: "What is the difference between localStorage and sessionStorage?",
    answer:
      "<strong>localStorage:</strong><br>• Persists until explicitly cleared<br>• Available across all tabs/windows<br>• No expiration<br>• ~5-10MB storage<br><br><strong>sessionStorage:</strong><br>• Persists only for the session<br>• Cleared when tab/window closes<br>• Separate for each tab<br>• ~5-10MB storage<br><br>Usage:<div class='code-example'>// Set<br>localStorage.setItem('key', 'value');<br>sessionStorage.setItem('key', 'value');<br><br>// Get<br>localStorage.getItem('key');<br><br>// Remove<br>localStorage.removeItem('key');</div>",
  },
];

let filteredQuestions = questions;
let currentCategory = "all";

function updateStats() {
  document.getElementById("totalQuestions").textContent = questions.length;
  document.getElementById("currentShowing").textContent =
    filteredQuestions.length;
}

function renderQuestions(questionsToRender) {
  const container = document.getElementById("qaContainer");
  const noResults = document.getElementById("noResults");

  if (questionsToRender.length === 0) {
    container.style.display = "none";
    noResults.style.display = "block";
    return;
  }

  container.style.display = "grid";
  noResults.style.display = "none";

  container.innerHTML = questionsToRender
    .map(
      (q, index) => `
        <div class="qa-item" data-category="${q.category}" data-index="${index}" style="animation-delay: ${index * 0.05}s">
            <div class="category">${q.category.toUpperCase()}</div>
            <div class="question">
                <span class="question-badge">Q</span>
                <span style="flex: 1">${q.question}</span>
                <div class="expand-icon">+</div>
            </div>
            <div class="answer">
                <span class="answer-badge">A</span>
                ${q.answer}
            </div>
        </div>
    `,
    )
    .join("");

  document.querySelectorAll(".qa-item").forEach((item) => {
    item.addEventListener("click", function (e) {
      if (e.target.closest(".code-example")) return;

      const wasActive = this.classList.contains("active");

      document.querySelectorAll(".qa-item").forEach((other) => {
        if (other !== this) {
          other.classList.remove("active");
          other.querySelector(".answer").classList.remove("show");
          other.querySelector(".expand-icon").textContent = "+";
        }
      });

      const answer = this.querySelector(".answer");
      const icon = this.querySelector(".expand-icon");

      if (!wasActive) {
        this.classList.add("active");
        answer.classList.add("show");
        icon.textContent = "×";
        setTimeout(() => {
          this.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);
      } else {
        this.classList.remove("active");
        answer.classList.remove("show");
        icon.textContent = "+";
      }
    });
  });

  updateStats();
}

const searchBox = document.getElementById("searchBox");
const clearSearch = document.getElementById("clearSearch");

searchBox.addEventListener("input", function () {
  const searchTerm = this.value.toLowerCase().trim();
  clearSearch.style.display = searchTerm ? "block" : "none";

  filteredQuestions = questions.filter((q) => {
    const matchesSearch =
      !searchTerm ||
      q.question.toLowerCase().includes(searchTerm) ||
      q.answer.toLowerCase().includes(searchTerm) ||
      q.category.toLowerCase().includes(searchTerm);

    const matchesCategory =
      currentCategory === "all" || q.category === currentCategory;

    return matchesSearch && matchesCategory;
  });

  renderQuestions(filteredQuestions);
  if (searchTerm) highlightSearchTerm(searchTerm);
});

clearSearch.addEventListener("click", function () {
  searchBox.value = "";
  clearSearch.style.display = "none";
  searchBox.focus();
  searchBox.dispatchEvent(new Event("input"));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    currentCategory = this.dataset.category;
    const searchTerm = searchBox.value.toLowerCase().trim();

    if (currentCategory === "all") {
      filteredQuestions = questions.filter(
        (q) =>
          !searchTerm ||
          q.question.toLowerCase().includes(searchTerm) ||
          q.answer.toLowerCase().includes(searchTerm) ||
          q.category.toLowerCase().includes(searchTerm),
      );
    } else {
      filteredQuestions = questions.filter(
        (q) =>
          q.category === currentCategory &&
          (!searchTerm ||
            q.question.toLowerCase().includes(searchTerm) ||
            q.answer.toLowerCase().includes(searchTerm) ||
            q.category.toLowerCase().includes(searchTerm)),
      );
    }

    renderQuestions(filteredQuestions);
    if (searchTerm) highlightSearchTerm(searchTerm);
  });
});

function highlightSearchTerm(term) {
  if (!term) return;

  document.querySelectorAll(".qa-item").forEach((item) => {
    const question = item.querySelector(".question span:last-child");
    const answerDiv = item.querySelector(".answer");

    [question, answerDiv].forEach((element) => {
      if (element) {
        let html = element.innerHTML;
        const codeBlocks = [];
        html = html.replace(
          /<div class=['"]code-example['"]>.*?<\/div>/gs,
          (match) => {
            codeBlocks.push(match);
            return `___CODE_BLOCK_${codeBlocks.length - 1}___`;
          },
        );

        const regex = new RegExp(`(${term})(?![^<]*>|[^<>]*<\/)`, "gi");
        html = html.replace(regex, '<span class="highlight">$1</span>');

        codeBlocks.forEach((block, index) => {
          html = html.replace(`___CODE_BLOCK_${index}___`, block);
        });

        element.innerHTML = html;
      }
    });
  });
}

const scrollToTopBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.display = "flex";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchBox.value = "";
    clearSearch.style.display = "none";
    searchBox.dispatchEvent(new Event("input"));
    searchBox.blur();
  }
});

renderQuestions(questions);

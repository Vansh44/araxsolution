# BLOG GENERATION TEMPLATE

## Instructions

1. Add blog image inside:

"/images/blog/[IMAGE_NAME].jpg"

Only use images you have the right to use: the client's own photos, or free Unsplash
photos (not "Unsplash+", which is paid and watermarked). Never save images from other
websites or Google Images. Add the image's source link to
public/images/blog/CREDITS.md.

2. Rename image properly

Example:
plc-upgrades.jpg

3. Copy the ENTIRE prompt below

4. Paste it into ChatGPT

5. Replace:

- [IMAGE_NAME]
- [DATE]
- [BLOG CONTENT]

6. ChatGPT will return production-ready blog code.

---

# PROMPT TO PASTE INTO CHATGPT

Convert the following blog into this exact JavaScript object structure.

IMPORTANT RULES:

- Return ONLY code
- No explanations
- No markdown formatting
- No triple backticks
- Generate slug automatically
- Make excerpt professional and under 25 words
- Add estimated reading time
- Use professional industrial/automation tone
- Convert content into proper HTML

Allowed HTML tags:

<h2>
<p>
<ul>
<li>
<strong>
<ol>

Image path format:
"/images/blog/[IMAGE_NAME]"

Date format example:
"May 2026"

The structure MUST be exactly like this:

{
slug: "",
title: "",
date: "",
excerpt: "",
image: "",
ERT: "",

content: `
  `
}

BLOG DATE:
[DATE]

IMAGE NAME:
[IMAGE_NAME]

BLOG CONTENT:
[PASTE BLOG CONTENT HERE]

---

# EXAMPLE OUTPUT FORMAT

{
slug: "five-ways-improve-scada-security",
title: "Five Ways to Improve SCADA Security for Critical Infrastructure",
date: "May 2026",
excerpt:
"Exploring practical cybersecurity measures to secure SCADA and industrial control systems against evolving threats and vulnerabilities.",
image: "/images/blog/scada-security.jpg",
ERT: "6 mins read",

content: `

<h2>Understanding the Growing Threat Landscape</h2>

<p>In light of increasing cyberattacks targeting industrial control systems, securing SCADA systems has become more critical than ever.</p>

<ul>
  <li>Example point</li>
</ul>
  `,
}

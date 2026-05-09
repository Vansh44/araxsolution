export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-scada",
    title: "What is SCADA?",
    date: "May 2025",
    excerpt:
      "SCADA (Supervisory Control and Data Acquisition) systems combine software and hardware to help industries monitor processes, collect real-time data, improve operational efficiency, and reduce downtime. From manufacturing and energy to water treatment and transportation, SCADA systems play a critical role in modern industrial automation.",
    image: "/images/blog/scada.png",
    content: `
 <p>
    If you are not that familiar with SCADA systems and its functionality, 
    we hope that this blog answers certain questions you might have and 
    provides you with more clarity.
  </p>

  <p>
    To begin with, 
    <strong>Supervisory Control and Data Acquisition (SCADA)</strong> 
    is an amalgamation of software and hardware elements that allows 
    industrial organisations to:
  </p>

  <ul>
    <li>Control industrial processes locally or from remote locations</li>
    <li>Monitor, gather, and process real-time data</li>
    <li>
      Directly interact with devices like sensors, valves, pumps, motors, 
      and more through Human-Machine Interface (HMI) software
    </li>
    <li>Record events in a log file</li>
  </ul>

  <h2>Why are SCADA Systems Crucial in an Industrial Organisation?</h2>

  <p>
    SCADA systems are of paramount importance as they help in maintaining 
    efficiency, processing data to make smarter decisions, and communicating 
    system-related issues to help mitigate downtime.
  </p>

  <p>
    The fundamentals of SCADA architecture start with 
    <strong>Programmable Logic Controllers (PLCs)</strong> or 
    <strong>Remote Terminal Units (RTUs)</strong>.
  </p>

  <p>
    Both are microcomputers that communicate with an array of objects such as 
    HMIs, sensors, end devices, and factory machines. They route the extracted 
    information to computers equipped with SCADA software.
  </p>

  <p>
    SCADA software then distributes, processes, and displays the data, helping 
    operators and employees examine information and make informed decisions.
  </p>

  <h2>Who Uses SCADA?</h2>

  <p>
    Typically, SCADA systems are used by industries and companies operating 
    in both public and private sectors. They help maintain efficiency, 
    communicate system issues, distribute useful data, and reduce downtime.
  </p>

  <p>
    SCADA systems are highly scalable and can range from simple configurations 
    to large and complex industrial installations.
  </p>

  <p>
    Some of the industries where SCADA systems are widely used include:
  </p>

  <ul>
    <li>Food and Beverage</li>
    <li>Manufacturing</li>
    <li>Transportation</li>
    <li>Oil and Gas</li>
    <li>Power</li>
    <li>Recycling</li>
    <li>Water and Wastewater</li>
    <li>Energy</li>
  </ul>

  <p>
    Look around and you will notice some kind of SCADA system working behind 
    the scenes — whether it is maintaining refrigeration systems, ensuring 
    safety in refineries, or tracking your energy usage at home.
  </p>

  <p>
    With SCADA software, you can access real-time information and data from 
    different system components connected to the internet. The system is also 
    highly expandable, allowing you to add any number of control units and 
    sensors according to your requirements.
  </p>
    `,
  },
  {
    slug: "document-control-silent-risk",
    title: "Why Document Control is the Silent Risk in Industrial Projects",
    date: "April 2025",
    excerpt:
      "Exploring how poorly managed drawings, schematics, and 'as-is' documentation lead to massive cost overruns and compliance failures.",
    image: "/images/blog/document-control.png",
    content: `
<h2>The Hidden Cost of Bad Documentation</h2>
<p>In the world of industrial automation and control systems, the focus is almost always on the hardware and the software—the PLCs, the SCADA screens, the communication networks. However, one of the most significant, yet frequently overlooked, risks to any project is poor document control.</p>
<p>When we talk about document control, we're referring to the management of engineering drawings, functional specifications, loop diagrams, and network architectures. When these documents are inaccurate or out-of-date, the consequences can be catastrophic.</p>
<h2>The "As-Built" Illusion</h2>
<p>A common scenario we encounter is the "as-built" illusion. A facility might have a set of drawings labeled "As-Built," but these drawings only reflect the state of the system on the day it was commissioned ten years ago. Over the years, countless minor modifications, temporary fixes, and "band-aid" solutions have been implemented by various technicians—none of which were documented.</p>
<p>When a new project team comes in to upgrade or expand the system, they base their engineering on these outdated drawings. The result?</p>
<ul>
  <li><strong>Cost Overruns:</strong> Engineering time is wasted designing solutions that cannot be implemented in the field because the physical reality doesn't match the documentation.</li>
  <li><strong>Schedule Delays:</strong> Installation teams arrive on-site only to find that the expected spare terminals don't exist, or the cable routing is completely different, forcing a halt to the work while a new solution is engineered on the fly.</li>
  <li><strong>Safety Risks:</strong> Incorrect documentation regarding isolation points or electrical schematics can put personnel at severe risk during maintenance or upgrade activities.</li>
</ul>
<h2>Establishing a Culture of Traceability</h2>
<p>Effective document control is not just about having a sophisticated document management system (though that helps). It's about establishing a culture of traceability and accountability.</p>
<p>There must be a clearly defined, accessible single source of truth for all engineering documentation. If a technician needs to know how a pump is wired, they should know exactly where to find the definitive, approved drawing. No change to the physical system should be considered complete until the corresponding documentation has been updated and approved. By treating document control as a critical project deliverable rather than an administrative afterthought, organizations can significantly reduce risk and improve safety.</p>
    `,
  },
  {
    slug: "building-operational-dashboards",
    title: "Building Operational Dashboards That Actually Get Used",
    date: "March 2025",
    excerpt:
      "A practical guide to implementing reporting frameworks that focus on clarity, accuracy, and true operational value.",
    image: "/images/blog/dashboards.png",
    content: `
<h2>Data Overload vs. Actionable Insight</h2>
<p>Modern industrial facilities generate an unfathomable amount of data. From pump flow rates and tank levels to energy consumption and alarm frequencies, everything is logged. However, there is a massive difference between having data and having actionable insight.</p>
<p>Too often, organizations invest heavily in sophisticated reporting tools, only to end up with complex, cluttered dashboards that operators and managers simply ignore. The dashboards become "data wallpaper"—they look impressive to visitors but provide zero practical value to the people running the plant.</p>
<h2>The Principles of Effective Dashboard Design</h2>
<p>To build dashboards that actually get used, you need to shift the focus from "what can we measure?" to "what do we need to know to make decisions?"</p>
<h3>1. Know Your Audience</h3>
<p>A dashboard designed for a plant operator should look entirely different from a dashboard designed for the CEO. Operators need real-time, high-granularity data focusing on immediate system health and alarm states. Maintenance Managers need historical trends, equipment runtime hours, and predictive failure indicators. Executives need high-level KPIs, overall equipment effectiveness (OEE), and cost metrics. Design specific views for specific roles.</p>
<h3>2. The "Glance Test"</h3>
<p>A good dashboard should pass the "glance test." A user should be able to look at the screen for three seconds and understand the current state of the system. Use color deliberately. Red should mean "action required immediately," not just "this is a high number." Avoid complex charts if a simple gauge or trend line will suffice. Minimize visual noise—remove unnecessary borders, 3D effects, and excessive decimal places.</p>
<h3>3. Context is Everything</h3>
<p>A number in isolation is meaningless. If a dashboard shows that a pump is drawing 50 amps, is that good or bad? Always provide context. Show the current value alongside the target value, the historical average, or the defined safe operating limits. This context transforms raw data into actionable information.</p>
<h3>4. Trust in the Data</h3>
<p>If users find one incorrect number on a dashboard, they will lose trust in the entire system and revert to their old spreadsheets. Ensuring data accuracy and reliability is paramount. This often requires significant work on the backend to clean, normalize, and validate the data before it ever reaches the visualization layer.</p>
    `,
  },
  {
    slug: "dummy1",
    title: "dummy1",
    date: "March 2025",
    excerpt:
      "A practical guide to implementing reporting frameworks that focus on clarity, accuracy, and true operational value.",
    image: "/images/blog/dashboards.png",
    content: `
<h2>Data Overload vs. Actionable Insight</h2>
<p>Modern industrial facilities generate an unfathomable amount of data. From pump flow rates and tank levels to energy consumption and alarm frequencies, everything is logged. However, there is a massive difference between having data and having actionable insight.</p>
<p>Too often, organizations invest heavily in sophisticated reporting tools, only to end up with complex, cluttered dashboards that operators and managers simply ignore. The dashboards become "data wallpaper"—they look impressive to visitors but provide zero practical value to the people running the plant.</p>
<h2>The Principles of Effective Dashboard Design</h2>
<p>To build dashboards that actually get used, you need to shift the focus from "what can we measure?" to "what do we need to know to make decisions?"</p>
<h3>1. Know Your Audience</h3>
<p>A dashboard designed for a plant operator should look entirely different from a dashboard designed for the CEO. Operators need real-time, high-granularity data focusing on immediate system health and alarm states. Maintenance Managers need historical trends, equipment runtime hours, and predictive failure indicators. Executives need high-level KPIs, overall equipment effectiveness (OEE), and cost metrics. Design specific views for specific roles.</p>
<h3>2. The "Glance Test"</h3>
<p>A good dashboard should pass the "glance test." A user should be able to look at the screen for three seconds and understand the current state of the system. Use color deliberately. Red should mean "action required immediately," not just "this is a high number." Avoid complex charts if a simple gauge or trend line will suffice. Minimize visual noise—remove unnecessary borders, 3D effects, and excessive decimal places.</p>
<h3>3. Context is Everything</h3>
<p>A number in isolation is meaningless. If a dashboard shows that a pump is drawing 50 amps, is that good or bad? Always provide context. Show the current value alongside the target value, the historical average, or the defined safe operating limits. This context transforms raw data into actionable information.</p>
<h3>4. Trust in the Data</h3>
<p>If users find one incorrect number on a dashboard, they will lose trust in the entire system and revert to their old spreadsheets. Ensuring data accuracy and reliability is paramount. This often requires significant work on the backend to clean, normalize, and validate the data before it ever reaches the visualization layer.</p>
    `,
  },
  {
    slug: "dummy2",
    title: "dummy2",
    date: "March 2025",
    excerpt:
      "A practical guide to implementing reporting frameworks that focus on clarity, accuracy, and true operational value.",
    image: "/images/blog/dashboards.png",
    content: `
<h2>Data Overload vs. Actionable Insight</h2>
<p>Modern industrial facilities generate an unfathomable amount of data. From pump flow rates and tank levels to energy consumption and alarm frequencies, everything is logged. However, there is a massive difference between having data and having actionable insight.</p>
<p>Too often, organizations invest heavily in sophisticated reporting tools, only to end up with complex, cluttered dashboards that operators and managers simply ignore. The dashboards become "data wallpaper"—they look impressive to visitors but provide zero practical value to the people running the plant.</p>
<h2>The Principles of Effective Dashboard Design</h2>
<p>To build dashboards that actually get used, you need to shift the focus from "what can we measure?" to "what do we need to know to make decisions?"</p>
<h3>1. Know Your Audience</h3>
<p>A dashboard designed for a plant operator should look entirely different from a dashboard designed for the CEO. Operators need real-time, high-granularity data focusing on immediate system health and alarm states. Maintenance Managers need historical trends, equipment runtime hours, and predictive failure indicators. Executives need high-level KPIs, overall equipment effectiveness (OEE), and cost metrics. Design specific views for specific roles.</p>
<h3>2. The "Glance Test"</h3>
<p>A good dashboard should pass the "glance test." A user should be able to look at the screen for three seconds and understand the current state of the system. Use color deliberately. Red should mean "action required immediately," not just "this is a high number." Avoid complex charts if a simple gauge or trend line will suffice. Minimize visual noise—remove unnecessary borders, 3D effects, and excessive decimal places.</p>
<h3>3. Context is Everything</h3>
<p>A number in isolation is meaningless. If a dashboard shows that a pump is drawing 50 amps, is that good or bad? Always provide context. Show the current value alongside the target value, the historical average, or the defined safe operating limits. This context transforms raw data into actionable information.</p>
<h3>4. Trust in the Data</h3>
<p>If users find one incorrect number on a dashboard, they will lose trust in the entire system and revert to their old spreadsheets. Ensuring data accuracy and reliability is paramount. This often requires significant work on the backend to clean, normalize, and validate the data before it ever reaches the visualization layer.</p>
    `,
  },
  {
    slug: "dumm3",
    title: "dummy3",
    date: "March 2025",
    excerpt:
      "A practical guide to implementing reporting frameworks that focus on clarity, accuracy, and true operational value.",
    image: "/images/blog/dashboards.png",
    content: `
<h2>Data Overload vs. Actionable Insight</h2>
<p>Modern industrial facilities generate an unfathomable amount of data. From pump flow rates and tank levels to energy consumption and alarm frequencies, everything is logged. However, there is a massive difference between having data and having actionable insight.</p>
<p>Too often, organizations invest heavily in sophisticated reporting tools, only to end up with complex, cluttered dashboards that operators and managers simply ignore. The dashboards become "data wallpaper"—they look impressive to visitors but provide zero practical value to the people running the plant.</p>
<h2>The Principles of Effective Dashboard Design</h2>
<p>To build dashboards that actually get used, you need to shift the focus from "what can we measure?" to "what do we need to know to make decisions?"</p>
<h3>1. Know Your Audience</h3>
<p>A dashboard designed for a plant operator should look entirely different from a dashboard designed for the CEO. Operators need real-time, high-granularity data focusing on immediate system health and alarm states. Maintenance Managers need historical trends, equipment runtime hours, and predictive failure indicators. Executives need high-level KPIs, overall equipment effectiveness (OEE), and cost metrics. Design specific views for specific roles.</p>
<h3>2. The "Glance Test"</h3>
<p>A good dashboard should pass the "glance test." A user should be able to look at the screen for three seconds and understand the current state of the system. Use color deliberately. Red should mean "action required immediately," not just "this is a high number." Avoid complex charts if a simple gauge or trend line will suffice. Minimize visual noise—remove unnecessary borders, 3D effects, and excessive decimal places.</p>
<h3>3. Context is Everything</h3>
<p>A number in isolation is meaningless. If a dashboard shows that a pump is drawing 50 amps, is that good or bad? Always provide context. Show the current value alongside the target value, the historical average, or the defined safe operating limits. This context transforms raw data into actionable information.</p>
<h3>4. Trust in the Data</h3>
<p>If users find one incorrect number on a dashboard, they will lose trust in the entire system and revert to their old spreadsheets. Ensuring data accuracy and reliability is paramount. This often requires significant work on the backend to clean, normalize, and validate the data before it ever reaches the visualization layer.</p>
    `,
  },
  {
    slug: "what-is-scada",
    title: "What is SCADA?",
    date: "May 2025",
    excerpt:
      "SCADA (Supervisory Control and Data Acquisition) systems combine software and hardware to help industries monitor processes, collect real-time data, improve operational efficiency, and reduce downtime. From manufacturing and energy to water treatment and transportation, SCADA systems play a critical role in modern industrial automation.",
    image: "/images/blog/scada.png",
    content: `
 <p>
    If you are not that familiar with SCADA systems and its functionality, 
    we hope that this blog answers certain questions you might have and 
    provides you with more clarity.
  </p>

  <p>
    To begin with, 
    <strong>Supervisory Control and Data Acquisition (SCADA)</strong> 
    is an amalgamation of software and hardware elements that allows 
    industrial organisations to:
  </p>

  <ul>
    <li>Control industrial processes locally or from remote locations</li>
    <li>Monitor, gather, and process real-time data</li>
    <li>
      Directly interact with devices like sensors, valves, pumps, motors, 
      and more through Human-Machine Interface (HMI) software
    </li>
    <li>Record events in a log file</li>
  </ul>

  <h2>Why are SCADA Systems Crucial in an Industrial Organisation?</h2>

  <p>
    SCADA systems are of paramount importance as they help in maintaining 
    efficiency, processing data to make smarter decisions, and communicating 
    system-related issues to help mitigate downtime.
  </p>

  <p>
    The fundamentals of SCADA architecture start with 
    <strong>Programmable Logic Controllers (PLCs)</strong> or 
    <strong>Remote Terminal Units (RTUs)</strong>.
  </p>

  <p>
    Both are microcomputers that communicate with an array of objects such as 
    HMIs, sensors, end devices, and factory machines. They route the extracted 
    information to computers equipped with SCADA software.
  </p>

  <p>
    SCADA software then distributes, processes, and displays the data, helping 
    operators and employees examine information and make informed decisions.
  </p>

  <h2>Who Uses SCADA?</h2>

  <p>
    Typically, SCADA systems are used by industries and companies operating 
    in both public and private sectors. They help maintain efficiency, 
    communicate system issues, distribute useful data, and reduce downtime.
  </p>

  <p>
    SCADA systems are highly scalable and can range from simple configurations 
    to large and complex industrial installations.
  </p>

  <p>
    Some of the industries where SCADA systems are widely used include:
  </p>

  <ul>
    <li>Food and Beverage</li>
    <li>Manufacturing</li>
    <li>Transportation</li>
    <li>Oil and Gas</li>
    <li>Power</li>
    <li>Recycling</li>
    <li>Water and Wastewater</li>
    <li>Energy</li>
  </ul>

  <p>
    Look around and you will notice some kind of SCADA system working behind 
    the scenes — whether it is maintaining refrigeration systems, ensuring 
    safety in refineries, or tracking your energy usage at home.
  </p>

  <p>
    With SCADA software, you can access real-time information and data from 
    different system components connected to the internet. The system is also 
    highly expandable, allowing you to add any number of control units and 
    sensors according to your requirements.
  </p>
    `,
  },
];

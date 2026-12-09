export type Service = {
  slug: string;
  /** Short name used in menus, cards and breadcrumbs. */
  name: string;
  /** Page H1 and the phrase people search for. */
  h1: string;
  /** <title>, kept under about 60 characters. */
  metaTitle: string;
  /** Meta description, 120 to 160 characters. */
  metaDescription: string;
  /** One line for cards and lists. */
  summary: string;
  intro: string;
  covers: { t: string; d: string }[];
  fit: string;
  how: string;
  stack: string[];
  faqs: { q: string; a: string }[];
  /** Pre-selects the type on the contact form. */
  contactType: "web" | "mobile" | "cloud" | "hardware" | "other";
  /** Optional proof: a link to something we actually built. */
  proof?: { text: string; to: "/work" | "/products/$slug"; slug?: string };
  related: string[];
};

export const services: Service[] = [
  {
    slug: "web-app-development",
    name: "Web apps",
    h1: "Custom web app development",
    metaTitle: "Custom Web App Development | Radixyn",
    metaDescription:
      "Radixyn builds custom web apps: SaaS products, dashboards, online stores and internal tools in React and TypeScript, with APIs and databases. Written scope first.",
    summary: "SaaS products, dashboards, online stores and internal tools.",
    intro:
      "A web app is the right tool when people need to log in, see live data and act on it. We build them end to end: the interface, the API, the database and the deployment.",
    covers: [
      { t: "SaaS products and customer portals", d: "Accounts, roles, billing hooks and the admin screens your team needs to run the product." },
      { t: "Dashboards and internal tools", d: "Replace spreadsheets and email threads with one screen that shows where the work stands." },
      { t: "Online stores", d: "Catalogue, cart, cash-on-delivery or card checkout, and order tracking. We built the store for Novis Health this way." },
      { t: "Free public tools", d: "Fast utilities that need no sign-up, like our own Humanizer and AI Checker." },
    ],
    fit: "You have a process that lives in spreadsheets, a product idea that needs a first version, or an old site that is slow and hard to change. Bring the problem. We will tell you whether a web app is the answer or whether something simpler will do.",
    how: "You get a working version early and a new one every week or two, so you can use it, react to it and change direction before money is wasted. At the end you get the code and the deployment.",
    stack: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "REST and GraphQL APIs"],
    contactType: "web",
    proof: { text: "See the online store we built for Novis Health", to: "/work" },
    related: ["mobile-app-development", "cloud-and-devops", "product-design"],
    faqs: [
      { q: "How much does a custom web app cost?", a: "It depends on what it has to do. We read your brief, split it into pieces we can size, and send a written scope with a price before any work starts. See how we price for the three ways to work with us." },
      { q: "How long does it take?", a: "That depends on the scope. We start with a focused first version you can use early, and the written scope includes a timeline so you know what to expect before you commit." },
      { q: "Do I own the code?", a: "Yes. Once the invoice is paid the code is yours, and we keep nothing exclusive." },
      { q: "Can you improve a web app someone else built?", a: "Yes. We start with a short audit of the existing code so we know what we are working with, then fix or extend it." },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile apps",
    h1: "iOS and Android app development",
    metaTitle: "iOS & Android App Development | Radixyn",
    metaDescription:
      "Radixyn builds iOS and Android apps, native in Swift and Kotlin or cross-platform in React Native, from first prototype to App Store and Google Play release.",
    summary: "iOS and Android apps, native or cross-platform.",
    intro:
      "We build mobile apps for people who need something on a phone: book, order, track, scan, get notified. We handle the app, the backend it talks to, and the store release.",
    covers: [
      { t: "Native iOS and Android", d: "Swift and Kotlin when you need the best performance or deep access to the camera, Bluetooth or sensors." },
      { t: "Cross-platform with React Native", d: "One codebase for both stores, which is usually faster and cheaper to ship and maintain." },
      { t: "Offline-first apps", d: "Apps that keep working without signal and sync when the connection returns." },
      { t: "App Store and Google Play release", d: "Developer accounts, listings, review feedback and updates after launch." },
    ],
    fit: "People already use your service on the web and want it on their phone, or your product only makes sense in someone's pocket. We start by asking whether it should be an app at all. Sometimes a fast mobile website does the job for a fraction of the cost, and we will say so.",
    how: "We build in short cycles and give you a test build to install on your own phone early, so you judge the real app and not screenshots.",
    stack: ["Swift", "Kotlin", "React Native", "TypeScript", "Push notifications", "REST APIs"],
    contactType: "mobile",
    related: ["web-app-development", "product-design", "cloud-and-devops"],
    faqs: [
      { q: "Native or cross-platform: which should I choose?", a: "If you need heavy graphics, advanced hardware access or the best possible feel on one platform, go native. For most business apps, React Native gets both platforms from one codebase with less cost. We recommend one after reading your brief." },
      { q: "Do you publish the app to the App Store and Google Play?", a: "Yes. We prepare the build, the listing and the review submission, and deal with feedback from the stores. The developer accounts stay in your name." },
      { q: "Can the app work offline?", a: "Yes. Offline-first design is part of how we build when your users have patchy connections." },
      { q: "What happens after launch?", a: "Apps need updates when phone systems change. You can ask us for fixes as needed or move to a monthly retainer." },
    ],
  },
  {
    slug: "cloud-and-devops",
    name: "Cloud and DevOps",
    h1: "Cloud infrastructure and DevOps",
    metaTitle: "Cloud Infrastructure & DevOps Services | Radixyn",
    metaDescription:
      "Radixyn sets up cloud infrastructure and DevOps: CI/CD pipelines, Terraform, Kubernetes, monitoring and alerts on AWS, Google Cloud or Azure.",
    summary: "Deployment pipelines, monitoring and infrastructure.",
    intro:
      "Good infrastructure is boring: every release goes out the same way, and you hear about a problem before your customers do. We build that on AWS, Google Cloud or Azure.",
    covers: [
      { t: "CI/CD pipelines", d: "Every change is tested and released automatically, so shipping is a button and not an event." },
      { t: "Infrastructure as code", d: "Terraform files describe your environments, so you can rebuild or copy them in minutes." },
      { t: "Containers and Kubernetes", d: "Packaging and running your services so they scale and recover on their own." },
      { t: "Monitoring and alerts", d: "Dashboards and alerts that tell you what broke and where, in plain terms." },
      { t: "Cloud cost review", d: "A line-by-line look at what you pay for and what you can switch off." },
    ],
    fit: "Releases are manual and nerve-racking, servers were set up by hand and nobody remembers how, or the cloud bill keeps growing without an explanation. We start with a short review and a written list of what to fix first.",
    how: "We change one thing at a time and keep the old way working until the new one is proven, so there is no big-bang switchover.",
    stack: ["AWS", "Google Cloud", "Azure", "Terraform", "Kubernetes", "GitHub Actions", "Docker"],
    contactType: "cloud",
    related: ["web-app-development", "code-audit", "iot-and-hardware-development"],
    faqs: [
      { q: "Which cloud provider do you use?", a: "AWS, Google Cloud and Azure. We work with the one you already use, or help you choose when you are starting." },
      { q: "Can you reduce our cloud bill?", a: "Often, yes. A cost review finds idle resources, oversized servers and missed discounts. We give you the list and you decide what to change." },
      { q: "Do you replace our developers?", a: "No. We set up the pipeline and infrastructure and leave your team able to run it, with documentation." },
      { q: "Do you offer ongoing support?", a: "Yes, as a monthly retainer or as one-off fixes, whichever suits you." },
    ],
  },
  {
    slug: "iot-and-hardware-development",
    name: "Hardware and IoT",
    h1: "IoT, firmware and device software development",
    metaTitle: "IoT & Firmware Development (ESP32, STM32) | Radixyn",
    metaDescription:
      "Radixyn builds IoT software: ESP32 and STM32 firmware, BLE and MQTT connectivity, and cloud dashboards with alerts for sensors and connected devices.",
    summary: "Firmware and software for connected devices.",
    intro:
      "A connected device is two products: the code on the device and the system that collects what it reports. We build both, from the board to the dashboard.",
    covers: [
      { t: "Firmware for ESP32 and STM32", d: "Code that reads sensors, controls hardware and runs reliably for a long time on small chips." },
      { t: "Device connectivity", d: "Bluetooth Low Energy, Wi-Fi and MQTT so devices talk to phones and to the cloud." },
      { t: "Dashboards for your devices", d: "A web view of every device, its latest readings and its history." },
      { t: "Alerts and automation", d: "A message to the right person when a reading goes out of range or a device goes quiet." },
    ],
    fit: "You have sensors or machines that should report somewhere, or a device that needs software before it can ship. We can start from a prototype board and your measurements, and work toward something you can deploy.",
    how: "We get a working end-to-end slice running first, one device sending real data to a real dashboard, and then widen it. That exposes the hard problems early.",
    stack: ["ESP32", "STM32", "BLE", "MQTT", "C and C++", "Time-series databases"],
    contactType: "hardware",
    related: ["cloud-and-devops", "web-app-development", "mobile-app-development"],
    faqs: [
      { q: "Do you design the hardware too?", a: "We focus on firmware, connectivity and the software around the device. We can work with your hardware team or the board you already have." },
      { q: "Which microcontrollers do you work with?", a: "ESP32 and STM32 are our main ones. Tell us what you have and we will say if it is a fit." },
      { q: "How do devices send data to the cloud?", a: "Usually over MQTT or HTTPS from Wi-Fi or cellular devices, and over Bluetooth to a phone for devices without direct internet." },
      { q: "Can you add a phone app for the device?", a: "Yes. We build the mobile app as well, so one team owns the whole chain." },
    ],
  },
  {
    slug: "product-design",
    name: "Product design",
    h1: "Product design and UI/UX",
    metaTitle: "Product Design & UI/UX Design | Radixyn",
    metaDescription:
      "Radixyn designs software people can use: UX flows, interface design, clickable prototypes and component libraries, built alongside the code.",
    summary: "Interfaces designed alongside the code.",
    intro:
      "Design that is thrown over a wall to developers loses detail on the way. We design and build together, so what you approved on screen is what gets shipped.",
    covers: [
      { t: "UX flows", d: "A map of what a person does from the first screen to getting the thing done, with the dead ends removed." },
      { t: "Interface design and prototypes", d: "Screens and a clickable prototype you can put in front of real users before anything is built." },
      { t: "Component libraries", d: "A set of buttons, forms and layouts so every new screen looks and behaves the same." },
      { t: "Fixing what already exists", d: "Usability and accessibility fixes for a product that works but frustrates people." },
    ],
    fit: "You are about to build something and want to test the idea cheaply, or your current product is hard to use and people drop off. We test with a prototype first, because changing a drawing is much cheaper than changing code.",
    how: "We design in the same tools the code uses, so components in the design match components in the product.",
    stack: ["Figma", "React", "Tailwind CSS", "Accessible components (WCAG)"],
    contactType: "other",
    related: ["web-app-development", "mobile-app-development", "code-audit"],
    faqs: [
      { q: "Do you design and build, or only design?", a: "Both, and we prefer both. We can also deliver design only if you have your own developers." },
      { q: "Will we get files we can keep?", a: "Yes. You get the design files and the component code." },
      { q: "Do you test designs with real users?", a: "We can run quick prototype tests with a handful of your real users and report what they struggled with." },
      { q: "Can you redesign our existing product?", a: "Yes. We start by finding where people get stuck, then fix those flows first instead of redrawing everything." },
    ],
  },
  {
    slug: "code-audit",
    name: "Audits",
    h1: "Software code audit and architecture review",
    metaTitle: "Software Code Audit & Architecture Review | Radixyn",
    metaDescription:
      "Radixyn reviews your existing code and architecture for bugs, security gaps and performance problems, and delivers a written fix list ranked by impact.",
    summary: "A review of your existing code or architecture, with a written list of fixes.",
    intro:
      "An audit answers a simple question: what is wrong with this software, and what should we fix first? You get the answer in writing, ranked by impact.",
    covers: [
      { t: "Code review", d: "Structure, bugs and how hard the code will be to change next year." },
      { t: "Security check", d: "Common web vulnerabilities, exposed secrets and out-of-date dependencies." },
      { t: "Performance", d: "Slow pages, slow database queries and oversized bundles, with the cause of each." },
      { t: "A written report", d: "A fix list ranked by impact, which you can hand to any developer, including us." },
    ],
    fit: "You inherited code from a previous developer, you are about to raise money or sell the company, or your app is slow and nobody knows why. An audit tells you where you stand before you spend on the wrong fix.",
    how: "We read the code and run the app, then write up what we found in plain language. We do not change anything during an audit unless you ask.",
    stack: ["Static analysis", "Dependency scanning", "Profiling", "Architecture review"],
    contactType: "other",
    related: ["cloud-and-devops", "web-app-development", "product-design"],
    faqs: [
      { q: "What do I get at the end?", a: "A written report with every finding explained and a fix list ranked by how much it matters." },
      { q: "Will you fix the problems too?", a: "If you want. The report works for any developer, so you can use us, your own team or someone else." },
      { q: "Do you need access to our production systems?", a: "No. We work from the code and a test environment, and never need your customers' data." },
      { q: "Can you audit code in any language?", a: "We mainly work in JavaScript and TypeScript, plus the mobile and embedded stacks listed on this page. Tell us what you have and we will say if it is a fit." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

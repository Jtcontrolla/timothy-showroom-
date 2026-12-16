/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TIMOTHY SHOWROOM — PRODUCT CATALOGUE
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the single source of truth for every product on the site.
 *  Add a product by appending an object below — it appears automatically in
 *  listings, category pages, search, related products, the sitemap and SEO.
 *
 *  REQUIRED FIELDS
 *    id, slug, title, description, category, format, price, image, status, createdAt
 *
 *  CATEGORY  (see src/data/categories.js)
 *    "short-course" | "pdf-guide" | "ebook" | "ai-resource" | "tech-resource"
 *
 *  STATUS
 *    "published"    → visible everywhere
 *    "coming-soon"  → only in "On the way" teasers, never purchasable
 *    "draft"        → never visible publicly
 *
 *  PAID PRODUCTS
 *    isFree: false, selarUrl: "https://selar.com/your-product"
 *    An empty or invalid selarUrl automatically shows a disabled "Coming Soon" button.
 *    Only https links on selar.com / selar.co are accepted as checkout links.
 *
 *  FREE PRODUCTS
 *    isFree: true, plus either
 *      downloadUrl: "/downloads/your-file.pdf"   (put the file in /public/downloads)
 *      externalUrl: "https://…"                  (Google Drive, Notion, etc.)
 *    With neither set, the button shows "Coming Soon".
 *
 *  OPTIONAL DETAIL FIELDS (shown on the product page when present)
 *    shortDescription, longDescription, ctaLabel, imagePosition ("50% 30%")
 *    Courses:  duration, learningFormat, level, whatYouWillLearn[], whoIsItFor[], requirements[]
 *    Guides:   fileFormat, pageCount, covers[], whatYouWillLearn[], whoIsItFor[]
 *    E-books:  author, publishedOn, fileFormat, pageCount, keyTopics[], whoIsItFor[]
 *    Flags:    featured (homepage featured collection), popular (popular section)
 *
 *  COVER ART
 *    Finished cover designs go in /public/assets/products/ and are shown in full
 *    colour at their exact shape — set imageAspect to the image's width / height
 *    (e.g. "1 / 1" for square, "4 / 3" for landscape). Photos in
 *    /public/assets/covers/ get the monochrome "TS edition" frame.
 *
 *  NOTE: Products without a selarUrl are placeholders (prices, durations and
 *  copy are examples) until their real Selar link and details are added.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const products = [
  // ── SHORT COURSES ──────────────────────────────────────────────────────────
  {
    id: "vibe-coding-course",
    slug: "ai-powered-vibe-coding",
    title: "AI-Powered Vibe Coding",
    description:
      "Learn how to use AI-powered development tools to plan, build, and launch modern websites and applications.",
    longDescription:
      "A hands-on short course on building real software with AI as your co-pilot. You will move from idea to deployed product using modern AI coding assistants, learning how to direct them with clear intent, review what they produce, and ship with confidence.",
    category: "short-course",
    format: "Short Course",
    price: 25000,
    currency: "NGN",
    image: "/assets/covers/img-1180.webp",
    imagePosition: "40% 45%",
    selarUrl: "",
    ctaLabel: "Enroll Now",
    duration: "3 Weeks",
    learningFormat: "Practical Online Course",
    level: "Beginner to Intermediate",
    whatYouWillLearn: [
      "Plan a product and turn it into clear, AI-ready instructions",
      "Build interfaces and features with AI coding assistants",
      "Review, debug and refine AI-generated code",
      "Deploy a working website or app to the web",
    ],
    whoIsItFor: [
      "Beginners who want to build software without years of theory",
      "Designers and creators who want to ship their own ideas",
      "Developers who want a faster AI-assisted workflow",
    ],
    requirements: ["A laptop with internet access", "Curiosity — no prior coding experience required"],
    featured: false,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["AI", "Vibe Coding", "Software Development", "Web Development"],
    createdAt: "2026-12-10",
  },
  {
    id: "ai-for-software-development",
    slug: "ai-for-software-development",
    title: "AI for Software Development",
    description:
      "Use AI across the full development lifecycle — from architecture and coding to testing and documentation.",
    longDescription:
      "A practical course for anyone writing software who wants to work faster and smarter with AI. Learn proven workflows for using AI assistants in planning, implementation, testing, refactoring and documentation.",
    category: "short-course",
    format: "Short Course",
    price: 25000,
    currency: "NGN",
    image: "/assets/covers/img-1420.webp",
    imagePosition: "35% 55%",
    selarUrl: "",
    ctaLabel: "Enroll Now",
    duration: "4 Weeks",
    learningFormat: "Practical Online Course",
    level: "Intermediate",
    whatYouWillLearn: [
      "Design features and systems with AI as a thinking partner",
      "Write, refactor and test code with AI assistants",
      "Generate useful documentation automatically",
      "Avoid common pitfalls of AI-generated code",
    ],
    whoIsItFor: ["Junior and mid-level developers", "Computer science students", "Self-taught programmers"],
    requirements: ["Basic programming knowledge in any language", "A laptop with internet access"],
    featured: false,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["AI", "Software Development", "Coding", "Productivity"],
    createdAt: "2026-11-28",
  },
  {
    id: "ai-powered-cybersecurity",
    slug: "ai-powered-cybersecurity",
    title: "AI-Powered Cybersecurity",
    description:
      "Understand how AI is changing digital security, and use AI tools to protect yourself, your projects and your clients.",
    longDescription:
      "An accessible introduction to cybersecurity in the age of AI. Learn the core security concepts every builder should know and how AI tools can help you spot risks, review configurations and stay safer online.",
    category: "short-course",
    format: "Short Course",
    price: 20000,
    currency: "NGN",
    image: "/assets/covers/img-1419.webp",
    imagePosition: "50% 55%",
    selarUrl: "",
    ctaLabel: "Enroll Now",
    duration: "3 Weeks",
    learningFormat: "Practical Online Course",
    level: "Beginner",
    whatYouWillLearn: [
      "Core cybersecurity concepts in plain language",
      "How attackers are using AI — and how defenders respond",
      "Using AI tools to review and harden your setup",
      "Everyday security habits for builders and creators",
    ],
    whoIsItFor: ["Developers and tech enthusiasts", "Small business owners", "Anyone curious about security"],
    requirements: ["A laptop with internet access"],
    featured: false,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["AI", "Cybersecurity", "Security"],
    createdAt: "2026-11-12",
  },
  {
    id: "ai-video-motion-design",
    slug: "create-stunning-videos-and-motion-designs-with-ai",
    title: "Create Stunning Videos & Motion Designs with AI",
    description:
      "Produce cinematic videos, motion graphics and social content using today's AI creative tools.",
    longDescription:
      "A creative short course on AI-assisted video production. Learn to script, generate, edit and polish engaging video and motion design content for social media, brands and personal projects.",
    category: "short-course",
    format: "Short Course",
    price: 20000,
    currency: "NGN",
    image: "/assets/covers/img-1298.webp",
    imagePosition: "50% 40%",
    selarUrl: "",
    ctaLabel: "Enroll Now",
    duration: "2 Weeks",
    learningFormat: "Practical Online Course",
    level: "Beginner",
    whatYouWillLearn: [
      "Plan and script short-form video with AI",
      "Generate visuals and motion with AI tools",
      "Edit, pace and finish content that holds attention",
      "Build a repeatable content workflow",
    ],
    whoIsItFor: ["Content creators", "Marketers and brand builders", "Designers moving into motion"],
    requirements: ["A laptop or capable smartphone", "Internet access"],
    featured: false,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["AI", "Video", "Motion Design", "Content Creation"],
    createdAt: "2026-10-30",
  },
  {
    // Example of a "coming soon" product: shown only in teaser sections.
    id: "ai-productivity-workflows-course",
    slug: "ai-tools-for-productivity-and-digital-workflows",
    title: "AI Tools for Productivity & Digital Workflows",
    description: "Automate the busywork and build calm, efficient digital workflows with AI.",
    category: "short-course",
    format: "Short Course",
    price: 15000,
    currency: "NGN",
    image: "/assets/covers/img-1183.webp",
    imagePosition: "50% 70%",
    selarUrl: "",
    duration: "2 Weeks",
    learningFormat: "Practical Online Course",
    featured: false,
    popular: false,
    isFree: false,
    status: "coming-soon",
    tags: ["AI", "Productivity", "Automation"],
    createdAt: "2026-12-14",
  },
  {
    // Example of a draft: never shown publicly.
    id: "building-modern-websites-with-ai",
    slug: "building-modern-websites-with-ai",
    title: "Building Modern Websites with AI",
    description: "Draft course — not visible on the website until its status is changed to published.",
    category: "short-course",
    format: "Short Course",
    price: 30000,
    currency: "NGN",
    image: "/assets/covers/img-1299.webp",
    selarUrl: "",
    featured: false,
    popular: false,
    isFree: false,
    status: "draft",
    tags: ["AI", "Web Development"],
    createdAt: "2026-12-15",
  },

  // ── PDF GUIDES ─────────────────────────────────────────────────────────────
  {
    id: "cinematic-websites-with-ai",
    slug: "cinematic-websites-with-ai",
    title: "Cinematic Websites with AI",
    description:
      "Build scroll-driven 3D websites with Claude Code: a drone video that plays as you scroll, clickable hotspots and glass panels. No Three.js, no code to write.",
    shortDescription: "Build immersive, scroll-driven 3D websites with Claude Code. No Three.js. No code to write.",
    longDescription:
      "Have you seen those websites where you scroll and it feels like you're flying through a building? This guide shows you how to build one with AI, step by step. It's the exact method behind a full cinematic website for Rimac, the electric hypercar brand: a drone video becomes the background of the whole site, moving forward when you scroll down and backward when you scroll up, with clickable cars and specs in glass panels. It looks and feels 3D, with no 3D modelling and no Three.js.",
    category: "pdf-guide",
    format: "PDF Guide",
    price: 2000,
    currency: "NGN",
    image: "/assets/products/cinematic-websites-with-ai.webp",
    imageAspect: "1 / 1",
    selarUrl: "https://selar.com/m14873769k",
    ctaLabel: "Get This Guide",
    fileFormat: "PDF + prompt (.txt)",
    pageCount: 26,
    covers: [
      "Why a scroll-controlled video beats the slow, complicated Three.js route",
      "The toolkit: Claude Code (or Cursor, Codex, Lovable) and the 3 AI skills you need, with install commands",
      "A 7-step workflow with real screenshots, from empty folder to live website",
      "Finding the right drone footage, and using it legally for client work",
      "The video-encoding fix that stops choppy, stuttering scrolling",
      "The exact prompt used for the Rimac build, plus how to swap in any brand",
      "Follow-up prompts for common problems, free deployment on Vercel and a launch checklist",
      "Bonus: the prompt as a .txt file you can paste straight into Claude Code",
    ],
    whoIsItFor: [
      "Web designers and freelancers who want to charge more for premium, immersive websites",
      "Founders and brands who want a \"wow\" website without hiring a 3D developer",
      "Anyone using AI tools who wants results that don't look AI-generated",
    ],
    requirements: ["A computer", "A Claude plan for Claude Code (or another AI builder)", "One video. No coding experience required"],
    featured: true,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["Claude Code", "3D", "Scroll", "Web Design", "AI", "Prompts", "Vercel"],
    createdAt: "2026-12-17",
  },
  {
    id: "master-the-ai-prompt",
    slug: "master-the-ai-prompt",
    title: "Master the AI Prompt: 44 Designs, 44 Prompts",
    description:
      "44 clean, modern designs, each with the prompt that made it. Copy the prompt, change the highlighted words to your own, and generate. No design experience needed.",
    shortDescription: "44 modern designs, each with a prompt you can copy. Change the yellow words, generate, and post.",
    longDescription:
      "You type \"make me a professional flyer\" and AI gives you something crowded, shiny and fake. The problem is usually not the AI. It's the prompt. This guide shows you how to ask for clean, modern, minimal designs, even if you have never designed anything before. You see a finished design, and right under it is a prompt written for that style.",
    category: "pdf-guide",
    format: "PDF Guide",
    price: 3000,
    currency: "NGN",
    image: "/assets/products/master-the-ai-prompt.webp",
    imageAspect: "1 / 1",
    selarUrl: "https://selar.com/7mh58xy646",
    ctaLabel: "Get This Guide",
    fileFormat: "PDF",
    pageCount: 69,
    covers: [
      "11 concept posters and 8 YouTube thumbnails",
      "7 product and app designs and 6 glass-style designs",
      "5 portrait designs, 4 carousel and type designs, 3 agency ads",
      "A blank prompt template and a checklist to use before you post",
    ],
    whatYouWillLearn: [
      "The seven parts of a strong prompt",
      "How to choose light, colours and materials",
      "Why some designs look like AI, and how to avoid it",
      "How to fix a bad result without starting again",
      "Which AI tool to use for which job",
    ],
    whoIsItFor: ["Business owners", "Content creators and social media managers", "Students and designers who want better results from AI"],
    requirements: ["Your own account with an AI image tool, such as ChatGPT or Gemini"],
    featured: true,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["AI", "Prompts", "Design", "Flyers", "Thumbnails", "ChatGPT", "Gemini"],
    createdAt: "2026-12-16",
  },
  {
    id: "ai-development-tools-guide",
    slug: "a-practical-guide-to-ai-development-tools",
    title: "A Practical Guide to AI Development Tools",
    description:
      "ChatGPT, Claude Code, Lovable, Bolt, Replit, v0: a short, visual map of which AI tool to pick up, when, and how to join them into one way of working.",
    longDescription:
      "There are so many AI tools that build software, and most people don't know which one to open first. So they try three, get three half-finished apps, and quit. You don't need every tool. You need to know which one to pick up, and when. This short, visual guide gives you a clear map of today's AI tools, what each one is good at, and how to join them into one way of working.",
    category: "pdf-guide",
    format: "PDF Guide",
    price: 2500,
    currency: "NGN",
    image: "/assets/products/practical-guide-ai-development-tools.webp",
    imageAspect: "1 / 1",
    selarUrl: "https://selar.com/9uv6034724",
    ctaLabel: "Get This Guide",
    fileFormat: "PDF",
    pageCount: 27,
    covers: [
      "Categories of AI development tools and their use cases",
      "Choosing the right AI tool for different development tasks",
      "Setting up an AI-assisted development environment",
      "Practical workflows, from idea generation to deployment",
      "Combining AI tools to improve productivity",
    ],
    whatYouWillLearn: [
      "Choose the right AI tool for each task",
      "Set up a productive AI development workflow",
      "Understand how different AI tools work together",
      "Avoid unnecessary tools and tool overload",
    ],
    whoIsItFor: [
      "Developers exploring AI development tools",
      "Beginners getting started with AI-assisted coding",
      "Software engineers improving their workflow",
      "Tech leads evaluating AI tools for their teams",
    ],
    featured: false,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["AI", "Developer Tools", "AI Coding", "Claude Code", "Lovable", "Software Development"],
    createdAt: "2026-12-15",
  },

  // ── E-BOOKS ────────────────────────────────────────────────────────────────
  {
    id: "building-with-ai",
    slug: "building-with-ai-a-practical-introduction",
    title: "Building with AI: A Practical Introduction",
    description:
      "AI makes you faster. It does not make you think. Learn to bring the idea, the plan and the judgment, and let AI do the heavy lifting at speed.",
    longDescription:
      "Millions of people now have the most powerful creative tools ever made, and most of what they produce looks the same: generic websites, empty captions, and apps that break on the second screen. The problem isn't the AI. It's what people feed it. Every chapter shows a real example of what goes wrong, why it happens and exactly how to fix it, with weak and strong prompts side by side and an exercise you can do right away.",
    category: "ebook",
    format: "E-book",
    price: 2500,
    currency: "NGN",
    image: "/assets/products/building-with-ai.webp",
    imageAspect: "1 / 1",
    selarUrl: "https://selar.com/a416116945",
    ctaLabel: "Get the E-book",
    author: "Timothy-Jacob Miyenseigha",
    fileFormat: "PDF",
    pageCount: 111,
    keyTopics: [
      "What AI is, what it's good at, and where it fails",
      "The Builder's Loop: Think, Execute, Judge, Refine",
      "Writing prompts the way professionals write briefs",
      "Real workflows for writing, design, software, images, video and research",
      "Shipping an app with ChatGPT, Claude Code, Cursor, Lovable, Supabase, GitHub and Vercel, and the security mistakes that leak user data",
      "Bonus templates: PRD, design and writing briefs, prompt library, review checklists and a 30-day builder plan",
    ],
    whoIsItFor: ["Complete beginners", "Non-technical founders", "Creators, freelancers and students", "Anyone whose AI results feel \"fine but generic\""],
    featured: true,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["AI", "Beginners", "Prompts", "Software Development", "Design", "Writing"],
    createdAt: "2026-12-14",
  },
  {
    id: "ambiguous-assimilation",
    slug: "ambiguous-assimilation",
    title: "Ambiguous Assimilation: When the World Thinks for Us",
    description:
      "Trends, quotes, podcasts, AI and endless opinions feel informative, but they can quietly replace your own thinking. Learn to think for yourself before something else does it for you.",
    longDescription:
      "There is a quiet problem spreading through modern life. It hides inside trends, quotes, advice videos, memes, podcasts, AI tools and endless opinions. It feels productive, informed and smart, but it is slowly killing independent thought. Ambiguous assimilation is absorbing everything from everywhere without thinking anything through. This is not an anti-technology book: it shows you how to slow down, think deliberately and stay the author of your own mind.",
    category: "ebook",
    format: "E-book",
    price: 3000,
    currency: "NGN",
    image: "/assets/products/ambiguous-assimilation.webp",
    imageAspect: "4 / 3",
    selarUrl: "https://selar.com/149244l747",
    ctaLabel: "Get the E-book",
    author: "Timothy-Jacob Miyenseigha",
    fileFormat: "PDF",
    pageCount: 62,
    keyTopics: [
      "Why so many people now sound like compilations instead of themselves",
      "How repetition replaces reasoning until a lie stops feeling like a lie",
      "How social media reprograms belief systems, not just opinions",
      "The line between using AI to think better and surrendering your mind to it",
      "Six practical habits that rebuild your ability to think for yourself",
      "The Belief Audit and a 30-Day Independent Thinking Plan",
    ],
    whoIsItFor: ["Anyone who wants to think more clearly", "Heavy social media and AI users", "Readers interested in mindset, psychology and personal growth"],
    featured: true,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["Critical Thinking", "Personal Growth", "Mindset", "Social Media", "AI", "Psychology"],
    createdAt: "2026-12-13",
  },
  {
    id: "be-someone-life-can-trust",
    slug: "be-someone-life-can-trust",
    title: "Be Someone Life Can Trust",
    description:
      "Building the value, character and capacity that make success last. Value is the real currency: not hype, not noise, not entitlement.",
    longDescription:
      "Everyone wants results fast: money, visibility, success, influence. Very few stop to ask the deeper question: am I becoming valuable enough to sustain what I'm praying for? This is not motivational talk. It is lived experience from years of working under different leaders, serving under pressure and training hundreds of people. Opportunities come because you are useful, reliable and trustworthy.",
    category: "ebook",
    format: "E-book",
    price: 3000,
    currency: "NGN",
    image: "/assets/products/be-someone-life-can-trust.webp",
    imageAspect: "4 / 3",
    selarUrl: "https://selar.com/4qyu734m37",
    ctaLabel: "Get the E-book",
    author: "Timothy-Jacob Miyenseigha",
    fileFormat: "PDF",
    pageCount: 56,
    keyTopics: [
      "Why value, not wishes, brings money and opportunity",
      "Why character multiplies skill",
      "Why humility is not weakness but strategy",
      "How to respond instead of react",
      "Why serving comes before leading",
      "A Value Audit and a 30-Day Trust-Building Plan",
    ],
    whoIsItFor: ["Founders and employees", "Freelancers and marketers", "Students and anyone still finding their path"],
    featured: false,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["Personal Growth", "Leadership", "Career Growth", "Character", "Work Ethic", "Mentorship"],
    createdAt: "2026-12-12",
  },
  {
    id: "modern-ai-toolkit",
    slug: "the-modern-ai-toolkit",
    title: "The Modern AI Toolkit",
    description:
      "A concise e-book on the AI tools and habits that help you learn faster, work smarter and create more.",
    category: "ebook",
    format: "E-book",
    price: 3000,
    currency: "NGN",
    image: "/assets/covers/img-1526.webp",
    imagePosition: "50% 30%",
    selarUrl: "",
    ctaLabel: "Purchase E-book",
    author: "Timothy",
    fileFormat: "PDF",
    keyTopics: ["AI for learning", "AI for work and productivity", "AI for creative projects", "Building an AI-first routine"],
    whoIsItFor: ["Students", "Working professionals", "Creators getting started with AI"],
    featured: false,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["AI", "Productivity", "Toolkit"],
    createdAt: "2026-12-05",
  },

  // ── FREE GIFTS ─────────────────────────────────────────────────────────────
  {
    id: "free-ai-prompt-collection",
    slug: "free-ai-prompt-collection",
    title: "Free AI Prompt Collection",
    description:
      "A starter collection of practical prompts for writing, coding, design and everyday productivity.",
    category: "ai-resource",
    format: "AI Prompt Pack",
    price: 0,
    currency: "NGN",
    image: "/assets/covers/img-1301.webp",
    imagePosition: "50% 70%",
    isFree: true,
    downloadUrl: "", // e.g. "/downloads/free-ai-prompt-collection.pdf"
    externalUrl: "",
    ctaLabel: "Get Free Prompts",
    fileFormat: "PDF",
    featured: false,
    popular: false,
    status: "published",
    tags: ["AI", "Prompts", "Free"],
    createdAt: "2026-12-01",
  },
  {
    id: "free-developer-resource-pack",
    slug: "free-developer-resource-pack",
    title: "Free Developer Resource Pack",
    description: "A curated pack of tools, references and starter resources for new and growing developers.",
    category: "tech-resource",
    format: "Digital Resource",
    price: 0,
    currency: "NGN",
    image: "/assets/covers/img-1180.webp",
    imagePosition: "70% 60%",
    isFree: true,
    downloadUrl: "",
    externalUrl: "",
    ctaLabel: "Download Resource",
    featured: false,
    popular: false,
    status: "published",
    tags: ["Developers", "Resources", "Free"],
    createdAt: "2026-11-15",
  },
  {
    id: "free-practical-technology-guide",
    slug: "free-practical-technology-guide",
    title: "Free Practical Technology Guide",
    description: "A short, practical guide to getting more out of the technology you already use every day.",
    category: "pdf-guide",
    format: "PDF Guide",
    price: 0,
    currency: "NGN",
    image: "/assets/covers/img-1299.webp",
    imagePosition: "75% 40%",
    isFree: true,
    downloadUrl: "",
    externalUrl: "",
    ctaLabel: "Get Free Guide",
    fileFormat: "PDF",
    featured: false,
    popular: false,
    status: "published",
    tags: ["Technology", "Guide", "Free"],
    createdAt: "2026-10-25",
  },
];

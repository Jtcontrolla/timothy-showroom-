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
 *  NOTE: The entries below are demonstration placeholders. Prices, durations
 *  and copy are examples to be replaced with the real product details.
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
    featured: true,
    popular: true,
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
    featured: true,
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
    popular: true,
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
    featured: true,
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
    id: "cinematic-3d-scroll-website",
    slug: "build-a-cinematic-3d-scroll-driven-website",
    title: "Build a Cinematic 3D Scroll-Driven Website",
    description:
      "A practical PDF guide covering the tools, workflow, development process and prompts required to create an immersive, scroll-driven website using modern frontend technologies and AI-assisted development.",
    shortDescription:
      "The tools, workflow and prompts behind immersive, scroll-driven websites — built with AI-assisted development.",
    category: "pdf-guide",
    format: "PDF Guide",
    price: 2500,
    currency: "NGN",
    image: "/assets/covers/img-1299.webp",
    imagePosition: "30% 50%",
    selarUrl: "",
    ctaLabel: "Get This Guide",
    fileFormat: "PDF",
    covers: [
      "The modern toolset for cinematic web experiences",
      "Structuring a scroll-driven story, section by section",
      "Animating with scroll: timing, pacing and performance",
      "The exact AI prompts used throughout the build",
    ],
    whatYouWillLearn: [
      "Plan an immersive website before writing code",
      "Combine frontend tools and AI to build it faster",
      "Keep heavy visuals smooth on real devices",
    ],
    whoIsItFor: ["Frontend developers", "Web designers", "Creative technologists"],
    featured: true,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["3D", "Web Development", "Animation", "AI", "Prompts"],
    createdAt: "2026-12-12",
  },
  {
    id: "mastering-ai-prompts",
    slug: "mastering-ai-prompts-for-better-results",
    title: "Mastering AI Prompts for Better Results",
    description:
      "Write clearer prompts and get dramatically better output from AI tools for writing, coding, design and research.",
    category: "pdf-guide",
    format: "PDF Guide",
    price: 2500,
    currency: "NGN",
    image: "/assets/covers/img-1301.webp",
    imagePosition: "50% 35%",
    selarUrl: "",
    ctaLabel: "Get This Guide",
    fileFormat: "PDF",
    covers: [
      "How AI models interpret your instructions",
      "A reusable structure for high-quality prompts",
      "Prompt patterns for writing, coding and design",
      "Iterating: how to fix a prompt that isn't working",
    ],
    whatYouWillLearn: ["Communicate intent clearly to AI", "Get consistent, usable results", "Build your own prompt library"],
    whoIsItFor: ["Anyone using AI tools daily", "Students and professionals", "Creators and developers"],
    featured: false,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["AI", "Prompt Engineering", "Prompts", "Productivity"],
    createdAt: "2026-11-20",
  },
  {
    id: "ai-development-tools-guide",
    slug: "a-practical-guide-to-ai-development-tools",
    title: "A Practical Guide to AI Development Tools",
    description:
      "A clear map of today's AI development tools — what each one is good at, and how to combine them into a productive workflow.",
    category: "pdf-guide",
    format: "PDF Guide",
    price: 3000,
    currency: "NGN",
    image: "/assets/covers/img-1431.webp",
    imagePosition: "35% 50%",
    selarUrl: "",
    ctaLabel: "Get This Guide",
    fileFormat: "PDF",
    covers: [
      "Categories of AI development tools and when to use each",
      "Setting up an AI-assisted development environment",
      "Practical workflows from idea to deployment",
    ],
    whatYouWillLearn: ["Choose the right AI tool for each task", "Set up a productive AI workflow", "Avoid tool overload"],
    whoIsItFor: ["Developers exploring AI tools", "Beginners starting with AI coding", "Tech leads evaluating tools"],
    featured: false,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["AI", "Developer Tools", "Software Development"],
    createdAt: "2026-11-05",
  },

  // ── E-BOOKS ────────────────────────────────────────────────────────────────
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
    featured: true,
    popular: false,
    isFree: false,
    status: "published",
    tags: ["AI", "Productivity", "Toolkit"],
    createdAt: "2026-12-05",
  },
  {
    id: "building-with-ai",
    slug: "building-with-ai-a-practical-introduction",
    title: "Building with AI: A Practical Introduction",
    description:
      "A beginner-friendly introduction to building real projects with AI — no hype, just practical steps.",
    category: "ebook",
    format: "E-book",
    price: 3000,
    currency: "NGN",
    image: "/assets/covers/img-1183.webp",
    imagePosition: "30% 45%",
    selarUrl: "",
    ctaLabel: "Purchase E-book",
    author: "Timothy",
    fileFormat: "PDF",
    keyTopics: ["What AI can (and can't) do for builders", "Your first AI-assisted project", "From prototype to something people use"],
    whoIsItFor: ["Complete beginners", "Non-technical founders", "Curious creators"],
    featured: false,
    popular: true,
    isFree: false,
    status: "published",
    tags: ["AI", "Beginners", "Software Development"],
    createdAt: "2026-10-18",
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

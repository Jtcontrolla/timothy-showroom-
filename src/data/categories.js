/**
 * Product categories. `id` is what products reference in their `category` field.
 * `icon` is a lucide-react icon name (see src/components/ui/CategoryIcon.js).
 */
export const categories = [
  {
    id: "short-course",
    label: "Short Courses",
    singular: "Short Course",
    description: "Compact, skill-focused programs you can finish in weeks, not semesters.",
    icon: "GraduationCap",
    href: "/short-courses",
    cta: "Explore Course",
  },
  {
    id: "pdf-guide",
    label: "PDF Guides",
    singular: "PDF Guide",
    description: "Practical, step-by-step guides with workflows you can apply today.",
    icon: "FileText",
    href: "/guides?type=pdf-guide",
    cta: "View Guide",
  },
  {
    id: "ebook",
    label: "E-books",
    singular: "E-book",
    description: "Focused reads on AI, software and digital skills.",
    icon: "BookOpen",
    href: "/guides?type=ebook",
    cta: "View E-book",
  },
  {
    id: "ai-resource",
    label: "AI Resources",
    singular: "AI Resource",
    description: "Prompt packs and AI toolkits for building, designing and creating.",
    icon: "Sparkles",
    href: "/guides?type=ai-resource",
    cta: "View Resource",
  },
  {
    id: "tech-resource",
    label: "Technology Resources",
    singular: "Technology Resource",
    description: "Templates, kits and references for developers and creators.",
    icon: "Cpu",
    href: "/products?category=tech-resource",
    cta: "View Resource",
  },
];

export const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));

export function getCategory(id) {
  return categoryMap[id] || null;
}

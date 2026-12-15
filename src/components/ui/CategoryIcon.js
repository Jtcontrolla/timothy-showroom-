import { BookOpen, Cpu, FileText, GraduationCap, Layers, Sparkles } from "lucide-react";

const ICONS = { BookOpen, Cpu, FileText, GraduationCap, Sparkles, Layers };

export default function CategoryIcon({ name, className }) {
  const Icon = ICONS[name] || Layers;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}

import { LogoMark } from "@/components/ui/Logo";

export default function Loading() {
  return (
    <div className="flex min-h-[80svh] items-center justify-center" role="status" aria-label="Loading">
      <LogoMark className="h-12 w-12 animate-pulse text-fg" />
    </div>
  );
}

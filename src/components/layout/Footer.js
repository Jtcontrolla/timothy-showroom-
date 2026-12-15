import Link from "next/link";
import Logo, { LogoMark } from "@/components/ui/Logo";
import SocialIcons from "@/components/ui/SocialIcons";
import BackToTop from "@/components/ui/BackToTop";
import CurrentYear from "@/components/ui/CurrentYear";
import { siteConfig } from "@/data/siteConfig";
import { categories } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-bg-2 sm:mt-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-pretty leading-relaxed text-muted">{siteConfig.footerDescription}</p>
            <SocialIcons className="mt-8" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow mb-5">Showroom</p>
              <ul className="space-y-3">
                {siteConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-fg-2 transition hover:text-fg hover:underline hover:decoration-accent hover:underline-offset-4">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Categories</p>
              <ul className="space-y-3">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link href={c.href} className="text-sm text-fg-2 transition hover:text-fg hover:underline hover:decoration-accent hover:underline-offset-4">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Legal</p>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy" className="text-sm text-fg-2 transition hover:text-fg">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-sm text-fg-2 transition hover:text-fg">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
              <p className="mt-8 text-xs leading-relaxed text-muted">Payments are processed securely by Selar.</p>
            </div>
          </nav>
        </div>

        <div aria-hidden="true" className="pointer-events-none mt-16 flex select-none items-end justify-between gap-6 text-fg/[0.06]">
          <span className="text-[17vw] font-semibold leading-[0.8] tracking-[-0.06em] lg:text-[13rem]">SHOWROOM</span>
          <LogoMark className="mb-2 hidden h-24 w-24 shrink-0 text-fg/20 lg:block" framed={false} accent={false} />
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            © <CurrentYear /> {siteConfig.name}. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

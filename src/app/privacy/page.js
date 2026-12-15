import LegalPage from "@/components/ui/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Timothy Showroom handles your information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="Timothy Showroom is a place to discover products. It is designed to collect as little information about you as possible."
      updated="December 2026"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy" },
      ]}
    >
      <section>
        <h2>What this website collects</h2>
        <p>
          Timothy Showroom does not have user accounts, sign-up forms, a shopping cart or a payment system. Browsing the showroom does not require you to share any personal
          information.
        </p>
        <p>The website stores a single preference in your browser’s local storage — your chosen light or dark theme — so the site looks the way you left it. This never leaves your device.</p>
      </section>
      <section>
        <h2>Purchases on Selar</h2>
        <p>
          When you choose to buy a product, you are taken to Selar to complete your purchase. Payment details, contact information and order records are collected and processed by
          Selar under its own privacy policy and terms. Timothy Showroom never sees or stores your card or payment information.
        </p>
      </section>
      <section>
        <h2>Free resources and external links</h2>
        <p>
          Some free resources are downloaded directly from this website; others open on third-party services (for example a file-sharing service). Links to social media platforms
          and Medium take you to those services, which have their own privacy practices.
        </p>
      </section>
      <section>
        <h2>Hosting</h2>
        <p>Like any website, the hosting provider may automatically process technical information such as IP addresses in server logs to deliver and secure the site.</p>
      </section>
      <section>
        <h2>Changes and questions</h2>
        <p>This policy may be updated as the showroom grows. For questions, reach out through any of the social channels listed in the footer.</p>
      </section>
    </LegalPage>
  );
}

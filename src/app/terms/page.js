import LegalPage from "@/components/ui/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description: "Terms for using Timothy Showroom and its digital products.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The ground rules for using Timothy Showroom and the digital products presented here."
      updated="December 2026"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Terms & Conditions", path: "/terms" },
      ]}
    >
      <section>
        <h2>About the showroom</h2>
        <p>
          Timothy Showroom presents digital products — short courses, guides, e-books and resources. The website itself does not sell or deliver paid products; it links to each
          product’s page on Selar, where checkout and delivery take place.
        </p>
      </section>
      <section>
        <h2>Purchases</h2>
        <ul>
          <li>All paid purchases are completed on Selar and are subject to Selar’s terms, including its payment and refund policies.</li>
          <li>Prices are shown in Nigerian Naira (₦). The price on the Selar checkout page is the final price.</li>
          <li>Products marked “Coming Soon” cannot be purchased yet.</li>
        </ul>
      </section>
      <section>
        <h2>Using the products</h2>
        <ul>
          <li>Products are licensed for your personal use. Please don’t resell, redistribute or publicly share paid materials.</li>
          <li>Free gifts may be used for personal learning. Sharing a link to the Free Gifts page is always welcome.</li>
          <li>Content is educational. Results depend on how you apply what you learn.</li>
        </ul>
      </section>
      <section>
        <h2>Intellectual property</h2>
        <p>The Timothy Showroom name, TS logo, website design and product content belong to their creator unless stated otherwise.</p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>These terms may be updated from time to time. Continued use of the website means you accept the current version.</p>
      </section>
    </LegalPage>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = generateMetadata({
  title: "Terms of Service",
  description: "The terms that apply to using the Shadow Market website and engaging our services.",
});

const UPDATED = "30 December 2026";

export default function TermsOfServicePage() {
  const { legal, contact, location } = SITE_CONFIG;

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold text-[hsl(var(--foreground))] mb-2">Terms of Service</h1>
      <p className="text-sm text-[hsl(var(--muted-foreground))] mb-10">Last updated: {UPDATED}</p>

      <div className="space-y-8 text-[hsl(var(--foreground))] leading-relaxed">
        <section>
          <h2 className="text-2xl font-semibold mb-3">1. About us</h2>
          <p>
            This website is run by {legal.entity}, a {legal.type.toLowerCase()} (Proprietor: {legal.proprietor}
            {legal.gstin ? `, GSTIN ${legal.gstin}` : ""}), {location.address}. By using this site you agree to these
            terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">2. Our services</h2>
          <p>
            We provide digital marketing (advertising on Meta and Google, social media, search optimisation) and
            software development (websites, mobile apps, business software, chat and automation tools) to businesses.
            The scope, price, timeline and deliverables of any work are set out in a written proposal or agreement with
            each client. Nothing on this website is a binding offer.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">3. Results</h2>
          <p>
            Marketing results depend on many things outside our control, including the market, the budget and the
            advertising platforms. We do not guarantee any particular number of leads, sales or revenue. Any figure
            shown on this site describes past work and is not a promise of future results.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">4. Payments and refunds</h2>
          <p>
            Fees, payment schedule and cancellation terms are stated in each client&apos;s proposal or agreement.
            Advertising spend paid to Meta, Google or other platforms is paid for the client&apos;s campaigns and is
            not refundable by us. If you believe you were charged in error, email{" "}
            <a className="underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">5. Client responsibilities</h2>
          <p>
            Clients are responsible for the accuracy of what they ask us to publish and for having permission to
            contact the people on any list they give us. We do not send messages or place calls to people who have not
            agreed to be contacted, and we stop when a person asks us to.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">6. Use of this website</h2>
          <p>
            You may use this site to learn about our services and to contact us. You may not misuse it, attempt to
            access it in an unauthorised way, or copy its content for commercial use without our permission.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">7. Third-party platforms</h2>
          <p>
            Our work uses third-party platforms such as Meta, Google and WhatsApp, each with its own terms and
            policies. Names and logos of other companies on this site belong to their owners; mentioning a platform
            does not mean we are endorsed by it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">8. Liability</h2>
          <p>
            This site is provided as it is. To the extent the law allows, we are not liable for indirect or
            consequential loss arising from use of this site. Our liability for client work is as stated in the
            client&apos;s agreement.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">9. Governing law</h2>
          <p>These terms are governed by the laws of India. The courts at Coimbatore, Tamil Nadu have jurisdiction.</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">10. Contact</h2>
          <p>
            Email{" "}
            <a className="underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>{" "}
            or call {contact.phone}. See also our{" "}
            <Link className="underline" href="/privacy-policy">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

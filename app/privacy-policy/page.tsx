import { Metadata } from "next";
import Link from "next/link";
import { generateMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = generateMetadata({
  title: "Privacy Policy",
  description:
    "How Shadow Market collects, uses and protects personal information, including how we use WhatsApp and how to opt out.",
});

const UPDATED = "30 December 2026";

export default function PrivacyPolicyPage() {
  const { legal, contact, location } = SITE_CONFIG;

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold text-[hsl(var(--foreground))] mb-2">Privacy Policy</h1>
      <p className="text-sm text-[hsl(var(--muted-foreground))] mb-10">Last updated: {UPDATED}</p>

      <div className="space-y-8 text-[hsl(var(--foreground))] leading-relaxed">
        <section>
          <h2 className="text-2xl font-semibold mb-3">1. Who we are</h2>
          <p>
            This website is run by {legal.entity}, a {legal.type.toLowerCase()} (Proprietor: {legal.proprietor}
            {legal.gstin ? `, GSTIN ${legal.gstin}` : ""}), {location.address}. We provide digital marketing and
            software development services to businesses. In this policy, &quot;we&quot; and &quot;us&quot; mean{" "}
            {legal.entity}.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">2. Information we collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Details you give us:</strong> your name, phone number, email address, business name and message
              when you fill in a form, book a consultation, use the chat on this site, or call or message us.
            </li>
            <li>
              <strong>Usage information:</strong> pages visited, device and browser type, approximate location and
              referring page, collected through cookies and similar tools from Google Analytics, Microsoft Clarity and
              the Meta Pixel.
            </li>
            <li>
              <strong>Service providers on this site:</strong> Cal.com for bookings, Tawk.to for chat and Google Maps
              for directions. They receive the information you enter into them.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">3. How we use it</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To reply to your enquiry and prepare a proposal.</li>
            <li>To deliver the services you engage us for and to send invoices and service updates.</li>
            <li>To understand how the site is used and improve it.</li>
            <li>To meet legal, tax and accounting requirements.</li>
          </ul>
          <p className="mt-3">We do not sell personal information.</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">4. WhatsApp, calls and messages</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              We message you on WhatsApp only if you contact us there first or give us your number and agree to be
              contacted on WhatsApp, for example by ticking a box on a form or asking us to send details there.
            </li>
            <li>
              Messages relate to your enquiry or to a service you have engaged us for. We do not buy contact lists and
              we do not send bulk unsolicited messages.
            </li>
            <li>
              <strong>To stop:</strong> reply STOP to any message, or email{" "}
              <a className="underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              . We stop messaging that number and remove it from our contact list.
            </li>
            <li>
              WhatsApp is provided by Meta. Their handling of your information is described in the WhatsApp Privacy
              Policy.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">5. Work we do for clients</h2>
          <p>
            When we run advertising, websites, CRM or messaging for a client, the client decides what personal
            information is collected and how it is used. We handle that information only on the client&apos;s
            instructions. If your question is about a message or advertisement from one of our clients, please contact
            that business; we will pass on any request we receive.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">6. Sharing</h2>
          <p>
            We share information only with the service providers named above, with our hosting and email providers, and
            where the law requires it. Some providers store information outside India.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">7. How long we keep it</h2>
          <p>
            Enquiries are kept for as long as needed to respond and follow up, and client records for as long as tax
            and accounting law requires. You can ask us to delete your enquiry details at any time.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">8. Your choices</h2>
          <p>
            You can ask for a copy of the personal information we hold about you, ask us to correct or delete it, or
            withdraw consent to be contacted. Email{" "}
            <a className="underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>{" "}
            and we will respond within 30 days. You can also block cookies in your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">9. Contact and complaints</h2>
          <p>
            {legal.entity}, {location.address}
            <br />
            Email:{" "}
            <a className="underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <br />
            Phone: {contact.phone}
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">10. Changes</h2>
          <p>
            We will post any change to this policy on this page with a new date. See also our{" "}
            <Link className="underline" href="/terms-of-service">
              Terms of Service
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

import { Metadata } from "next";
import { generateMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = generateMetadata({
  title: "Portfolio - Our Work | SHADOW MARKET",
  description: "See the kinds of digital marketing campaigns, web development projects, and AI solutions delivered to clients across Tamil Nadu.",
  keywords: [
    "portfolio",
    "case studies",
    "successful projects",
    "client work",
    "digital marketing results",
  ],
});

export default function PortfolioPage() {
  const projects = [
    {
      title: "Online stores",
      category: "Web Development + Marketing",
      description: "E-commerce sites with product, cart and payment flows, launched together with Meta Ads campaigns that bring in the first buyers.",
      tags: ["Next.js", "Payments", "Meta Ads"],
      image: "🛍️",
    },
    {
      title: "Local and multi-location businesses",
      category: "Digital Marketing",
      description: "Google Ads, social media and local search work for businesses that depend on walk-ins and phone enquiries.",
      tags: ["Google Ads", "Social Media", "SEO"],
      image: "🍽️",
    },
    {
      title: "Business software",
      category: "AI Development",
      description: "Web platforms for internal teams, such as HR, CRM and reporting tools, with AI features where they save real work.",
      tags: ["Next.js", "AI/ML", "PostgreSQL"],
      image: "💼",
    },
    {
      title: "Web and mobile apps",
      category: "Web + Mobile App",
      description: "A web app with companion iOS and Android apps built from one codebase.",
      tags: ["React Native", "Next.js"],
      image: "📚",
    },
    {
      title: "Lead follow-up for real estate and construction",
      category: "Marketing Automation",
      description: "Enquiries from ads go straight into a CRM, and follow-up is sent only to people who asked to be contacted.",
      tags: ["n8n", "CRM", "Lead Ads"],
      image: "🏢",
    },
    {
      title: "Chat assistants and booking",
      category: "AI Chatbot + Ads",
      description: "A chat assistant that answers common questions from the business's own information and books appointments.",
      tags: ["AI Chatbot", "Meta Ads", "Appointments"],
      image: "🏥",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--secondary))] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl top-10 right-10 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl bottom-10 left-10 animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              The Work We Do
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              The kinds of projects we take on across digital marketing and AI development. Ask us for references relevant to your business.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-[hsl(var(--muted))]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[hsl(var(--foreground))] mb-4">
              What We Build and Run
            </h2>
            <p className="text-xl text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
              Six kinds of work we do most often
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="p-8">
                  <div className="text-6xl mb-4">{project.image}</div>

                  <div className="text-sm text-[hsl(var(--primary))] font-semibold mb-2">
                    {project.category}
                  </div>

                  <h3 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-3">
                    {project.title}
                  </h3>

                  <p className="text-[hsl(var(--muted-foreground))] mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Let's discuss how SHADOW MARKET can help your business.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button variant="accent" size="lg">
                Get Free Consultation
              </Button>
            </Link>
            <Link href="/services">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white hover:text-[hsl(var(--primary))]"
              >
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

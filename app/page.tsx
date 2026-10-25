import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { Button } from "@/components/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { ObfuscatedEmail } from "@/components/ObfuscatedEmail";
import { ContactForm } from "@/components/ContactForm";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { faqs } from "@/data/faq";
import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";

// Technology logos for the carousel
const techLogos = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Redis", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
  { name: "Docker", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "AWS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
  { name: "Vercel", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
  { name: "Figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
];

export const metadata: Metadata = {
  title: "Akshay V T | Freelance Web Developer | React & Next.js Expert",
  description:
    "Freelance web developer with 6+ years experience. React, Next.js, e-commerce & SEO. Serving Dubai, Kerala, Sydney, Canada & worldwide.",
  openGraph: {
    title: "Akshay V T | Freelance Web Developer | React & Next.js Expert",
    description:
      "Freelance web developer with 6+ years experience. React, Next.js, e-commerce & SEO.",
    url: "https://www.akshayvt.com",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Akshay V T - Freelance Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshay V T | Freelance Web Developer | React & Next.js Expert",
    description: "Freelance web developer with 6+ years experience. React, Next.js, e-commerce & SEO.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Nav />

      {/* Hero Section */}
      <header
        id="top"
        className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 max-[600px]:pt-20 max-[600px]:pb-16 overflow-hidden"
      >
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-bg" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 50% 40%, rgba(111,168,255,0.12), transparent 50%),
              radial-gradient(ellipse 60% 40% at 70% 60%, rgba(111,168,255,0.06), transparent 40%),
              radial-gradient(ellipse 50% 50% at 20% 80%, rgba(111,168,255,0.04), transparent 40%)
            `
          }}
        />

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center stagger-children">
            {/* Availability badge - subtle */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] mb-8 max-[600px]:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span className="text-[13px] text-muted">Available for projects</span>
            </div>

            {/* Hero headline - single focal point */}
            <h1 className="serif font-medium text-[clamp(36px,6vw,64px)] leading-[1.12] tracking-[-0.02em] mb-6">
              Premium websites<br />
              <span className="text-ink-2">for ambitious brands.</span>
            </h1>

            {/* Lede - cleaner */}
            <p className="text-[clamp(16px,1.8vw,20px)] leading-relaxed text-ink-2 max-w-xl mx-auto mb-10">
              Freelance web developer with <span className="text-ink">6+ years</span> shipping
              React & Next.js sites. Talk to the person building your site — not an account manager.
            </p>

            {/* CTAs - clear hierarchy */}
            <div className="flex gap-4 justify-center flex-wrap max-[480px]:flex-col max-[480px]:px-4 mb-16">
              <a
                href="https://wa.me/919746220043?text=Hi%20Akshay,%20I'm%20interested%20in%20your%20web%20development%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-bg font-medium text-[15px] transition-all duration-300 hover:shadow-[0_8px_30px_-8px_rgba(255,255,255,0.3)] hover:-translate-y-0.5"
              >
                <MessageCircle className="w-[18px] h-[18px]" />
                Start a conversation
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/10 text-ink-2 font-medium text-[15px] transition-all duration-300 hover:bg-white/[0.03] hover:border-white/20 hover:text-ink"
              >
                View my work
              </a>
            </div>

            {/* Stats - inline, minimal */}
            <div className="flex items-center justify-center gap-8 max-[600px]:gap-6 text-[14px] max-[480px]:text-[13px] text-muted flex-wrap">
              <span><span className="text-ink font-medium">6+</span> years</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span><span className="text-ink font-medium">50+</span> projects</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span><span className="text-ink font-medium">5</span> countries</span>
              <span className="w-1 h-1 rounded-full bg-white/20 max-[480px]:hidden" />
              <span className="max-[480px]:hidden"><span className="text-accent font-medium">&lt;24h</span> response</span>
            </div>
          </div>

          {/* City marquee - integrated, quieter */}
          <div className="mt-24 max-[600px]:mt-16">
            <div
              className="flex whitespace-nowrap overflow-hidden"
              style={{
                maskImage: "linear-gradient(90deg, transparent 0%, #000 15%, #000 85%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 15%, #000 85%, transparent 100%)",
              }}
            >
              <div className="flex gap-12 max-[600px]:gap-8 flex-none animate-scroll">
                {[
                  "Dubai", "Sydney", "Toronto", "Kochi", "Bangalore", "London", "Doha", "Abu Dhabi",
                  "Dubai", "Sydney", "Toronto", "Kochi", "Bangalore", "London", "Doha", "Abu Dhabi",
                ].map((city, i) => (
                  <span
                    key={i}
                    className="text-[15px] max-[600px]:text-[13px] text-muted/60 tracking-wide uppercase"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section
        id="services"
        className="relative py-section bg-bg-2"
      >
        {/* Subtle gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(111,168,255,0.04), transparent 50%)"
          }}
        />

        <div className="container relative">
          {/* Section header */}
          <div className="max-w-2xl mb-16 max-[600px]:mb-10">
            <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">Services</p>
            <h2 className="serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-5">
              What I can help you build
            </h2>
            <p className="text-ink-2 text-[17px] leading-relaxed">
              From custom builds to quick fixes, every project is handled personally — no agency layers.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-4 gap-4 max-[1100px]:grid-cols-3 max-[780px]:grid-cols-2 max-[480px]:grid-cols-1">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>

          {/* CTA */}
          <div className="flex justify-center mt-12">
            <a
              href="/services"
              className="inline-flex items-center gap-2 text-[15px] text-ink-2 hover:text-ink transition-colors"
            >
              View all services
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 12l4-4-4-4" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Why Me Section */}
      <section id="about" className="relative py-section">
        <div className="container">
          {/* Section header with photo */}
          <div className="grid grid-cols-[1fr_auto] gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-10 mb-16 max-[600px]:mb-10">
            <div className="max-w-xl">
              <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">About</p>
              <h2 className="serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-6">
                Why clients choose me over an agency
              </h2>
              <p className="text-ink-2 text-[17px] leading-relaxed">
                I am the developer, the project manager, and the person who answers your WhatsApp on Sunday evening. Less overhead, more accountability.
              </p>
            </div>
            <div className="max-[900px]:order-first max-[900px]:justify-self-center">
              <img
                src="/AKSHAY-VT.webp"
                alt="Akshay V T"
                className="w-48 h-48 max-[600px]:w-36 max-[600px]:h-36 rounded-2xl object-cover border border-white/10"
              />
            </div>
          </div>

          {/* Why cards grid - simpler */}
          <div className="grid grid-cols-3 gap-6 max-[960px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-4">
            {[
              {
                title: "Direct communication",
                description: "No middlemen. I handle your project personally — start to finish.",
              },
              {
                title: "Senior-level quality",
                description: "Six years shipping production sites for businesses that depend on them.",
              },
              {
                title: "Fast turnaround",
                description: "Simple sites in 3–7 days. Larger builds on a clear schedule.",
              },
              {
                title: "Global experience",
                description: "Built sites for clients in UAE, Australia, Canada, India and beyond.",
              },
              {
                title: "Ongoing support",
                description: "I don't vanish after launch. I respond within hours, not weeks.",
              },
              {
                title: "SEO included",
                description: "Every site is optimised for Google from day one — not bolted on later.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-bg-2 border border-white/[0.04]"
              >
                <h3 className="text-[17px] font-medium mb-2">{card.title}</h3>
                <p className="text-[15px] text-ink-2 leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-section bg-bg-2">
        <div className="container">
          {/* Section header */}
          <div className="max-w-2xl mb-16 max-[600px]:mb-10">
            <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">Process</p>
            <h2 className="serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-5">
              How it works
            </h2>
            <p className="text-ink-2 text-[17px] leading-relaxed">
              No discovery decks. No 30-page proposals. We talk, I scope it, and I build.
            </p>
          </div>

          {/* Process steps */}
          <div className="grid grid-cols-3 gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-6">
            {[
              {
                num: "01",
                title: "Tell me about your project",
                description: "WhatsApp, email, or the form. Free consultation — no commitment.",
              },
              {
                num: "02",
                title: "Get a clear quote",
                description: "A scoped proposal with a fixed price and timeline. No surprises.",
              },
              {
                num: "03",
                title: "I build. You launch.",
                description: "Fast, SEO-optimised, and yours to keep. Support included.",
              },
            ].map((step, i) => (
              <div key={i} className="flex gap-5">
                <div className="text-[40px] max-[600px]:text-[32px] font-light text-white/10 leading-none">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-[18px] font-medium mb-2">{step.title}</h3>
                  <p className="text-[15px] text-ink-2 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-section">
        <div className="container relative z-[1]">
          {/* Section header */}
          <div className="max-w-2xl mb-16 max-[600px]:mb-10">
            <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">Selected Work</p>
            <h2 className="serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-5">
              A few recent builds <em className="italic text-ink-2">worth showing.</em>
            </h2>
            <p className="text-ink-2 text-[17px] leading-relaxed">
              Each project below shipped on schedule, passed Core Web Vitals, and continues to
              rank. Live URLs, full case studies and tech stacks on request.
            </p>
          </div>

          {/* Projects grid - cleaner design */}
          <div className="grid grid-cols-2 max-[900px]:grid-cols-1 gap-6 max-[600px]:gap-4">
            {projects.slice(0, 4).map((project) => (
              <article
                key={project.id}
                className="group relative rounded-2xl overflow-hidden bg-bg-2 border border-white/[0.06] transition-all duration-500 hover:border-white/15 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-2 via-transparent to-transparent" />

                  {/* Category tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-[11px] text-white/90 font-medium">
                      {project.tags}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 max-[600px]:p-5">
                  <h3 className="serif text-[22px] max-[600px]:text-[20px] font-medium mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[14px] text-ink-2 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Simple stats row */}
                  <div className="flex items-center gap-6 pt-4 border-t border-white/[0.06]">
                    {project.outcomes.slice(0, 2).map((outcome, i) => (
                      <div key={i} className="flex items-baseline gap-2">
                        <span className="text-[18px] font-medium text-ink">{outcome.value}</span>
                        <span className="text-[11px] text-muted uppercase tracking-wide">{outcome.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button variant="ghost" href="/contact">
              Want results like these? Let's talk →
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-section bg-bg-2 overflow-hidden">
        <div className="container relative z-[1]">
          {/* Section header */}
          <div className="max-w-2xl mb-16 max-[600px]:mb-10">
            <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">Testimonials</p>
            <h2 className="serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-5">
              Trusted by founders <em className="italic text-ink-2">on three continents.</em>
            </h2>
            <p className="text-ink-2 text-[17px] leading-relaxed">
              Most of my work comes through referrals from clients I've shipped for over the last
              few years. Here are a few of them — names and businesses real on request.
            </p>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* Technology Logo Carousel */}
      <section className="py-section overflow-hidden">
        <div className="container mb-12 max-[600px]:mb-8">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">Technologies</p>
            <h2 className="serif text-[clamp(28px,4vw,48px)] leading-[1.1] tracking-[-0.02em]">
              Built with <em className="italic text-ink-2">industry-standard tools</em>
            </h2>
          </div>
        </div>
        <div className="relative">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

          {/* Scrolling track */}
          <div className="flex animate-scroll">
            {/* First set */}
            <div className="flex gap-12 max-[600px]:gap-6 px-6 max-[600px]:px-3">
              {techLogos.map((logo, i) => (
                <div key={i} className="flex flex-col items-center gap-3 max-[600px]:gap-2 min-w-[90px] max-[600px]:min-w-[70px]">
                  <div className="w-16 h-16 max-[600px]:w-12 max-[600px]:h-12 rounded-xl bg-white/5 border border-white/10 p-3 max-[600px]:p-2 flex items-center justify-center">
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="w-10 h-10 max-[600px]:w-7 max-[600px]:h-7 object-contain opacity-80 hover:opacity-100 transition-opacity"
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  </div>
                  <span className="mono text-[11px] max-[600px]:text-[9px] text-muted tracking-wide">{logo.name}</span>
                </div>
              ))}
            </div>
            {/* Duplicate for seamless loop */}
            <div className="flex gap-12 max-[600px]:gap-6 px-6 max-[600px]:px-3">
              {techLogos.map((logo, i) => (
                <div key={`dup-${i}`} className="flex flex-col items-center gap-3 max-[600px]:gap-2 min-w-[90px] max-[600px]:min-w-[70px]">
                  <div className="w-16 h-16 max-[600px]:w-12 max-[600px]:h-12 rounded-xl bg-white/5 border border-white/10 p-3 max-[600px]:p-2 flex items-center justify-center">
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="w-10 h-10 max-[600px]:w-7 max-[600px]:h-7 object-contain opacity-80 hover:opacity-100 transition-opacity"
                      width={40}
                      height={40}
                      loading="lazy"
                    />
                  </div>
                  <span className="mono text-[11px] max-[600px]:text-[9px] text-muted tracking-wide">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-section bg-bg-2">
        {/* Subtle gradient */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(111,168,255,0.04), transparent 50%)"
          }}
        />

        <div className="container relative z-[1]">
          <div className="grid grid-cols-[.9fr_1.1fr] gap-16 max-[900px]:gap-10 max-[900px]:grid-cols-1">
            {/* Left side */}
            <div>
              <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">FAQ</p>
              <h2 className="serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-5">
                Questions you're probably <em className="italic text-ink-2">about to ask.</em>
              </h2>
              <p className="text-ink-2 text-[17px] leading-relaxed mb-6">
                If yours isn't here, send it on WhatsApp. I read every message myself — not a
                chatbot, not a VA.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[15px] text-ink-2 hover:text-ink transition-colors"
              >
                Ask a question
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 12l4-4-4-4" />
                </svg>
              </a>
            </div>

            {/* FAQ list */}
            <FAQAccordion faqs={faqs} defaultOpen={0} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-section">
        {/* Subtle gradient */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(111,168,255,0.08), transparent 60%)"
          }}
        />

        <div className="container relative z-[1]">
          <div className="grid grid-cols-[1fr_1.1fr] gap-16 max-[900px]:gap-10 p-12 max-[900px]:p-8 max-[600px]:p-0 max-[900px]:grid-cols-1 bg-bg-2 max-[600px]:bg-transparent rounded-2xl border border-white/[0.04] max-[600px]:border-0">
            {/* Left: Contact info */}
            <div>
              <p className="text-[13px] text-accent font-medium tracking-wide uppercase mb-4">Contact</p>
              <h2 className="serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-5">
                Let's build something <em className="italic text-ink-2">great together.</em>
              </h2>
              <p className="text-ink-2 text-[17px] leading-relaxed mb-8 max-[600px]:mb-6">
                Free consultation. No commitment. I reply within 24 hours — usually a lot faster.
              </p>

              {/* Contact channels */}
              <div className="flex flex-col gap-4 max-[600px]:gap-3">
                <a
                  href="https://wa.me/919746220043"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 max-[480px]:gap-3 p-4 max-[480px]:p-3 rounded-2xl max-[480px]:rounded-xl bg-white/[.04] border border-white/8 transition-all duration-200 hover:bg-white/[.08] hover:border-white/12"
                >
                  <span className="w-12 h-12 max-[480px]:w-10 max-[480px]:h-10 rounded-xl max-[480px]:rounded-lg bg-whatsapp/20 border border-whatsapp/30 grid place-items-center text-whatsapp flex-none">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="max-[480px]:w-4 max-[480px]:h-4">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs max-[480px]:text-[10px] text-muted mb-1">WhatsApp · preferred</div>
                    <div className="text-[15px] max-[480px]:text-[13px] font-medium">+91 974 622 0043</div>
                  </div>
                  <span className="px-3 max-[480px]:px-2 py-1 rounded-pill bg-green/20 border border-green/30 text-[#BFEFCB] text-xs max-[480px]:text-[10px] font-medium whitespace-nowrap">
                    ● Online
                  </span>
                </a>

                <ObfuscatedEmail className="flex items-center gap-4 max-[480px]:gap-3 p-4 max-[480px]:p-3 rounded-2xl max-[480px]:rounded-xl bg-white/[.04] border border-white/8 transition-all duration-200 hover:bg-white/[.08] hover:border-white/12">
                  <span className="w-12 h-12 max-[480px]:w-10 max-[480px]:h-10 rounded-xl max-[480px]:rounded-lg bg-white/[.08] border border-white/10 grid place-items-center text-ink flex-none">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="max-[480px]:w-4 max-[480px]:h-4">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs max-[480px]:text-[10px] text-muted mb-1">Email</div>
                    <div className="text-[15px] max-[480px]:text-[13px] font-medium truncate">info@akshayvt.com</div>
                  </div>
                </ObfuscatedEmail>

                <div className="flex items-center gap-4 max-[480px]:gap-3 p-4 max-[480px]:p-3 rounded-2xl max-[480px]:rounded-xl bg-white/[.04] border border-white/8">
                  <span className="w-12 h-12 max-[480px]:w-10 max-[480px]:h-10 rounded-xl max-[480px]:rounded-lg bg-white/[.08] border border-white/10 grid place-items-center text-ink flex-none">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="max-[480px]:w-4 max-[480px]:h-4">
                      <circle cx="12" cy="10" r="3" />
                      <path d="M12 22s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12z" />
                    </svg>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs max-[480px]:text-[10px] text-muted mb-1">Based in</div>
                    <div className="text-[15px] max-[480px]:text-[13px] font-medium">Kerala, India 🇮🇳 <span className="max-[380px]:hidden">— serving 🇦🇪 🇮🇳 🇦🇺 🌍</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact form */}
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFab />
    </>
  );
}

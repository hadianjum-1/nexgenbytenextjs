import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Code2,
  MessageCircle,
  Mic2,
  PhoneCall,
  Sparkles,
  Workflow,
  Clock3,
} from "lucide-react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { pagehider } from "@/lib/PageRestrictor";

const services = [
  {
    number: "01",
    title: "AI Voice Calling Agents",
    description:
      "Intelligent voice agents that answer calls, qualify leads, handle enquiries, and help businesses stay responsive around the clock.",
    icon: PhoneCall,
    status: "Available",
    href: "/ai-voice-agents",
    featured: true,
    tags: ["Inbound calls", "Outbound calls", "Lead qualification"],
  },
  {
    number: "02",
    title: "Website AI Chatbots",
    description:
      "Custom AI chat assistants that answer customer questions, recommend services, and capture leads directly from your website.",
    icon: MessageCircle,
    status: "Coming soon",
    href: "#",
    featured: false,
    tags: ["Customer support", "Lead capture", "24/7 assistance"],
  },
  {
    number: "03",
    title: "AI Business Automation",
    description:
      "Connect repetitive business processes and automate everyday tasks with intelligent AI-powered workflows.",
    icon: Workflow,
    status: "Coming soon",
    href: "#",
    featured: false,
    tags: ["Workflow automation", "Integrations", "Productivity"],
  },
  {
    number: "04",
    title: "Custom AI Solutions",
    description:
      "Purpose-built AI applications designed around your business operations, data, and customer experience.",
    icon: BrainCircuit,
    status: "Coming soon",
    href: "#",
    featured: false,
    tags: ["Custom applications", "AI integrations", "Smart systems"],
  },
];

export default function AIServicesPage() {
   if (pagehider() === false) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#fafaf9]">
        <p className="text-lg font-semibold text-gray-600">
          This page is currently restricted. Please contact the administrator
          for access.
        </p>
      </div>
    );
  }
  return (

    



    <>
    <Header/>
 <main className="overflow-hidden bg-[#fafaf9] font-space-grotesk text-[#0b0d10]">
      {/* HERO */}
      <section className="relative px-5 pb-24 pt-36 sm:px-8 lg:px-16 lg:pb-32 lg:pt-48">
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#5b7cfa]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#5b7cfa]/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5b7cfa]">
              <Sparkles size={15} />
              NexGenByte Intelligence
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Make your business
              <span className="text-[#5b7cfa]"> work smarter</span>
              with AI.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#1f2937]/75 sm:text-lg">
              From intelligent voice conversations to automated workflows,
              we build AI-powered experiences that help businesses respond
              faster, serve customers better, and operate more efficiently.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/ai-voice-agents"
                className="inline-flex items-center gap-3 rounded-full bg-[#0b0d10] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#5b7cfa]"
              >
                Explore AI Voice Agents
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#0b0d10]/15 px-7 py-4 text-sm font-semibold transition hover:border-[#5b7cfa] hover:text-[#5b7cfa]"
              >
                Talk to our team
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#0b0d10]/10 pt-7 text-sm text-[#1f2937]/70">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#5b7cfa]" />
                Built around your business
              </span>
              <span className="flex items-center gap-2">
                <Check size={16} className="text-[#5b7cfa]" />
                Practical AI solutions
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem] bg-[#101522]">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-70"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-[#080b14]/20 to-transparent" />

              <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs tracking-widest text-white backdrop-blur-md">
                INTELLIGENCE, BUILT FOR BUSINESS
              </div>

              <div className="absolute inset-x-6 bottom-7">
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#7c9cff]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-white/70">
                    The next era of customer experience
                  </span>
                </div>
                <p className="max-w-sm text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
                  More intelligent interactions. Better business outcomes.
                </p>
              </div>

              <div className="absolute right-5 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-2xl backdrop-blur-xl">
                <BrainCircuit size={30} />
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#0b0d10]/10 bg-white p-5 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5b7cfa]/10 text-[#5b7cfa]">
                  <Mic2 size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">AI Voice Agents</p>
                  <p className="mt-1 text-xs text-[#1f2937]/60">
                    Now available
                  </p>
                </div>
                <span className="ml-3 h-2 w-2 rounded-full bg-green-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-y border-[#0b0d10]/10 bg-white px-5 py-8 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-[#1f2937]/70">
            Technology should solve real business problems.
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5b7cfa]">
            Discover what AI can do for you
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
                What we are building
              </p>
              <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                AI solutions for the way business works.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#1f2937]/70">
              Explore our growing range of AI services. Start with our
              available voice agent solution, with more intelligent services
              coming soon.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              const content = (
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-7 transition duration-300 sm:p-9 ${
                    service.featured
                      ? "border-[#5b7cfa]/40 bg-[#0b0d10] text-white hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#5b7cfa]/10"
                      : "border-[#0b0d10]/10 bg-white hover:-translate-y-1 hover:border-[#5b7cfa]/40 hover:shadow-xl"
                  }`}
                >
                  <div className="mb-12 flex items-start justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                        service.featured
                          ? "bg-[#5b7cfa]/20 text-[#8da5ff]"
                          : "bg-[#5b7cfa]/10 text-[#5b7cfa]"
                      }`}
                    >
                      <Icon size={26} strokeWidth={1.7} />
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] ${
                        service.featured
                          ? "bg-[#5b7cfa]/20 text-[#a9bbff]"
                          : "bg-[#0b0d10]/5 text-[#1f2937]/60"
                      }`}
                    >
                      {service.status}
                    </span>
                  </div>

                  <p
                    className={`mb-3 text-xs font-semibold tracking-[0.2em] ${
                      service.featured
                        ? "text-[#8da5ff]"
                        : "text-[#5b7cfa]"
                    }`}
                  >
                    {service.number} / AI SOLUTION
                  </p>

                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-4 max-w-lg text-sm leading-7 ${
                      service.featured
                        ? "text-white/65"
                        : "text-[#1f2937]/70"
                    }`}
                  >
                    {service.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-1.5 text-xs ${
                          service.featured
                            ? "border-white/15 text-white/70"
                            : "border-[#0b0d10]/10 text-[#1f2937]/65"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`mt-9 flex items-center justify-between border-t pt-5 text-sm font-semibold ${
                      service.featured
                        ? "border-white/15 text-white"
                        : "border-[#0b0d10]/10 text-[#0b0d10]"
                    }`}
                  >
                    <span>
                      {service.featured ? "Explore this service" : "Coming soon"}
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              );

              return service.featured ? (
                <Link key={service.number} href={service.href} className="block">
                  {content}
                </Link>
              ) : (
                <div key={service.number}>{content}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY AI */}
      <section className="bg-[#0b0d10] px-5 py-24 text-white sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#8da5ff]">
              A smarter way forward
            </p>
            <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              AI should make your team more capable, not more complicated.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/60">
              We focus on useful, business-ready AI. Every solution starts
              with understanding your customers, your processes, and the
              problems you actually need to solve.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["01", "Purpose-built", "Designed around your business needs."],
              ["02", "Customer-focused", "Better experiences at every interaction."],
              ["03", "Connected", "Designed to fit into your existing workflow."],
              ["04", "Scalable", "A foundation you can build on over time."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <p className="mb-8 text-xs tracking-widest text-[#8da5ff]">
                  {number}
                </p>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/50">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#e9edff] px-7 py-14 sm:px-12 lg:flex lg:items-center lg:justify-between lg:px-16">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
              Your next step starts here
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Ready to put AI to work in your business?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#1f2937]/70">
              Talk to NexGenByte about your goals and discover where an
              intelligent solution could make a difference.
            </p>
          </div>

          <Link
            href="/ai-voice-agents"
            className="mt-9 inline-flex shrink-0 items-center gap-3 rounded-full bg-[#0b0d10] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#5b7cfa] lg:mt-0"
          >
            Discover AI Voice Agents
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
    <Footer/>
    </>
  );

}
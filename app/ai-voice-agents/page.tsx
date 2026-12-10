import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Bot,
  Check,
  ChevronDown,
  Clock3,
  Headphones,
  MessageSquare,
  Mic2,
  Phone,
  PhoneCall,
  Play,
  ShieldCheck,
  Sparkles,
  UserRound,
  Workflow,
  Zap,
} from "lucide-react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const useCases = [
  {
    icon: PhoneCall,
    title: "Inbound call handling",
    description:
      "Answer incoming calls, respond to common questions, and direct callers to the right next step.",
  },
  {
    icon: UserRound,
    title: "Lead qualification",
    description:
      "Ask relevant questions, understand customer requirements, and collect useful lead information.",
  },
  {
    icon: Clock3,
    title: "Appointment scheduling",
    description:
      "Help callers request appointments, check availability through connected systems, and capture booking details.",
  },
  {
    icon: Headphones,
    title: "Customer support",
    description:
      "Handle routine enquiries and provide helpful responses without making customers wait for a person to answer.",
  },
];

const callSteps = [
  {
    number: "01",
    title: "A customer calls",
    description:
      "Your AI voice agent answers the call using a greeting tailored to your business.",
    icon: Phone,
  },
  {
    number: "02",
    title: "A natural conversation begins",
    description:
      "It listens, understands the caller's request, and responds conversationally.",
    icon: AudioLines,
  },
  {
    number: "03",
    title: "The task gets handled",
    description:
      "It answers questions, captures details, qualifies leads, or follows your configured workflow.",
    icon: Workflow,
  },
  {
    number: "04",
    title: "Your business gets the details",
    description:
      "Relevant call information can be passed to your team or connected business tools.",
    icon: MessageSquare,
  },
];

const demoScenarios = [
  {
    label: "DEMO 01",
    title: "New customer enquiry",
    description:
      "A potential customer calls to ask about your services, pricing, and how to get started.",
    transcript: [
      ["Agent", "Thank you for calling. How can I help you today?"],
      ["Caller", "I'm interested in getting a website for my business."],
      ["Agent", "Absolutely. Could you tell me a little about your business and what you're looking to build?"],
    ],
  },
  {
    label: "DEMO 02",
    title: "Appointment request",
    description:
      "A caller wants to arrange a consultation and share their preferred time.",
    transcript: [
      ["Agent", "Welcome! Are you calling to schedule an appointment?"],
      ["Caller", "Yes, I'd like to book a consultation."],
      ["Agent", "Of course. What day would work best for you?"],
    ],
  },
  {
    label: "DEMO 03",
    title: "Frequently asked questions",
    description:
      "A customer calls to get quick answers before making a decision.",
    transcript: [
      ["Agent", "Hello! What would you like to know about our services?"],
      ["Caller", "Do you offer support after the project is completed?"],
      ["Agent", "I can help explain the available support options. Let me walk you through them."],
    ],
  },
];

const faqs = [
  {
    question: "What is an AI voice calling agent?",
    answer:
      "An AI voice agent is a virtual assistant that can speak with callers over the phone. It listens to what people say, understands their requests, and responds using a configured conversational workflow.",
  },
  {
    question: "Can it answer incoming calls?",
    answer:
      "Yes. An inbound voice agent can answer calls, greet customers, respond to configured questions, collect information, and guide callers through specific tasks.",
  },
  {
    question: "Can it make outbound calls?",
    answer:
      "Outbound calling can be configured for appropriate business workflows, such as follow-ups, reminders, and lead outreach. The calling setup must follow applicable consent, privacy, and telemarketing requirements.",
  },
  {
    question: "Can the agent be customized for my business?",
    answer:
      "Yes. We can tailor its greeting, tone, knowledge, questions, call flows, and actions around your business and the tasks you want it to handle.",
  },
  {
    question: "Can it transfer a call to a human?",
    answer:
      "Human handoff can be included where the phone system and integration support it. We can define when a caller should be transferred or when your team should follow up.",
  },
  {
    question: "How do I get started?",
    answer:
      "Contact NexGenByte and tell us about your business, expected call volume, and the tasks you want automated. We'll discuss the right setup and arrange a demonstration.",
  },
];

export default function AIVoiceAgentsPage() {
  return (
    <> <Header/>
   <main className="overflow-hidden bg-[#fafaf9] font-space-grotesk text-[#0b0d10]">
      {/* HERO */}
      <section className="relative px-5 pb-24 pt-36 sm:px-8 lg:px-16 lg:pb-32 lg:pt-48">
        <div className="pointer-events-none absolute -right-40 top-20 h-[550px] w-[550px] rounded-full bg-[#5b7cfa]/15 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Link
              href="/ai-services"
              className="mb-8 inline-flex items-center gap-2 text-sm text-[#1f2937]/60 transition hover:text-[#5b7cfa]"
            >
              <ArrowDown className="rotate-90" size={15} />
              AI Services
            </Link>

            <div className="mb-7 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
                Now available at NexGenByte
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Meet your new
              <span className="text-[#5b7cfa]"> AI voice agent.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#1f2937]/75 sm:text-lg">
              Never leave a customer wondering who's going to answer.
              Introduce an intelligent voice agent that can answer calls,
              handle enquiries, qualify leads, and support your business
              conversations.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact?service=ai-voice-agent"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#5b7cfa] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#4565e8]"
              >
                Request a Live Demo
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#0b0d10]/15 px-7 py-4 text-sm font-semibold transition hover:border-[#5b7cfa] hover:text-[#5b7cfa]"
              >
                See How It Works
                <ArrowDown size={17} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 border-t border-[#0b0d10]/10 pt-7 text-xs font-medium text-[#1f2937]/65">
              <span className="flex items-center gap-2">
                <Check size={15} className="text-[#5b7cfa]" />
                Business-specific conversations
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-[#5b7cfa]" />
                Inbound and outbound workflows
              </span>
            </div>
          </div>

          {/* VISUAL */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem] bg-[#101522]">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-65"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=85')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-[#080b14]/20 to-transparent" />

              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 py-2 text-xs text-white backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                VOICE INTELLIGENCE
              </div>

              <div className="absolute inset-x-6 bottom-8">
                <div className="mb-5 flex h-16 items-center gap-1.5">
                  {[18, 32, 48, 26, 58, 38, 20, 45, 60, 29, 40, 22, 52, 34, 17, 43, 55, 28, 38, 18].map(
                    (height, index) => (
                      <span
                        key={index}
                        className="w-1.5 rounded-full bg-[#8da5ff]"
                        style={{ height: `${height}px` }}
                      />
                    )
                  )}
                </div>
                <p className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
                  Every call is an opportunity to connect.
                </p>
                <p className="mt-3 text-sm text-white/60">
                  Give your customers a more responsive experience.
                </p>
              </div>

              <div className="absolute right-5 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-xl">
                <Mic2 size={30} />
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden max-w-[260px] rounded-2xl border border-[#0b0d10]/10 bg-white p-5 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5b7cfa]/10 text-[#5b7cfa]">
                  <AudioLines size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Natural conversations</p>
                  <p className="mt-1 text-xs text-[#1f2937]/55">
                    Configured for your business
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM / PROMISE */}
      <section className="bg-[#0b0d10] px-5 py-20 text-white sm:px-8 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#8da5ff]">
              The missed-call problem
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Your customers call when they need you.
              <span className="text-[#8da5ff]"> Be ready to answer.</span>
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-white/60">
              Busy teams can't always pick up every call. An AI voice agent
              gives your business another way to handle conversations, capture
              enquiries, and keep customers moving toward the next step.
            </p>
            <Link
              href="/contact?service=ai-voice-agent"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#a9bbff] transition hover:text-white"
            >
              Let's discuss your call workflow
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
              What your agent can do
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              More than answering the phone.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#1f2937]/70">
              Build a voice experience around the conversations that matter
              most to your business.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-[#0b0d10]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#5b7cfa]/40 hover:shadow-xl"
                >
                  <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-xl bg-[#5b7cfa]/10 text-[#5b7cfa]">
                    <Icon size={23} />
                  </div>
                  <p className="mb-3 text-xs font-bold tracking-widest text-[#5b7cfa]">
                    0{index + 1}
                  </p>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#1f2937]/65">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-[#eef1ff] px-5 py-24 sm:px-8 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
              Simple by design
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              From hello to handled.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#1f2937]/70">
              Your AI voice agent follows a conversation flow designed around
              your business and your customers.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {callSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-[#0b0d10]/10 bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-widest text-[#5b7cfa]">
                      {step.number}
                    </span>
                    <Icon size={22} className="text-[#5b7cfa]" />
                  </div>
                  <h3 className="mt-12 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#1f2937]/65">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEMO CALL FLOWS */}
      <section className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
                Conversation previews
              </p>
              <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Imagine what your next call could sound like.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#1f2937]/65">
              Explore sample conversation flows. These are illustrative
              scripts, not recordings of a deployed agent.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {demoScenarios.map((demo) => (
              <div
                key={demo.label}
                className="overflow-hidden rounded-[1.5rem] border border-[#0b0d10]/10 bg-white"
              >
                <div className="flex items-center justify-between border-b border-[#0b0d10]/10 px-6 py-5">
                  <span className="text-xs font-bold tracking-[0.18em] text-[#5b7cfa]">
                    {demo.label}
                  </span>
                  <span className="rounded-full bg-[#5b7cfa]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#5b7cfa]">
                    Sample flow
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold">{demo.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#1f2937]/65">
                    {demo.description}
                  </p>

                  <div className="mt-7 space-y-3">
                    {demo.transcript.map(([speaker, line], index) => (
                      <div
                        key={index}
                        className={`rounded-xl p-4 ${
                          speaker === "Agent"
                            ? "bg-[#eef1ff]"
                            : "bg-[#f4f4f2]"
                        }`}
                      >
                        <div className="mb-2 flex items-center gap-2">
                          {speaker === "Agent" ? (
                            <Bot size={15} className="text-[#5b7cfa]" />
                          ) : (
                            <UserRound size={15} className="text-[#1f2937]/60" />
                          )}
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1f2937]/60">
                            {speaker}
                          </span>
                        </div>
                        <p className="text-sm leading-6 text-[#0b0d10]/80">
                          {line}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact?service=ai-voice-agent"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#5b7cfa] transition hover:gap-3"
                  >
                    Request this type of demo
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL BREAK */}
      <section className="px-5 pb-24 sm:px-8 lg:px-16">
        <div className="relative mx-auto min-h-[420px] max-w-7xl overflow-hidden rounded-[2rem] bg-[#101522]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-55"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080b14] via-[#080b14]/80 to-[#080b14]/20" />
          <div className="relative max-w-2xl px-7 py-20 sm:px-14 sm:py-24">
            <Sparkles className="mb-7 text-[#8da5ff]" size={30} />
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a9bbff]">
              Designed around your business
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              Your business has its own voice. Your AI agent should too.
            </h2>
            <p className="mt-6 text-sm leading-7 text-white/65">
              Configure its personality, greeting, knowledge, call handling
              rules, and the actions it should take during a conversation.
            </p>
            <Link
              href="/contact?service=ai-voice-agent"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0b0d10] transition hover:bg-[#8da5ff]"
            >
              Build your voice agent
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#0b0d10] px-5 py-24 text-white sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#8da5ff]">
              Why NexGenByte
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Not just an AI voice. A business-ready solution.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-8 text-white/55">
              We help you plan the right call experience, configure the agent,
              and connect the workflow to your business requirements.
            </p>
          </div>

          <div className="space-y-7">
            {[
              [ShieldCheck, "Built with your business in mind", "Your agent's instructions and call flows are tailored to your services."],
              [Zap, "Focused on useful outcomes", "Prioritize tasks such as answering enquiries, capturing leads, and routing calls."],
              [Workflow, "Designed to fit your process", "Plan integrations and handoffs around the tools your business already uses."],
              [MessageSquare, "A consistent customer experience", "Give callers a clear, helpful, and structured conversation."],
            ].map(([Icon, title, description], index) => {
              const FeatureIcon = Icon as typeof ShieldCheck;
              return (
                <div
                  key={index}
                  className="flex gap-5 border-b border-white/10 pb-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#8da5ff]">
                    <FeatureIcon size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{title as string}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/50">
                      {description as string}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL / TRUST SECTION */}
      <section className="px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
              The experience we aim to deliver
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Better conversations start with better systems.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#1f2937]/65">
              Every business is different. We work with you to design a
              voice experience that feels right for your customers and useful
              for your team.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#e9edff] p-8 sm:p-12">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#5b7cfa]/15 blur-3xl" />
            <div className="relative">
              <div className="mb-8 flex gap-1 text-[#5b7cfa]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Sparkles key={star} size={17} />
                ))}
              </div>
              <p className="text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl">
                "The right AI voice experience should feel less like
                automation and more like a helpful first conversation."
              </p>
              <div className="mt-9 border-t border-[#0b0d10]/10 pt-6">
                <p className="text-sm font-semibold">NexGenByte</p>
                <p className="mt-1 text-xs text-[#1f2937]/55">
                  Our approach to conversational AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#5b7cfa]">
              FAQs
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Questions? We've got answers.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#1f2937]/65">
              Have a question about how voice agents could work for your
              business? Let's talk.
            </p>
            <Link
              href="/contact?service=ai-voice-agent"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#5b7cfa]"
            >
              Ask us a question
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="divide-y divide-[#0b0d10]/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold">
                  {faq.question}
                  <ChevronDown
                    size={19}
                    className="shrink-0 text-[#5b7cfa] transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-7 text-[#1f2937]/65">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24 sm:px-8 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#5b7cfa] px-7 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -right-5 -top-12 h-64 w-64 rounded-full border border-white/15" />

          <div className="relative max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-white/75">
              Let's make your calls work smarter
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              Ready to give your business a voice of its own?
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Tell us what your customers call about. We'll help you explore
              how an AI voice agent can fit into your business.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact?service=ai-voice-agent"
                className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0b0d10] transition hover:bg-[#0b0d10] hover:text-white"
              >
                Request Your Demo
                <ArrowUpRight size={18} />
              </Link>
              <Link
                href="/ai-services"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore AI Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer/>
    </>
  );
}
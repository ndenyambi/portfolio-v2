'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { portfolioEvents } from '@/lib/eventsData';
import {
  ArrowRight,
  Award,
  Briefcase,
  GraduationCap,
  Code2,
  Cpu,
  Globe,
  Layers,
  Sparkles,
  Calendar,
  Building2,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

interface HomeScreenProps {
  lang: string;
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  research: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  mentorship: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  interviews: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  jury: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/20' },
};

export default function HomeScreen({ lang }: HomeScreenProps) {
  const t = useTranslations('home');
  const tExp = useTranslations('experience');

  // Featured 3 events
  const featuredEvents = portfolioEvents.slice(0, 3);

  const skills = [
    { name: 'Next.js & React Ecosystem', level: 95 },
    { name: 'TypeScript & JavaScript (ES6+)', level: 95 },
    { name: 'Python, AI & Recommendation Engines', level: 90 },
    { name: 'Node.js, Express & NestJS', level: 90 },
    { name: 'MySQL, PostgreSQL & Prisma ORM', level: 88 },
    { name: 'PHP & Laravel Framework', level: 85 },
    { name: 'React Native (Mobile Development)', level: 82 },
    { name: 'DevOps, Docker & CI/CD Pipelines', level: 80 },
  ];

  const services = [
    {
      icon: <Code2 className="text-indigo-400" size={28} />,
      title: 'Full Stack Software Architecture',
      description: 'End-to-end design and implementation of high-performance web applications using Next.js, TypeScript, NestJS, and scalable databases.',
    },
    {
      icon: <Cpu className="text-purple-400" size={28} />,
      title: 'AI Chatbots & Recommendation Engines',
      description: 'Custom machine learning models, natural language processing, and personalized recommendation systems integrated into CRM architectures.',
    },
    {
      icon: <Layers className="text-pink-400" size={28} />,
      title: 'Fractional Tech Leadership & Mentorship',
      description: 'Directing engineering teams, establishing Agile workflows, conducting technical code reviews, and training upcoming software engineers.',
    },
    {
      icon: <Globe className="text-sky-400" size={28} />,
      title: 'EduTech Platforms & SaaS Engineering',
      description: 'Building multi-tenant educational platforms and subscription SaaS products (such as NdeTek Papers serving 2,500+ students).',
    },
  ];

  return (
    <div className="pt-24 space-y-24 pb-20">
      {/* ── 1. Hero Section ── */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-full border border-indigo-500/20 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
              <span>Available for Technical Leadership & Collaboration</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-none">
              Hi, I&apos;m <span className="gradient-text">Nfor Nde Nyambi</span>
            </h1>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-300">
              Senior Software Engineer & Tech-Entrepreneur
            </h2>

            {/* Bio */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Senior Software Engineer with 6+ years of experience across JavaScript and Python ecosystems. Founder & CEO of <strong className="text-indigo-400 font-semibold">NdeTek</strong>. MTech in Software Engineering from the University of Buea (defended with Highest Distinction).
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
              <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-white/10 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300">
                <Briefcase size={14} className="text-indigo-400" />
                <span>6+ Years Engineering Experience</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-white/10 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300">
                <GraduationCap size={14} className="text-purple-400" />
                <span>MTech in Software Engineering</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-white/10 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300">
                <Award size={14} className="text-amber-400" />
                <span>Founder & CEO of NdeTek</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
              <Link
                href={`/${lang}/contact`}
                className="px-8 py-4 bg-gradient-to-tr from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-semibold shadow-xl shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2"
              >
                <span>Get In Touch</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                href={`/${lang}/events`}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-semibold border border-white/10 transition-all transform hover:-translate-y-0.5"
              >
                Explore Work & Events
              </Link>
            </div>
          </div>

          {/* Right Profile Photo Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Background ambient glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

              {/* Decorative Frame */}
              <div className="relative glass-panel p-3 rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                <Image
                  src="/images/nde_in_office.jpeg"
                  alt="Nfor Nde Nyambi — Senior Software Engineer & CEO of NdeTek, Buea Cameroon"
                  width={380}
                  height={460}
                  className="rounded-2xl w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[420px] object-cover object-center transform group-hover:scale-[1.02] transition-transform duration-500"
                  priority
                />

                {/* Floating pill over image */}
                <div className="absolute bottom-6 left-6 right-6 glass-panel p-3.5 rounded-xl border border-white/15 backdrop-blur-md flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div className="text-left overflow-hidden">
                    <p className="text-xs font-semibold text-white truncate">NdeTek Papers Platform</p>
                    <p className="text-[11px] text-slate-400 truncate">Serving 2,500+ University Students</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Technical Expertise / Skills Section ── */}
      <section className="py-16 bg-slate-900/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technical <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-slate-400">
              Core technologies, languages, and frameworks leveraged to engineer high-throughput systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {skills.map((skill) => (
              <div key={skill.name} className="glass-panel p-6 rounded-2xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-200">{skill.name}</span>
                  <span className="text-indigo-400 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-white/5">
                  <div
                    className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Services / What I Deliver Section ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What I <span className="gradient-text">Deliver</span>
          </h2>
          <p className="text-slate-400">
            Comprehensive software engineering, AI solution architecture, and technical product leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="glass-panel p-8 rounded-2xl border border-white/5 glass-card-hover flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white leading-snug">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. Professional Work Experience Section ── */}
      <section className="py-20 bg-slate-900/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Professional <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-slate-400">
              Key engineering positions, technical leadership, and product launches over the past 6+ years.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line transform -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-12">
              {/* Job 1: NdeTek */}
              <div className="relative flex flex-col md:flex-row items-stretch">
                <div className="w-full md:w-1/2 hidden md:block px-8"></div>
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-indigo-500 border-4 border-slate-950 rounded-full transform -translate-x-1/2 top-8 z-10 hidden md:block"></div>
                <div className="w-full md:w-1/2 md:px-8">
                  <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-indigo-500/40 transition-all duration-300 space-y-4 shadow-xl">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <span className="inline-flex items-center space-x-1.5 text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                        <Calendar size={12} className="mr-1" /> Feb 2024 – Present
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Building2 size={12} /> Buea, Cameroon
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Lead Full Stack Engineer & CEO</h3>
                      <p className="text-indigo-400 font-semibold text-sm">NdeTek</p>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Lead a 10-person engineering team building <strong className="text-white">NdeTek Papers</strong>, a platform serving 2,500+ university students across 4 universities in Cameroon with 3,000+ past exam solutions. Integrated AI to auto-generate solutions, increasing efficiency by 30%.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {['Next.js', 'TypeScript', 'Prisma ORM', 'MySQL', 'Python AI'].map((tag) => (
                        <span key={tag} className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Job 2: Yaakyi UK */}
              <div className="relative flex flex-col items-stretch md:flex-row-reverse">
                <div className="w-full md:w-1/2 hidden md:block px-8"></div>
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-indigo-500 border-4 border-slate-950 rounded-full transform -translate-x-1/2 top-8 z-10 hidden md:block"></div>
                <div className="w-full md:w-1/2 md:px-8">
                  <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-indigo-500/40 transition-all duration-300 space-y-4 shadow-xl">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <span className="inline-flex items-center space-x-1.5 text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                        <Calendar size={12} className="mr-1" /> Jun 2023 – May 2025
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Building2 size={12} /> UK (Remote)
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Full Stack Engineer</h3>
                      <p className="text-indigo-400 font-semibold text-sm">Yaakyi UK</p>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Delivered Kelanie Designs V2 e-commerce platform, achieving a 60% improvement in rendering performance. Built Next.js/TypeScript frontend features and integrated Strapi Headless CMS.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {['Next.js', 'TypeScript', 'Tailwind CSS', 'Strapi CMS'].map((tag) => (
                        <span key={tag} className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Job 3: Zinger Systems */}
              <div className="relative flex flex-col md:flex-row items-stretch">
                <div className="w-full md:w-1/2 hidden md:block px-8"></div>
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-indigo-500 border-4 border-slate-950 rounded-full transform -translate-x-1/2 top-8 z-10 hidden md:block"></div>
                <div className="w-full md:w-1/2 md:px-8">
                  <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-indigo-500/40 transition-all duration-300 space-y-4 shadow-xl">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <span className="inline-flex items-center space-x-1.5 text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                        <Calendar size={12} className="mr-1" /> Mar 2022 – Apr 2024
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Building2 size={12} /> Buea, Cameroon
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Full Stack Engineer</h3>
                      <p className="text-indigo-400 font-semibold text-sm">Zinger Systems</p>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Maintained River Pools (USA) production lead rotator supporting 17 franchises (5,000+ clients). Led a team building Academia V2 school SaaS adopted by 20+ schools (10,000+ students).
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {['MERN Stack', 'React', 'Node.js', 'MongoDB', 'SaaS Architecture'].map((tag) => (
                        <span key={tag} className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                href={`/${lang}/experience`}
                className="inline-flex items-center space-x-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <span>View Full Career & Educational Experience</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Education & MTech Research Spotlight ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-purple-500/10 text-purple-400 px-3.5 py-1.5 rounded-full border border-purple-500/20 text-xs font-semibold uppercase tracking-wider">
                <GraduationCap size={15} />
                <span>Academic Distinction • University of Buea</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Master of Technology (MTech) Thesis Defence
              </h2>
              <p className="text-purple-300 font-semibold text-sm sm:text-base">
                Defended with the Highest Distinction at College of Technology (COT) — July 29, 2026
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Thesis Title: <em className="text-white font-medium">&ldquo;The Design and Implementation of an AI-Powered CRM Integration Chatbot, Interaction and Personalized Recommendation Engines&rdquo;</em> (EduPulse platform).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Highest Distinction Grade Awarded by Jury</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Real-time AI Chatbot & CRM Synchronization</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Built on Next.js, Prisma, MySQL & Python ML</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Full Thesis PDF & PPTX Presentation Available</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Link
                href={`/${lang}/events/mtech-defence`}
                className="gradient-border-btn w-full sm:w-auto text-center"
              >
                <span className="gradient-border-btn-inner justify-center text-sm py-3 px-6">
                  <span>View Thesis & Media</span>
                  <ExternalLink size={16} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Featured Career Events Showcase ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured <span className="gradient-text">Events & Recognition</span>
            </h2>
            <p className="text-slate-400 mt-1">
              Key milestone events, media interviews, mentorship hackathons, and thesis defense.
            </p>
          </div>

          <Link
            href={`/${lang}/events`}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <span>View All Events ({portfolioEvents.length})</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredEvents.map((event) => {
            const categoryStyle = categoryColors[event.category] || categoryColors.research;
            return (
              <Link
                key={event.id}
                href={`/${lang}/events/${event.id}`}
                className="glass-panel rounded-2xl border border-white/5 overflow-hidden glass-card-hover flex flex-col group"
              >
                {/* Cover Media */}
                <div className="relative h-48 sm:h-52 w-full bg-slate-900 overflow-hidden">
                  {event.featuredImage ? (
                    <Image
                      src={
                        event.featuredImage.startsWith('/media')
                          ? `/api/video?path=${encodeURIComponent(event.featuredImage)}`
                          : event.featuredImage
                      }
                      alt={event.title[lang as 'en' | 'fr']}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500 font-bold uppercase tracking-wider text-xs">
                      {event.category}
                    </div>
                  )}

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border backdrop-blur-md ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
                    >
                      {event.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-400 font-medium">{event.date}</p>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                      {event.title[lang as 'en' | 'fr']}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                      {event.summary[lang as 'en' | 'fr']}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                    <span>Read Full Story</span>
                    <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 7. Call To Action (CTA) Banner ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative glass-panel rounded-3xl p-10 sm:p-16 border border-white/10 overflow-hidden text-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/30 via-slate-950 to-purple-900/30 z-0"></div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Let&apos;s build something exceptional together
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Whether you need senior software engineering expertise, AI system integration, fractional tech leadership, or strategic collaboration, feel free to reach out.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href={`/${lang}/contact`}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-xl shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5"
              >
                Contact Me Now
              </Link>
              <a
                href="https://wa.me/237675874066"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-semibold rounded-2xl transition-all"
              >
                Chat on WhatsApp (+237 6 75 87 40 66)
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

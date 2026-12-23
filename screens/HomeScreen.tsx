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
  CheckCircle2,
  Smartphone,
  BrainCircuit,
  ShieldCheck,
  Handshake,
  Users,
} from 'lucide-react';
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiNestjs,
  SiLaravel,
  SiPhp,
  SiPython,
  SiCplusplus,
  SiWordpress,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiLinux,
} from 'react-icons/si';
import { motion } from 'framer-motion';
import { Reveal, StaggerGroup, StaggerItem, hoverLift, hoverPress, EASE } from '@/components/motion/Reveal';

interface HomeScreenProps {
  lang: string;
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  research: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  mentorship: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  interviews: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  jury: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
};

export default function HomeScreen({ lang }: HomeScreenProps) {
  const t = useTranslations('home');
  const tExp = useTranslations('experience');
  const tEvents = useTranslations('events');

  // Featured 3 events
  const featuredEvents = portfolioEvents.slice(0, 3);

  const skillsRaw = t.raw('skills.items') as { name: string; level: number }[];
  const skills = skillsRaw;

  const serviceIcons = [
    { icon: Code2, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
    { icon: Smartphone, color: 'text-sky-400', bg: 'bg-sky-500/10 border-sky-500/20' },
    { icon: BrainCircuit, color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
    { icon: ShieldCheck, color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200' },
    { icon: Handshake, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
    { icon: Users, color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  ];

  const servicesRaw = t.raw('services.items') as { title: string; description: string }[];
  const services = servicesRaw.map((s, idx) => ({ ...s, ...serviceIcons[idx % serviceIcons.length] }));

  const techStack = [
    { name: 'Next.js', Icon: SiNextdotjs, color: '#ffffff' },
    { name: 'React', Icon: SiReact, color: '#61DAFB' },
    { name: 'React Native', Icon: SiReact, color: '#61DAFB' },
    { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
    { name: 'NestJS', Icon: SiNestjs, color: '#E0234E' },
    { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
    { name: 'PHP', Icon: SiPhp, color: '#777BB4' },
    { name: 'Python', Icon: SiPython, color: '#3776AB' },
    { name: 'C/C++', Icon: SiCplusplus, color: '#00599C' },
    { name: 'WordPress', Icon: SiWordpress, color: '#21759B' },
    { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
    { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
    { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
    { name: 'Git', Icon: SiGit, color: '#F05032' },
    { name: 'GitHub', Icon: SiGithub, color: '#ffffff' },
    { name: 'Linux', Icon: SiLinux, color: '#FCC624' },
  ];

  return (
    <div className="pt-24 space-y-24 pb-20">
      {/* ── 1. Hero Section ── */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column */}
          <StaggerGroup className="lg:col-span-7 space-y-6 text-center lg:text-left" staggerDelay={0.12}>
            {/* Name */}
            <StaggerItem>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-none">
                {t('hero.greeting')} <span className="gradient-text">{t('hero.name')}</span>
              </h1>
            </StaggerItem>

            {/* Title */}
            <StaggerItem>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-600">
                {t('hero.title')}
              </h2>
            </StaggerItem>

            {/* Bio */}
            <StaggerItem>
              <p className="text-base sm:text-lg text-slate-500 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                {t.rich('hero.bio', {
                  strong: (chunks) => <strong className="text-blue-600 font-semibold">{chunks}</strong>,
                })}
              </p>
            </StaggerItem>

            {/* Badges */}
            <StaggerItem className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
              <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-600">
                <Briefcase size={14} className="text-blue-600" />
                <span>{t('hero.badge_experience')}</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-600">
                <GraduationCap size={14} className="text-purple-400" />
                <span>{t('hero.badge_mtech')}</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-600">
                <Award size={14} className="text-amber-400" />
                <span>{t('hero.badge_ceo')}</span>
              </div>
            </StaggerItem>

            {/* Action Buttons */}
            <StaggerItem className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <motion.div {...hoverPress} className="w-full sm:w-auto">
                <Link
                  href={`/${lang}/contact`}
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <span>{t('hero.cta_contact')}</span>
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.div {...hoverPress} className="w-full sm:w-auto">
                <Link
                  href={`/${lang}/events`}
                  className="w-full sm:w-auto px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-semibold border border-slate-200 transition-colors text-center block"
                >
                  {t('hero.cta_events')}
                </Link>
              </motion.div>
            </StaggerItem>
          </StaggerGroup>

          {/* Right Profile Photo Column — a small collage, not a single lonely photo */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 sm:w-80 lg:w-96">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <Image
                  src="/images/me/headshot-03-office-seated.jpg"
                  alt={t('hero.photo_alt')}
                  width={380}
                  height={460}
                  className="w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[420px] object-cover object-center"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-8 sm:-left-10 w-28 sm:w-32 lg:w-36 rounded-2xl border-4 border-white overflow-hidden shadow-lg rotate-[-4deg]">
                <Image
                  src="/images/me/work-04-odc-presenting.jpg"
                  alt={t('hero.photo_alt_secondary')}
                  width={160}
                  height={160}
                  className="w-full h-28 sm:h-32 lg:h-36 object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 1b. Photo Strip — proof he's a real person, visible before any scroll to Events ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerGroup className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4" staggerDelay={0.06}>
          {[
            { src: '/images/me/work-05-desk-wide-shot.jpg', alt: t('photo_strip.alt_1') },
            { src: '/images/me/milestone-01-mtech-graduation.jpg', alt: t('photo_strip.alt_2') },
            { src: '/images/me/work-03-odc-coding-session.jpg', alt: t('photo_strip.alt_3') },
            { src: '/images/me/event-02-odc-internship-panel.jpg', alt: t('photo_strip.alt_4') },
          ].map((img) => (
            <StaggerItem key={img.src} className="rounded-xl overflow-hidden border border-slate-200">
              <Image
                src={img.src}
                alt={img.alt}
                width={300}
                height={300}
                className="w-full h-36 sm:h-44 object-cover object-center"
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ── 2. Technical Expertise / Skills Section ── */}
      <section className="py-16 bg-slate-50 border-y border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t('skills.title_prefix')} <span className="gradient-text">{t('skills.title_highlight')}</span>
            </h2>
            <p className="text-slate-500">
              {t('skills.subtitle')}
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto" staggerDelay={0.08}>
            {skills.map((skill) => (
              <StaggerItem key={skill.name} className="glass-panel p-6 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-700">{skill.name}</span>
                  <span className="text-blue-600 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                    className="bg-blue-600 h-2.5 rounded-full"
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── 3. Services / What I Deliver Section ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t('services.title_prefix')} <span className="gradient-text">{t('services.title_highlight')}</span>
          </h2>
          <p className="text-slate-500">
            {t('services.subtitle')}
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.08}>
          {services.map((service, idx) => {
            const ServiceIcon = service.icon;
            return (
              <StaggerItem
                key={idx}
                {...hoverLift}
                className="glass-panel p-8 rounded-2xl border border-slate-200 glass-card-hover flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${service.bg}`}>
                    <ServiceIcon className={service.color} size={26} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">{service.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* ── 3b. Tools I Work With ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t('techstack.title')}
          </h2>
          <p className="text-slate-500">
            {t('techstack.subtitle')}
          </p>
        </Reveal>

        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {techStack.map(({ name, Icon, color }) => (
            <div
              key={name}
              className="glass-panel flex items-center gap-2.5 rounded-xl border border-slate-200 px-4 py-2.5"
            >
              <Icon size={18} color={color} />
              <span className="text-sm font-medium text-slate-700 whitespace-nowrap">{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. Professional Work Experience Section ── */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t('journey.title_prefix')} <span className="gradient-text">{t('journey.title_highlight')}</span>
            </h2>
            <p className="text-slate-500">
              {t('journey.subtitle')}
            </p>
          </Reveal>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line transform -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-12">
              {/* Job 1: NdeTek */}
              {/* First two professional roles, pulled from the shared experience data */}
              {(tExp.raw('jobs') as {
                role: string; company: string; location: string; period: string; description: string; skills: string[];
              }[]).slice(0, 2).map((job, idx) => (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, x: idx === 1 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className={`relative flex flex-col items-stretch md:flex-row ${idx === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="w-full md:w-1/2 hidden md:block px-8"></div>
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-blue-600 border-4 border-white rounded-full transform -translate-x-1/2 top-8 z-10 hidden md:block"></div>
                  <div className="w-full md:w-1/2 md:px-8">
                    <div className="glass-panel p-8 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all duration-300 space-y-4 shadow-xl">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <span className="inline-flex items-center space-x-1.5 text-xs text-blue-600 font-semibold bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                          <Calendar size={12} className="mr-1" /> {job.period}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Building2 size={12} /> {job.location}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{job.role}</h3>
                        <p className="text-blue-600 font-semibold text-sm">{job.company}</p>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {job.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {job.skills.map((tag) => (
                          <span key={tag} className="text-[11px] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md text-slate-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

            </div>

            <Reveal className="text-center mt-12">
              <Link
                href={`/${lang}/experience`}
                className="inline-flex items-center space-x-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <span>{t('journey.view_full_history')}</span>
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 5. Education & MTech Research Spotlight ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="scale" className="glass-panel p-8 sm:p-12 rounded-2xl border border-slate-200 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 bg-purple-50 text-purple-700 px-3.5 py-1.5 rounded-full border border-purple-200 text-xs font-semibold uppercase tracking-wider">
                <GraduationCap size={15} />
                <span>{t('thesis_spotlight.eyebrow')}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                {t('thesis_spotlight.title')}
              </h2>
              <p className="text-purple-700 font-semibold text-sm sm:text-base">
                {t('thesis_spotlight.defended_line')}
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t('thesis_spotlight.thesis_label')} <em className="text-slate-900 font-medium">&ldquo;{t('thesis_spotlight.thesis_title_text')}&rdquo;</em> {t('thesis_spotlight.thesis_platform_note')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
                {(t.raw('thesis_spotlight.points') as string[]).map((point) => (
                  <div key={point} className="flex items-center space-x-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Link
                href={`/${lang}/events/mtech-defence`}
                className="gradient-border-btn w-full sm:w-auto text-center"
              >
                <span className="gradient-border-btn-inner w-full sm:w-auto justify-center text-sm py-3 px-6">
                  <span>{t('thesis_spotlight.cta')}</span>
                  <ExternalLink size={16} />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── 6. Featured Career Events Showcase ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t('featured.title_prefix')} <span className="gradient-text">{t('featured.title_highlight')}</span>
            </h2>
            <p className="text-slate-500 mt-1">
              {t('featured.subtitle')}
            </p>
          </div>

          <Link
            href={`/${lang}/events`}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span>{t('featured.view_all_count', { count: portfolioEvents.length })}</span>
            <ArrowRight size={16} />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.1}>
          {featuredEvents.map((event) => {
            const categoryStyle = categoryColors[event.category] || categoryColors.research;
            return (
              <StaggerItem key={event.id} {...hoverLift}>
              <Link
                href={`/${lang}/events/${event.id}`}
                className="glass-panel rounded-2xl border border-slate-200 overflow-hidden glass-card-hover flex flex-col group h-full"
              >
                {/* Cover Media */}
                <div className="relative h-48 sm:h-52 w-full bg-slate-100 overflow-hidden">
                  {event.featuredImage ? (
                    <Image
                      src={
                        event.featuredImage.startsWith('/media')
                          ? `/api/media?path=${encodeURIComponent(event.featuredImage)}`
                          : event.featuredImage
                      }
                      alt={event.title[lang as 'en' | 'fr']}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-bold uppercase tracking-wider text-xs">
                      {tEvents(`filter_${event.category}`)}
                    </div>
                  )}

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border backdrop-blur-md ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
                    >
                      {tEvents(`filter_${event.category}`)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500 font-medium">{event.date}</p>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                      {event.title[lang as 'en' | 'fr']}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                      {event.summary[lang as 'en' | 'fr']}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                    <span>{t('featured.read_more')}</span>
                    <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* ── 7. Call To Action (CTA) Banner ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="scale" className="relative glass-panel rounded-2xl p-10 sm:p-16 border border-slate-200 overflow-hidden text-center">
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              {t('final_cta.title')}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {t('final_cta.subtitle')}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <motion.div {...hoverPress} className="w-full sm:w-auto">
                <Link
                  href={`/${lang}/contact`}
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-center block"
                >
                  {t('final_cta.contact_now')}
                </Link>
              </motion.div>
              <motion.a
                href="https://wa.me/237675874066"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold rounded-2xl transition-all text-center"
                {...hoverPress}
              >
                {t('final_cta.whatsapp')}
              </motion.a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

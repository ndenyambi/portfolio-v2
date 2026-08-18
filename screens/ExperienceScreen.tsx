'use client';

import { useTranslations } from 'next-intl';
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, hoverLift } from '@/components/motion/Reveal';

interface ExperienceScreenProps {
  lang: string;
}

export default function ExperienceScreen({ lang: _lang }: ExperienceScreenProps) {
  const t = useTranslations('experience');

  const jobs = (t.raw('jobs') as Array<{
    role: string;
    company: string;
    location: string;
    period: string;
    description: string;
    skills: string[];
  }>) || [];

  const degrees = (t.raw('degrees') as Array<{
    degree: string;
    institution: string;
    location: string;
    period: string;
    grade: string;
    description: string;
  }>) || [];

  return (
    <div className="pt-24 space-y-16 pb-20">
      {/* Page Banner Header */}
      <section className="relative py-12 border-b border-white/5 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-3.5 py-1.5 rounded-full border border-indigo-500/20 text-xs font-semibold uppercase tracking-wider">
              <span>{t('badge')}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-5">
              {t('heading')}
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl">{t('subheading')}</p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Work Experience Section */}
        <section className="space-y-10">
          <Reveal className="flex items-center space-x-3 border-b border-white/10 pb-4">
            <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
              <Briefcase size={24} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t('work_title')}</h2>
              <p className="text-xs text-slate-400">{t('work_subtitle')}</p>
            </div>
          </Reveal>

          <StaggerGroup className="space-y-8" staggerDelay={0.1}>
            {jobs.map((exp, idx) => (
              <StaggerItem
                key={idx}
                {...hoverLift}
                className="glass-panel p-8 rounded-3xl border border-white/10 glass-card-hover space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <div className="flex items-center space-x-2 text-sm font-semibold text-indigo-400">
                      <span>{exp.company}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 font-normal flex items-center gap-1 text-xs">
                        <MapPin size={12} /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center space-x-1.5 text-xs text-indigo-300 font-semibold bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20 shrink-0">
                    <Calendar size={13} />
                    <span>{exp.period}</span>
                  </span>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1 rounded-lg text-slate-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Education Timeline Section */}
        <section className="space-y-10">
          <Reveal className="flex items-center space-x-3 border-b border-white/10 pb-4">
            <div className="p-3 rounded-2xl bg-purple-600/20 border border-purple-500/30 text-purple-400">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t('edu_title')}</h2>
              <p className="text-xs text-slate-400">{t('edu_subtitle')}</p>
            </div>
          </Reveal>

          <StaggerGroup className="space-y-8" staggerDelay={0.1}>
            {degrees.map((edu, idx) => (
              <StaggerItem
                key={idx}
                {...hoverLift}
                className="glass-panel p-8 rounded-3xl border border-white/10 glass-card-hover space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <div className="flex items-center space-x-2 text-sm font-semibold text-purple-400">
                      <span>{edu.institution}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 font-normal flex items-center gap-1 text-xs">
                        <MapPin size={12} /> {edu.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center space-x-1.5 text-xs text-purple-300 font-semibold bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 shrink-0">
                    <Calendar size={13} />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {edu.description}
                </p>

                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3.5 py-2 rounded-xl border border-emerald-500/20">
                  <Award size={16} />
                  <span>{edu.grade}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      </div>
    </div>
  );
}

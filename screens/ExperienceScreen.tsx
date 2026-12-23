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
      <section className="relative py-12 border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-600 px-3.5 py-1.5 rounded-full border border-blue-200 text-xs font-semibold uppercase tracking-wider">
              <span>{t('badge')}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-5">
              {t('heading')}
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl">{t('subheading')}</p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Work Experience Section */}
        <section className="space-y-10">
          <Reveal className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-blue-600">
              <Briefcase size={24} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t('work_title')}</h2>
              <p className="text-xs text-slate-500">{t('work_subtitle')}</p>
            </div>
          </Reveal>

          <StaggerGroup className="space-y-8" staggerDelay={0.1}>
            {jobs.map((exp, idx) => (
              <StaggerItem
                key={idx}
                {...hoverLift}
                className="glass-panel p-8 rounded-3xl border border-slate-200 glass-card-hover space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                    <div className="flex items-center space-x-2 text-sm font-semibold text-blue-600">
                      <span>{exp.company}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-500 font-normal flex items-center gap-1 text-xs">
                        <MapPin size={12} /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center space-x-1.5 text-xs text-indigo-300 font-semibold bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200 shrink-0">
                    <Calendar size={13} />
                    <span>{exp.period}</span>
                  </span>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1 rounded-lg text-slate-600 transition-colors"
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
          <Reveal className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <div className="p-3 rounded-2xl bg-purple-600/20 border border-purple-500/30 text-purple-400">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t('edu_title')}</h2>
              <p className="text-xs text-slate-500">{t('edu_subtitle')}</p>
            </div>
          </Reveal>

          <StaggerGroup className="space-y-8" staggerDelay={0.1}>
            {degrees.map((edu, idx) => (
              <StaggerItem
                key={idx}
                {...hoverLift}
                className="glass-panel p-8 rounded-3xl border border-slate-200 glass-card-hover space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                    <div className="flex items-center space-x-2 text-sm font-semibold text-purple-400">
                      <span>{edu.institution}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-500 font-normal flex items-center gap-1 text-xs">
                        <MapPin size={12} /> {edu.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center space-x-1.5 text-xs text-purple-700 font-semibold bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 shrink-0">
                    <Calendar size={13} />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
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

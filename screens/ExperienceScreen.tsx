'use client';

import { useTranslations } from 'next-intl';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

interface ExperienceScreenProps {
  lang: string;
}

export default function ExperienceScreen({ lang: _lang }: ExperienceScreenProps) {
  const t = useTranslations('experience');

  const jobs = t.raw('jobs') as Array<{
    role: string;
    company: string;
    location: string;
    period: string;
    description: string;
    skills: string[];
  }>;

  const degrees = t.raw('degrees') as Array<{
    degree: string;
    institution: string;
    location: string;
    period: string;
    grade: string;
    description: string;
  }>;

  return (
    <>
      {/* ── Header ── */}
      <div className="border-b border-gray-200 py-10 sm:py-14">
        <div className="container">
          <h1 className="mb-2 text-2xl font-extrabold sm:text-3xl">
            {t('heading')}
          </h1>
          <p className="max-w-xl text-base text-gray-500">
            {t('subheading')}
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* ── Experience Timeline ── */}
          <div className="mb-16">
            <h2 className="mb-7 flex items-center gap-2.5 text-xl font-extrabold text-gray-900 sm:text-2xl">
              <Briefcase size={22} className="shrink-0 text-blue-600" /> {t('work_title')}
            </h2>

            <div className="flex flex-col gap-6">
              {jobs.map((exp, idx) => (
                <div key={idx} className="card border-l-4 border-blue-600 p-5 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{exp.role}</h3>
                      <div className="text-sm font-semibold text-blue-600">
                        {exp.company} • <span className="font-normal text-gray-500">{exp.location}</span>
                      </div>
                    </div>
                    <span className="badge badge-research whitespace-nowrap text-xs">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mb-4 text-[0.95rem] leading-relaxed text-gray-600">
                    {exp.description}
                  </p>

                  <div className="tool-tags">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="tool-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Education Timeline ── */}
          <div>
            <h2 className="mb-7 flex items-center gap-2.5 text-xl font-extrabold text-gray-900 sm:text-2xl">
              <GraduationCap size={22} className="shrink-0 text-green-600" /> {t('edu_title')}
            </h2>

            <div className="flex flex-col gap-6">
              {degrees.map((edu, idx) => (
                <div key={idx} className="card border-l-4 border-green-600 p-5 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{edu.degree}</h3>
                      <div className="text-sm font-semibold text-green-600">
                        {edu.institution} • <span className="font-normal text-gray-500">{edu.location}</span>
                      </div>
                    </div>
                    <span className="badge badge-mentorship whitespace-nowrap text-xs">
                      {edu.period}
                    </span>
                  </div>

                  <p className="mb-3 text-[0.95rem] leading-relaxed text-gray-600">
                    {edu.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                    <Award size={16} /> {edu.grade}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

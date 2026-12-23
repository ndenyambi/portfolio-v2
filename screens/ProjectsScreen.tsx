'use client';

import { useTranslations } from 'next-intl';
import { ExternalLink, Folder } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { Reveal, StaggerGroup, StaggerItem, hoverLift } from '@/components/motion/Reveal';

interface ProjectsScreenProps {
  lang: string;
}

interface ProjectItem {
  title: string;
  description: string;
  details?: string;
  highlights?: string[];
  stack?: string[];
  github: string;
  live?: string;
}

export default function ProjectsScreen({ lang: _lang }: ProjectsScreenProps) {
  const t = useTranslations('projects');

  const items = (t.raw('items') as ProjectItem[]) || [];
  const otherItems = (t.raw('other_items') as ProjectItem[]) || [];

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
        {/* Flagship Projects */}
        <section className="space-y-8">
          <Reveal className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t('flagship_title')}</h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.08}>
            {items.map((project) => (
              <StaggerItem
                key={project.title}
                {...hoverLift}
                className="glass-panel p-6 rounded-2xl border border-slate-200 glass-card-hover flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{project.description}</p>
                  {project.details && (
                    <p className="text-slate-600 text-sm leading-relaxed">{project.details}</p>
                  )}
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {project.stack && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-200">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <SiGithub size={15} />
                    <span>{t('view_code')}</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <ExternalLink size={15} />
                      <span>{t('live_demo')}</span>
                    </a>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Other Projects */}
        <section className="space-y-8">
          <Reveal className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t('other_title')}</h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.06}>
            {otherItems.map((project) => (
              <StaggerItem
                key={project.title}
                className="glass-panel p-5 rounded-xl border border-slate-200 glass-card-hover space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">{project.title}</h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.title}
                    className="shrink-0 text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    <SiGithub size={16} />
                  </a>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{project.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="text-center pt-4">
            <a
              href="https://github.com/ndenyambi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
            >
              <Folder size={16} />
              <span>
                {t('more_on_github_prefix')} <span className="text-blue-600">{t('more_on_github_link')}</span>
              </span>
            </a>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

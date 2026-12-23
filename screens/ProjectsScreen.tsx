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
        {/* Flagship Projects */}
        <section className="space-y-8">
          <Reveal className="flex items-center space-x-3 border-b border-white/10 pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t('flagship_title')}</h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.08}>
            {items.map((project) => (
              <StaggerItem
                key={project.title}
                {...hoverLift}
                className="glass-panel p-6 rounded-2xl border border-white/10 glass-card-hover flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
                  {project.stack && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-2 border-t border-white/5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    <SiGithub size={15} />
                    <span>{t('view_code')}</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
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
          <Reveal className="flex items-center space-x-3 border-b border-white/10 pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t('other_title')}</h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.06}>
            {otherItems.map((project) => (
              <StaggerItem
                key={project.title}
                className="glass-panel p-5 rounded-xl border border-white/10 glass-card-hover space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{project.title}</h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.title}
                    className="shrink-0 text-slate-400 hover:text-white transition-colors"
                  >
                    <SiGithub size={16} />
                  </a>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="text-center pt-4">
            <a
              href="https://github.com/ndenyambi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <Folder size={16} />
              <span>
                {t('more_on_github_prefix')} <span className="text-indigo-400">{t('more_on_github_link')}</span>
              </span>
            </a>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

'use client';

import { useTranslations } from 'next-intl';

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
      <div style={{ padding: '56px 0 40px', borderBottom: '1px solid #e5e7eb' }}>
        <div className="container">
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>
            {t('heading')}
          </h1>
          <p style={{ color: '#6b7280', fontSize: '1rem', maxWidth: 640 }}>
            {t('subheading')}
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* ── Experience Timeline ── */}
          <div style={{ marginBottom: 64 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 28, color: '#111827' }}>
              💼 {t('work_title')}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {jobs.map((exp, idx) => (
                <div key={idx} className="card" style={{ padding: '28px', borderLeft: '4px solid #2563eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#111827' }}>{exp.role}</h3>
                      <div style={{ fontSize: '0.9rem', color: '#2563eb', fontWeight: 600 }}>{exp.company} • <span style={{ color: '#6b7280', fontWeight: 400 }}>{exp.location}</span></div>
                    </div>
                    <span className="badge badge-research" style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
                      {exp.period}
                    </span>
                  </div>

                  <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: 16 }}>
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
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 28, color: '#111827' }}>
              🎓 {t('edu_title')}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {degrees.map((edu, idx) => (
                <div key={idx} className="card" style={{ padding: '28px', borderLeft: '4px solid #16a34a' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#111827' }}>{edu.degree}</h3>
                      <div style={{ fontSize: '0.9rem', color: '#16a34a', fontWeight: 600 }}>{edu.institution} • <span style={{ color: '#6b7280', fontWeight: 400 }}>{edu.location}</span></div>
                    </div>
                    <span className="badge badge-mentorship" style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
                      {edu.period}
                    </span>
                  </div>

                  <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: 12 }}>
                    {edu.description}
                  </p>

                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#2563eb' }}>
                    🏆 {edu.grade}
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

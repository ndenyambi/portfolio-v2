'use client';

import React from 'react';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { Language, translations } from '@/lib/i18n';

interface ContactProps {
  lang: Language;
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <section className="py-20 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
            {t.contact.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Direct Contact & Communication
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            {t.contact.sectionSubtitle}
          </p>
        </div>

        {/* Contact Grid (NO contact form) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Phone / WhatsApp */}
          <a
            href="https://wa.me/237675874066"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/60 shadow-md transition flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase font-bold text-slate-400">
                  {t.contact.phoneCall}
                </p>
                <p className="text-lg font-bold text-white font-mono mt-1">
                  +237 6 75 87 40 66
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400 pt-4">
              <span>Message on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:nfornde8@gmail.com"
            className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/60 shadow-md transition flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase font-bold text-slate-400">
                  {t.contact.email}
                </p>
                <p className="text-lg font-bold text-white mt-1">
                  nfornde8@gmail.com
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-blue-400 pt-4">
              <span>Send Email</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@nfornde"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-pink-500/60 shadow-md transition flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525 2.015a.056.056 0 0 0-.01 0 9.07 9.07 0 0 1-5.187 1.62c-3.167 0-5.83 2.115-6.62 5.093a6.837 6.837 0 0 0 .74 5.37 6.776 6.776 0 0 0 4.67 3.235c.42.062.845.094 1.272.094 2.82 0 5.286-1.748 6.186-4.38a6.838 6.838 0 0 0-.25-4.992v-.004l.004-.01a.05.05 0 0 0 .004-.018V2.015zm7.38 6.3a8.946 8.946 0 0 1-4.78-1.572v7.195c0 3.79-3.08 6.864-6.87 6.864a6.87 6.87 0 0 1-6.87-6.864c0-3.325 2.37-6.108 5.61-6.732v3.082a3.784 3.784 0 0 0-2.52 3.65c0 2.09 1.69 3.78 3.78 3.78s3.78-1.69 3.78-3.78V.002h3.09c.32 2.27 1.95 4.14 4.19 4.79v3.52z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-mono uppercase font-bold text-slate-400">
                  {t.contact.tiktok}
                </p>
                <p className="text-lg font-bold text-white font-mono mt-1">
                  @nfornde
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-pink-400 pt-4">
              <span>Follow on TikTok</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/nfor-nde"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-400/60 shadow-md transition flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-blue-600/10 border border-blue-600/20 text-blue-400 flex items-center justify-center">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-mono uppercase font-bold text-slate-400">
                  {t.contact.linkedin}
                </p>
                <p className="text-lg font-bold text-white mt-1">
                  Nfor Nde Nyambi
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-blue-400 pt-4">
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/nfor-nde"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-400/60 shadow-md transition flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-mono uppercase font-bold text-slate-400">
                  {t.contact.github}
                </p>
                <p className="text-lg font-bold text-white font-mono mt-1">
                  @nfor-nde
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-slate-300 pt-4">
              <span>View GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Location */}
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 shadow-md flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase font-bold text-slate-400">
                  {t.contact.location}
                </p>
                <p className="text-base font-bold text-white mt-1">
                  {t.contact.locationVal}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-slate-400 pt-4">
              <span>Cameroon • Central Africa</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

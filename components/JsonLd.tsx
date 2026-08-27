import { getTranslations } from 'next-intl/server';

interface JsonLdProps {
  lang: string;
}

export default async function JsonLd({ lang }: JsonLdProps) {
  const t = await getTranslations({ locale: lang, namespace: 'jsonld' });
  const isFr = lang === 'fr';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Nfor Nde Nyambi',
    alternateName: isFr
      ? ['Nfor Nde', 'PDG de NdeTek', 'Fondateur de NdeTek']
      : ['Nfor Nde', 'CEO of NdeTek', 'NdeTek Founder'],
    jobTitle: t('job_title'),
    worksFor: {
      '@type': 'Organization',
      name: 'NdeTek',
      url: 'https://ndetek.com',
    },
    almaMater: {
      '@type': 'EducationalOrganization',
      name: isFr ? 'Université de Buea - College of Technology' : 'University of Buea - College of Technology',
    },
    knowsAbout: isFr
      ? [
          'Génie Logiciel',
          'Intelligence Artificielle',
          'Développement Web Full Stack',
          'Next.js',
          'TypeScript',
          'Python ML',
          "Chatbots d'Intégration CRM",
          'Entrepreneuriat Tech',
        ]
      : [
          'Software Engineering',
          'Artificial Intelligence',
          'Full Stack Web Development',
          'Next.js',
          'TypeScript',
          'Python ML',
          'CRM Integration Chatbots',
          'Tech Entrepreneurship',
        ],
    telephone: '+237675874066',
    email: 'nfornde8@gmail.com',
    url: `https://nfornde.com/${lang}`,
    sameAs: [
      'https://www.linkedin.com/in/ndenyambi/',
      'https://github.com/ndenyambi',
      'https://x.com/ndenyambi',
      'https://www.instagram.com/ndenyambi/',
      'https://www.facebook.com/ndenyambi/',
      'https://www.tiktok.com/@ndenyambi',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Buea',
      addressRegion: isFr ? 'Région du Sud-Ouest' : 'South West Region',
      addressCountry: 'Cameroon',
    },
    inLanguage: lang,
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NdeTek',
    founder: {
      '@type': 'Person',
      name: 'Nfor Nde Nyambi',
    },
    description: t('org_description'),
    url: 'https://ndetek.com',
    inLanguage: lang,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}

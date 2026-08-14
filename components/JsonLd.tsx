'use client';

import React from 'react';

export const JsonLd: React.FC = () => {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Nfor Nde Nyambi',
    alternateName: ['Nfor Nde', 'CEO of NdeTek', 'NdeTek Founder'],
    jobTitle: 'Senior Software Engineer & Tech Entrepreneur',
    worksFor: {
      '@type': 'Organization',
      name: 'NdeTek',
      url: 'https://ndetek.com',
    },
    almaMater: {
      '@type': 'EducationalOrganization',
      name: 'University of Buea - College of Technology',
    },
    knowsAbout: [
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
    url: 'https://nfornde.com',
    sameAs: [
      'https://www.tiktok.com/@nfornde',
      'https://www.linkedin.com/in/nfor-nde',
      'https://github.com/nfor-nde',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Buea',
      addressRegion: 'South West Region',
      addressCountry: 'Cameroon',
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NdeTek',
    founder: {
      '@type': 'Person',
      name: 'Nfor Nde Nyambi',
    },
    description: 'Tech company providing innovative software solutions, including NdeTek Papers edtech platform serving university students across Cameroon.',
    url: 'https://ndetek.com',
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
};

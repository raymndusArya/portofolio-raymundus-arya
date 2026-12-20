// Single source of truth for the placeholder portfolio.
// TODO: Replace every bracketed placeholder and add real profile URLs before publishing.

export const profile = {
  firstName: 'Raymundus',
  lastName: 'Arya',
  name: 'Raymundus Arya',
  shortName: 'Raymundus Arya',
  role: 'Mobile Frontend developer / UI/UX Design',
  tagline:
    'Designing with 100% craftmanship.',
  location: 'Kudus, Central Java, Indonesia.',
  focus: 'Mobile frontend development',
  status: 'Studying',

  projects: [
    {
      kind: 'App',
      title: 'BitPlayer',
      summary:
        'Local music player. Built with jetpack compose.',
      role: 'Full Stack',
      stack: ['Kotlin'],
      year: '2026 - Present',
      photos: [
        {
          src: '/projects/BitPlayer_Mockup.webp',
          alt: 'BitPlayer local music player app mockup.',
          width: 2160,
          height: 2700,
        },
        {
          src: '/projects/image/logo.webp',
          alt: 'BitPlayer app icon.',
          width: 1024,
          height: 1024,
        },
      ],
    },
    {
      kind: 'App',
      title: 'CarePoint',
      summary:
        'A consultation app that features counselor matching and chat partner discovery.',
      role: 'Full Stack',
      stack: ['Dart'],
      year: '2025 - Present',
      photos: [
        {
          src: '/projects/image/CarePoint_IG_1080x1350_v5.webp',
          alt: 'CarePoint consultation app promo screen.',
          width: 1080,
          height: 1350,
        },
      ],
    },
    {
      kind: 'App',
      title: 'ComeEat',
      summary:
        'Software development assignment.',
      role: 'Full Stack',
      stack: ['Flutter', 'Dart'],
      year: '2026',
      photos: [
        {
          src: '/projects/image/project-placeholder-01.svg',
          alt: 'Placeholder for a project photo, image 1 of 2.',
          width: 1600,
          height: 1000,
        },
      ],
    },

    {
      kind: 'App',
      title: 'ComeBuy',
      summary:
        'Fragrance online marketplace with user-friendly user interface.',
      role: 'Frontend and functionality',
      stack: ['Flutter', 'Dart', 'Figma', 'Mobile'],
      year: '2026',
      photos: [
        {
          src: '/projects/image/ComeBuy-logo.png',
          alt: 'Placeholder for a project photo, image 1 of 2.',
          width: 1600,
          height: 1000,
        },
      ],
    },
  ],

  experience: [
    {
      period: 'Frontend Developer',
      role: 'Software Engineering',
      org: 'SMK Raden Umar Said Kudus',
      summary:
        'Vocational School',
    },
  ],

  education: [
    {
      period: '2025 - Present',
      credential: 'SMK Raden Umar Said Kudus',
      org: 'Software Engineering',
      mapsUrl: 'https://maps.app.goo.gl/4meHb11hZHJNJYBC9',
      note: 'Vocational School',
    },
    {
      period: '2022 - 2025',
      credential: 'SMP Kanisius Kudus',
      org: 'Private School',
      mapsUrl: 'https://maps.app.goo.gl/wVkp3ZxVmpFAaRQ66',
      note: 'Regular Junior-high school in kudus',
    },
  ],

  channels: [
    // TODO: Add real profile URLs and handles (for example https://www.linkedin.com/in/your-handle).
    // A row becomes an active external link only when `url` is filled in.
    { name: 'LinkedIn', purpose: 'Professional profile', handle: '', url: 'https://www.linkedin.com/in/raymundus-arya-66484a427/' },
    { name: 'GitHub', purpose: 'Code and repositories', handle: '', url: 'https://500px.com/p/capturedby_arya' },
    { name: 'GitLab', purpose: 'Code and repositories', handle: '', url: 'https://gitlab.com/raymndusArya' },
    { name: 'Instagram', purpose: 'Life', handle: '', url: 'https://www.instagram.com/raymndus_arya/?hl=en' },
    { name: '500px', purpose: 'Photo Products', handle: '', url: 'https://500px.com/p/capturedby_arya'},
  ],
} as const;

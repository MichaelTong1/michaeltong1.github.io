module.exports = {
  email: 'michael@tongdigitalsolutions.com',

  socialMedia: [
    {
      name: 'GitHub',
      url: 'https://github.com/michaeltong1',
    },

    // {
    //   name: 'Instagram',
    //   url: 'https://www.instagram.com/bchiang7',
    // },
    // {
    //   name: 'Twitter',
    //   url: 'https://twitter.com/bchiang7',
    // },
    {
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/michaeltong1',
    },
    // {
    //   name: 'Codepen',
    //   url: 'https://codepen.io/bchiang7',
    // },
  ],

  phone: '(972) 571-5723',

  navLinks: [
    { name: 'Services', url: '/services/' },
    { name: 'Pricing', url: '/pricing/' },
    { name: 'Industries', url: '/industries/' },
    { name: 'About', url: '/about/' },
  ],

  // One page each, built from content/industries/<slug>.json and <slug>.svg
  industries: [
    {
      slug: 'land-surveying',
      name: 'Land surveying',
      line: 'Job files, field-to-office sync and CAD workstations.',
    },
    {
      slug: 'title-insurance',
      name: 'Title and insurance',
      line: 'Wire fraud, shared logins and closing-day computers.',
    },
    {
      slug: 'accounting',
      name: 'Accounting and tax',
      line: 'Client data, tax software and your written security plan.',
    },
    {
      slug: 'engineering-architecture',
      name: 'Engineering and architecture',
      line: 'Linked drawings, shared models and version changes.',
    },
    {
      slug: 'construction',
      name: 'Construction',
      line: 'Office, job trailer and payment-change emails.',
    },
    {
      slug: 'law',
      name: 'Law firms',
      line: 'Matter access, mailbox security and filing deadlines.',
    },
  ],

  colors: {
    green: '#64ffda',
    navy: '#0a192f',
    darkNavy: '#020c1b',
  },

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};

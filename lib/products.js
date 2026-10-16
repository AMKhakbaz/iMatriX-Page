// Product cards on the home page. `slug` set = documentation is live; otherwise shown as "In development".
export const products = [
    {
        slug: 'presentation',
        name: 'Presentation Panel',
        icon: 'presentation',
        tagline: 'Turn live charts into polished slide decks.',
        blurb: 'Build, present, share and export slides with charts that stay connected to your data.',
    },
    {
        slug: 'ix-report',
        name: 'iX Report',
        icon: 'report',
        tagline: 'Fresh spreadsheet reports, on demand.',
        blurb: 'Download today’s numbers in your own workbook layout, or have them emailed on a schedule.',
    },
    { slug: null, name: 'iX Engineer', icon: 'engineer', tagline: 'Design your own queries, charts and dashboards.' },
    { slug: null, name: 'iX Chat', icon: 'chat', tagline: 'Ask questions of your data in plain language.' },
    { slug: null, name: 'Geo', icon: 'geo', tagline: 'See your results on interactive maps.' },
    { slug: null, name: 'XGap', icon: 'xgap', tagline: 'Find the gaps that matter.' },
    { slug: null, name: 'MetaMatriX', icon: 'meta', tagline: 'A library of ready-made reports and dashboards.' },
];

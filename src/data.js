export const profile = {
  name: 'Swathi S',
  title: 'Full Stack Developer',
  bio: 'I build fast, responsive and database-driven web applications end to end, from React interfaces to Laravel APIs, MySQL databases and AWS cloud storage.',
  current: { role: 'Full Stack Developer', company: 'Homewala', note: 'Real Estate Technology' },
  location: 'Chennai, Tamil Nadu',
  email: 'swathisenthilvel04@gmail.com',
  phone: '+91-8072452158',
  github: 'https://github.com/swathi040504',
  linkedin: 'https://www.linkedin.com/in/swathi-s-8abaa2348',
  resume: '/Swathi_S_Resume_Full_Stack_Developer.pdf',
  tags: [
    { label: 'React.js', color: 'blue' },
    { label: 'Laravel & PHP', color: 'purple' },
    { label: 'MySQL', color: 'teal' },
    { label: 'AWS', color: 'blue' },
    { label: 'REST APIs', color: 'purple' },
  ],
}

export const stats = [
  { value: '~1 yr', label: 'Full stack experience' },
  { value: '4', label: 'Production projects' },
  { value: '3', label: 'Search languages (EN, TA, Tanglish)' },
]

export const skillGroups = [
  {
    title: 'Frontend Development',
    color: 'blue',
    items: ['React.js & Vite', 'JavaScript (ES6+), HTML5, CSS3', 'Responsive & SEO-friendly UIs'],
  },
  {
    title: 'Backend & Database',
    color: 'purple',
    items: ['PHP & Laravel', 'REST APIs & Authentication', 'MySQL design, queries & migrations'],
  },
  {
    title: 'Cloud & Integrations',
    color: 'teal',
    items: ['AWS S3, CloudFront, IAM, Lightsail', 'AI search & Meta Lead Ads / CRM', 'Make.com automation, Git & GitHub'],
  },
]

export const experience = {
  role: 'Full Stack Developer',
  company: 'Homewala',
  type: 'Real Estate Technology',
  location: 'Chennai, Tamil Nadu',
  period: 'Feb 2026 - Present',
  points: [
    'Develop responsive frontend interfaces and reusable components using React.js, JavaScript and CSS.',
    'Build backend functionality and RESTful APIs using Laravel and PHP, and integrate them with the frontend.',
    'Manage MySQL databases, including table design, relationships, migrations and query handling.',
    'Use AWS (S3, CloudFront, IAM) for media storage; integrate AI-powered search, SEO and Meta Lead Ads/CRM.',
    'Troubleshoot frontend, backend, API and database issues; manage code with Git and GitHub branches.',
  ],
}

// Diagram rows: each row is a list of nodes. Nodes connect to the row below.
export const projects = [
  {
    title: 'Homewala Website 2.0',
    subtitle: 'Real Estate Property Listing Platform',
    description:
      'A modern real estate platform that helps users discover apartments, villas and plots, with search, filters and SEO-friendly location pages.',
    groups: [
      {
        heading: 'Frontend',
        color: 'blue',
        items: ['React.js components', 'Responsive layouts', 'Map-based property views', 'Budget-based browsing'],
      },
      {
        heading: 'Backend',
        color: 'purple',
        items: ['Laravel REST APIs', 'MySQL property data', 'Search & filters', 'SEO-friendly pages'],
      },
    ],
    highlights: {
      heading: 'Key Features',
      items: ['Deal of the Month & Plot of the Month', 'Project showcase sections', 'Location-based SEO pages'],
    },
    tech: ['React.js', 'Laravel', 'PHP', 'MySQL', 'JavaScript', 'CSS'],
    diagramTitle: 'System Architecture',
    diagram: [
      [{ label: 'React.js Frontend (Vite)', color: 'blue' }],
      [{ label: 'Laravel REST API', color: 'purple' }],
      [
        { label: 'Listings & Search', color: 'teal' },
        { label: 'SEO Location Pages', color: 'teal' },
      ],
      [{ label: 'MySQL Property Database', color: 'blue' }],
    ],
  },
  {
    title: 'HOCO AI Property Search',
    subtitle: 'AI-Powered Real Estate Search Assistant',
    description:
      'A conversational property search that understands natural language in English, Tamil and Tanglish, typed or spoken, and returns relevant listings.',
    groups: [
      {
        heading: 'Search Features',
        color: 'blue',
        items: ['Natural-language queries', 'Voice search', 'Conversational UI', 'Shared frontend & backend'],
      },
      {
        heading: 'Matching Engine',
        color: 'purple',
        items: ['Query normalization', 'Apartment / villa / plot / NRI', 'Relevance-based matching', 'Database-driven results'],
      },
    ],
    highlights: {
      heading: 'Highlights',
      items: ['English, Tamil & Tanglish support', 'Typed and voice input', 'Filters mapped from plain language'],
    },
    tech: ['React.js', 'Laravel', 'PHP', 'MySQL', 'AI Integration', 'JavaScript'],
    diagramTitle: 'Search Flow',
    diagram: [
      [
        { label: 'Text Query', color: 'blue' },
        { label: 'Voice Query', color: 'blue' },
      ],
      [{ label: 'Query Normalization (EN / TA / Tanglish)', color: 'purple' }],
      [
        { label: 'AI Intent & Filters', color: 'teal' },
        { label: 'Relevance Matching', color: 'teal' },
      ],
      [{ label: 'MySQL Property Results', color: 'purple' }],
    ],
  },
  {
    title: 'AWS S3 Cloud Media Migration',
    subtitle: 'Cloud Storage & Media Management',
    description:
      'Moved website images and documents from local server storage to AWS S3, delivered through CloudFront, with secure handling for private files.',
    groups: [
      {
        heading: 'Cloud Setup',
        color: 'blue',
        items: ['S3 bucket integration', 'CloudFront delivery', 'IAM access control', 'Signed URLs for private docs'],
      },
      {
        heading: 'Laravel Services',
        color: 'purple',
        items: ['Media storage service', 'Public / private workflows', 'Secure upload & delete', 'Database reference audit'],
      },
    ],
    highlights: {
      heading: 'Outcomes',
      items: ['Media served from a CDN', 'Private documents protected', 'Migration validated, missing files found'],
    },
    tech: ['Laravel', 'PHP', 'AWS S3', 'CloudFront', 'AWS IAM', 'MySQL'],
    diagramTitle: 'Storage Architecture',
    diagram: [
      [{ label: 'Laravel Media Service', color: 'purple' }],
      [
        { label: 'S3 Public Bucket', color: 'teal' },
        { label: 'S3 Private Bucket', color: 'teal' },
      ],
      [
        { label: 'CloudFront CDN', color: 'blue' },
        { label: 'Signed URLs (IAM)', color: 'blue' },
      ],
      [{ label: 'MySQL Media References', color: 'purple' }],
    ],
  },
  {
    title: 'Automated Lead Management',
    subtitle: 'Meta Lead Ads & CRM Integration',
    description:
      'An automated workflow that captures leads from Facebook lead forms, cleans the data and routes it to Google Sheets and the CRM without manual work.',
    groups: [
      {
        heading: 'Integrations',
        color: 'blue',
        items: ['Meta Facebook Lead Ads', 'Google Sheets', 'CRM REST APIs', 'Lead notifications'],
      },
      {
        heading: 'Automation',
        color: 'purple',
        items: ['Make.com workflows', 'Lead assignment & routing', 'Phone number formatting', 'Data validation'],
      },
    ],
    highlights: {
      heading: 'Impact',
      items: ['No manual lead copying', 'Client-specific workflows', 'Clean, validated lead data'],
    },
    tech: ['Make.com', 'Meta Lead Ads', 'Google Sheets', 'REST APIs', 'JavaScript'],
    diagramTitle: 'Lead Flow',
    diagram: [
      [{ label: 'Meta Lead Ads Form', color: 'blue' }],
      [{ label: 'Make.com Scenario', color: 'purple' }],
      [
        { label: 'Format & Validate', color: 'teal' },
        { label: 'Assign & Route', color: 'teal' },
      ],
      [
        { label: 'Google Sheets', color: 'blue' },
        { label: 'CRM Platform', color: 'purple' },
      ],
    ],
  },
]

export const education = [
  { degree: 'B.Tech Information Technology', school: 'University College of Engineering, Villupuram', year: '2026', score: 'CGPA 8.2' },
  { degree: 'HSC', school: 'Sri A. Subbaraya Chettiyar Girls HSS, Panruti', year: '2021', score: '85%' },
]

export const certifications = [
  'Data Analytics and Cloud Engineering - Google',
  'Python - Udemy',
  'Web Development Fundamentals - freeCodeCamp',
  'Honours Diploma in Computer Application (HDCA)',
]

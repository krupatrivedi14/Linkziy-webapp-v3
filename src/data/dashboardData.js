export const leadsData = [
  { name: 'Sarah Chen', title: 'VP Sales', company: 'Vertex Systems', score: 94, status: 'Hot', source: 'Sales Nav', last: '2h ago' },
  { name: 'David Okafor', title: 'Head of Growth', company: 'Ridgeline', score: 88, status: 'Hot', source: 'Post engager', last: '5h ago' },
  { name: 'Lena Muller', title: 'CEO', company: 'Northbeam Labs', score: 81, status: 'Warm', source: 'Dataset', last: '1d ago' },
  { name: 'Tomasz Kowalski', title: 'Director of RevOps', company: 'Cascade', score: 76, status: 'Warm', source: 'Sales Nav', last: '1d ago' },
  { name: 'Amara Obi', title: 'Founder', company: 'Loomwork', score: 72, status: 'Warm', source: 'LinkedIn URL', last: '2d ago' },
  { name: 'James Park', title: 'VP Marketing', company: 'Fintory', score: 61, status: 'Cold', source: 'Dataset', last: '3d ago' },
  { name: 'Nadia Petrov', title: 'CTO', company: 'Cirrus AI', score: 58, status: 'Cold', source: 'Sales Nav', last: '4d ago' },
  { name: 'Marco Silva', title: 'Head of Sales', company: 'Beacon Health', score: 45, status: 'Cold', source: 'Post engager', last: '5d ago' },
]

export const sequencesData = [
  { name: 'Series B SaaS — VP Sales outbound', status: 'Active', steps: 5, leads: 214, replyRate: '38%' },
  { name: 'Post engagers — warm re-engagement', status: 'Active', steps: 3, leads: 96, replyRate: '51%' },
  { name: 'Agency prospecting — founders', status: 'Paused', steps: 6, leads: 340, replyRate: '22%' },
  { name: 'Recruiter — passive candidates Q3', status: 'Draft', steps: 4, leads: 0, replyRate: '—' },
]

export const conversationsData = [
  { name: 'Sarah Chen', company: 'Vertex Systems', tag: 'Hot', time: '2m', snippet: 'Yes, send me a calendar link!', messages: [
    { from: 'them', text: "Hey! Thanks for reaching out — I've actually been looking at consolidating our outbound stack." },
    { from: 'me', text: "That's great to hear. What are you using today for sequencing?" },
    { from: 'them', text: 'A mix of Expandi and a spreadsheet, honestly. Yes, send me a calendar link!' },
  ]},
  { name: 'David Okafor', company: 'Ridgeline', tag: 'Hot', time: '1h', snippet: 'Can we do Thursday instead?', messages: [
    { from: 'them', text: 'Loved the carousel you posted on ICP scoring, by the way.' },
    { from: 'me', text: 'Thank you! Happy to walk through how we built it if useful.' },
    { from: 'them', text: 'Can we do Thursday instead of Tuesday?' },
  ]},
  { name: 'Lena Muller', company: 'Northbeam Labs', tag: 'Warm', time: '3h', snippet: 'Let me check with my team and get back to you', messages: [
    { from: 'them', text: 'Interesting, how does the multi-account piece work exactly?' },
    { from: 'me', text: 'Each account gets its own dedicated proxy and isolated session, all visible from one dashboard.' },
    { from: 'them', text: 'Let me check with my team and get back to you.' },
  ]},
  { name: 'Tomasz Kowalski', company: 'Cascade', tag: 'Warm', time: '6h', snippet: 'What does onboarding look like?', messages: [
    { from: 'them', text: 'What does onboarding look like for a team of 8 reps?' },
  ]},
  { name: 'Amara Obi', company: 'Loomwork', tag: 'Cold', time: '1d', snippet: 'Not right now, but thanks', messages: [
    { from: 'them', text: 'Not right now, but thanks for reaching out.' },
  ]},
]

export const contentQueue = [
  { title: 'The 40% reply rate sequence, broken down', date: 'Wed · 9:00 AM', type: 'Carousel' },
  { title: '3 things I changed after 50K hooks analyzed', date: 'Thu · 8:30 AM', type: 'Text post' },
  { title: 'Multi-account setup for agencies (video)', date: 'Fri · 11:00 AM', type: 'Video' },
  { title: 'Founder-led outbound: a realistic weekly rhythm', date: 'Mon · 9:00 AM', type: 'Text post' },
]

export const topHooks = [
  { text: 'I analyzed 50,000 LinkedIn hooks. Here\'s what actually works.', score: 96 },
  { text: 'We replaced 6 tools with 1 dashboard. Here\'s what changed.', score: 91 },
  { text: 'Nobody tells you this about LinkedIn outbound in 2026.', score: 87 },
]

export const teamData = [
  { name: 'Jane Doe', role: 'Owner', accounts: 3, status: 'Active' },
  { name: 'Alex Kim', role: 'Admin', accounts: 2, status: 'Active' },
  { name: 'Priya Nair', role: 'Member', accounts: 1, status: 'Active' },
  { name: 'Tom Reyes', role: 'Member', accounts: 1, status: 'Invited' },
]

export const replyTrend = [
  { day: 'Mon', replies: 32 }, { day: 'Tue', replies: 41 }, { day: 'Wed', replies: 38 },
  { day: 'Thu', replies: 55 }, { day: 'Fri', replies: 49 }, { day: 'Sat', replies: 21 }, { day: 'Sun', replies: 18 },
]

export const pipelineBySource = [
  { source: 'Sales Nav', value: 580000 }, { source: 'Post engagers', value: 340000 },
  { source: 'Datasets', value: 290000 }, { source: 'LinkedIn URLs', value: 190000 },
]

export const contentPerformance = [
  { post: 'P1', impressions: 4200 }, { post: 'P2', impressions: 6800 }, { post: 'P3', impressions: 3100 },
  { post: 'P4', impressions: 9200 }, { post: 'P5', impressions: 5400 }, { post: 'P6', impressions: 7600 },
]

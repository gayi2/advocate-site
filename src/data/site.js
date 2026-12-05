// src/data/site.js
// Edit all your text here. The components read from this file,
// so you rarely need to touch the layout code.

export const siteInfo = {
  name: 'Aathreyasa Law Chambers', 
  advocateName: 'Adv. SSSV Jagannadha Rao',
  tagline: ' Visakhapatnam',
  phoneDisplay: '+91 9848352810',
  whatsappNumber: '919848352810', // country code + number, digits only, no + or spaces
  office: 'Muralinagar, Madhavadhara, Visakhapatnam, Andhra Pradesh 530007.',
  hours: 'Mon–Sat, 8 AM – 10 PM',
    instagramUrl: 'https://www.instagram.com/jagannadharao_advocate?dmpr=d3NvaXM0bXNmbm9i',
  linkedinUrl: 'https://www.linkedin.com/in/s-s-s-v-jagannadharao-8939b2298?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

// Only publish real figures. If you don't have them, delete the stats from this list.
export const stats = [
  { value: '23+', label: 'Years of practice' },
  { value: '200+', label: 'Matters handled' },
  { value: '190+', label: 'Satisfied clients' },
  { value: '6-7 hrs', label: 'Typical response time' },
];

export const practiceAreas = [
  { title: 'Civil Litigation', text: 'Suits, injunctions, recovery matters and appeals before civil courts.' },
  { title: 'Criminal Defence', text: 'Bail, quashing petitions and defence representation at every stage.' },
  { title: 'Property & Land', text: 'Title verification, partition, possession disputes and registration advice.' },
  { title: 'Family Law', text: 'Divorce, maintenance, custody and succession matters handled sensitively.' },
  { title: 'Drafting & Vetting', text: 'Agreements, notices, wills and legal documents reviewed for clarity and risk.' },
  { title: 'Consumer Disputes', text: 'Representation in consumer complaints before the relevant forums.' },
  { title: 'Contract Drafting', text: 'Drafting and reviewing contracts so that your rights and obligations are clear.' },
  { title: 'Arbitration', text: 'Representation in arbitration proceedings and advice on arbitration clauses in contracts.' },
  { title: 'DRT Matters', text: 'Representation before Debts Recovery Tribunals in loan recovery and debt disputes.' },
  { title: 'Commercial Court Cases', text: 'Representation in commercial and business disputes before commercial courts.' },
  { title: 'Revenue Matters', text: 'Land records, mutation and revenue disputes handled before the concerned authorities.' },
];

export const aboutPoints = [
  'Enrolled with the Vishakapatnam Bar Council',
  'Appeared before  Vishakapatnam,Srikakulam,Rajamundry,AP High court,Telegana High Court,Calcutta High Court,National Commission-New Delhi and many more....',
  'Clear discussion of fees before work begins',
  'Regular updates at every stage of your matter',
];

export const steps = [
  { title: '1. Share your situation', text: 'Send a message or call. Briefly describe what happened and what you need.' },
  { title: '2. Get an honest assessment', text: 'We review your documents and explain your options, timelines and likely costs.' },
  { title: '3. Move forward with clarity', text: 'Once you decide, we handle the filings and keep you informed at every stage.' },
];


// Photos for the slideshow. Put the image files in public/slides/.
export const gallery = [
  { src: '/slides/library.png', alt: 'Reception area of the advocate office', caption: 'High Court Of Andhra Pradesh' },
  { src: '/slides/court.jpeg', alt: 'Advocate presenting arguments in court', caption: 'Malkajgiri And Ranga Reddy Districts' },
  { src: '/slides/office.jpeg', alt: 'Law library with case books', caption: 'Rajahmundry' },
  { src: '/slides/consultation.jpeg', alt: 'Client consultation meeting', caption: 'New Delhi' },
  { src: '/slides/newto add.jpeg', alt: 'Client consultation meeting', caption: 'Commissioner office, Vishakapatnam' },
  { src: '/slides/newtoadd 2.jpeg', alt: 'Client consultation meeting', caption: 'High Court of Andhra Pradesh' },
  { src: '/slides/new3.jpeg', alt: 'Client consultation meeting', caption: 'At office' },
  
];

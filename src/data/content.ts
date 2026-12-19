/**
 * Everything the site says about Manmeet lives in this file.
 * Edit here; the windows, search and the PDF resume all read from it.
 */

export const profile = {
  name: 'Manmeet Singh',
  role: 'Cyber Security undergraduate and student researcher',
  location: 'Chennai, India',
  email: 'manmeet270106@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manmeet-singh-350922237/',
  /** Set to null to hide the GitHub links. */
  github: 'https://github.com/ZeeT010' as string | null,
  photo: 'manmeet-singh.jpg',
  resumeFile: 'Manmeet-Singh-Resume.pdf',
  summary:
    'Computer Science undergraduate specialising in Cyber Security, with research experience in machine learning, computer vision and anomaly detection. Leads the Research & Development domain of the IEEE Student Branch at SRM.',
  direction:
    'The goal is work where AI and security meet: systems that notice a threat because something looks out of place, and software that handles data safely from the start.',
}

export const degree = {
  title: 'B.Tech, Computer Science Engineering (Cyber Security)',
  school: 'SRM Institute of Science and Technology, Chennai',
  period: '2024 – 2028',
  status: 'Fifth semester completed; entering the sixth in December 2026',
  cgpa: 'About 7.3 (latest results pending)',
  coursework: [
    'Computer Networks',
    'Cryptography',
    'Machine Learning',
    'Operating Systems',
    'Data Structures and Algorithms',
  ],
}

export const schooling = [
  { level: 'Class 12', school: 'GSFC, Gandhinagar', board: 'CBSE', date: 'March 2024', score: '69%' },
  { level: 'Class 10', school: 'DPS Bopal, Ahmedabad', board: 'CBSE', date: 'June 2022', score: '84%' },
]

export interface Job {
  id: string
  title: string
  place: string
  period: string
  intro: string
  points: string[]
}

/** Most recent first. */
export const experience: Job[] = [
  {
    id: 'sbi',
    title: 'Summer Intern, Learning & Development',
    place: 'State Bank of India (SBI), Local Head Office, Patna',
    period: 'June – August 2026',
    intro: 'Two research projects for the bank: how well its ATMs are run, and how people can protect themselves from financial cyber crime.',
    points: [
      'Conducted a survey and prepared two project reports.',
      'Compared the conduct and maintenance of SBI ATMs with those of other banks, and how they could be improved.',
      'Wrote “Growing Menace of Financial Cyber Crime: How to Protect Yourself”, a report on cybersecurity and financial threats.',
      'Internship certificate available.',
    ],
  },
  {
    id: 'mvil',
    title: 'Research Intern',
    place: 'Machine Vision Intelligence Lab, SRM IST (ANRF–SERB TARE Scheme)',
    period: 'December 2025 – January 2026',
    intro:
      'Computer vision and machine learning research, centred on one question: can a model find the unusual signal in a radio image without being told what to look for?',
    points: [
      'Worked on anomaly detection in radio imaging using autoencoders.',
      'Prepared and preprocessed datasets, ran experiments and evaluated models.',
      'Analysed reconstruction error and explored latent-space features to see how anomalies separate from normal data.',
      'Focused on astronomical imaging and unsupervised methods, where labelled examples are scarce.',
    ],
  },
]

export interface Project {
  slug: string
  name: string
  short: string
  field: string
  summary: string
  how: string[]
  tech: string[]
}

export const projects: Project[] = [
  {
    slug: 'radio-anomaly-detection',
    name: 'Anomaly Detection in Radio Imaging Using Autoencoders',
    short: 'Radio Anomaly Detection',
    field: 'Deep learning',
    summary:
      'A model that learns what ordinary radio images look like, then flags the ones it cannot reproduce well.',
    how: [
      'Built an autoencoder-based framework that compresses an image and reconstructs it.',
      'Used reconstruction error as the signal: the worse the rebuild, the more unusual the image.',
      'Explored latent-space features, the compressed representation inside the network, for anomaly scoring.',
      'Kept learning unsupervised, with astronomical imaging as the application.',
    ],
    tech: ['Python', 'TensorFlow', 'Deep Learning'],
  },
  {
    slug: 'password-strength-classifier',
    name: 'Password Strength Classifier',
    short: 'Password Strength',
    field: 'Cybersecurity + ML',
    summary: 'A machine learning model that judges how well a password would hold up.',
    how: [
      'Described each password by its length, entropy and character complexity.',
      'Trained classification models on labelled password data.',
      'Evaluated them with precision, recall and a confusion matrix.',
      'Studied the patterns that make passwords vulnerable.',
    ],
    tech: ['Python', 'Scikit-learn'],
  },
  {
    slug: 'movie-recommendation-system',
    name: 'Movie Recommendation System',
    short: 'Movie Recommender',
    field: 'Machine learning',
    summary: 'Suggests films from what similar viewers enjoyed and from what the films have in common.',
    how: [
      'Combined collaborative filtering with content-based filtering.',
      'Measured similarity with cosine similarity and analysed user–item interactions.',
      'Evaluated predicted ratings using RMSE.',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn'],
  },
  {
    slug: 'hand-sign-language-detection',
    name: 'Hand Sign Language Detection',
    short: 'Hand Sign Detection',
    field: 'Computer vision',
    summary: 'Recognises hand signs live from a webcam.',
    how: [
      'Built real-time gesture recognition with OpenCV and PyTorch.',
      'Connected a webcam feed for live detection and classification.',
      'Used preprocessing and contour detection to isolate the hand, and a convolutional neural network (CNN) to classify the sign.',
    ],
    tech: ['PyTorch', 'OpenCV', 'CNN'],
  },
  {
    slug: 'phishing-website-detection',
    name: 'Phishing Website Detection',
    short: 'Phishing Detection',
    field: 'Cybersecurity + ML',
    summary: 'Reads the warning signs in a web address to separate phishing sites from legitimate ones.',
    how: [
      'Extracted URL features including length, ‘@’ symbols and domain age.',
      'Trained supervised Random Forest and SVM classifiers.',
      'Refined the models through feature engineering and hyperparameter tuning.',
    ],
    tech: ['Random Forest', 'SVM', 'URL feature extraction'],
  },
]

export const leadership = {
  title: 'Head, Research & Development Domain',
  place: 'IEEE Student Branch, SRM University',
  period: 'September 2025 – Present',
  intro:
    'I joined the R&D domain as a member in November 2024 and became its Head in September 2025. The work is part research, part teaching and part making sure things actually happen.',
  groups: [
    {
      name: 'Research',
      points: [
        'Lead research-oriented student teams across AI/ML and cybersecurity.',
        'Run collaborative research initiatives.',
      ],
    },
    {
      name: 'Teaching',
      points: ['Conduct technical workshops.', 'Support project development and guide students.'],
    },
    {
      name: 'Organisation',
      points: [
        'Conduct interviews, events and technical activities.',
        'Coordinate departmental activities and collaborations.',
      ],
    },
  ],
}

export const skills = [
  { group: 'Programming', items: ['Python', 'C', 'C++', 'Java'] },
  {
    group: 'AI and machine learning',
    items: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'Autoencoders', 'Computer Vision'],
  },
  {
    group: 'Cybersecurity',
    items: [
      'Cryptography',
      'Network Security',
      'Information Security',
      'Authentication Systems',
      'Secure Data Handling',
    ],
  },
  { group: 'Frameworks', items: ['PyTorch', 'TensorFlow', 'OpenCV', 'Scikit-learn'] },
  { group: 'Libraries', items: ['NumPy', 'Pandas'] },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab', 'PyCharm', 'Excel (intermediate)'],
  },
]

export const certifications = [
  { name: 'Introduction to Applied Data Science with Python', issuer: 'Simplilearn', code: '' },
  { name: 'Introduction to Cryptography and Network Security', issuer: 'Saylor Academy', code: 'CS260' },
  { name: 'Information Security', issuer: 'Saylor Academy', code: 'CS406' },
]

export const research = {
  intro:
    'Most of my research comes back to one idea: teach a system what normal looks like, and it can point to what is not. That holds for a radio image of the sky and for traffic on a network.',
  interests: [
    { name: 'Cybersecurity', note: 'Protecting systems, networks and the data they carry.' },
    { name: 'Machine Learning for Security', note: 'Learning from data to support security decisions.' },
    { name: 'Anomaly Detection', note: 'Finding the rare case without labelled examples.' },
    { name: 'AI for Threat Detection', note: 'Recognising attacks from their patterns.' },
    { name: 'Computer Vision', note: 'Getting useful information out of images.' },
  ],
}

export const achievements = [
  {
    title: 'Head of R&D at the IEEE Student Branch',
    text: 'Joined as a member in November 2024 and became Head in September 2025.',
    to: 'leadership',
  },
  {
    title: 'Research internship under the ANRF–SERB TARE Scheme',
    text: 'Anomaly detection research at the Machine Vision Intelligence Lab.',
    to: 'experience',
  },
  {
    title: 'Hackathons',
    text: 'Took part in multiple hackathons involving real-time AI and system problem-solving.',
    to: 'leadership',
  },
  {
    title: 'Events and workshops',
    text: 'Conducted technical workshops, events and interviews for the student branch.',
    to: 'leadership',
  },
  {
    title: 'Collaborations',
    text: 'Coordinated departmental activities and collaborative research initiatives.',
    to: 'leadership',
  },
  {
    title: 'Three completed certifications',
    text: 'Data science, cryptography and network security, and information security.',
    to: 'certifications',
  },
]

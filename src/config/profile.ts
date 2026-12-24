/**
 * Dedicated Profile Configuration
 * -------------------------------
 * Update your personal contact details here at any time.
 * Leave `email`, `phone`, or `linkedinUrl` as an empty string ("") to keep them hidden
 * from the public website (no placeholders or dummy contact details are ever displayed).
 */

export interface ProfileConfig {
  fullName: string;
  shortName: string;
  headline: string;
  degreeTag: string;
  location: string;
  institution: string;
  availabilityLabel: string;
  photoUrl: string;
  photoAlt: string;
  resumeUrl: string;
  resumeDownloadFilename: string;
  githubUsername: string;
  githubUrl: string;
  /** Leave empty ("") until you are ready to publish your email address. */
  email: string;
  /** Leave empty ("") until you are ready to publish your phone number. */
  phone: string;
  /** Leave empty ("") until you are ready to publish your LinkedIn profile URL. */
  linkedinUrl: string;
  languages: string[];
  summary: string;
  extendedAbout: string[];
}

export const profileConfig: ProfileConfig = {
  fullName: 'Saheel Ahamed S',
  shortName: 'Saheel Ahamed',
  headline: 'AI & Data Science Student Building Practical ML & Analytics Systems',
  degreeTag: 'B.Tech | Artificial Intelligence & Data Science',
  location: 'Chennai, Tamil Nadu',
  institution: 'B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai',
  availabilityLabel: 'Open to internships & entry-level roles',
  photoUrl: '/images/profile.jpg',
  photoAlt: 'Professional portrait photograph of Saheel Ahamed S',
  resumeUrl: '/resume.pdf',
  resumeDownloadFilename: 'Saheel-Ahamed-S-Resume.pdf',
  githubUsername: 'Saheel-143',
  githubUrl: 'https://github.com/Saheel-143',
  email: '',
  phone: '',
  linkedinUrl: '',
  languages: ['English', 'Tamil'],
  summary:
    'B.Tech Artificial Intelligence & Data Science student with practical exposure to Python programming, data cleaning, analytics, visualization, database management, and machine learning workflows. Experienced in donor-data processing, reporting, and dashboard-oriented analytics tasks, focused on building useful AI and data-driven applications.',
  extendedAbout: [
    'I am currently pursuing a B.Tech in Artificial Intelligence & Data Science at B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai.',
    'My work centers on turning raw, messy datasets into reliable analytical insights and practical software — combining Python, SQL, supervised machine learning, FastAPI backends, and interactive dashboards.',
    'Across my internship and public GitHub repositories, I focus on transparent, zero-budget architectures, reproducible data validation, rigorous model evaluation, and clear technical documentation.',
  ],
};

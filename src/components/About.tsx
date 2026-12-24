import { BarChart3, BrainCircuit, Database, Globe2, GraduationCap, MapPin } from 'lucide-react';
import { profileConfig } from '../config/profile';

const focusPillars = [
  {
    icon: Database,
    title: 'Data Cleaning & Analytics',
    text: 'Automating validation, deduplication, standardization, Excel/Pandas pipelines, and Power BI dashboards for trustworthy reporting.',
  },
  {
    icon: BrainCircuit,
    title: 'Supervised ML & Evaluation',
    text: 'Training and benchmarking classification and regression models with leakage prevention, cross-validation, and clear metrics.',
  },
  {
    icon: BarChart3,
    title: 'AI Apps & Backend APIs',
    text: 'Building full-stack tools with Python, FastAPI, Streamlit, SQLite, React, and zero-budget local or free-tier cloud patterns.',
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Portrait & Quick Profile Card */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <div className="overflow-hidden rounded-xl bg-white">
                <img
                  src={profileConfig.photoUrl}
                  alt={profileConfig.photoAlt}
                  className="aspect-[4/4.3] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <dl className="mt-4 space-y-2.5 px-1 text-sm">
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                  <div>
                    <dt className="sr-only">Institution</dt>
                    <dd className="font-medium text-slate-800 dark:text-slate-200">
                      {profileConfig.institution}
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                  <dd className="text-slate-600 dark:text-slate-400">{profileConfig.location}</dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                  <dd className="text-slate-600 dark:text-slate-400">
                    Languages: {profileConfig.languages.join(', ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* About Narrative & Pillars */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Practical AI &amp; data science grounded in real engineering.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {profileConfig.extendedAbout.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {focusPillars.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-blue-200 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-900/70"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

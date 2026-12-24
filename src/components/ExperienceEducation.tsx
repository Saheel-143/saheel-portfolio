import { Award, BookOpen, Briefcase, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { academicAreas, certifications, education, experiences } from '../data/resumeData';

export function ExperienceEducation() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Experience, Education &amp; Academic Foundations
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Hands-on internship work, ongoing undergraduate study in AI &amp; Data Science, and
            practical laboratory exposure.
          </p>
        </div>

        {/* Two-column Experience + Education */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Internship Experience */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Internship Experience
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Applied data analytics &amp; reporting
                </p>
              </div>
            </div>

            {experiences.map((exp) => (
              <div
                key={exp.role}
                className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h4>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                    {exp.type}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {exp.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Education
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Undergraduate academic program
                </p>
              </div>
            </div>

            {education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                    {edu.status}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3 w-3" />
                    {edu.location}
                  </span>
                </div>

                <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                  {edu.degree}
                </h4>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {edu.institution}
                </p>

                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Relevant Coursework &amp; Labs
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Areas & Lab Practice */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Academic &amp; Practical Areas
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {academicAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/70"
              >
                <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {area.title}
                </h4>
                <ul className="mt-3 space-y-2">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications (shown automatically when populated in src/data/resumeData.ts) */}
        {certifications.length > 0 && (
          <div className="mt-8">
            <div className="mb-4 flex items-center gap-2">
              <Award className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Certifications
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { profileConfig } from '../config/profile';

export function ResumeContact() {
  const hasEmail = profileConfig.email.trim().length > 0;
  const hasPhone = profileConfig.phone.trim().length > 0;
  const hasLinkedIn = profileConfig.linkedinUrl.trim().length > 0;

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-white py-20 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Dedicated Resume CTA Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white shadow-elevated sm:p-10 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-200">
                <FileText className="h-3.5 w-3.5" />
                <span>Two-Page Resume PDF</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Download or preview my latest resume
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Access the full PDF covering my education, technical skills, internship experience,
                data analytics work, and project portfolio — ready to save locally or open in a new
                browser tab.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profileConfig.resumeUrl}
                download={profileConfig.resumeDownloadFilename}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <a
                href={profileConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                <span>Open PDF in New Tab</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Contact & Channels */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Connect
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Let&apos;s build something useful.
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Interested in AI, data science, or data analytics internships and entry-level roles.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* GitHub — always shown (verified public URL) */}
            <a
              href={profileConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-800"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-slate-800">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">GitHub</p>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    @{profileConfig.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </a>

            {/* Location — always shown */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</p>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {profileConfig.location}
                </p>
              </div>
            </div>

            {/* Email — only rendered when configured in src/config/profile.ts */}
            {hasEmail && (
              <a
                href={`mailto:${profileConfig.email}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-800"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                    <p className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                      {profileConfig.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600" />
              </a>
            )}

            {/* Phone — only rendered when configured in src/config/profile.ts */}
            {hasPhone && (
              <a
                href={`tel:${profileConfig.phone.replace(/\s+/g, '')}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-800"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Phone</p>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {profileConfig.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600" />
              </a>
            )}

            {/* LinkedIn — only rendered when configured in src/config/profile.ts */}
            {hasLinkedIn && (
              <a
                href={profileConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-800"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      View Profile
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

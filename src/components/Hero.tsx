import { ArrowUpRight, Download, ExternalLink, Github, MapPin } from 'lucide-react';
import { profileConfig } from '../config/profile';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 bg-slate-50 dark:border-slate-800/70 dark:bg-slate-950"
    >
      {/* Subtle grid & radial accent wash */}
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & Actions */}
          <div className="order-2 animate-fade-up lg:order-1 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {profileConfig.availabilityLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <MapPin className="h-3 w-3 text-slate-400" />
                {profileConfig.location}
              </span>
            </div>

            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {profileConfig.degreeTag}
            </p>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white">
              {profileConfig.fullName}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-slate-700 sm:text-xl dark:text-slate-300">
              {profileConfig.headline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {profileConfig.summary}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profileConfig.resumeUrl}
                download={profileConfig.resumeDownloadFilename}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-md dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={profileConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <span>View PDF</span>
                <ExternalLink className="h-4 w-4 text-slate-500 dark:text-slate-400" />
              </a>

              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>

            {/* Verified quick stats */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">6</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Public GitHub Repos
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">20+</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Core ML &amp; Data Tools
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">2</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Languages Spoken
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Actual Uploaded Portrait Photograph in Premium Rounded Frame */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Subtle offset decorative backing frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-blue-600/12 via-sky-400/10 to-slate-300/20 blur-sm dark:from-blue-500/20 dark:via-sky-500/10 dark:to-slate-700/20"
              />

              {/* Primary rounded portrait card — preserves original studio photo faithfully */}
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white p-2.5 shadow-portrait dark:border-slate-700/80 dark:bg-slate-900">
                <div className="overflow-hidden rounded-[1.5rem] bg-white">
                  <img
                    src={profileConfig.photoUrl}
                    alt={profileConfig.photoAlt}
                    className="aspect-[4/5] w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-2 pb-1">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {profileConfig.fullName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      AI &amp; Data Science · Chennai
                    </p>
                  </div>
                  <a
                    href={profileConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-blue-400"
                    aria-label="Open GitHub profile"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

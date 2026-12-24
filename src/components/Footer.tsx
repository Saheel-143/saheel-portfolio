import { profileConfig } from '../config/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          &copy; {year} <span className="font-medium text-slate-700 dark:text-slate-200">{profileConfig.fullName}</span>.{' '}
          {profileConfig.location}.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={profileConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href={profileConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            View Resume
          </a>
          <a
            href={profileConfig.resumeUrl}
            download={profileConfig.resumeDownloadFilename}
            className="transition-colors hover:text-slate-900 dark:hover:text-white"
          >
            Download PDF
          </a>
        </div>
      </div>
    </footer>
  );
}

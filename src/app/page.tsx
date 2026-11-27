"use client";

import React from 'react';
import { caseStudies } from '@/data/caseStudies';


export default function PortfolioPage() {
  const [copied, setCopied] = React.useState<boolean>(false);
const emailAddress = 'etohmaxwell20@gmail.com'; 

const handleCopyEmail = () => {
  navigator.clipboard.writeText(emailAddress);
  setCopied(true);
  setTimeout(() => setCopied(false), 2500);
};

const [isDark, setIsDark] = React.useState<boolean>(false);

React.useEffect(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    setIsDark(true);
    document.documentElement.classList.add('dark');
  }
}, []);

const toggleTheme = () => {
  setIsDark((prev) => {
    const next = !prev;
    if (next) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    return next;
  });
};


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <div className="max-w-7xl  mx-auto px-4 py-8 sm:py-12">
        
        {/* SECTION 1: Minimalist Header & Availability Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg tracking-tight text-gray-900 dark:text-white">Etoh Maxwell</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium bg-green-50 text-green-700 border border-green-200 rounded-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Available for Fintech & Agency Roles
            </span>
          </div>

          <nav className="flex items-center gap-4 text-sm font-medium text-gray-600 dark:text-white">
            <a href="https://github.com/mav2008" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">
              GitHub
            </a>
            <a href="in/etoh-maxwell-64a261394" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">
              LinkedIn
            </a>
            <a href="#contact" className="text-indigo-600 hover:text-indigo-700 font-semibold">
              Contact
            </a>
            <button
  type="button"
  onClick={toggleTheme}
  aria-label="Toggle color theme"
  className="px-2.5 py-1 text-xs font-semibold border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-sm hover:border-indigo-500 transition-colors"
>
  {isDark ? '☀️ Light' : '🌙 Dark'}
</button>

          </nav>
        </header>

        {/* SECTION 2: Sharp Value-Proposition Hero */}
        <section className="py-12 border-b border-gray-200">
          <p className="text-xs uppercase font-bold tracking-wider text-indigo-600 mb-3 ">
            Frontend Engineer • Payment & Wallet Systems
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 leading-tight dark:text-white">
            I build fintech frontends that never double-debit<br></br>  users or break on unstable networks.
          </h1>
          <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-2xl dark:text-white">
            Focused on Next.js, TypeScript, and mobile-first financial interfaces—architecting deterministic state machines, idempotent payment retries, and integer minor-unit ledgers that backend teams trust.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#case-studies"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-sm transition-colors shadow-sm"
            >
              View Fintech Case Studies
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 text-sm font-semibold rounded-sm transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </section>

       {/* SECTION 3: Interactive Engineering Case Studies */}
<section id="case-studies" className="py-12 border-b border-gray-200">
  <div className="mb-8">
    <h2 className="text-xs uppercase font-bold tracking-wider text-indigo-600">
      Selected Proof-of-Work
    </h2>
    <p className="text-xl font-bold text-gray-900 mt-1 dark:text-white">
      Fintech Architecture Case Studies
    </p>
  </div>

  <div className="space-y-8">
    {caseStudies.map((study) => (
      <article
        key={study.id}
        className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm dark:bg-black dark:border-indigo-300"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-sm">
            {study.tag}
          </span>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <a
              href={study.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 hover:underline"
            >
              Watch 25s Demo ↗
            </a>
            <a
              href={study.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-gray-900 hover:underline dark:text-white"
            >
              Source Code ↗
            </a>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-4 dark:text-white">{study.title}</h3>

        <div className="space-y-3 text-sm leading-relaxed">
          <div>
            <span className="font-bold text-gray-800 dark:text-white">The Failure Mode: </span>
            <span className="text-gray-600 dark:text-white">{study.problem}</span>
          </div>
          <div>
            <span className="font-bold text-gray-800 dark:text-white ">Architecture Decision: </span>
            <span className="text-gray-600 dark:text-white">{study.architectureDecision}</span>
          </div>
          <div>
            <span className="font-bold text-gray-800 dark:text-white">System Outcome: </span>
            <span className="text-gray-600 dark:text-white">{study.outcome}</span>
          </div>
        </div>
x
        {/* Tech Stack Pills */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap gap-2">
          {study.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-medium text-gray-600 bg-gray-100 px-2 py-0.5 rounded-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>
    ))}
  </div>
</section>


{/* SECTION 4: Engineering Principles & Core Stack */}
<section className="py-12 border-b border-gray-200">
  <div className="mb-8">
    <h2 className="text-xs uppercase font-bold tracking-wider text-indigo-600">
      How I Build
    </h2>
    <p className="text-xl font-bold text-gray-900 mt-1 dark:text-white">
      Non-Negotiable Fintech Frontend Rules
    </p>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
    <div className="p-4 bg-white border border-gray-200 rounded-sm dark:bg-black dark:border-indigo-200">
      <h3 className="text-sm font-bold text-gray-900 dark:text-white">1. Zero-Float Money</h3>
      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed dark:text-white">
        Every amount is stored and transmitted as integer minor units (kobo/cents) and formatted only at the UI edge.
      </p>
    </div>

    <div className="p-4 bg-white border border-gray-200 rounded-sm dark:bg-black dark:border-indigo-200">
      <h3 className="text-sm font-bold text-gray-900 dark:text-white">2. Idempotent Retries</h3>
      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed dark:text-white">
        Buttons lock immediately on tap, requests carry UUID idempotency keys, and timeouts trigger verification instead of false failures.
      </p>
    </div>

    <div className="p-4 bg-white border border-gray-200 rounded-sm dark:bg-black dark:border-indigo-200">
      <h3 className="text-sm font-bold text-gray-900 dark:text-white">3. Deterministic States</h3>
      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed dark:text-white">
        Complex payment and mandate workflows run on strict useReducer state machines so illegal UI transitions are impossible.
      </p>
    </div>
  </div>

  {/* Core Technical Stack */}
  <div className="p-4 bg-white border border-gray-200 rounded-sm flex flex-wrap items-center justify-between gap-3 dark:bg-black dark:border-indigo-300">
    <span className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-white">
      Core Stack:
    </span>
    <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-700">
      <span className="px-2.5 py-1 bg-gray-100 rounded-sm">Next.js (App Router)</span>
      <span className="px-2.5 py-1 bg-gray-100 rounded-sm">TypeScript</span>
      <span className="px-2.5 py-1 bg-gray-100 rounded-sm">React Hooks & useReducer</span>
      <span className="px-2.5 py-1 bg-gray-100 rounded-sm">Tailwind CSS</span>
      <span className="px-2.5 py-1 bg-gray-100 rounded-sm">REST APIs & Zod</span>
    </div>
  </div>
</section>

{/* SECTION 5: Direct Call-to-Action Footer */}
<footer id="contact" className="pt-12 pb-6">
  <div className="bg-indigo-600 rounded-sm p-6 sm:p-8 text-white">
    <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
      Need a frontend engineer who sweats payment edge cases?
    </h2>
    <p className="text-sm text-indigo-100 mt-2 max-w-xl leading-relaxed">
      Available for fintech frontend roles, agency contract sprints, and drop-in payment UI builds. Reach out directly—no multi-step contact forms.
    </p>

    <div className="mt-6 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleCopyEmail}
        className="px-4 py-2.5 bg-white hover:bg-indigo-50 text-indigo-600 text-xs sm:text-sm font-bold rounded-sm transition-colors shadow-sm"
      >
        {copied ? '✓ Email Copied to Clipboard!' : `Copy Email (${emailAddress})`}
      </button>

      <a
        href="https://www.linkedin.com/in/etoh-maxwell-64a261394"
        target="_blank"
        rel="noreferrer"
        className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white border border-indigo-400 text-xs sm:text-sm font-semibold rounded-sm transition-colors"
      >
        Message on LinkedIn ↗
      </a>
    </div>
  </div>

  <div className="mt-6 flex items-center justify-between text-xs text-gray-400">
    <span>© {new Date().getFullYear()} Etoh Maxwell</span>
    <span>Built with Next.js & TypeScript</span>
  </div>
</footer>


      </div>
    </div>
  );
}

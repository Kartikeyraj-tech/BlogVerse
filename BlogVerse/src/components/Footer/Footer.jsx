import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  const year = new Date().getFullYear()

  const linkClass = 'text-sm text-gray-400 transition hover:text-white hover:translate-x-1 inline-block'

  return (
    <footer className="relative overflow-hidden bg-linear-to-br from-gray-900 via-indigo-950 to-gray-900 text-gray-300">
      <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-white">
              Blog<span className="text-yellow-300">Verse</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Stories, tutorials and ideas from our community. Read, write and share.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.linkedin.com/in/kartikey-raj-943793378/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-indigo-500"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                </svg>
              </a>
              <a
                href="mailto:k7287140@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-pink-500"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-gray-500">Explore</h3>
            <ul className="space-y-3">
              <li><Link to="/" className={linkClass}>Home</Link></li>
              <li><Link to="/all-posts" className={linkClass}>All Posts</Link></li>
              <li><Link to="/add-post" className={linkClass}>Add Post</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-gray-500">Account</h3>
            <ul className="space-y-3">
              <li><Link to="/login" className={linkClass}>Login</Link></li>
              <li><Link to="/signup" className={linkClass}>Signup</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-gray-500">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:k7287140@gmail.com" className={`${linkClass} break-all`}>
                  k7287140@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/kartikey-raj-943793378/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-500 md:flex-row">
          <p>&copy; {year} MegaBlog. All rights reserved by Kartikey Raj.</p>
          <p>Built with React, Tailwind & Appwrite</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
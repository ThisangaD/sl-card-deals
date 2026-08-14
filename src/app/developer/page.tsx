"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowLeft, Terminal } from "lucide-react";

export default function DeveloperPage() {
  return (
    <div className="min-h-screen bg-paper pb-20 pt-16 sm:pt-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-lagoon-700 hover:text-lagoon-900 transition">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-lagoon-900/5">
          {/* Header Banner */}
          <div className="h-32 bg-lagoon-950 sm:h-48 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%">
                <pattern id="grid-pattern" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid-pattern)" className="text-paper" />
              </svg>
            </div>
          </div>
          
          <div className="relative px-6 pb-12 sm:px-12">
            {/* Profile Image & Name */}
            <div className="-mt-16 sm:-mt-24 mb-6 flex flex-col sm:flex-row sm:items-end gap-6">
              <div className="relative h-32 w-32 sm:h-48 sm:w-48 overflow-hidden rounded-2xl border-4 border-white bg-paper-dim shadow-md">
                {/* 
                  HOW TO ADD YOUR IMAGE:
                  1. Put your image file in the 'public/developer/' folder of the project.
                  2. Rename your image to 'profile.jpg' or 'profile.png'
                  3. Update the src below to match your filename. Currently it looks for '/developer/profile.jpg'
                */}
                <Image
                  src="/developer/profile.jpg"
                  alt="Thisanga Perera"
                  fill
                  className="object-cover"
                  // A fallback placeholder in case the image is missing
                  unoptimized
                  onError={(e) => {
                    e.currentTarget.src = "https://ui-avatars.com/api/?name=Thisanga+Perera&background=022b2b&color=fff&size=512";
                  }}
                />
              </div>
              <div className="pb-2">
                <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Thisanga Perera</h1>
                <p className="mt-1 flex items-center gap-2 text-lg text-ink-muted">
                  <Terminal className="h-5 w-5 text-turmeric-500" /> Full Stack Developer
                </p>
              </div>
            </div>

            {/* Content Body */}
            <div className="grid gap-8 sm:grid-cols-2">
              
              <div className="space-y-6">
                <div>
                  <h2 className="mb-4 font-mono-data text-xs font-semibold uppercase tracking-wide text-lagoon-700">Contact Details</h2>
                  <ul className="space-y-4">
                    <li>
                      <a href="mailto:thisanga.dinath@gmail.com" className="group flex items-center gap-3 rounded-xl border border-line bg-paper/50 p-3 hover:bg-lagoon-50 transition">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-lagoon-100 text-lagoon-700">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div className="truncate">
                          <p className="text-xs text-ink-muted">Email</p>
                          <p className="font-medium text-ink group-hover:text-lagoon-800">thisanga.dinath@gmail.com</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a href="tel:+94719558270" className="group flex items-center gap-3 rounded-xl border border-line bg-paper/50 p-3 hover:bg-lagoon-50 transition">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-lagoon-100 text-lagoon-700">
                          <Phone className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs text-ink-muted">Phone</p>
                          <p className="font-medium text-ink group-hover:text-lagoon-800">+94 71 955 8270</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <div className="flex items-center gap-3 rounded-xl border border-line bg-paper/50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-lagoon-100 text-lagoon-700">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs text-ink-muted">Location</p>
                          <p className="font-medium text-ink">Sri Lanka</p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="mb-4 font-mono-data text-xs font-semibold uppercase tracking-wide text-lagoon-700">About the Developer</h2>
                  <div className="prose prose-sm prose-lagoon text-ink-muted">
                    <p>
                      Hello! I'm <strong>Thisanga Perera</strong>, the developer behind this platform. 
                      I specialize in building robust, user-friendly web applications that solve real-world problems.
                    </p>
                    <p>
                      This project is built using modern web technologies including Next.js, React, and Prisma, focusing on clean architecture and an exceptional user experience.
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="mb-4 font-mono-data text-xs font-semibold uppercase tracking-wide text-lagoon-700">Socials</h2>
                  <div className="flex gap-3">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex h-12 px-4 items-center justify-center rounded-xl border border-line bg-paper/50 text-sm font-semibold text-ink-muted hover:border-lagoon-300 hover:bg-lagoon-50 hover:text-lagoon-700 transition">
                      GitHub
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex h-12 px-4 items-center justify-center rounded-xl border border-line bg-paper/50 text-sm font-semibold text-ink-muted hover:border-lagoon-300 hover:bg-lagoon-50 hover:text-lagoon-700 transition">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

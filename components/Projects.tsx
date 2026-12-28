"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import agenda from "@/public/projects/giro-agenda.webp";
import booking from "@/public/projects/giro-booking.webp";

/**
 * List of featured projects to display on the portfolio.
 * Each project includes a title, description, and an external or internal link.
 */
const projects = [
  {
    title: "Daytile: Habit tracker for iPhone",
    desc: "A native iOS app that I designed, built and published on the App Store. It includes streaks, statistics, widgets, reminders and iCloud sync.",
    tech: "Swift · SwiftUI · CloudKit · StoreKit · WidgetKit",
    link: "https://dcoelhoo.github.io/daytile-site/",
    action: "Visit Daytile",
  },
  {
    title: "Notifica: Patient-safety reporting",
    desc: "Portugal’s national platform for reporting and managing patient-safety incidents. I develop features, fix bugs, improve accessibility and support releases to production.",
    tech: "C# · ASP.NET MVC · JavaScript · SQL Server · Azure",
    link: "https://notifica.dgs.min-saude.pt",
    action: "Visit Notifica",
  },
  {
    title: "UPropertyMarket: Homes without commissions",
    desc: "A platform where owners and buyers talk directly, schedule visits and keep documents in one place. Currently in pre-launch.",
    tech: "Next.js · React · TypeScript · Supabase · PostgreSQL",
    link: "https://upropertymarket.pt",
    action: "Visit UPropertyMarket",
  },
  {
    title: "Erasmus+ project: Training procedure manager",
    desc: "A web app built at Vilniaus kolegija, in Lithuania, to search and manage training procedures imported from XML, with an admin panel, statistics and charts.",
    tech: "PHP · Laravel · Tailwind CSS · Chart.js",
    link: "https://github.com/DCoelhoo/xml-project-viko",
    action: "View code",
  },
  {
    title: "Gym management website",
    desc: "A web app for gyms, with public pages and a private area.",
    tech: "React · Supabase · Tailwind CSS",
    link: "https://github.com/DCoelhoo/Gym-Website",
    action: "View code",
  },
  {
    title: "Telegram Bot",
    desc: "A simple bot built with the python-telegram-bot library.",
    tech: "Python",
    link: "https://github.com/DCoelhoo/TelegramBot",
    action: "View code",
  },
];

/**
 * Projects Component
 *
 * Displays a responsive grid of portfolio projects.
 * Each project card is fully clickable and includes hover animations,
 * shadow highlights, and smooth entrance animations triggered by viewport visibility.
 */
export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-24"
    >
      {/* Section Title */}
      <h2 className="text-3xl font-semibold mb-8 text-cyan-400">Projects</h2>

      <article
        aria-labelledby="giro-title"
        className="mb-8 grid w-full max-w-6xl items-center gap-8 rounded-2xl border border-cyan-400/30 bg-cyan-950/25 p-5 text-left sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      >
        <div>
          <h3 id="giro-title" className="text-2xl font-semibold text-balance sm:text-3xl">
            Giro: Online booking for small businesses
          </h3>
          <p className="mt-4 leading-relaxed text-white/80">
            Customers book through a public page, and the business manages its team,
            availability and appointments in one dashboard.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            When opening hours change, Giro checks for conflicts with existing
            appointments before saving.
          </p>
          <p className="mt-4 text-sm text-cyan-200">
            React · TypeScript · Cloudflare Workers · D1
          </p>
          <Link
            href="https://giroapp.pt"
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 font-medium text-cyan-100 hover:bg-cyan-500/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            Visit Giro <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid items-start gap-3 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
          <figure>
            <Image src={agenda} alt="Giro’s calendar and confirmed appointments for the selected day" className="h-auto w-full rounded-lg border border-white/15" />
            <figcaption className="mt-2 text-sm text-white/70">Business dashboard</figcaption>
          </figure>
          <figure className="w-full max-w-56 justify-self-center">
            <Image src={booking} alt="Giro’s mobile booking page with services and prices" className="h-auto w-full rounded-lg border border-white/15" />
            <figcaption className="mt-2 text-sm text-white/70">Mobile booking</figcaption>
          </figure>
        </div>
      </article>

      {/* Projects Grid */}
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.15 }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            className="rounded-2xl"
            whileHover={{
              y: -8,
              scale: 1.02,
              boxShadow: "0 0 25px rgba(34,211,238,0.2)",
            }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 20,
              mass: 0.3,
            }}
          >
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col items-start rounded-2xl border border-cyan-400/30 bg-cyan-950/25 p-5 text-left transition-colors duration-300 hover:border-cyan-400/80 hover:bg-cyan-950/40 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {/* Project Title */}
              <h3 className="text-lg font-semibold text-balance text-white">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="mt-3 text-sm leading-relaxed text-white/80">{project.desc}</p>

              {/* Project Technologies */}
              <p className="mt-3 mb-5 text-xs text-cyan-200">{project.tech}</p>

              {/* Call to action, styled like the Giro button */}
              <span className="mt-auto inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-sm font-medium text-cyan-100">
                {project.action} <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

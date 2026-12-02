"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project, additionalProjects } from "@/lib/projects";
import { pixelAudio } from "@/lib/pixel-audio";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const handleClick = () => {
    pixelAudio.playClick();
  };

  return (
    <section
      id="karya"
      className="py-10 sm:py-14 px-4 sm:px-6 max-w-6xl mx-auto w-full select-text"
    >
      {/* Section Header */}
      <div className="mb-6 sm:mb-8">
        <div
          className="inline-block bg-[#93C5FD] text-[#0A0A0F] border-2 border-[#0A0A0F] shadow-[3px_3px_0px_#0A0A0F] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider mb-2.5"
          style={{ fontFamily: "var(--font-pixel-arcade)" }}
        >
          02 // SELECTED PROJECTS &amp; CASE STUDIES
        </div>
        <h2
          className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight"
          style={{
            fontFamily: "var(--font-pixel-arcade)",
            textShadow: "2px 2px 0px #0A0A0F",
          }}
        >
          Projects
        </h2>
      </div>

      {/* Main 2-Column Flagship Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[6px_6px_0px_#0A0A0F] flex flex-col"
          >
            {/* Window Title Bar */}
            <div className="bg-gradient-to-r from-[#0055EA] via-[#0A246A] to-[#0055EA] text-white px-3.5 py-2 border-b-2 border-[#0A0A0F] flex items-center justify-between gap-2">
              <span
                className="text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-wider truncate"
                style={{ fontFamily: "var(--font-pixel-arcade)" }}
              >
                {project.number} // {project.title}
              </span>
              <span className="bg-[#FEF08A] text-[#0A0A0F] border border-[#0A0A0F] px-2 py-0.5 font-mono text-[10px] font-bold shrink-0">
                CASE STUDY
              </span>
            </div>

            {/* Preview Screenshot */}
            <Link
              href={`/karya/${project.slug}`}
              onClick={handleClick}
              className="relative aspect-[16/9] w-full bg-[#0A0A0F] border-b-2 border-[#0A0A0F] overflow-hidden group block"
            >
              <Image
                src={project.image}
                alt={`Screenshot ${project.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            {/* Body */}
            <div className="bg-white p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="font-mono text-base sm:text-lg font-bold text-[#0A0A0F]">
                  {project.title}
                </h3>

                <ul className="space-y-1.5 font-mono text-[12px] sm:text-[13px] text-[#334155] leading-relaxed">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold shrink-0">
                        &bull;
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.fullTags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] font-semibold bg-[#F1F5F9] text-[#0A0A0F] border border-[#0A0A0F]/40 px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Row */}
              <div className="pt-3 border-t border-dashed border-[#0A0A0F]/20 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/karya/${project.slug}`}
                  onClick={handleClick}
                  className="pixel-btn bg-[#FEF08A] hover:bg-[#FACC15] text-[#0A0A0F] px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                  style={{ fontFamily: "var(--font-pixel-arcade)" }}
                >
                  <span>READ ARCHITECTURE</span>
                  <span>&rarr;</span>
                </Link>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClick}
                  className="pixel-btn bg-[#0A0A0F] hover:bg-[#1E1B4B] text-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                  style={{ fontFamily: "var(--font-pixel-arcade)" }}
                >
                  <span>GITHUB REPO</span>
                  <span>&#8599;</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Additional Project from CV (Landing Pages & Company Profile Websites) */}
      <div className="mt-6 space-y-4">
        {additionalProjects.map((item) => (
          <article
            key={item.number}
            className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[6px_6px_0px_#0A0A0F]"
          >
            <div className="bg-[#D4D0C8] px-3.5 py-2 border-b-2 border-[#0A0A0F] flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[10.5px] font-bold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-pixel-arcade)" }}
              >
                {item.number} // {item.title}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10.5px] font-bold bg-white border border-[#0A0A0F] px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white p-4 sm:p-5 font-mono text-[12.5px] sm:text-[13.5px] text-[#334155]">
              {item.description}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

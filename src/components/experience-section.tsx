"use client";

import React from "react";
import { siteConfig } from "@/lib/site";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="min-h-screen flex flex-col justify-center pt-16 sm:pt-20 pb-5 sm:pb-6 px-4 sm:px-6 max-w-[1360px] mx-auto w-full select-text"
    >
      {/* Section Header */}
      <div className="mb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
        <div>
          <div
            className="inline-block bg-[#FEF08A] text-[#0A0A0F] border-2 border-[#0A0A0F] shadow-[3px_3px_0px_#0A0A0F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1.5"
            style={{ fontFamily: "var(--font-pixel-arcade)" }}
          >
            01 // WORK EXPERIENCE &amp; EDUCATION
          </div>
          <h2
            className="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight"
            style={{
              fontFamily: "var(--font-pixel-arcade)",
              textShadow: "2px 2px 0px #0A0A0F",
            }}
          >
            Experience
          </h2>
        </div>

        <a
          href={siteConfig.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn bg-[#4ADE80] hover:bg-[#22C55E] text-[#0A0A0F] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-2 self-start sm:self-auto"
          style={{ fontFamily: "var(--font-pixel-arcade)" }}
        >
          <span>OPEN FULL CV (PDF)</span>
          <span>&rarr;</span>
        </a>
      </div>

      {/* Main Retro OS Windows (Full-Width Experiences + 2-Column Education & Skills) */}
      <div className="space-y-3">
        {siteConfig.experiences.map((exp) => (
          <article
            key={exp.id}
            className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[5px_5px_0px_#0A0A0F]"
          >
            {/* Unified Blue XP Title Bar */}
            <div className="bg-gradient-to-r from-[#0055EA] via-[#0A246A] to-[#0055EA] text-white px-3 sm:px-4 py-1.5 border-b-2 border-[#0A0A0F] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-block w-2.5 h-2.5 bg-[#4ADE80] border border-[#0A0A0F] shrink-0" />
                <span
                  className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider truncate"
                  style={{ fontFamily: "var(--font-pixel-arcade)" }}
                >
                  {exp.company}
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold">
                {exp.badge && (
                  <span className="bg-[#FEF08A] text-[#0A0A0F] border border-[#0A0A0F] px-2 py-0.5 text-[9.5px] uppercase">
                    {exp.badge}
                  </span>
                )}
                <span className="bg-white text-[#0A0A0F] px-2 py-0.5 border border-[#0A0A0F] text-[9.5px]">
                  {exp.period}
                </span>
              </div>
            </div>

            {/* Window Content */}
            <div className="bg-white p-3.5 sm:p-4 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#0A0A0F]/15">
                <h3 className="font-mono text-sm sm:text-base font-bold text-[#0A0A0F]">
                  {exp.role}
                </h3>
                <span className="font-mono text-xs text-[#475569] font-semibold">
                  {exp.location}
                </span>
              </div>

              <ul className="space-y-1 font-mono text-[12px] sm:text-[12.5px] text-[#334155] leading-snug">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#2563EB] font-bold shrink-0">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1 flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10.5px] font-semibold bg-[#F1F5F9] text-[#0A0A0F] border border-[#0A0A0F]/40 px-2 py-0.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}

        {/* Separate 2-Column Row: Education & Technical Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* Education Card */}
          <div className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[5px_5px_0px_#0A0A0F] flex flex-col">
            <div className="bg-gradient-to-r from-[#0055EA] via-[#0A246A] to-[#0055EA] text-white px-3.5 py-1.5 border-b-2 border-[#0A0A0F] flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 bg-[#4ADE80] border border-[#0A0A0F] shrink-0" />
              <span
                className="text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider truncate"
                style={{ fontFamily: "var(--font-pixel-arcade)" }}
              >
                EDUCATION.LOG
              </span>
            </div>
            <div className="bg-white p-3.5 sm:p-4 space-y-2.5 font-mono flex-1">
              {siteConfig.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="pb-2 last:pb-0 border-b last:border-b-0 border-[#0A0A0F]/10"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-xs sm:text-sm text-[#0A0A0F]">
                      {edu.institution}
                    </strong>
                    <span className="text-[10.5px] text-[#2563EB] font-bold shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#334155] mt-0.5">{edu.degree}</p>
                  <p className="text-[10.5px] text-[#64748B]">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Skills Card */}
          <div className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[5px_5px_0px_#0A0A0F] flex flex-col">
            <div className="bg-gradient-to-r from-[#0055EA] via-[#0A246A] to-[#0055EA] text-white px-3.5 py-1.5 border-b-2 border-[#0A0A0F] flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 bg-[#4ADE80] border border-[#0A0A0F] shrink-0" />
              <span
                className="text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider truncate"
                style={{ fontFamily: "var(--font-pixel-arcade)" }}
              >
                TECHNICAL_SKILLS.INI
              </span>
            </div>
            <div className="bg-white p-3.5 sm:p-4 space-y-1.5 font-mono text-[11.5px] sm:text-xs text-[#334155] flex-1">
              {siteConfig.skills.map((skill) => (
                <div key={skill.label}>
                  <span className="font-bold text-[#0A0A0F] uppercase text-[10.5px]">
                    {skill.label}:{" "}
                  </span>
                  <span>{skill.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

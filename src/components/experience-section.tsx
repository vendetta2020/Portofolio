"use client";

import React from "react";
import { siteConfig } from "@/lib/site";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-10 sm:py-14 px-4 sm:px-6 max-w-6xl mx-auto w-full select-text"
    >
      {/* Section Header */}
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div
            className="inline-block bg-[#FEF08A] text-[#0A0A0F] border-2 border-[#0A0A0F] shadow-[3px_3px_0px_#0A0A0F] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider mb-2.5"
            style={{ fontFamily: "var(--font-pixel-arcade)" }}
          >
            01 // WORK EXPERIENCE &amp; EDUCATION
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-tight"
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
          className="pixel-btn bg-[#4ADE80] hover:bg-[#22C55E] text-[#0A0A0F] px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-2 self-start sm:self-auto"
          style={{ fontFamily: "var(--font-pixel-arcade)" }}
        >
          <span>OPEN FULL CV (PDF)</span>
          <span>&rarr;</span>
        </a>
      </div>

      {/* Main Retro OS Window: Experience */}
      <div className="space-y-6">
        {siteConfig.experiences.map((exp, index) => {
          const isPrimary = index === 0;
          return (
            <article
              key={exp.id}
              className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[6px_6px_0px_#0A0A0F]"
            >
              {/* Classic Window Title Bar */}
              <div
                className={`px-3 sm:px-4 py-2 border-b-2 border-[#0A0A0F] flex flex-wrap items-center justify-between gap-2 ${
                  isPrimary
                    ? "bg-gradient-to-r from-[#0055EA] via-[#0A246A] to-[#0055EA] text-white"
                    : "bg-[#D4D0C8] text-[#0A0A0F]"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`inline-block w-2.5 h-2.5 border border-[#0A0A0F] shrink-0 ${
                      isPrimary ? "bg-[#4ADE80]" : "bg-[#FACC15]"
                    }`}
                  />
                  <span
                    className="text-[10.5px] sm:text-[12px] font-bold uppercase tracking-wider truncate"
                    style={{ fontFamily: "var(--font-pixel-arcade)" }}
                  >
                    {exp.company}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
                  {exp.badge && (
                    <span className="bg-[#FEF08A] text-[#0A0A0F] border border-[#0A0A0F] px-2 py-0.5 text-[10px] uppercase">
                      {exp.badge}
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 border border-[#0A0A0F] text-[10px] ${
                      isPrimary
                        ? "bg-white text-[#0A0A0F]"
                        : "bg-[#ECE9D8] text-[#0A0A0F]"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Window Content */}
              <div className="bg-white p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#0A0A0F]/15">
                  <h3 className="font-mono text-base sm:text-lg font-bold text-[#0A0A0F]">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-[#475569] font-semibold">
                    {exp.location}
                  </span>
                </div>

                <ul className="space-y-2 font-mono text-[12.5px] sm:text-[13.5px] text-[#334155] leading-relaxed">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#2563EB] font-bold mt-0.5 shrink-0">
                        &gt;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] font-semibold bg-[#F1F5F9] text-[#0A0A0F] border border-[#0A0A0F]/40 px-2 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}

        {/* Compact Education & Skills Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Education Card */}
          <div className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[6px_6px_0px_#0A0A0F]">
            <div className="bg-[#D4D0C8] px-3.5 py-2 border-b-2 border-[#0A0A0F]">
              <span
                className="text-[10.5px] font-bold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-pixel-arcade)" }}
              >
                EDUCATION.LOG
              </span>
            </div>
            <div className="bg-white p-4 sm:p-5 space-y-3.5 font-mono">
              {siteConfig.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="pb-3 last:pb-0 border-b last:border-b-0 border-[#0A0A0F]/10"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-sm text-[#0A0A0F]">
                      {edu.institution}
                    </strong>
                    <span className="text-[11px] text-[#2563EB] font-bold shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#334155] mt-0.5">{edu.degree}</p>
                  <p className="text-[11px] text-[#64748B]">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Skills Card */}
          <div className="bg-[#ECE9D8] text-[#0A0A0F] border-[3px] border-[#0A0A0F] shadow-[6px_6px_0px_#0A0A0F]">
            <div className="bg-[#D4D0C8] px-3.5 py-2 border-b-2 border-[#0A0A0F]">
              <span
                className="text-[10.5px] font-bold uppercase tracking-wider"
                style={{ fontFamily: "var(--font-pixel-arcade)" }}
              >
                TECHNICAL_SKILLS.INI
              </span>
            </div>
            <div className="bg-white p-4 sm:p-5 space-y-2.5 font-mono text-xs text-[#334155]">
              {siteConfig.skills.map((skill) => (
                <div key={skill.label}>
                  <span className="font-bold text-[#0A0A0F] uppercase text-[11px]">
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

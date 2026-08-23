"use client";

import React from "react";
import { ProjectItem } from "@/data/portfolioData";
import { ExternalLink, Github, Sparkles, Activity, Layers, Terminal } from "lucide-react";

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const getCategoryBadge = (category: ProjectItem["category"]) => {
    switch (category) {
      case "iiot-ai":
        return { label: "IIoT & Sensor AI", icon: Activity, color: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20" };
      case "spatial-ui":
        return { label: "Spatial & UI OS", icon: Layers, color: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20" };
      case "fullstack":
        return { label: "Full-Stack Web", icon: Sparkles, color: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20" };
      case "core":
        return { label: "Core Systems", icon: Terminal, color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
    }
  };

  const badge = getCategoryBadge(project.category);
  const BadgeIcon = badge.icon;

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl dark:hover:shadow-blue-500/5 shadow-sm">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium border ${badge.color}`}>
            <BadgeIcon className="w-3 h-3" />
            {badge.label}
          </span>
          {project.featured && (
            <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              Flagship
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tracking-tight">
          {project.title}
        </h3>
        <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400/90 mt-1">
          {project.tagline}
        </p>

        <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
          {project.description}
        </p>

        {project.metrics && (
          <div className="mt-4 p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-xs text-slate-700 dark:text-slate-300 flex items-center gap-2 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{project.metrics}</span>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60">
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/50"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition-all"
            >
              Live Demo <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 transition-all ${
                !project.liveUrl ? "flex-1" : ""
              }`}
            >
              <Github className="w-3.5 h-3.5" /> Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
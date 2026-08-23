"use client";

import React, { useState } from "react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolioData";
import ProjectCard from "@/components/ProjectCard";
import { FolderGit2, Sparkles, Activity, Layers, Terminal, Grid } from "lucide-react";

type FilterCategory = "all" | "iiot-ai" | "spatial-ui" | "fullstack" | "core";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<FilterCategory>("all");

  const filterTabs = [
    { id: "all", label: "All Projects (12)", icon: Grid },
    { id: "iiot-ai", label: "IIoT & Sensor AI", icon: Activity },
    { id: "spatial-ui", label: "Spatial & UI OS", icon: Layers },
    { id: "fullstack", label: "Full-Stack Web", icon: Sparkles },
    { id: "core", label: "Core Systems", icon: Terminal },
  ];

  const filteredProjects =
    activeTab === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider mb-3">
          <FolderGit2 className="w-3.5 h-3.5" /> Engineering Portfolio
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
          Featured Projects & Production Systems
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          From shopfloor IIoT automation utilities and real-time sensor AI to immersive spatial graphics and full-stack web platforms.
        </p>
      </div>

      {/* Synchronized Adaptive Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {filterTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as FilterCategory)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "bg-slate-100 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800/80"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
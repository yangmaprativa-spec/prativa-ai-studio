import React, { useState } from 'react';
import {
  Sparkles,
  PlusCircle,
  Folder,
  Star,
  Clock,
  Flame,
  Search,
  ChevronRight,
  TrendingUp,
  Film,
  Crown,
  Play,
  Trash2,
  Copy,
  FolderPlus,
  Filter
} from 'lucide-react';
import { Project, UserProfile, QuickTemplate } from '../types';
import { QUICK_TEMPLATES } from '../data/templates';

interface DashboardProps {
  user: UserProfile;
  projects: Project[];
  onOpenProject: (projectId: string) => void;
  onCreateNew: () => void;
  onSelectTemplate: (templateId: string) => void;
  onOpenPro: () => void;
  onToggleFavorite: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
  onDuplicateProject: (projectId: string) => void;
  initialStatusFilter?: 'all' | 'favorite' | 'completed' | 'draft';
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  projects,
  onOpenProject,
  onCreateNew,
  onSelectTemplate,
  onOpenPro,
  onToggleFavorite,
  onDeleteProject,
  onDuplicateProject,
  initialStatusFilter = 'all',
  searchQuery = '',
  onSearchChange,
}) => {
  const [localSearch, setLocalSearch] = useState('');
  const [selectedFolder, setSelectedFolder] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'favorite' | 'completed' | 'draft'>(initialStatusFilter);

  const effectiveSearch = searchQuery || localSearch;

  const filteredProjects = projects.filter((proj) => {
    const matchesSearch =
      proj.title.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      proj.idea.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      proj.formData.category.toLowerCase().includes(effectiveSearch.toLowerCase());
    const matchesFolder = selectedFolder === 'All' || proj.folder === selectedFolder;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'favorite' && proj.status === 'favorite') ||
      (statusFilter === 'completed' && proj.status === 'completed') ||
      (statusFilter === 'draft' && proj.status === 'draft');
    return matchesSearch && matchesFolder && matchesStatus;
  });

  const favoritesCount = projects.filter((p) => p.status === 'favorite').length;

  return (
    <div className="space-y-10 pb-16">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back, {user.name.split(' ')[0]}
          </h1>
          <p className="text-slate-400 text-sm">
            Turn your latest ideas into viral content in seconds.
          </p>
        </div>
        <button
          id="dash-create-script-btn"
          onClick={onCreateNew}
          className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-black font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98] transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-5 h-5 fill-black stroke-amber-500" />
          <span>Create New Script</span>
        </button>
      </div>

      {/* QUICK TEMPLATES SECTION */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Quick Templates
          </h2>
          <span className="text-xs text-slate-500 font-mono">12 Viral Formats</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {QUICK_TEMPLATES.slice(0, 6).map((tmpl) => (
            <div
              key={tmpl.id}
              id={`dash-quick-template-${tmpl.id}`}
              onClick={() => onSelectTemplate(tmpl.id)}
              className="group cursor-pointer bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 hover:border-amber-500/30 transition-all text-center flex flex-col items-center justify-center min-h-[110px]"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {tmpl.emoji}
              </div>
              <div className="text-xs font-medium text-slate-300 group-hover:text-white">
                {tmpl.title}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RECENT PROJECTS & SAVED SCRIPTS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Recent Projects
            </h2>
            <div className="flex items-center gap-1 bg-white/5 border border-white/10 p-0.5 rounded-lg text-[11px]">
              <button
                id="filter-all-btn"
                onClick={() => setStatusFilter('all')}
                className={`px-2.5 py-0.5 rounded font-medium transition-colors ${
                  statusFilter === 'all' ? 'bg-amber-500 text-black font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                All ({projects.length})
              </button>
              <button
                id="filter-fav-btn"
                onClick={() => setStatusFilter('favorite')}
                className={`px-2.5 py-0.5 rounded font-medium transition-colors ${
                  statusFilter === 'favorite' ? 'bg-amber-500 text-black font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Starred ({favoritesCount})
              </button>
            </div>
          </div>

          <button
            onClick={() => setStatusFilter('all')}
            className="text-xs text-amber-500 hover:underline"
          >
            View Library
          </button>
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-[#121216] border border-white/5 p-8">
            <Film className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">No scripts found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6">
              {effectiveSearch
                ? 'Try adjusting your search query or filter.'
                : 'Start generating your first viral short-form video script.'}
            </p>
            <button
              id="dash-empty-create-btn"
              onClick={onCreateNew}
              className="px-5 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs inline-flex items-center gap-1.5 hover:bg-amber-400 transition-colors shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create First Script</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="group relative bg-[#121216] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all flex flex-col justify-between cursor-pointer"
                onClick={() => onOpenProject(project.id)}
              >
                {/* Top preview banner */}
                <div className="h-32 bg-gradient-to-br from-slate-900 via-[#161822] to-[#12141a] relative p-4 flex flex-col justify-between border-b border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-black/60 backdrop-blur-md rounded-md text-[10px] text-white border border-white/10 font-mono">
                      {project.formData.platform}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        id={`fav-btn-${project.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(project.id);
                        }}
                        className={`p-1.5 rounded-md transition-colors ${
                          project.status === 'favorite'
                            ? 'text-amber-400 bg-amber-400/10'
                            : 'text-slate-400 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${project.status === 'favorite' ? 'fill-amber-400' : ''}`} />
                      </button>

                      <button
                        id={`del-btn-${project.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProject(project.id);
                        }}
                        title="Delete project"
                        className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-white font-bold text-sm leading-tight line-clamp-2 pr-2">
                    {project.title}
                  </div>
                </div>

                {/* Bottom info footer */}
                <div className="p-4 flex justify-between items-center bg-[#1a1a1f]">
                  <span className="text-[10px] text-slate-500">
                    {new Date(project.updatedAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-slate-400 border border-white/5">
                      {project.formData.category}
                    </span>
                    <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-slate-400 border border-white/5">
                      {project.formData.length}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

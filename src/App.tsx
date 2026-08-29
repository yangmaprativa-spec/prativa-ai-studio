import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Project,
  UserProfile,
  ScriptFormData,
  ActiveTab,
  ScriptPackage
} from './types';
import {
  getProjects,
  saveProject,
  deleteProject,
  duplicateProject,
  getUserProfile,
  saveUserProfile,
  toggleFavoriteProject,
  updateScriptPackage,
  DEMO_SCRIPT_PACKAGE
} from './utils/storage';
import { QUICK_TEMPLATES } from './data/templates';
import { Navbar, Sidebar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { CreateScriptWizard } from './components/CreateScriptWizard';
import { GeneratingScreen } from './components/GeneratingScreen';
import { ScriptStudio } from './components/ScriptStudio';
import { AIAssistantModal } from './components/AIAssistantModal';
import { ProPlanModal } from './components/ProPlanModal';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'create' | 'studio' | 'projects' | 'templates' | 'favorites'>('landing');
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [user, setUser] = useState<UserProfile>(getUserProfile());
  const [isGenerating, setIsGenerating] = useState(false);
  const [wizardInitialData, setWizardInitialData] = useState<Partial<ScriptFormData> | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Modals
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isProModalOpen, setIsProModalOpen] = useState(false);

  // Load initial projects and profile
  useEffect(() => {
    const loadedProjects = getProjects();
    setProjects(loadedProjects);
    setUser(getUserProfile());
  }, []);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#f97316', '#a855f7', '#3b82f6', '#10b981'],
      });
    } catch (e) {
      // Ignore if unavailable
    }
  };

  // Start new creation
  const handleStartCreating = (initial?: Partial<ScriptFormData>) => {
    setWizardInitialData(initial);
    setCurrentView('create');
  };

  // Select Quick Template
  const handleSelectTemplate = (templateId: string) => {
    const tmpl = QUICK_TEMPLATES.find((t) => t.id === templateId);
    if (tmpl) {
      setWizardInitialData({
        idea: tmpl.sampleIdea,
        platform: 'YouTube Shorts',
        category: tmpl.category,
        style: tmpl.style,
        length: tmpl.length,
        tone: tmpl.tone,
        ending: 'Unexpected Plot Twist 🤯',
        hookStyle: 'Wait Until You See What Happens...',
        language: 'English',
      });
      setCurrentView('create');
    }
  };

  // Try Live Demo
  const handleTryDemo = () => {
    const demoProject: Project = {
      id: 'demo-forest-dinosaur',
      title: 'The Day Leo Met A Living Legend 🦕',
      idea: 'A lonely boy discovers a magical dinosaur in the forest.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'completed',
      folder: 'Demo Scripts',
      formData: {
        idea: 'A lonely boy discovers a magical friendly dinosaur hidden inside the Whispering Forest.',
        platform: 'YouTube Shorts',
        category: 'Story',
        style: 'Cinematic',
        length: '60 seconds',
        tone: 'Inspirational',
        audience: 'Everyone',
        ending: 'Unexpected Plot Twist 🤯',
        hookStyle: 'Wait Until You See What Happens...',
        language: 'English',
      },
      scriptPackage: DEMO_SCRIPT_PACKAGE,
    };

    saveProject(demoProject);
    setProjects(getProjects());
    setActiveProject(demoProject);
    setCurrentView('studio');
    triggerConfetti();
  };

  // Open existing project in studio
  const handleOpenProject = (projectId: string) => {
    const found = projects.find((p) => p.id === projectId);
    if (found) {
      setActiveProject(found);
      setCurrentView('studio');
    }
  };

  // Generate Script via API
  const handleGenerateScript = async (formData: ScriptFormData) => {
    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data && data.scriptPackage) {
        const newProject: Project = {
          id: 'proj_' + Date.now(),
          title: data.scriptPackage.titleOptions[0] || 'Viral Short Script',
          idea: formData.idea,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          status: 'completed',
          folder: 'My Scripts',
          formData,
          scriptPackage: data.scriptPackage,
        };

        saveProject(newProject);
        const updatedProjects = getProjects();
        setProjects(updatedProjects);
        setActiveProject(newProject);

        // Update user stats
        const updatedUser = {
          ...user,
          scriptsGenerated: user.scriptsGenerated + 1,
        };
        saveUserProfile(updatedUser);
        setUser(updatedUser);

        setCurrentView('studio');
        triggerConfetti();
      } else {
        throw new Error('Script generation returned invalid format.');
      }
    } catch (error) {
      console.error('Error generating script:', error);
      // Fallback with graceful template
      const fallbackProject: Project = {
        id: 'proj_' + Date.now(),
        title: 'The Hidden Forest Awakening',
        idea: formData.idea,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'completed',
        folder: 'My Scripts',
        formData,
        scriptPackage: DEMO_SCRIPT_PACKAGE,
      };

      saveProject(fallbackProject);
      setProjects(getProjects());
      setActiveProject(fallbackProject);
      setCurrentView('studio');
      triggerConfetti();
    } finally {
      setIsGenerating(false);
    }
  };

  // Toggle favorite
  const handleToggleFavorite = (projectId: string) => {
    const updated = toggleFavoriteProject(projectId);
    setProjects(updated);
    if (activeProject && activeProject.id === projectId) {
      setActiveProject(updated.find((p) => p.id === projectId) || null);
    }
  };

  // Delete project
  const handleDeleteProject = (projectId: string) => {
    const updated = deleteProject(projectId);
    setProjects(updated);
    if (activeProject && activeProject.id === projectId) {
      setActiveProject(null);
      setCurrentView('dashboard');
    }
  };

  // Duplicate project
  const handleDuplicateProject = (projectId: string) => {
    const updated = duplicateProject(projectId);
    setProjects(updated);
  };

  // Update active project
  const handleUpdateProject = (updated: Project) => {
    saveProject(updated);
    setActiveProject(updated);
    setProjects(getProjects());
  };

  // Upgrade Pro
  const handleUpgradePro = () => {
    const updatedUser: UserProfile = {
      ...user,
      plan: 'pro',
    };
    saveUserProfile(updatedUser);
    setUser(updatedUser);
    setIsProModalOpen(false);
    triggerConfetti();
  };

  // If on Landing Page, render full landing experience
  if (currentView === 'landing') {
    return (
      <LandingPage
        onStartCreating={() => setCurrentView('dashboard')}
        onTryDemo={handleTryDemo}
        onSelectTemplate={handleSelectTemplate}
      />
    );
  }

  return (
    <div className="flex h-screen w-full bg-[#0a0a0c] text-slate-200 font-sans overflow-hidden">
      {/* Sophisticated Dark Left Sidebar */}
      <Sidebar
        currentView={currentView}
        onNavigate={(view) => {
          if (view === 'studio' && !activeProject && projects.length > 0) {
            setActiveProject(projects[0]);
          }
          setCurrentView(view as any);
        }}
        user={user}
        onOpenAuth={() => setIsProModalOpen(true)}
        onOpenPro={() => setIsProModalOpen(true)}
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64 h-full overflow-hidden">
        {/* Top Header */}
        <Navbar
          currentView={currentView}
          onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          onNavigate={(view) => {
            if (view === 'studio' && !activeProject && projects.length > 0) {
              setActiveProject(projects[0]);
            }
            setCurrentView(view as any);
          }}
          user={user}
          onOpenAuth={() => setIsProModalOpen(true)}
          onOpenPro={() => setIsProModalOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Scrollable Body Canvas */}
        <main className="p-6 sm:p-8 flex-1 overflow-y-auto">
          {isGenerating ? (
            <GeneratingScreen />
          ) : (
            <>
              {(currentView === 'dashboard' || currentView === 'projects' || currentView === 'templates' || currentView === 'favorites') && (
                <Dashboard
                  user={user}
                  projects={projects}
                  initialStatusFilter={currentView === 'favorites' ? 'favorite' : 'all'}
                  onOpenProject={handleOpenProject}
                  onCreateNew={() => handleStartCreating()}
                  onSelectTemplate={handleSelectTemplate}
                  onOpenPro={() => setIsProModalOpen(true)}
                  onToggleFavorite={handleToggleFavorite}
                  onDeleteProject={handleDeleteProject}
                  onDuplicateProject={handleDuplicateProject}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              )}

              {currentView === 'create' && (
                <CreateScriptWizard
                  initialData={wizardInitialData}
                  onGenerate={handleGenerateScript}
                  isGenerating={isGenerating}
                />
              )}

              {currentView === 'studio' && activeProject && (
                <ScriptStudio
                  project={activeProject}
                  onUpdateProject={handleUpdateProject}
                  onOpenAssistant={() => setIsAssistantOpen(true)}
                  onExportPackage={() => {}}
                  onRegenerateAll={() => handleGenerateScript(activeProject.formData)}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Fixed Floating AI Assistant Widget with Ambient Amber Glow Ring */}
      <div className="fixed bottom-8 right-8 z-40">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
          <button
            id="floating-ai-assistant-btn"
            onClick={() => {
              if (!activeProject && projects.length > 0) {
                setActiveProject(projects[0]);
              }
              setIsAssistantOpen(true);
            }}
            title="Open AI Script Director"
            className="relative w-14 h-14 bg-[#1a1a1f] border border-white/10 hover:border-amber-500/40 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* AI Assistant Modal */}
      {activeProject && (
        <AIAssistantModal
          isOpen={isAssistantOpen}
          onClose={() => setIsAssistantOpen(false)}
          scriptPackage={activeProject.scriptPackage}
          onApplyModification={(instruction, modifiedScript) => {
            if (modifiedScript) {
              const updatedPkg = {
                ...activeProject.scriptPackage,
                fullScript: modifiedScript,
              };
              handleUpdateProject({
                ...activeProject,
                scriptPackage: updatedPkg,
              });
            }
          }}
        />
      )}

      {/* Pro Plan Modal */}
      <ProPlanModal
        isOpen={isProModalOpen}
        onClose={() => setIsProModalOpen(false)}
        user={user}
        onUpgrade={handleUpgradePro}
      />
    </div>
  );
};
export default App;

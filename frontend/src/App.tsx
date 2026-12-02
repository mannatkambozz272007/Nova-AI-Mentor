import React, { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { LearnPage } from './pages/LearnPage';
import { NovaChatPage } from './pages/NovaChatPage';
import { QuizPage } from './pages/QuizPage';
import { ProjectLabPage } from './pages/ProjectLabPage';
import { ResponsibleAIPage } from './pages/ResponsibleAIPage';
import { ProgressPage } from './pages/ProgressPage';
import { StudentProfileForm } from './components/onboarding/StudentProfileForm';
import { LanguageSelectModal } from './components/common/LanguageSelectModal';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { StudentProfile } from './types';
import { api } from './services/api';

const AppContent: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>('landing');
  const [routeContext, setRouteContext] = useState<any>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [loadingInitial, setLoadingInitial] = useState<boolean>(true);

  const { language, setLanguage, showLanguageModal, setShowLanguageModal, isFirstVisit } = useLanguage();

  useEffect(() => {
    // Check if a saved student profile already exists
    api.getProfile('guest-student')
      .then(res => {
        if (res.exists && res.profile) {
          setProfile(res.profile);
          if (res.profile.language && res.profile.language !== language) {
            setLanguage(res.profile.language);
          }
        }
      })
      .catch(err => {
        console.warn('Initial profile load notice:', err);
      })
      .finally(() => {
        setLoadingInitial(false);
      });
  }, []);

  const navigateTo = (route: string, context?: any) => {
    setCurrentRoute(route);
    setRouteContext(context || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProfileComplete = (savedProfile: StudentProfile) => {
    setProfile(savedProfile);
    setShowOnboarding(false);
    navigateTo('dashboard');
  };

  const handleProfileReset = () => {
    setProfile(null);
    navigateTo('landing');
    setShowLanguageModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 font-sans text-charcoal-800">
      {/* First-visit Language Selection Screen / Modal */}
      <LanguageSelectModal
        isOpen={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
        isFirstVisit={isFirstVisit}
      />

      {/* Navigation */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        profile={profile}
        onOpenOnboarding={() => setShowOnboarding(true)}
        onProfileReset={handleProfileReset}
      />

      {/* Main Content Area */}
      <main className="flex-1" key={language}>
        {showOnboarding ? (
          <div className="py-12 px-4">
            <StudentProfileForm
              onCompleted={handleProfileComplete}
              onCancel={() => setShowOnboarding(false)}
            />
          </div>
        ) : (
          <>
            {currentRoute === 'landing' && (
              <LandingPage
                onNavigate={navigateTo}
                profile={profile}
                onOpenOnboarding={() => setShowOnboarding(true)}
              />
            )}

            {currentRoute === 'dashboard' && (
              <DashboardPage
                profile={profile}
                onNavigate={navigateTo}
                onOpenOnboarding={() => setShowOnboarding(true)}
              />
            )}

            {currentRoute === 'learn' && (
              <LearnPage
                initialModuleId={routeContext?.moduleId}
                profile={profile}
                onNavigateToQuiz={(mId) => navigateTo('quizzes', { moduleId: mId })}
              />
            )}

            {currentRoute === 'chat' && (
              <NovaChatPage
                profile={profile}
                onNavigate={navigateTo}
              />
            )}

            {currentRoute === 'quizzes' && (
              <QuizPage
                initialModuleId={routeContext?.moduleId}
                profile={profile}
                onNavigate={navigateTo}
              />
            )}

            {currentRoute === 'projects' && (
              <ProjectLabPage
                initialProjectId={routeContext?.projectId}
                profile={profile}
                onNavigate={navigateTo}
              />
            )}

            {currentRoute === 'responsible-ai' && (
              <ResponsibleAIPage />
            )}

            {currentRoute === 'progress' && (
              <ProgressPage
                profile={profile}
                onNavigate={navigateTo}
                onOpenOnboarding={() => setShowOnboarding(true)}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;

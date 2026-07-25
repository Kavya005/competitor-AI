import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CompetitorProvider, useCompetitors } from './context/CompetitorContext';
import { AuthPage } from './components/auth/AuthPage';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { AddCompetitorModal } from './components/layout/AddCompetitorModal';
import { ApiKeyModal } from './components/common/ApiKeyModal';

import { DashboardView } from './components/views/DashboardView';
import { CompetitorsView } from './components/views/CompetitorsView';
import { WebsiteMonitoringView } from './components/views/WebsiteMonitoringView';
import { KeywordMonitoringView } from './components/views/KeywordMonitoringView';
import { SocialMediaView } from './components/views/SocialMediaView';
import { PricingView } from './components/views/PricingView';
import { AdvertisingView } from './components/views/AdvertisingView';
import { InsightsView } from './components/views/InsightsView';
import { AlertsView } from './components/views/AlertsView';
import { CompetitorDetailView } from './components/views/CompetitorDetailView';
import { Activity } from 'lucide-react';

// ── Main Dashboard Content (shown after auth) ────────────────
const MainContent: React.FC = () => {
  const { activeTab, setActiveTab, selectedCompetitorId, selectCompetitor, loading } = useCompetitors();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Loading state while Supabase fetches data
  if (loading) {
    return (
      <div className="flex h-screen w-screen bg-slate-950 items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
            <Activity className="w-6 h-6 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="text-sm text-slate-400 font-medium">Loading intelligence data from Supabase...</p>
        </div>
      </div>
    );
  }

  const renderActiveView = () => {
    if (selectedCompetitorId) {
      return (
        <CompetitorDetailView
          competitorId={selectedCompetitorId}
          onBack={() => selectCompetitor(null)}
          searchQuery={searchQuery}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onNavigate={(tab) => setActiveTab(tab)} searchQuery={searchQuery} />;
      case 'competitors':
        return <CompetitorsView onOpenAddModal={() => setIsAddModalOpen(true)} searchQuery={searchQuery} />;
      case 'websites':
        return <WebsiteMonitoringView searchQuery={searchQuery} />;
      case 'keywords':
        return <KeywordMonitoringView searchQuery={searchQuery} />;
      case 'social':
        return <SocialMediaView searchQuery={searchQuery} />;
      case 'pricing':
        return <PricingView searchQuery={searchQuery} />;
      case 'advertising':
        return <AdvertisingView searchQuery={searchQuery} />;
      case 'insights':
        return <InsightsView searchQuery={searchQuery} onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)} />;
      case 'alerts':
        return <AlertsView searchQuery={searchQuery} onNavigate={(tab) => setActiveTab(tab)} />;
      default:
        return <DashboardView onNavigate={(tab) => setActiveTab(tab)} searchQuery={searchQuery} />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar onOpenAddModal={() => setIsAddModalOpen(true)} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderActiveView()}
          </div>
        </main>
      </div>

      <AddCompetitorModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      <ApiKeyModal isOpen={isApiKeyModalOpen} onClose={() => setIsApiKeyModalOpen(false)} />
    </div>
  );
};

// ── Auth Gate ────────────────────────────────────────────────
const AuthGate: React.FC = () => {
  const { user, loading } = useAuth();

  // Loading spinner while auth is checking
  if (loading) {
    return (
      <div className="flex h-screen w-screen bg-slate-950 items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
            <Activity className="w-6 h-6 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="text-sm text-slate-400 font-medium">Authenticating with Supabase...</p>
        </div>
      </div>
    );
  }

  // Not logged in → show Auth page
  if (!user) {
    return <AuthPage />;
  }

  // Logged in → show dashboard wrapped in CompetitorProvider
  return (
    <CompetitorProvider>
      <MainContent />
    </CompetitorProvider>
  );
};

// ── Root App ─────────────────────────────────────────────────
export function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}

export default App;

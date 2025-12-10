import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import EmployeeDashboard from './pages/EmployeeDashboard';
import HRDashboard from './pages/HRDashboard';
import Marketplace from './pages/Marketplace';
import AICoach from './components/AICoach';
import { 
  MOCK_USER, MOCK_HR_USER, MOCK_EXPERTS, 
  MOCK_COMPANY_STATS, INITIAL_LOGS 
} from './constants';
import { UserRole, LogEntry, HealthScore } from './types';
import { ShieldCheck } from 'lucide-react';

function App() {
  // Authentication & View State
  const [currentUser, setCurrentUser] = useState(MOCK_USER);
  const [currentView, setCurrentView] = useState('dashboard');
  const [hasConsented, setHasConsented] = useState(false); // GDPR Consent State

  // Data State
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [healthScore, setHealthScore] = useState<HealthScore>({
    fitness: 65,
    nutrition: 55,
    mental: 70,
    total: 63
  });

  // Calculate Unified Score when logs change
  useEffect(() => {
    // A simplified scoring algorithm for the demo
    // Base scores + impact of recent logs (capped at 100)
    let f = 65, n = 55, m = 70;
    
    logs.forEach(log => {
      if (log.type === 'FITNESS') f += log.impactScore;
      if (log.type === 'NUTRITION') n += log.impactScore;
      if (log.type === 'MENTAL') m += log.impactScore;
    });

    // Cap at 100
    f = Math.min(f, 100);
    n = Math.min(n, 100);
    m = Math.min(m, 100);

    // Weighted Total: 40% Fitness, 30% Nutrition, 30% Mental
    const total = (f * 0.4) + (n * 0.3) + (m * 0.3);

    setHealthScore({ fitness: f, nutrition: n, mental: m, total });
  }, [logs]);

  const handleLogActivity = (type: 'FITNESS' | 'NUTRITION' | 'MENTAL') => {
    // Simulate user input for log
    const prompts: Record<string, {title: string, value: string, impact: number}> = {
      FITNESS: { title: 'Quick HIIT Workout', value: '15 mins', impact: 8 },
      NUTRITION: { title: 'Healthy Salad', value: '350 kcal', impact: 5 },
      MENTAL: { title: 'Breathing Exercise', value: '5 mins', impact: 6 }
    };
    
    const data = prompts[type];
    const newLog: LogEntry = {
      id: Date.now().toString(),
      type,
      title: data.title,
      value: data.value,
      date: new Date().toISOString(),
      impactScore: data.impact
    };

    setLogs(prev => [...prev, newLog]);
  };

  // Helper to switch roles (Dev feature)
  const toggleRole = () => {
    if (currentUser.role === UserRole.EMPLOYEE) {
      setCurrentUser(MOCK_HR_USER);
      setCurrentView('hr-dashboard');
    } else {
      setCurrentUser(MOCK_USER);
      setCurrentView('dashboard');
    }
  };

  // GDPR Consent Screen
  if (!hasConsented) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-xl border border-slate-100 text-center space-y-6">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto text-teal-600">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Privacy & Consent</h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Welcome to <strong>Complete U</strong>. Before we begin, we need your consent to collect health data (fitness, nutrition, mood) to calculate your Unified Health Score.
          </p>
          <p className="text-slate-500 text-xs bg-slate-50 p-4 rounded-lg text-left border border-slate-100">
            <strong>Note for Enterprise Users:</strong> Your individual health data is private. Your employer (HR) only sees aggregated, anonymized group trends to improve company culture. We comply with GDPR and local data protection laws.
          </p>
          <button 
            onClick={() => setHasConsented(true)}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition-all"
          >
            I Agree & Continue
          </button>
        </div>
      </div>
    );
  }

  // Routing Logic
  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
      case 'fitness': 
      case 'nutrition':
      case 'mental': // Reusing dashboard for sub-pages in this demo
        return (
          <EmployeeDashboard 
            score={healthScore} 
            onLogActivity={handleLogActivity} 
            logs={logs}
          />
        );
      case 'hr-dashboard':
      case 'hr-reports':
        return <HRDashboard stats={MOCK_COMPANY_STATS} />;
      case 'marketplace':
        return <Marketplace experts={MOCK_EXPERTS} />;
      default:
        return <EmployeeDashboard score={healthScore} onLogActivity={handleLogActivity} logs={logs} />;
    }
  };

  return (
    <Layout
      currentUser={currentUser}
      currentView={currentView}
      onNavigate={setCurrentView}
      onLogout={() => setHasConsented(false)}
      onSwitchRole={toggleRole}
    >
      {renderContent()}

      {/* AI Coach only for Employees */}
      {currentUser.role === UserRole.EMPLOYEE && (
        <AICoach healthScore={healthScore} recentLogs={logs} />
      )}
    </Layout>
  );
}

export default App;
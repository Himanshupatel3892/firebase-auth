import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import { ShieldCheck, Activity, Users, Settings } from 'lucide-react';

const DashboardCard = ({ icon: Icon, title, value }) => (
  <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
    <div style={{ padding: '1rem', backgroundColor: 'rgba(79, 70, 229, 0.1)', borderRadius: '0.75rem', color: 'var(--primary)' }}>
      <Icon size={24} />
    </div>
    <div>
      <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{title}</h3>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container animate-fade-in" style={{ paddingBottom: '3rem' }}>
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Welcome back, {currentUser?.displayName || 'User'}! 👋
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Here's what's happening with your account today.
          </p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <DashboardCard icon={ShieldCheck} title="Security Status" value="Secure" />
          <DashboardCard icon={Activity} title="Recent Activity" value="12 logins" />
          <DashboardCard icon={Users} title="Team Members" value="4 active" />
          <DashboardCard icon={Settings} title="Preferences" value="Updated" />
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            Getting Started
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
              <h3 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>1. Complete your profile</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Add your details to personalize your experience.</p>
            </div>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
              <h3 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>2. Explore features</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Check out what you can do with this modern application.</p>
            </div>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
              <h3 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>3. Secure your account</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Enable two-factor authentication for added security.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

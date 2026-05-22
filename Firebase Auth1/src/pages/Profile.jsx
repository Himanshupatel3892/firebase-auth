import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import { toast } from 'react-toastify';
import { User, Mail, Calendar, Camera } from 'lucide-react';
import { updateProfile } from 'firebase/auth';

const Profile = () => {
  const { currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    
    try {
      setLoading(true);
      await updateProfile(currentUser, { displayName });
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getCreationDate = () => {
    if (!currentUser?.metadata?.creationTime) return 'Unknown';
    return new Date(currentUser.metadata.creationTime).toLocaleDateString();
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container animate-fade-in" style={{ paddingBottom: '3rem', maxWidth: '800px' }}>
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Account Settings
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Manage your profile information and preferences.
          </p>
        </header>

        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          {/* Cover Photo */}
          <div style={{ height: '150px', background: 'linear-gradient(to right, var(--primary), var(--secondary))' }}></div>
          
          <div style={{ padding: '0 2rem 2rem', position: 'relative' }}>
            {/* Avatar */}
            <div style={{ 
              width: '100px', 
              height: '100px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--bg-card)', 
              border: '4px solid var(--bg-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'absolute',
              top: '-50px',
              color: 'var(--text-secondary)',
              overflow: 'hidden'
            }}>
              {currentUser?.photoURL ? (
                <img src={currentUser.photoURL} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <User size={48} />
              )}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', padding: '4px', cursor: 'pointer' }}>
                <Camera size={14} color="white" />
              </div>
            </div>

            <div style={{ paddingTop: '60px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{currentUser?.displayName || 'User'}</h2>
                  <p style={{ color: 'var(--text-secondary)' }}>Free Plan</p>
                </div>
                {!isEditing && (
                  <button onClick={() => setIsEditing(true)} className="btn btn-outline" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
                    Edit Profile
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleUpdateProfile} style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '0.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">Display Name</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={displayName} 
                      onChange={(e) => setDisplayName(e.target.value)} 
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: 'auto' }}>
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button type="button" onClick={() => setIsEditing(false)} className="btn btn-outline" disabled={loading} style={{ width: 'auto' }}>
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', color: 'var(--text-secondary)' }}>
                      <User size={20} />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Full Name</p>
                      <p style={{ fontWeight: '500' }}>{currentUser?.displayName || 'Not provided'}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', color: 'var(--text-secondary)' }}>
                      <Mail size={20} />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Email Address</p>
                      <p style={{ fontWeight: '500' }}>{currentUser?.email}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', color: 'var(--text-secondary)' }}>
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Member Since</p>
                      <p style={{ fontWeight: '500' }}>{getCreationDate()}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;

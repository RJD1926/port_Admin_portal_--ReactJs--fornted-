import React, { useState } from 'react';
import Card from '../components/Card/Card';
import Button from '../components/Button/Button';
import Toast from '../components/Toast/Toast';

const Profile = () => {
  const [toast, setToast] = useState({ message: '', type: '' });

  const handleSave = (e) => {
    e.preventDefault();
    setToast({ message: 'Profile updated successfully!', type: 'success' });
  };

  return (
    <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: '' })} />
      <h2 style={{ marginBottom: '2rem' }}>Profile Settings</h2>
      
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
          <img 
            src="https://ui-avatars.com/api/?name=Admin+User&background=0B3C5D&color=fff&size=100" 
            alt="Profile Avatar" 
            style={{ borderRadius: '50%', border: '4px solid #f5f7fa' }}
          />
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#0B3C5D' }}>Admin User</h3>
            <p style={{ color: '#888', marginBottom: '1rem' }}>Port Controller • admin@portpass.com</p>
            <Button variant="outline" onClick={() => setToast({ message: 'Avatar upload mock triggered.', type: 'success'})}>Change Avatar</Button>
          </div>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
            <input type="text" defaultValue="Admin User" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email Address</label>
            <input type="email" defaultValue="admin@portpass.com" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ marginTop: '1rem' }}>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Profile;

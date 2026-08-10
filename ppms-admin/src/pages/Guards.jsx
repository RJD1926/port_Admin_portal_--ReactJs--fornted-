import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MdSecurity, MdPersonAdd, MdVisibility, MdEdit } from 'react-icons/md';
import Card from '../components/Card/Card';
import Table from '../components/Table/Table';
import Button from '../components/Button/Button';
import Toast from '../components/Toast/Toast';
import Modal from '../components/Modal/Modal';

const Guards = () => {
  const [toast, setToast] = useState({ message: '', type: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '',
    shift: 'Day Shift (06:00 - 14:00)', 
    zone: '', 
    status: 'On Duty' 
  });

  const [guards, setGuards] = useState([
    { id: 'GRD-401', name: 'Ramesh Parmar', phone: '+91 98765 11223', shift: 'Day Shift (06:00 - 14:00)', zone: 'Gate 1 - North Container Terminal', status: 'On Duty' },
    { id: 'GRD-402', name: 'Sanjay Solanki', phone: '+91 98240 99887', shift: 'Day Shift (06:00 - 14:00)', zone: 'Gate 4 - Cargo Pier Entrance', status: 'On Duty' },
    { id: 'GRD-403', name: 'Vikram Rathod', phone: '+91 97123 44556', shift: 'Night Shift (22:00 - 06:00)', zone: 'Central Security Control Room', status: 'Standby' },
    { id: 'GRD-404', name: 'Deepak Verma', phone: '+91 99099 33221', shift: 'Evening Shift (14:00 - 22:00)', zone: 'Mobile Patrol Vehicle Unit 2', status: 'On Duty' },
  ]);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const handleOpenModal = (guard = null) => {
    if (guard) {
      setEditingId(guard.id);
      setFormData({ name: guard.name, phone: guard.phone, shift: guard.shift, zone: guard.zone, status: guard.status });
    } else {
      setEditingId(null);
      setFormData({ name: '', phone: '', shift: 'Day Shift (06:00 - 14:00)', zone: '', status: 'On Duty' });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.zone) {
      showToast('Name and Assigned Station are required', 'error');
      return;
    }

    if (editingId) {
      setGuards(guards.map(g => g.id === editingId ? { ...g, ...formData } : g));
      showToast('Guard updated successfully');
    } else {
      const newId = `GRD-${Math.floor(100 + Math.random() * 900)}`;
      setGuards([...guards, { id: newId, ...formData }]);
      showToast('Guard added successfully');
    }
    setIsModalOpen(false);
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const columns = [
    { 
      header: 'Guard Officer', 
      cell: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: row.status === 'Standby' ? '#fef3c7' : '#e0f2fe',
            color: row.status === 'Standby' ? '#d97706' : '#0284c7',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 'bold', fontSize: '0.9rem'
          }}>
            {getInitials(row.name)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: '600', color: '#1e293b' }}>{row.name}</span>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{row.phone}</span>
          </div>
        </div>
      )
    },
    { 
      header: 'Badge ID', 
      cell: (row) => (
        <span style={{ 
          padding: '0.25rem 0.75rem', 
          borderRadius: '4px', 
          border: '1px solid #bae6fd', 
          color: '#0284c7',
          fontWeight: '600',
          fontSize: '0.85rem'
        }}>
          {row.id}
        </span>
      )
    },
    { header: 'Assigned Station / Gate', cell: (row) => <span style={{ color: '#334155' }}>{row.zone}</span> },
    { header: 'Shift Schedule', cell: (row) => <span style={{ color: '#334155' }}>{row.shift}</span> },
    { 
      header: 'Duty Status', 
      cell: (row) => (
        <span style={{ 
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.25rem 0.75rem', 
          borderRadius: '9999px',
          background: row.status === 'On Duty' ? '#dcfce7' : '#fef3c7',
          color: row.status === 'On Duty' ? '#16a34a' : '#d97706',
          fontWeight: '600',
          fontSize: '0.85rem'
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: row.status === 'On Duty' ? '#16a34a' : '#d97706' }}></span>
          {row.status}
        </span>
      )
    },
    { 
      header: 'Actions', 
      cell: (row) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={{ 
            background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '4px', 
            padding: '0.4rem', cursor: 'pointer', color: '#64748b', display: 'flex'
          }}>
            <MdVisibility size={16} />
          </button>
          <button onClick={() => handleOpenModal(row)} style={{ 
            background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '4px', 
            padding: '0.4rem', cursor: 'pointer', color: '#0284c7', display: 'flex'
          }}>
            <MdEdit size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: '' })} />
      
      {/* Header Card matching screenshot exactly */}
      <Card style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#e0f2fe', padding: '0.75rem', borderRadius: '50%', color: '#0284c7' }}>
              <MdSecurity size={24} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Security Guard Roster & Gate Station Assignments
              </h2>
              <p style={{ margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
                Real-time duty status of 125 active port gate guards and security officers
              </p>
            </div>
          </div>
          <button 
            onClick={() => handleOpenModal()} 
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '6px', 
              padding: '0.6rem 1.25rem', background: '#1e6496', color: 'white', border: 'none', 
              fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#1a547e'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#1e6496'}
          >
            <MdPersonAdd size={18} />
            Add Guard Officer
          </button>
        </div>
      </Card>
      
      {/* Main Table Card */}
      <Card style={{ padding: '1.5rem' }}>
        {guards.length === 0 ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>No guards found.</p>
        ) : (
          <Table columns={columns} data={guards} />
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Guard Officer' : 'Add New Guard Officer'}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Ramesh Parmar" />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input type="text" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="e.g. +91 98765 11223" />
        </div>
        <div className="form-group">
          <label>Shift Schedule</label>
          <select value={formData.shift} onChange={(e) => setFormData({...formData, shift: e.target.value})}>
            <option value="Day Shift (06:00 - 14:00)">Day Shift (06:00 - 14:00)</option>
            <option value="Evening Shift (14:00 - 22:00)">Evening Shift (14:00 - 22:00)</option>
            <option value="Night Shift (22:00 - 06:00)">Night Shift (22:00 - 06:00)</option>
          </select>
        </div>
        <div className="form-group">
          <label>Assigned Station / Gate</label>
          <input type="text" value={formData.zone} onChange={(e) => setFormData({...formData, zone: e.target.value})} placeholder="e.g. Gate 1 - North Container Terminal" />
        </div>
        <div className="form-group">
          <label>Duty Status</label>
          <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
            <option value="On Duty">On Duty</option>
            <option value="Standby">Standby</option>
          </select>
        </div>
        <div className="modal-actions">
          <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>{editingId ? 'Update Guard' : 'Save Guard'}</Button>
        </div>
      </Modal>
    </motion.div>
  );
};

export default Guards;

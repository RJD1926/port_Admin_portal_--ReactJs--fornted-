import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MdPeopleAlt, MdPersonAdd, MdVisibility, MdEdit } from 'react-icons/md';
import Card from '../components/Card/Card';
import Table from '../components/Table/Table';
import Button from '../components/Button/Button';
import Toast from '../components/Toast/Toast';
import Modal from '../components/Modal/Modal';

const Clients = () => {
  const [toast, setToast] = useState({ message: '', type: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({ name: '', company: '', email: '', status: 'Active' });
  const [clients, setClients] = useState([
    { id: 'C-101', name: 'James Sterling', company: 'Maersk Line Shipping', email: 'j.sterling@maersk.com', status: 'Active' },
    { id: 'C-102', name: 'Sarah Chen', company: 'Evergreen Marine', email: 'schen@evergreen.com', status: 'Active' },
    { id: 'C-103', name: 'Robert Tanaka', company: 'MSC Mediterranean', email: 'rtanaka@msc.com', status: 'Inactive' },
    { id: 'C-104', name: 'Elena Rostova', company: 'Hapag-Lloyd', email: 'erostova@hapag-lloyd.com', status: 'Active' },
    { id: 'C-105', name: 'Marcus Webb', company: 'CMA CGM Logistics', email: 'mwebb@cmacgm.com', status: 'Inactive' },
  ]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: '' }), 3000);
  };

  const handleOpenModal = (client = null) => {
    if (client) {
      setEditingId(client.id);
      setFormData({ name: client.name, company: client.company, email: client.email, status: client.status });
    } else {
      setEditingId(null);
      setFormData({ name: '', company: '', email: '', status: 'Active' });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.company) {
      showToast('Name and Company are required', 'error');
      return;
    }

    if (editingId) {
      setClients(clients.map(c => c.id === editingId ? { ...c, ...formData } : c));
      showToast('Client updated successfully');
    } else {
      const newId = `C-${Math.floor(100 + Math.random() * 900)}`;
      setClients([...clients, { id: newId, ...formData }]);
      showToast('Client added successfully');
    }
    setIsModalOpen(false);
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const columns = [
    { 
      header: 'Client / Representative', 
      cell: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: row.status === 'Inactive' ? '#f3f4f6' : '#e0f2fe',
            color: row.status === 'Inactive' ? '#6b7280' : '#0284c7',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 'bold', fontSize: '0.9rem'
          }}>
            {getInitials(row.name)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: '600', color: '#1e293b' }}>{row.name}</span>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{row.email}</span>
          </div>
        </div>
      )
    },
    { 
      header: 'Client ID', 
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
    { header: 'Affiliated Company', cell: (row) => <span style={{ color: '#334155', fontWeight: '500' }}>{row.company}</span> },
    { 
      header: 'Account Status', 
      cell: (row) => (
        <span style={{ 
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.25rem 0.75rem', 
          borderRadius: '9999px',
          background: row.status === 'Active' ? '#dcfce7' : '#f1f5f9',
          color: row.status === 'Active' ? '#16a34a' : '#64748b',
          fontWeight: '600',
          fontSize: '0.85rem'
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: row.status === 'Active' ? '#16a34a' : '#64748b' }}></span>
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
      
      {/* Header Card */}
      <Card style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#e0f2fe', padding: '0.75rem', borderRadius: '50%', color: '#0284c7' }}>
              <MdPeopleAlt size={24} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', fontWeight: 'bold' }}>
                Client Directory & Accounts
              </h2>
              <p style={{ margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
                Manage registered port clients, shipping lines, and logistics partners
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
            Add Client Account
          </button>
        </div>
      </Card>
      
      {/* Main Table Card */}
      <Card style={{ padding: '1.5rem' }}>
        {clients.length === 0 ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>No clients found.</p>
        ) : (
          <Table columns={columns} data={clients} />
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Client Account' : 'Add New Client Account'}>
        <div className="form-group">
          <label>Representative Name</label>
          <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. James Sterling" />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="e.g. j.sterling@maersk.com" />
        </div>
        <div className="form-group">
          <label>Affiliated Company</label>
          <input type="text" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} placeholder="e.g. Maersk Line Shipping" />
        </div>
        <div className="form-group">
          <label>Account Status</label>
          <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="modal-actions">
          <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>{editingId ? 'Update Client' : 'Save Client'}</Button>
        </div>
      </Modal>
    </motion.div>
  );
};

export default Clients;

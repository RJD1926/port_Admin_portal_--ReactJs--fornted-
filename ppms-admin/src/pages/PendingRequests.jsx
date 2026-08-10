import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdHourglassTop, MdCheck, MdClose } from 'react-icons/md';
import Card from '../components/Card/Card';
import Table from '../components/Table/Table';
import Toast from '../components/Toast/Toast';

const PendingRequests = () => {
  const [toast, setToast] = useState({ message: '', type: '' });
  const [data, setData] = useState([
    { id: 'PASS-201', name: 'Krishna Patel', email: 'krishna.patel@logistics.in', purpose: 'Container Inspection & Unloading - Pier 4', date: 'Jul 24, 2026', status: 'Pending' },
    { id: 'PASS-101-1', name: 'Rajesh Sharma (Re-Applied)', email: 'rajesh.sharma@freight.in', purpose: 'Updated Vehicle Registration # GJ-01-AB-1234', date: 'Jul 24, 2026', status: 'Pending (Re-apply)' },
    { id: 'PASS-203', name: 'Priya Mehta', email: 'priya.mehta@seaport.in', purpose: 'Electrical Equipment Refueling - Main Control Room', date: 'Jul 23, 2026', status: 'Pending' },
    { id: 'PASS-204', name: 'Devang Joshi', email: 'devang.joshi@maritime.in', purpose: 'Customs Verification & Cargo Review', date: 'Jul 23, 2026', status: 'Pending' },
  ]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: '' }), 3000);
  };

  const [animatingId, setAnimatingId] = useState(null);
  const [animationType, setAnimationType] = useState('');

  const handleAction = (id, action) => {
    setAnimatingId(id);
    setAnimationType(action);
    
    setTimeout(() => {
      setData(data.filter(item => item.id !== id));
      setAnimatingId(null);
      setAnimationType('');
      showToast(`Request ${id} ${action} successfully!`);
    }, 600); // Give time for the animation to play
  };

  const getInitials = (name) => {
    return name.replace(' (Re-Applied)', '').split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: '' })} />
      
      {/* Header Card */}
      <Card style={{ marginBottom: '1.5rem', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
          <div style={{ color: '#d97706', fontSize: '1.5rem', marginTop: '0.2rem' }}>
            <MdHourglassTop />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', fontWeight: 'bold' }}>
              Pending Approval Queue
            </h2>
            <p style={{ margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
              {data.length} visitor applications awaiting security authorization
            </p>
          </div>
        </div>
        <div style={{ 
          background: '#fef3c7', color: '#d97706', border: '1px solid #fde68a',
          padding: '0.5rem 1rem', borderRadius: '9999px', fontWeight: 'bold', fontSize: '0.9rem'
        }}>
          • {data.length} Awaiting Action
        </div>
      </Card>
      
      {/* Main Table Card */}
      <Card style={{ padding: '1.5rem' }}>
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Visitor Info</th>
                <th>Request Code</th>
                <th>Purpose / Terminal Details</th>
                <th>Applied On</th>
                <th>Security Status</th>
                <th>Action Required</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {data.length === 0 ? (
                  <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
                      No pending requests.
                    </td>
                  </motion.tr>
                ) : (
                  data.map(row => (
                    <motion.tr 
                      key={row.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ 
                        opacity: animatingId === row.id ? 0 : 1, 
                        scale: animatingId === row.id ? (animationType === 'approved' ? 1.05 : 0.95) : 1,
                        backgroundColor: animatingId === row.id ? (animationType === 'approved' ? '#dcfce7' : '#fee2e2') : 'transparent',
                        x: animatingId === row.id && animationType === 'rejected' ? [-10, 10, -10, 10, 0] : 0
                      }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{
                            width: '40px', height: '40px', borderRadius: '50%',
                            background: row.id === 'PASS-101-1' ? '#fef3c7' : '#e0f2fe',
                            color: row.id === 'PASS-101-1' ? '#d97706' : '#0284c7',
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
                      </td>
                      <td>
                        <span style={{ 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '4px', border: '1px solid #bae6fd', 
                          background: '#f0f9ff', color: '#0284c7',
                          fontWeight: '600', fontSize: '0.85rem'
                        }}>
                          {row.id}
                        </span>
                      </td>
                      <td><span style={{ color: '#334155' }}>{row.purpose}</span></td>
                      <td><span style={{ color: '#334155', whiteSpace: 'nowrap' }}>{row.date}</span></td>
                      <td>
                        <span style={{ 
                          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                          padding: '0.25rem 0.75rem', borderRadius: '9999px',
                          background: '#fef3c7', border: '1px solid #fde68a',
                          color: '#d97706', fontWeight: '600', fontSize: '0.85rem', whiteSpace: 'nowrap'
                        }}>
                          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d97706' }}></span>
                          {row.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            onClick={() => handleAction(row.id, 'approved')}
                            style={{ 
                              background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '9999px', 
                              padding: '0.4rem 0.8rem', cursor: 'pointer', color: '#1e293b', display: 'flex',
                              alignItems: 'center', gap: '0.25rem', fontWeight: '500', fontSize: '0.85rem',
                              transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#dcfce7'}
                            onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
                          >
                            <MdCheck size={16} color="#16a34a" /> Approve
                          </button>
                          <button 
                            onClick={() => handleAction(row.id, 'rejected')}
                            style={{ 
                              background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '9999px', 
                              padding: '0.4rem 0.8rem', cursor: 'pointer', color: '#1e293b', display: 'flex',
                              alignItems: 'center', gap: '0.25rem', fontWeight: '500', fontSize: '0.85rem',
                              transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#fee2e2'}
                            onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
                          >
                            <MdClose size={16} color="#ef4444" /> Reject
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
};

export default PendingRequests;

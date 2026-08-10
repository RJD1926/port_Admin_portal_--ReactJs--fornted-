import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdPeople, MdPendingActions, MdVerifiedUser, MdSecurity } from 'react-icons/md';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Card from '../components/Card/Card';

const Dashboard = () => {
  const [filter, setFilter] = useState('All');
  
  const initialRequests = [
    { id: 'R1', name: 'Krishna Patel', email: 'krishna.patel@logistics.in', applied: 'Apr 10, 2026', expiry: 'Nov 15, 2026', status: 'Approved' },
    { id: 'R2', name: 'Rajesh Sharma', email: 'rajesh.sharma@freight.in', applied: 'Apr 12, 2026', expiry: 'Nov 15, 2026', status: 'Approved' },
    { id: 'R3', name: 'Aarav Shah', email: 'aarav.shah@portlogistics.in', applied: 'Apr 15, 2026', expiry: 'Nov 15, 2026', status: 'Rejected' },
    { id: 'R4', name: 'Priya Mehta', email: 'priya.mehta@seaport.in', applied: 'Apr 15, 2026', expiry: 'Nov 15, 2026', status: 'Pending' },
    { id: 'R5', name: 'Devang Joshi', email: 'devang.joshi@maritime.in', applied: 'Apr 15, 2026', expiry: 'Nov 15, 2026', status: 'Approved' },
  ];

  const filteredRequests = filter === 'All' ? initialRequests : initialRequests.filter(r => r.status === filter);

  // Chart Data
  const passData = [
    { name: 'Mon', passes: 400 },
    { name: 'Tue', passes: 300 },
    { name: 'Wed', passes: 200 },
    { name: 'Thu', passes: 278 },
    { name: 'Fri', passes: 189 },
    { name: 'Sat', passes: 239 },
    { name: 'Sun', passes: 349 },
  ];

  const clientData = [
    { name: 'Jan', clients: 240 },
    { name: 'Feb', clients: 139 },
    { name: 'Mar', clients: 980 },
    { name: 'Apr', clients: 390 },
    { name: 'May', clients: 480 },
    { name: 'Jun', clients: 380 },
    { name: 'Jul', clients: 430 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <motion.div 
      className="page-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Banner */}
      <motion.div variants={itemVariants} style={{ background: 'linear-gradient(135deg, #328CC1, #0B3C5D)', borderRadius: '16px', padding: '2rem', color: 'white', marginBottom: '2rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome to PPMS, Admin! 👋</h1>
        <p style={{ opacity: 0.9 }}>Here is what's happening at the port today.</p>
      </motion.div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <motion.div variants={itemVariants}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(50, 140, 193, 0.1)', padding: '1rem', borderRadius: '50%', color: '#0B3C5D' }}><MdPeople size={24}/></div>
              <div>
                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>Total Clients</p>
                <h3 style={{ fontSize: '1.8rem', margin: '0.2rem 0' }}>3,822</h3>
                <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: 600 }}>+12% from last week</span>
              </div>
            </div>
          </Card>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(50, 140, 193, 0.1)', padding: '1rem', borderRadius: '50%', color: '#0B3C5D' }}><MdPendingActions size={24}/></div>
              <div>
                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>Pending Requests</p>
                <h3 style={{ fontSize: '1.8rem', margin: '0.2rem 0' }}>439</h3>
                <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: 600 }}>-5% from last week</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(50, 140, 193, 0.1)', padding: '1rem', borderRadius: '50%', color: '#0B3C5D' }}><MdVerifiedUser size={24}/></div>
              <div>
                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>Approved Passes</p>
                <h3 style={{ fontSize: '1.8rem', margin: '0.2rem 0' }}>3,355</h3>
                <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: 600 }}>+8% from last week</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(50, 140, 193, 0.1)', padding: '1rem', borderRadius: '50%', color: '#0B3C5D' }}><MdSecurity size={24}/></div>
              <div>
                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>Active Guards</p>
                <h3 style={{ fontSize: '1.8rem', margin: '0.2rem 0' }}>125</h3>
                <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: 600 }}>+2% from last week</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        <motion.div variants={itemVariants}>
          <Card title="Pass Activity (Weekly)">
            <div style={{ height: '300px', width: '100%', marginTop: '1rem' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={passData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPasses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#328CC1" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#328CC1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.1)"/>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                  <Area type="monotone" dataKey="passes" stroke="#0B3C5D" strokeWidth={3} fillOpacity={1} fill="url(#colorPasses)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card title="Client Registrations">
            <div style={{ height: '300px', width: '100%', marginTop: '1rem' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={clientData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.1)"/>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} cursor={{fill: 'rgba(0,0,0,0.05)'}} />
                  <Bar dataKey="clients" fill="#5BC0BE" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Pass Requests Table */}
      <motion.div variants={itemVariants} style={{ marginTop: '1.5rem' }}>
        <Card style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', fontWeight: 'bold' }}>
                Recent Pass Requests
              </h2>
              <p style={{ margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
                Live searchable pass applications table
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '0.25rem', background: '#f8fafc' }}>
              {['All', 'Pending', 'Approved', 'Rejected'].map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    background: filter === f ? 'white' : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '0.25rem 0.75rem',
                    cursor: 'pointer',
                    fontWeight: filter === f ? '600' : '500',
                    color: filter === f ? '#0f172a' : '#64748b',
                    boxShadow: filter === f ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                    fontSize: '0.85rem',
                    transition: 'all 0.2s'
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Visitor Name</th>
                  <th>Applied Date</th>
                  <th>Expiry Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {filteredRequests.length === 0 ? (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
                        No {filter.toLowerCase()} requests found.
                      </td>
                    </motion.tr>
                  ) : (
                    filteredRequests.map((row, i) => (
                      <motion.tr 
                        key={row.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{
                              width: '40px', height: '40px', borderRadius: '50%',
                              background: '#e0f2fe', color: '#0284c7',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontWeight: 'bold', fontSize: '0.9rem'
                            }}>
                              {row.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span style={{ fontWeight: '600', color: '#1e293b' }}>{row.name}</span>
                              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{row.email}</span>
                            </div>
                          </div>
                        </td>
                        <td><span style={{ color: '#334155' }}>{row.applied}</span></td>
                        <td><span style={{ color: '#334155' }}>{row.expiry}</span></td>
                        <td>
                          <span style={{ 
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.25rem 0.75rem', borderRadius: '9999px',
                            background: row.status === 'Approved' ? '#dcfce7' : row.status === 'Pending' ? '#fef3c7' : '#fee2e2',
                            color: row.status === 'Approved' ? '#16a34a' : row.status === 'Pending' ? '#d97706' : '#ef4444',
                            fontWeight: '600', fontSize: '0.85rem'
                          }}>
                            <span style={{ 
                              width: '6px', height: '6px', borderRadius: '50%', 
                              background: row.status === 'Approved' ? '#16a34a' : row.status === 'Pending' ? '#d97706' : '#ef4444' 
                            }}></span>
                            {row.status}
                          </span>
                        </td>
                        <td>
                          <button style={{ 
                            background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '4px', 
                            padding: '0.4rem', cursor: 'pointer', color: '#64748b', display: 'flex',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                          >
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="16" width="16" xmlns="http://www.w3.org/2000/svg"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"></path></svg>
                          </button>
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
    </motion.div>
  );
};

export default Dashboard;

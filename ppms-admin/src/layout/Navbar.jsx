import React, { useEffect, useState } from 'react';
import { MdMenu, MdNotifications, MdSearch, MdDarkMode, MdLightMode, MdCalendarToday } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.scss';

const Navbar = ({ toggleSidebar }) => {
  const [isDark, setIsDark] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Pass Request', desc: 'Maersk Line truck', time: '2 mins ago', unread: true },
    { id: 2, title: 'Security Alert', desc: 'Zone 4 gate opened', time: '15 mins ago', unread: true },
    { id: 3, title: 'System', desc: 'Backup completed', time: '1 hour ago', unread: false }
  ]);

  const removeNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDark]);

  // Format the selected date
  const formattedDate = selectedDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <header className="navbar glass-panel">
      <div className="navbar-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <MdMenu />
        </button>
        <div className="search-bar" style={{ position: 'relative' }}>
          <MdSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search passes, clients, guards..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearching(true)}
            onBlur={() => setTimeout(() => setIsSearching(false), 200)}
          />
          <AnimatePresence>
            {isSearching && searchQuery.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                style={{
                  position: 'absolute', top: '120%', left: 0, width: '100%', 
                  background: 'white', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  border: '1px solid #e2e8f0', zIndex: 1000, overflow: 'hidden'
                }}
              >
                <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid #e2e8f0', fontSize: '0.8rem', color: '#64748b', fontWeight: 'bold' }}>
                  SEARCH RESULTS
                </div>
                {[
                  { title: 'Krishna Patel', subtitle: 'Pass: PASS-201' },
                  { title: 'Rajesh Sharma', subtitle: 'Pass: PASS-101-1' },
                  { title: 'Gate 4 - Cargo Pier', subtitle: 'Security Zone' },
                ].filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())).length > 0 ? (
                  [
                    { title: 'Krishna Patel', subtitle: 'Pass: PASS-201' },
                    { title: 'Rajesh Sharma', subtitle: 'Pass: PASS-101-1' },
                    { title: 'Gate 4 - Cargo Pier', subtitle: 'Security Zone' },
                  ].filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())).map((result, i) => (
                    <div key={i} style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                      <div style={{ fontWeight: '600', color: '#0f172a', fontSize: '0.9rem' }}>{result.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{result.subtitle}</div>
                    </div>
                  ))
                ) : (
                  <div style={{ padding: '1rem', textAlign: 'center', color: '#888', fontSize: '0.9rem' }}>
                    No results found for "{searchQuery}"
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="navbar-right">
        {/* Calendar/Date Display */}
        <div className="calendar-display" style={{ position: 'relative', cursor: 'pointer' }}>
          <MdCalendarToday className="calendar-icon" />
          <span>{formattedDate}</span>
          <input 
            type="date" 
            value={selectedDate.toISOString().split('T')[0]}
            onChange={(e) => {
              if (e.target.value) {
                // Parse date assuming local timezone to prevent off-by-one errors
                const [y, m, d] = e.target.value.split('-');
                setSelectedDate(new Date(y, m - 1, d));
              }
            }}
            style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              opacity: 0, cursor: 'pointer'
            }}
          />
        </div>

        <button className="notification-btn" onClick={() => setIsDark(!isDark)} style={{ fontSize: '1.4rem' }}>
          {isDark ? <MdLightMode /> : <MdDarkMode />}
        </button>
        
        {/* Notifications */}
        <div className="notification-wrapper">
          <button className="notification-btn" onClick={() => setShowNotifications(!showNotifications)}>
            <MdNotifications />
            {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
          </button>
          
          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                className="notification-dropdown glass-panel"
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <h4>Notifications</h4>
                <div className="notification-list">
                  <AnimatePresence>
                    {notifications.length === 0 ? (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '2rem', textAlign: 'center', color: '#888', fontSize: '0.9rem' }}>
                        No new notifications
                      </motion.div>
                    ) : (
                      notifications.map(notif => (
                        <motion.div 
                          key={notif.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className={`notification-item ${notif.unread ? 'unread' : ''}`}
                          onClick={() => removeNotification(notif.id)}
                        >
                          <p><strong>{notif.title}:</strong> {notif.desc}</p>
                          <span>{notif.time}</span>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="user-profile">
          <div className="avatar">AU</div>
          <div className="user-info">
            <span className="name">Admin User</span>
            <span className="role">Port Controller</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

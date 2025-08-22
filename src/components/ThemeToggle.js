// ThemeToggle.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

const ThemeToggle = () => {
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state) => state.mytheme?.theme === "dark");

  const toggleTheme = () => {
    dispatch({ type: "CHANGE_THEME" });
  };

  return (
    <div style={{ 
      padding: '15px', 
      textAlign: 'right',
      backgroundColor: isDarkMode ? '#1a1a2e' : '#e6f7ff',
      borderBottom: `1px solid ${isDarkMode ? '#2d2d4d' : '#ccefff'}`
    }}>
      <button 
        onClick={toggleTheme}
        style={{
          padding: '10px 20px',
          border: 'none',
          borderRadius: '25px',
          backgroundColor: isDarkMode ? '#4a4a8a' : '#1890ff',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: '600',
          boxShadow: isDarkMode ? '0 4px 12px rgba(74, 74, 138, 0.3)' : '0 4px 12px rgba(24, 144, 255, 0.3)',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginLeft: 'auto'
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = isDarkMode ? '#5a5a9a' : '#40a9ff';
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = isDarkMode ? '#4a4a8a' : '#1890ff';
        }}
      >
        <span style={{ fontSize: '18px' }}>{isDarkMode ? '🌙' : '☀️'}</span>
        {isDarkMode ? 'الوضع الليلي' : 'الوضع النهاري'}
      </button>
    </div>
  );
};

export default ThemeToggle;
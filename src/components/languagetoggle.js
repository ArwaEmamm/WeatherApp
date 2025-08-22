// languagetoggle.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";

const LanguageToggle = () => {
  const dispatch = useDispatch();
  const lang = useSelector((state) => state.mylang.lang);
  const isDarkMode = useSelector((state) => state.mytheme?.theme === "dark");

  return (
    <button 
      onClick={() => dispatch({ type: "CHANGE_LANGUAGE" })}
      style={{
        padding: '8px 16px',
        border: 'none',
        borderRadius: '6px',
        backgroundColor: isDarkMode ? '#4a4a8a' : '#1890ff',
        color: '#fff',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '500',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}
      onMouseOver={(e) => {
        e.target.style.backgroundColor = isDarkMode ? '#5a5a9a' : '#40a9ff';
      }}
      onMouseOut={(e) => {
        e.target.style.backgroundColor = isDarkMode ? '#4a4a8a' : '#1890ff';
      }}
    >
      {lang === "Arabic" ? "🇸🇦 عربي" : "🇬🇧 English"}
    </button>
  );
};

export default LanguageToggle;
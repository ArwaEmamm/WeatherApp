// SearchForm.js
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "../action/weatheraction";
import { getTranslation } from "../utils/translations";

function SearchForm() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();
  const lang = useSelector((state) => state.mylang.lang);
  const isDarkMode = useSelector((state) => state.mytheme?.theme === "dark");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() !== "") {
      dispatch(fetchWeather(city));
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{
        display: 'flex',
        gap: '10px',
        padding: '15px',
        backgroundColor: isDarkMode ? '#1a1a2e' : '#e6f7ff',
        borderBottom: `1px solid ${isDarkMode ? '#2d2d4d' : '#ccefff'}`
      }}
    >
      <input
        type="text"
        placeholder={getTranslation(lang, "enterCity")}
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          flex: '1',
          padding: '10px 15px',
          border: `1px solid ${isDarkMode ? '#4a4a8a' : '#1890ff'}`,
          borderRadius: '6px',
          backgroundColor: isDarkMode ? '#16213e' : '#ffffff',
          color: isDarkMode ? '#e1e1e6' : '#262626',
          fontSize: '16px',
          outline: 'none',
          transition: 'all 0.3s ease'
        }}
        onFocus={(e) => {
          e.target.style.boxShadow = isDarkMode 
            ? '0 0 0 2px rgba(74, 74, 138, 0.3)' 
            : '0 0 0 2px rgba(24, 144, 255, 0.3)';
        }}
        onBlur={(e) => {
          e.target.style.boxShadow = 'none';
        }}
      />
      <button 
        type="submit"
        style={{
          padding: '10px 20px',
          border: 'none',
          borderRadius: '6px',
          backgroundColor: isDarkMode ? '#4a4a8a' : '#1890ff',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: '500',
          transition: 'all 0.3s ease'
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = isDarkMode ? '#5a5a9a' : '#40a9ff';
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = isDarkMode ? '#4a4a8a' : '#1890ff';
        }}
      >
        {getTranslation(lang, "search")}
      </button>
    </form>
  );
}

export default SearchForm;
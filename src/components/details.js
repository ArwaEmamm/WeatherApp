import React from "react";
import { Card, Button } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getTranslation } from "../utils/translations";

function Details() {
  const { weathers } = useSelector((state) => state.weather);
  const lang = useSelector((state) => state.mylang.lang);
  const isDarkMode = useSelector((state) => state.mytheme?.theme === "dark");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const weather = weathers.find((w) => w.id === Number(id));

  if (!weather) return (
    <div style={{
      padding: '40px',
      textAlign: 'center',
      backgroundColor: isDarkMode ? '#0f0f1e' : '#f5f5f5',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <p style={{ 
        color: isDarkMode ? '#e1e1e6' : '#262626', 
        fontSize: '20px',
        fontWeight: '500'
      }}>
        {getTranslation(lang, "noData")}
      </p>
    </div>
  );

  const deleteWeather = () => {
    dispatch({ type: "DELETE_WEATHER", payload: weather.id });
    navigate("/");
  };

  return (
    <div style={{
      padding: '20px',
      backgroundColor: isDarkMode ? '#0f0f1e' : '#f5f5f5',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Card style={{
        width: '100%',
        maxWidth: '600px',
        backgroundColor: isDarkMode ? '#16213e' : '#ffffff',
        border: `1px solid ${isDarkMode ? '#2d2d4d' : '#e8e8e8'}`,
        borderRadius: '16px',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        overflow: 'hidden',
        boxShadow: isDarkMode 
          ? '0 16px 40px rgba(0, 0, 0, 0.3)' 
          : '0 16px 40px rgba(0, 0, 0, 0.15)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = isDarkMode 
          ? '0 20px 50px rgba(0, 0, 0, 0.4)' 
          : '0 20px 50px rgba(0, 0, 0, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = isDarkMode 
          ? '0 16px 40px rgba(0, 0, 0, 0.3)' 
          : '0 16px 40px rgba(0, 0, 0, 0.15)';
      }}
      >
        {/* Header with gradient */}
        <div style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #4a4a8a 0%, #16213e 100%)' 
            : 'linear-gradient(135deg, #1890ff 0%, #e6f7ff 100%)',
          padding: '30px 20px',
          textAlign: 'center',
          position: 'relative'
        }}>
          <h3 style={{
            color: isDarkMode ? '#ffffff' : '#1890ff',
            fontSize: '28px',
            fontWeight: 'bold',
            marginBottom: '15px'
          }}>
            {getTranslation(lang, "weatherDetails")} {weather.name}
          </h3>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '15px' }}>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
              style={{ width: '80px', height: '80px' }}
            />
            <div style={{ 
              fontSize: '48px', 
              fontWeight: 'bold', 
              color: isDarkMode ? '#ffffff' : '#1890ff' 
            }}>
              {weather.main.temp}°
            </div>
          </div>

          <div style={{ 
            color: isDarkMode ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.6)', 
            fontSize: '18px',
            textTransform: 'capitalize'
          }}>
            {weather.weather[0].description}
          </div>
        </div>

        <Card.Body style={{ padding: '25px' }}>
          {/* Weather details grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginBottom: '30px'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '12px',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>🌡</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '5px'
              }}>
                {getTranslation(lang, "temp")}
              </div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1890ff'
              }}>
                {weather.main.temp}°C
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '12px',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>💧</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '5px'
              }}>
                {getTranslation(lang, "humidity")}
              </div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1890ff'
              }}>
                {weather.main.humidity}%
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '12px',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>🌬</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '5px'
              }}>
                {getTranslation(lang, "wind")}
              </div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1890ff'
              }}>
                {weather.wind.speed} m/s
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '12px',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>📊</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '5px'
              }}>
                {getTranslation(lang, "pressure")}
              </div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1890ff'
              }}>
                {weather.main.pressure} hPa
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '12px',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>🌡</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '5px'
              }}>
                {getTranslation(lang, "feelsLike")}
              </div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1890ff'
              }}>
                {weather.main.feels_like}°C
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '15px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '12px',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>👁️</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '5px'
              }}>
                {getTranslation(lang, "visibility")}
              </div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1890ff'
              }}>
                {weather.visibility / 1000} km
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <Button 
              onClick={() => navigate(-1)}
              style={{
                padding: '12px 24px',
                border: 'none',
                borderRadius: '10px',
                background: isDarkMode 
                  ? 'linear-gradient(135deg, #4a4a8a 0%, #2d2d4d 100%)' 
                  : 'linear-gradient(135deg, #8c8c8c 0%, #595959 100%)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = isDarkMode 
                  ? '0 4px 12px rgba(74, 74, 138, 0.4)' 
                  : '0 4px 12px rgba(140, 140, 140, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <span>↩️</span>
              {getTranslation(lang, "back")}
            </Button>
            
            <Button 
              onClick={deleteWeather}
              style={{
                padding: '12px 24px',
                border: 'none',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #ff4d4f 0%, #cf1322 100%)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 12px rgba(255, 77, 79, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <span>🗑️</span>
              {getTranslation(lang, "remove")}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Details;
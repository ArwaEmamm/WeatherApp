// WeatherCard.js
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { addFavorite } from "../action/weatheraction";
import { getTranslation } from "../utils/translations";

function WeatherCard() {
  const { weathers, loading, error } = useSelector((state) => state.weather);
  const favorites = useSelector((state) => state.favorites.favorites);
  const lang = useSelector((state) => state.mylang.lang);
  const isDarkMode = useSelector((state) => state.mytheme?.theme === "dark");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (loading) return <p className="text-center" style={{ color: isDarkMode ? '#e1e1e6' : '#262626', padding: '40px', fontSize: '18px' }}>{getTranslation(lang, "loading")}</p>;
  if (error) return <p className="text-center text-danger" style={{ padding: '40px', fontSize: '18px' }}>{error}</p>;
  if (!weathers.length) return <p className="text-center" style={{ color: isDarkMode ? '#e1e1e6' : '#262626', padding: '40px', fontSize: '18px' }}>{getTranslation(lang, "noData")}</p>;

  const handleAddFavorite = (city) => {
    if (!favorites.find((fav) => fav.id === city.id)) {
      dispatch(addFavorite(city));
    }
  };

  // كومبوننت فرعي لكل مدينة
  function CityWeatherCard({ weather }) {
    const [isCelsius, setIsCelsius] = React.useState(true);
    const temperature = isCelsius
      ? weather.main.temp
      : (weather.main.temp * 9) / 5 + 32;
    const handleClick = () => setIsCelsius((prev) => !prev);

    return (
      <Card className="m-3" style={{
        backgroundColor: isDarkMode ? '#16213e' : '#ffffff',
        border: `1px solid ${isDarkMode ? '#2d2d4d' : '#e8e8e8'}`,
        borderRadius: '16px',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        minWidth: '320px',
        flex: '1 0 320px',
        overflow: 'hidden',
        boxShadow: isDarkMode 
          ? '0 8px 32px rgba(0, 0, 0, 0.2)' 
          : '0 8px 32px rgba(0, 0, 0, 0.1)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = isDarkMode 
          ? '0 16px 40px rgba(0, 0, 0, 0.3)' 
          : '0 16px 40px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = isDarkMode 
          ? '0 8px 32px rgba(0, 0, 0, 0.2)' 
          : '0 8px 32px rgba(0, 0, 0, 0.1)';
      }}
      >
        {/* Header with gradient */}
        <div style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #4a4a8a 0%, #16213e 100%)' 
            : 'linear-gradient(135deg, #1890ff 0%, #e6f7ff 100%)',
          padding: '20px',
          textAlign: 'center',
          position: 'relative'
        }}>
          <Card.Title style={{
            color: isDarkMode ? '#ffffff' : '#1890ff',
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            {weather.name}
            <Button
              variant="warning"
              size="sm"
              style={{
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: favorites.find((fav) => fav.id === weather.id) 
                  ? '#ffc53d' 
                  : isDarkMode ? 'rgba(255,255,255,0.2)' : 'rgba(24,144,255,0.1)',
                border: favorites.find((fav) => fav.id === weather.id) 
                  ? 'none' 
                  : `1px solid ${isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(24,144,255,0.3)'}`,
                fontSize: '18px',
                transition: 'all 0.3s ease',
                color: favorites.find((fav) => fav.id === weather.id) 
                  ? '#fff' 
                  : isDarkMode ? '#ffc53d' : '#1890ff'
              }}
              onClick={() => handleAddFavorite(weather)}
              onMouseOver={(e) => {
                if (!favorites.find((fav) => fav.id === weather.id)) {
                  e.target.style.backgroundColor = isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(24,144,255,0.2)';
                  e.target.style.transform = 'scale(1.1) rotate(5deg)';
                }
              }}
              onMouseOut={(e) => {
                if (!favorites.find((fav) => fav.id === weather.id)) {
                  e.target.style.backgroundColor = isDarkMode ? 'rgba(255,255,255,0.2)' : 'rgba(24,144,255,0.1)';
                  e.target.style.transform = 'scale(1) rotate(0)';
                }
              }}
            >
              ⭐
            </Button>
          </Card.Title>

          {/* Weather icon and temperature */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '15px' }}>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
              style={{ width: '60px', height: '60px' }}
            />
            <div style={{ 
              fontSize: '42px', 
              fontWeight: 'bold', 
              color: isDarkMode ? '#ffffff' : '#1890ff' 
            }}>
              {temperature.toFixed(0)}°
            </div>
          </div>

          <div style={{ 
            color: isDarkMode ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.6)', 
            fontSize: '16px',
            textTransform: 'capitalize'
          }}>
            {weather.weather[0].description}
          </div>
        </div>

        <Card.Body style={{ padding: '20px' }}>
          {/* Weather details */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginBottom: '20px'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '12px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '10px'
            }}>
              <div style={{ fontSize: '20px', marginBottom: '5px' }}>💧</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '3px'
              }}>
                {getTranslation(lang, "humidity")}
              </div>
              <div style={{ 
                fontSize: '16px', 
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
              padding: '12px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '10px'
            }}>
              <div style={{ fontSize: '20px', marginBottom: '5px' }}>🌬</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '3px'
              }}>
                {getTranslation(lang, "wind")}
              </div>
              <div style={{ 
                fontSize: '16px', 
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
              padding: '12px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '10px'
            }}>
              <div style={{ fontSize: '20px', marginBottom: '5px' }}>📊</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '3px'
              }}>
                {getTranslation(lang, "pressure")}
              </div>
              <div style={{ 
                fontSize: '16px', 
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
              padding: '12px',
              backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(24,144,255,0.05)',
              borderRadius: '10px'
            }}>
              <div style={{ fontSize: '20px', marginBottom: '5px' }}>🌡</div>
              <div style={{ 
                fontSize: '14px', 
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)',
                marginBottom: '3px'
              }}>
                {getTranslation(lang, "feelsLike")}
              </div>
              <div style={{ 
                fontSize: '16px', 
                fontWeight: 'bold',
                color: isDarkMode ? '#ffffff' : '#1890ff'
              }}>
                {weather.main.feels_like.toFixed(0)}°C
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Button
              onClick={handleClick}
              style={{
                padding: '12px',
                border: 'none',
                borderRadius: '10px',
                background: isDarkMode 
                  ? 'linear-gradient(135deg, #00a854 0%, #008b45 100%)' 
                  : 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = isDarkMode 
                  ? '0 4px 12px rgba(0, 168, 84, 0.4)' 
                  : '0 4px 12px rgba(82, 196, 26, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <span>🔄</span>
              {getTranslation(lang, "convertTo")} {isCelsius ? getTranslation(lang, "fahrenheit") : getTranslation(lang, "celsius")}
            </Button>

            <div style={{ display: 'flex', gap: '12px' }}>
              <Button
                onClick={() => navigate(`/details/${weather.id}`)}
                style={{
                  flex: 1,
                  padding: '12px',
                  border: 'none',
                  borderRadius: '10px',
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, #177ddc 0%, #0654a6 100%)' 
                    : 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = isDarkMode 
                    ? '0 4px 12px rgba(23, 125, 220, 0.4)' 
                    : '0 4px 12px rgba(24, 144, 255, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {getTranslation(lang, "showMore")}
              </Button>

              <Button
                onClick={() => navigate(`/Forecast/${weather.name}`)}
                style={{
                  flex: 1,
                  padding: '12px',
                  border: 'none',
                  borderRadius: '10px',
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, #722ed1 0%, #391085 100%)' 
                    : 'linear-gradient(135deg, #722ed1 0%, #391085 100%)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 12px rgba(114, 46, 209, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {getTranslation(lang, "forecast")}
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div className="d-flex flex-wrap" style={{
      padding: '20px',
      backgroundColor: isDarkMode ? '#0f0f1e' : '#f5f5f5',
      minHeight: 'calc(100vh - 80px)',
      justifyContent: 'center'
    }}>
      {weathers.map((weather, index) => (
        <CityWeatherCard key={index} weather={weather} />
      ))}
    </div>
  );
}

export default WeatherCard;
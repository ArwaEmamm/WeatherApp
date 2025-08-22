// Forecast.js
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Card } from "react-bootstrap";
import { forecastaction } from "../action/forecastaction";
import { getTranslation } from "../utils/translations";

function Forecast() {
  const { cityName } = useParams();
  const dispatch = useDispatch();
  const lang = useSelector((state) => state.mylang.lang);
  const isDarkMode = useSelector((state) => state.mytheme?.theme === "dark");
  const { list, loading, error, city } = useSelector((state) => state.forecast);

  useEffect(() => {
    if (cityName) {
      dispatch(forecastaction(cityName));
    }
  }, [cityName, dispatch]);

  if (loading) return <p className="text-center" style={{ 
    color: isDarkMode ? '#e1e1e6' : '#262626', 
    padding: '40px',
    fontSize: '18px'
  }}>{getTranslation(lang, "loadingForecast")}</p>;
  
  if (error) return <p className="text-center text-danger" style={{ 
    padding: '40px',
    fontSize: '18px'
  }}>{error}</p>;
  
  if (!list.length) return <p className="text-center" style={{ 
    color: isDarkMode ? '#e1e1e6' : '#262626', 
    padding: '40px',
    fontSize: '18px'
  }}>{getTranslation(lang, "noForecastData")}</p>;

  // نعرض توقع واحد لكل يوم (12:00)
  const dailyForecast = list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div style={{
      padding: '20px',
      backgroundColor: isDarkMode ? '#0f0f1e' : '#f5f5f5',
      minHeight: '100vh'
    }}>
      <h3 style={{
        textAlign: 'center',
        marginBottom: '30px',
        color: isDarkMode ? '#ffffff' : '#1890ff',
        fontSize: '28px',
        fontWeight: 'bold'
      }}>
        {getTranslation(lang, "forecastFor")} {city?.name}
      </h3>
      
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px'
      }}>
        {dailyForecast.map((day, index) => (
          <Card 
            key={index} 
            style={{ 
              width: "220px",
              backgroundColor: isDarkMode ? '#16213e' : '#ffffff',
              border: `1px solid ${isDarkMode ? '#2d2d4d' : '#e8e8e8'}`,
              borderRadius: '12px',
              boxShadow: isDarkMode 
                ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
                : '0 4px 12px rgba(0, 0, 0, 0.1)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = isDarkMode 
                ? '0 8px 20px rgba(0, 0, 0, 0.4)' 
                : '0 8px 20px rgba(0, 0, 0, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = isDarkMode 
                ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
                : '0 4px 12px rgba(0, 0, 0, 0.1)';
            }}
          >
            <Card.Body style={{ 
              padding: '20px',
              textAlign: 'center'
            }}>
              <Card.Title style={{
                color: isDarkMode ? '#ffffff' : '#1890ff',
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '15px'
              }}>
                {new Date(day.dt_txt).toLocaleDateString()}
              </Card.Title>
              
              <div style={{
                marginBottom: '15px'
              }}>
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                  alt="weather icon"
                  style={{
                    width: '60px',
                    height: '60px'
                  }}
                />
              </div>
              
              <Card.Text style={{
                color: isDarkMode ? '#e1e1e6' : '#262626',
                fontSize: '14px',
                lineHeight: '1.6',
                marginBottom: '8px'
              }}>
                <span style={{ marginRight: '5px' }}>🌡</span> 
                {getTranslation(lang, "temp")}: <strong>{day.main.temp.toFixed(1)}°C</strong>
              </Card.Text>
              
              <Card.Text style={{
                color: isDarkMode ? '#e1e1e6' : '#262626',
                fontSize: '14px',
                lineHeight: '1.6',
                marginBottom: '8px'
              }}>
                <span style={{ marginRight: '5px' }}>💨</span> 
                {getTranslation(lang, "wind")}: <strong>{day.wind.speed} m/s</strong>
              </Card.Text>
              
              <Card.Text style={{
                color: isDarkMode ? '#e1e1e6' : '#262626',
                fontSize: '14px',
                lineHeight: '1.6',
                textTransform: 'capitalize'
              }}>
                <span style={{ marginRight: '5px' }}>☁</span> 
                {day.weather[0].description}
              </Card.Text>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
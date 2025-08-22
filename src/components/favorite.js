// favorite.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Button, Card } from "react-bootstrap";
import { removeFavorite } from "../action/weatheraction";
import { getTranslation } from "../utils/translations";

function Favorites() {
  const favorites = useSelector((state) => state.favorites.favorites);
  const lang = useSelector((state) => state.mylang.lang);
  const isDarkMode = useSelector((state) => state.mytheme?.theme === "dark");
  const dispatch = useDispatch();

  if (!favorites.length) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        backgroundColor: isDarkMode ? '#0f0f1e' : '#f5f5f5',
        minHeight: '100vh'
      }}>
        <p style={{ 
          color: isDarkMode ? '#e1e1e6' : '#262626', 
          fontSize: '18px'
        }}>
          ⭐ {getTranslation(lang, "noFavorites")}
        </p>
      </div>
    );
  }

  return (
    <div style={{
      padding: '20px',
      backgroundColor: isDarkMode ? '#0f0f1e' : '#f5f5f5',
      minHeight: '100vh'
    }}>
      <h2 style={{
        textAlign: 'center',
        marginBottom: '30px',
        color: isDarkMode ? '#ffffff' : '#1890ff',
        fontSize: '28px',
        fontWeight: 'bold'
      }}>
        ⭐ {getTranslation(lang, "favorites")}
      </h2>
      
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px'
      }}>
        {favorites.map((city, index) => (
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
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '20px'
              }}>
                {city.name}
              </Card.Title>
              
              <Button
                onClick={() => dispatch(removeFavorite(city.id))}
                style={{
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#ff4d4f',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#ff7875';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#ff4d4f';
                }}
              >
                {getTranslation(lang, "remove")}
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
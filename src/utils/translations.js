// Translation utility for the weather app

export const translations = {
  en: {
    // Common
    loading: "Loading...",
    error: "Error",
    noData: "No data yet",
    remove: "Remove",
    search: "Search",
    favorites: "Favorites",
    welcome: "Welcome!",
    
    // WeatherCard
    temp: "Temp",
    condition: "Condition",
    convertTo: "Convert to",
    celsius: "Celsius",
    fahrenheit: "Fahrenheit",
    showMore: "Show More",
    forecast: "Forecast",
    
    // Favorites
    noFavorites: "No favorites yet!",
    
    // Forecast
    loadingForecast: "Loading forecast...",
    noForecastData: "No forecast data available",
    forecastFor: "Forecast for",
    wind: "Wind",
    
    // Details
    weatherDetails: "Weather Details for",
    humidity: "Humidity",
    
    // Search
    enterCity: "Enter city"
  },
  ar: {
    // Common
    loading: "جاري التحميل...",
    error: "خطأ",
    noData: "لا توجد بيانات بعد",
    remove: "إزالة",
    search: "بحث",
    favorites: "المفضلة",
    welcome: "مرحبا بك!",
    
    // WeatherCard
    temp: "درجة الحرارة",
    condition: "الحالة",
    convertTo: "تحويل إلى",
    celsius: "مئوية",
    fahrenheit: "فهرنهايت",
    showMore: "عرض المزيد",
    forecast: "التوقعات",
    
    // Favorites
    noFavorites: "لا توجد مفضلات بعد!",
    
    // Forecast
    loadingForecast: "جاري تحميل التوقعات...",
    noForecastData: "لا توجد بيانات توقعات متاحة",
    forecastFor: "التوقعات لـ",
    wind: "الرياح",
    
    // Details
    weatherDetails: "تفاصيل الطقس لـ",
    humidity: "الرطوبة",
    
    // Search
    enterCity: "أدخل اسم المدينة"
  }
};

// Helper function to get translation based on current language
export const getTranslation = (lang, key) => {
  return translations[lang === "Arabic" ? "ar" : "en"][key] || key;
};

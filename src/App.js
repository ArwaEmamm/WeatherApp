import React from "react";
import SearchForm from "./components/SearchForm";
import WeatherCard from "./components/WeatherCard";
import Details from "./components/details";
import ThemeToggle from "./components/ThemeToggle"; // 👈 استدعاء زرار التبديل
import Navbar from "./components/navbar";
import LanguageToggle from "./components/languagetoggle"; // 👈 استدعاء زرار اللغة
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import Forecast from "./components/Forecast";
import Favorites from "./components/favorite";

function App() {
  const { theme } = useSelector((state) => state.mytheme); // 👈 نقرأ قيمة الـ theme

  return (
    <div
      className={
        theme === "light"
          ? "bg-light text-dark"
          : "bg-dark text-light"
      }
      style={{ minHeight: "100vh" }}
    >
      {/* الناف بار */}
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchForm />
              <WeatherCard />
            </>
          }
        />

        {/* صفحة التفاصيل */}
        <Route path="/details/:id" element={<Details />} />
        <Route path="/Forecast/:cityName" element={<Forecast />} />
        <Route path="/Favorites" element={<Favorites />} />

      </Routes>
    </div>
  );
}

export default App;

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { weatherTheme } from "../action/weatheraction";
import LanguageToggle from "./languagetoggle";
import { Link } from "react-router-dom";
import { getTranslation } from "../utils/translations";

function ThemeToggle() {
  const { theme } = useSelector((state) => state.mytheme);
  const lang = useSelector((state) => state.mylang.lang);
  const dispatch = useDispatch();

  return (
    <div style={{ display: "flex", flexDirection: "row", justifyContent: "flex-start", alignItems: "center", gap: "10px", padding: "10px" }}>
      {/* زرار المفضلة */}
      <Link to="/Favorites">
        <button className="btn btn-warning m-2">⭐ {getTranslation(lang, "favorites")}</button>
      </Link>
      {/* زرار تغيير الثيم */}
      <button
        onClick={() => dispatch(weatherTheme())}
        className="btn btn-secondary m-2"
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
      {/* زرار تغيير اللغة */}
      <LanguageToggle />
    </div>
  );
}

export default ThemeToggle;

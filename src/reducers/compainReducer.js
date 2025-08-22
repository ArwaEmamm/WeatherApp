import { combineReducers } from "redux";
import weatherReducer from "./weatherReducer";
import themeReducer from "./themeReducer";
import languageReducer from "./languageReducer";
import forecastReducer from "./forecastReducer";
import { favoritesReducer } from "./favoritesReducer";

export const rootReducer = combineReducers({
  mytheme: themeReducer,
  myweather: weatherReducer,
  mylang: languageReducer,
  forecast:forecastReducer,
  favorites:favoritesReducer
});

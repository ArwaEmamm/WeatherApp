import { createStore, applyMiddleware, combineReducers } from "redux";
import { thunk } from "redux-thunk";
import weatherReducer from "../reducers/weatherReducer";
import themeReducer from "../reducers/themeReducer";
import languageReducer from "../reducers/languageReducer";
import { forecastReducer } from "../reducers/forecastReducer";
import { favoritesReducer } from "../reducers/favoritesReducer";

const rootReducer = combineReducers({
  weather: weatherReducer,
  mytheme: themeReducer,
  mylang: languageReducer,
  forecast: forecastReducer,
  favorites: favoritesReducer
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;

import axios from "axios";

const API_KEY = "f7060783e622bb0bb36d2e9b9bdb3d76";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Thunk Action
export const fetchWeather = (city) => {
  return async (dispatch) => {
    dispatch({ type: "WEATHER_LOADING" });

    try {
      const response = await axios.get(
        `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`
      );

      dispatch({
        type: "CHANGEWEATHER",
        payload: response.data,
      });
    } catch (error) {
      dispatch({
        type: "WEATHER_ERROR",
        payload: error.message,
      });
    }
  };
};

export const weatherTheme = () => ({
  type: "CHANGE_THEME"
});

export const languageaction = () => ({
  type: "CHANGE_LAN"
});


export const addFavorite = (city) => ({
  type: "ADD_FAVORITE",
  payload: city,
});

export const removeFavorite = (cityId) => ({
  type: "REMOVE_FAVORITE",
  payload: cityId,
});

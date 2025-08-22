import React, { act } from 'react'

const Initial_state = {
  list: [],
  city: null,
  loading: false,
  error: null,
};

export function forecastReducer(state = Initial_state, action) {
  switch (action.type) {
    case "FORECAST_LOADING":
      return { ...state, loading: true, error: null };

    case "FORECAST_WEATHER":
      return {
        ...state,
        list: action.payload.list,
        city: action.payload.city,
        loading: false,
      };

    case "FORECAST_ERROR":
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

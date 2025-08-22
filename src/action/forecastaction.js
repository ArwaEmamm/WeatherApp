import axios from "axios"
import React from "react"


export function forecastaction (data){
    return function(dispatch){
        dispatch({ type: "FORECAST_LOADING" });
        return axios.get(
           `https://api.openweathermap.org/data/2.5/forecast?q=${data}&units=metric&appid=f7060783e622bb0bb36d2e9b9bdb3d76`

        )
        .then(function(response){
            dispatch({
                type: "FORECAST_WEATHER",
                payload: response.data
            });
        })
        .catch(function(err){
            dispatch({
                type: "FORECAST_ERROR",
                payload: err.message || "Error fetching forecast data"
            });
        });
    }
};
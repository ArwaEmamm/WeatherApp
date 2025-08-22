const initialState = {
  weathers: [], 
  // array
  loading: false,
  error: null,
};

export default function weatherReducer(state = initialState, action) {
  switch (action.type) {
    case "WEATHER_LOADING":
      return { ...state, loading: true, error: null };

    case "CHANGEWEATHER":
      return {
        ...state,
        loading: false,
        // نضيف المدينة الجديدة بدل مانستبدل
        weathers: [...state.weathers, action.payload],
      };
      case "DELETE_WEATHER":
       return {
    ...state,
    weathers: state.weathers.filter((w) => w.id !== action.payload),
    };


    case "WEATHER_ERROR":
      return { ...state, error: action.payload, loading: false };

    default:
      return state;

  }
}

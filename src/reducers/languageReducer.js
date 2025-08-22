const initialState = {
  lang: "Arabic"
};

const languageReducer = (state = initialState, action) => {
  switch (action.type) {
    case "CHANGE_LANGUAGE":
      return {
        ...state,
        lang: state.lang === "Arabic" ? "English" : "Arabic"
      };
    default:
      return state;
  }
};

export default languageReducer;

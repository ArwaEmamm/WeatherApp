export const initialState ={
    theme:"light"
}

export default function weatherTheme (state = initialState,action){
    switch (action.type){
        case "CHANGE_THEME":
        return{
            ...state,
             theme: state.theme === "light" ? "dark" : "light",
        }
        default:
            return state;
    };

}
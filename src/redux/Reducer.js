// src/store/reducer.js
import {
  SET_CREDENTIALS,
  LOGOUT,
  CHANGESETTINGS,
  ROUTESAVAILABLE,
} from "./Action";
import {
  availableThemeStyles,
  availableThemeColorOptions,
} from "../components/allConsts";
// ------------------------
// INITIAL STATE
// ------------------------
const initialState = {
  user: null,
  token: localStorage.getItem("authToken") || null,
  // Generate default style options from availableThemeStyles
  defaultStylesOption: Object.keys(availableThemeStyles).reduce((acc, item) => {
    acc[item] = availableThemeStyles[item].options[0];
    return acc;
  }, {}),

  // Generate default color options from availableThemeColorOptions
  defaultThemeOptions: Object.keys(availableThemeColorOptions).reduce(
    (acc, item) => {
      acc[item] = availableThemeColorOptions[item][0];
      return acc;
    },
    {}
  ),
  routes: [],
};

// ------------------------
// REDUCER
// ------------------------
export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    // Save credentials and persist token
    case SET_CREDENTIALS:
      localStorage.setItem("authToken", action.payload.token);
      localStorage.setItem("userDetail", JSON.stringify(action.payload.user));
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
      };
    // Logout user and clear token
    case LOGOUT:
      localStorage.removeItem("authToken");
      return {
        ...state,
        user: null,
        token: null,
      };
    // Handle theme or style settings change
    case CHANGESETTINGS:
      if (action.payload.settingType === "Style") {
        return {
          ...state,
          defaultStylesOption: {
            ...state.defaultStylesOption,
            [action.payload.colorKey]: action.payload.colorValue,
          },
        };
      } else {
        return {
          ...state,
          defaultThemeOptions: {
            ...state.defaultThemeOptions,
            [action.payload.colorKey]: action.payload.colorValue,
          },
        };
      }
    case ROUTESAVAILABLE:
        return {
    ...state,
    routes: action.payload,
  };
    default:
      return state;
  }
};

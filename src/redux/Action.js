export const SET_CREDENTIALS = "SET_CREDENTIALS";
export const LOGOUT = "LOGOUT";
export const CHANGESETTINGS = "CHANGESETTINGS";
export const ROUTESAVAILABLE="ROUTESAVAILABLE"
export const setCredentials = (user, token) => ({
  type: SET_CREDENTIALS,
  payload: { user, token },
});
export const changeSettings = (settingType,colorKey, colorValue) => ({
  type: CHANGESETTINGS,
  payload: { settingType,colorKey, colorValue },
});
export const logout = () => ({
  type: LOGOUT,
});
export const updateRoute=(routes)=>({
  type:ROUTESAVAILABLE,
  payload:routes
})

// Тип действия
export const SET_USER_INFO = "SET_USER_INFO";

// Action creator
export const setUserInfo = (user) => ({
  type: SET_USER_INFO,
  payload: user,
});

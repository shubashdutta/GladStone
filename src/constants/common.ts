const PRODUCTION_ENV = "production";
const STAGING_ENV = "staging";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export const BASE_URL = ((env) => {
  switch (env) {
    case PRODUCTION_ENV:
      return API_URL;
    case STAGING_ENV:
      return API_URL;
    default:
      return API_URL || "http://13.200.149.212:3002/api";
  }
})(import.meta.env.VITE_ENV);

export const AUTH_COOKIE_CONFIG = {
  userAccessToken: "glad-pro-access-token",
  userRefreshToken: "glad-pro-refresh-token",
  loggedInCookie: "isLoggedInGladStone",
};

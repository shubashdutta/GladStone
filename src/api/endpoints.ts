export const Endpoints = {
  LOGIN: "/api/auth/login",
  REGISTER: "/api/auth/register",
  LOGOUT: "/api/auth/logout",
  FORGOT_PASSWORD: "/api/auth/forgot-password",
  RESET_PASSWORD: "/api/auth/reset-password",
  VERIFY_EMAIL: "/api/auth/verify-email",
  VERIFY_OTP: "/api/auth/verify-otp",
  PAYROLL: {
    GET: "/api/payroll/get-payroll",
    CREATE: "/api/payroll/create-payroll",
    UPDATE: "/api/payroll/update-payroll",
    DELETE: "/api/payroll/delete-payroll",
    STATS: "api/v1/payroll/stats",
  },
};

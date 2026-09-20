import { userServiceApiClient } from "@/api/axios";

const endpointConfig = {
  requestOtp:
    import.meta.env.VITE_FORGOT_PASSWORD_REQUEST_OTP_URL ||
    "/auth/forgot-password",
  resendOtp:
    import.meta.env.VITE_FORGOT_PASSWORD_RESEND_OTP_URL ||
    "/auth/resend-otp",
  verifyOtp:
    import.meta.env.VITE_FORGOT_PASSWORD_VERIFY_OTP_URL ||
    "/auth/verify-otp",
  resetPassword:
    import.meta.env.VITE_FORGOT_PASSWORD_RESET_URL ||
    "/auth/reset-password",
};

const getApiMessage = (error, fallbackMessage) => {
  const backendMessage =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message;

  return backendMessage || fallbackMessage;
};

export const sendForgotPasswordOtp = async (email) => {
  const response = await userServiceApiClient.post(endpointConfig.requestOtp, {
    email,
  });

  return response.data;
};

export const resendForgotPasswordOtp = async (email) => {
  const response = await userServiceApiClient.post(endpointConfig.resendOtp, {
    email,
  });

  return response.data;
};

export const verifyForgotPasswordOtp = async ({ email, otp }) => {
  const response = await userServiceApiClient.post(endpointConfig.verifyOtp, {
    email,
    otp,
  });

  return response.data;
};

export const resetForgotPassword = async ({
  email,
  otp,
  newPassword,
  confirmPassword,
  resetToken,
}) => {
  const payload = {
    email,
    otp,
    password: newPassword,
    newPassword,
    confirmPassword,
  };

  if (resetToken) {
    payload.resetToken = resetToken;
  }

  const response = await userServiceApiClient.post(
    endpointConfig.resetPassword,
    payload
  );

  return response.data;
};

export const getForgotPasswordErrorMessage = (error, fallbackMessage) =>
  getApiMessage(error, fallbackMessage);

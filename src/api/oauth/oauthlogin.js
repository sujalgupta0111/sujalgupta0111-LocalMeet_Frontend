import { userServiceApiClient } from "@/api/axios";

export const handleAuth = (providerName) => {
  const provider = providerName.toLowerCase();

  window.location.href =
    `${userServiceApiClient.defaults.baseURL}/oauth2/authorization/${provider}`;
};

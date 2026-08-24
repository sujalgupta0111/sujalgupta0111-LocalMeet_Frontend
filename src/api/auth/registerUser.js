import { userServiceApiClient } from "@/api/axios";

 const registerUser = async (userData) => {
  const response = await userServiceApiClient.post(
    "/auth/register",
    userData
  );

  console.log("Response from createUser:", response.data);
  return response.data;
};

export default registerUser;
import { userServiceApiClient } from "@/api/axios";


const mapData = (userData) => {
    console.log("User Data:", userData);

    const obj={
  firstName: userData.firstName,
  lastName: userData.lastName,

  credentials: {
    username: userData.username,
    email: userData.email,
    password: userData.password,
    phone:userData.phone ?? "",
  },

  address: {
    houseNo: userData.houseNo ?? "",
    street: userData.street ?? "",
    city: userData.city ?? "",
    state: userData.state ?? "",
    country: userData.country ?? "",
    pincode: userData.pincode ?? ""
  }
}

   
    console.log("Mapped Data:", obj);

    return obj;
};
const registerUser = async (userData) => {
  const response = await userServiceApiClient.post(
    "/auth/register",
    mapData(userData)
  );

  console.log("Response from createUser:", response.data);
  const authResponse = response?.data;
  if (authResponse?.token) {
    localStorage.setItem("token", authResponse.token);
  }
  return response.data;
};

export default registerUser;
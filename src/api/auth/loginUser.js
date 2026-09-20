const API_BASE_URL = "http://localhost:7070/users";

const loginUser = async (username, password) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      identifier: username,
      password: password,
    }),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(data?.message || "Login failed");
  }

  const token = data?.token ?? data?.data?.token;

  if (typeof token !== "string" || !token.trim()) {
    throw new Error("Login response did not contain a token");
  }

  localStorage.setItem("token", token);

  return data;
};

export default loginUser;
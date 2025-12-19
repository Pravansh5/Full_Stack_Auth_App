import axios from "axios";

export const signUp = async (form) => {
  try {
    const res = await axios.post("http://localhost:3000/auth/signup", form);
    console.log("Signup success:", res.data);
    return res.data; // return data to frontend
  } catch (error) {
    console.error("Signup error:", error.response?.data?.msg || error.message);
    throw error; // propagate error to frontend
  }
};

export const login = async (form) => {
  try {
    const res = await axios.post("http://localhost:3000/auth/login", form);
    console.log("Login success:", res.data);
    return res.data; // return data to frontend
  } catch (error) {
    console.error("Login error:", error.response?.data?.msg || error.message);
    throw error; // propagate error to frontend
  }
};

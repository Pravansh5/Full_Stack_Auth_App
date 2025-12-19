import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { signUp, login } from "./utils/axios";
const App = () => {
  // const [form,setForm]=useState();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");

  const [signupMessage, setSignupMessage] = useState("");
  const [loginMessage, setLoginMessage] = useState("");

  // useEffect(()=>{
  // })
  const handleSignupFormSubmission = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setSignupMessage("All fields are required!");
      return;
    }

    const form = { name, email, password, role };
    try {
      const res = await signUp(form);
      setSignupMessage(res.msg || "Signup successful!");
      setName("");
      setEmail("");
      setPassword("");
      setRole("Admin");
    } catch (err) {
      setSignupMessage(err.response?.data?.msg || "Signup failed!");
    }

    // Reset input fields
  };

  // Login handler
  const handleLoginFormSubmission = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setLoginMessage("All fields are required!");
      return;
    }

    const form = { email, password };
    try {
      const res = await login(form);
      setLoginMessage(res.msg || "Login successful!");
      setEmail("");
      setPassword("");
    } catch (err) {
      setLoginMessage(err.response?.data?.msg || "Login failed!");
    }

    // Reset input fields
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          gap: "40px",
        }}
      >
        <div style={{ width: "300px", padding: "10px" }}>
          <h3>SignUp</h3>
          <form>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Name"
            />
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
            />
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
            />
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
            </select>
            <button onClick={(e) => handleSignupFormSubmission(e)}>
              Signup
            </button>
          </form>
          <p>Signup response: {signupMessage}</p>
        </div>

        <div style={{ width: "300px", padding: "10px" }}>
          <h3>Login</h3>
          <form>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
            />
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
            />

            <button onClick={(e) => handleLoginFormSubmission(e)}>Login</button>
          </form>
          <p>Login Response : {loginMessage}</p>
        </div>
      </div>
    </>
  );
};

export default App;

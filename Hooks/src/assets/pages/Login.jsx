import { useState } from "react";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const loginDataPacket = { userName, password,

    };
    console.log("Login successful", loginDataPacket);
  };

  return (
    <>
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="userName"
        value={userName}
        placeholder="Enter your username"
        className="border"
        onChange={(e) => setUserName(e.target.value)}
      />

      <input
        type="password"
        name="password"
        value={password}
        placeholder="Your password"
        className="border"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" className="border py-2 px-5 bg-blue-400 hover:bg-blue-600">
        Login
      </button>
    </form>
    </>
    
  );
};

export default Login;
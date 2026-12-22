import { useState } from "react";

const Register = () => {
//   const [userName, setUserName] = useState("");
//   const [password, setPassword] = useState("");
//   const [password, setPassword] = useState{""};

    const [LoginData, setLoginData] = useState({
        userName: "",
        fullName: "",
        password: "",
        phone: "",
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    //const LoginDataPacket = {
    userName: userName,
fullName: fullName,
password :  password,}

    // const loginDataPacket = { userName, password,

    };
    console.log("Register successful", loginData);
  };

  const handleChane =  (e) => {
    const {name, value } = e.target;

    setLoginData()
  }

  return (
    <>
    <div>Register form</div>
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="userName"
        value={LoginData.userName}
        placeholder="Enter your username"
        className="border"
        onChange={handleChange}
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

export default Register;

//state with array

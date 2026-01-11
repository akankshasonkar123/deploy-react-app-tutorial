import React from "react";
import UserContext from "./userContext";

function Login() {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const { setUser } = React.useContext(UserContext);

  const handleLogin = () => {
    setUser({
      username: username,
      password: password,
    });
  };

  return (
    <div>
      <h1>Login Component</h1>

      <input
        type="text"
        name="username"
        id="username"
        value={username}
        placeholder="Enter Name"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        name="password"
        id="password"
        value={password}
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button id="login" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;

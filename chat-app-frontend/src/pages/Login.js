import React, { useState } from "react";
import { generateKeyPair } from "./crypto/e2ee";

function Login({ setUser }) {
  const [name, setName] = useState("");

  const handleLogin = () => {
    const keys = generateKeyPair();

    const user = {
      name,
      publicKey: keys.publicKey,
      privateKey: keys.secretKey,
    };

    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  };

  return (
    <div>
      <h2>Login Secure Chat</h2>

      <input
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleLogin}>Join</button>
    </div>
  );
}

export default Login;
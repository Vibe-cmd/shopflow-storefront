import { FormEvent, useState } from "react";

import { useAuth } from "../../hooks/useAuth";

function LoginForm() {
  const { performLogin } = useAuth();
  const [email, setEmail] = useState("user@example.com");
  const [password, setPassword] = useState("Password123");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await performLogin(email, password);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Login</h3>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      <button type="submit">Sign In</button>
    </form>
  );
}

export default LoginForm;

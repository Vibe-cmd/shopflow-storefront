import { FormEvent, useState } from "react";

import { useAuth } from "../../hooks/useAuth";

function RegisterForm() {
  const { performRegister } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await performRegister(email, password, fullName);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Register</h3>
      <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      <button type="submit">Create Account</button>
    </form>
  );
}

export default RegisterForm;

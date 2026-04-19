import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";

function ProfilePage() {
  return (
    <div>
      <h2>Profile</h2>
      <LoginForm />
      <RegisterForm />
    </div>
  );
}

export default ProfilePage;

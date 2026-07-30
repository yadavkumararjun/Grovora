import AuthHeader from "./components/AuthHeader";
import LoginForm from "./components/LoginForm";

function Login() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

      <div className="w-full max-w-md">

        <AuthHeader />

        <LoginForm />

      </div>

    </main>
  );
}

export default Login;
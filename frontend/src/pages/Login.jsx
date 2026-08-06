import { SignIn } from "@clerk/react";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <SignIn
        routing="path"
        path="/login"
        signUpUrl="/signup"
        signInUrl="/login"
        forceRedirectUrl="/review"
      />
    </div>
  );
};

export default Login;
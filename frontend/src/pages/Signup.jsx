import { SignUp } from "@clerk/react";

const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <SignUp
        routing="path"
        path="/signup"
        signInUrl="/login"
        forceRedirectUrl="/review"
      />
    </div>
  );
};

export default Signup;
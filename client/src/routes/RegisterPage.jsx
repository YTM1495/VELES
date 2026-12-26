import { SignUp } from "@clerk/clerk-react";

const RegisterPage = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100dvh-64px)] md:min-h-[calc(100dvh-80px)] py-8">
      <SignUp signInUrl="/login" fallbackRedirectUrl="/" />
    </div>
  );
};

export default RegisterPage;

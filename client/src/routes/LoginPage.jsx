import { SignIn } from "@clerk/clerk-react";

const LoginPage = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100dvh-64px)] md:min-h-[calc(100dvh-80px)] py-8">
      <SignIn signUpUrl="/register" fallbackRedirectUrl="/" />
    </div>
  );
};

export default LoginPage;

import Logo from "./Logo";

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-900 bg-[url('/images/bg-login.jpg')] bg-cover bg-center p-6">
      <div className="w-full max-w-sm rounded-xl bg-neutral-900/85 p-6 text-center text-white shadow-2xl">
        <Logo />
        <h1 className="mt-5 text-2xl font-bold">{title}</h1>
        <p className="mb-6 text-xs">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;

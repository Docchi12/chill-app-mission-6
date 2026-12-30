import { Link, useNavigate } from "react-router";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";
import Button from "../components/Button";

function LoginPage() {
  const navigate = useNavigate();
  return (
    <AuthLayout title="Masuk" subtitle="Selamat datang kembali!">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/home");
        }}
      >
        <InputField label="Username" placeholder="Masukkan username" />
        <InputField
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
        />

        <div className="flex justify-between text-xs">
          <p className="text-white/60">
            Belum punya akun?{" "}
            <Link to="/register" className="font-semibold text-white">
              Daftar
            </Link>
          </p>
          <a href="#">Lupa kata sandi?</a>
        </div>

        <div className="space-y-2 pt-2">
          <Button type="submit">Masuk</Button>
          <p className="text-xs text-white/50">Atau</p>
          <Button variant="outline">
            <img src="/images/google.png" alt="" className="h-4 w-4" />
            Masuk dengan Google
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;

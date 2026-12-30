import { Link } from "react-router";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";
import Button from "../components/Button";

function RegisterPage() {
  return (
    <AuthLayout title="Daftar" subtitle="Selamat datang!">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <InputField label="Username" placeholder="Masukkan username" />
        <InputField
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
        />
        <InputField
          label="Konfirmasi Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
        />

        <p className="text-left text-xs text-white/60">
          Sudah punya akun?{" "}
          <Link to="/" className="font-semibold text-white">
            Masuk
          </Link>
        </p>

        <div className="space-y-2 pt-2">
          <Button type="submit">Daftar</Button>
          <p className="text-xs text-white/50">Atau</p>
          <Button variant="outline">
            <img src="/images/google.png" alt="" className="h-4 w-4" />
            Daftar dengan Google
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}

export default RegisterPage;

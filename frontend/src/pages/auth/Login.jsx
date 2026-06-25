import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { Button, Input } from "../../components/common/UI";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      const redirectTo = location.state?.from || (user.role === "admin" ? "/admin/dashboard" : user.role === "owner" ? "/owner/dashboard" : "/");
      navigate(redirectTo);
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-card">
        <h1 className="mb-1 text-2xl font-bold text-gray-800">Welcome back</h1>
        <p className="mb-6 text-sm text-gray-500">Login to continue ordering</p>

        <form onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />
          <div className="mb-4 text-right">
            <Link to="/forgot-password" className="text-xs font-medium text-brand-500 hover:underline">
              Forgot password?
            </Link>
          </div>
          <Button type="submit" loading={loading} className="w-full">
            Login
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-brand-500 hover:underline">
            Sign up
          </Link>
        </p>

        <div className="mt-4 rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
          Demo: admin@zomato.com / admin123 · owner1@zomato.com / owner123 · user1@zomato.com / user123
        </div>
      </div>
    </div>
  );
};

export default Login;

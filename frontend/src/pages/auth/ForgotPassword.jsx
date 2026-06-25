import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { forgotPasswordApi } from "../../api/auth";
import { Button, Input } from "../../components/common/UI";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetUrl, setResetUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await forgotPasswordApi(email);
      toast.success("Reset link generated");
      setResetUrl(res.data.resetUrl); // demo only: no email service configured
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-card">
        <h1 className="mb-1 text-2xl font-bold text-gray-800">Forgot password</h1>
        <p className="mb-6 text-sm text-gray-500">We'll generate a reset link for you.</p>

        <form onSubmit={handleSubmit}>
          <Input label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit" loading={loading} className="w-full">
            Send Reset Link
          </Button>
        </form>

        {resetUrl && (
          <div className="mt-4 break-all rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
            Demo mode (no email service): <br />
            <Link to={resetUrl.replace(window.location.origin, "")} className="text-brand-500 underline">
              {resetUrl}
            </Link>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-gray-500">
          <Link to="/login" className="font-semibold text-brand-500 hover:underline">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;

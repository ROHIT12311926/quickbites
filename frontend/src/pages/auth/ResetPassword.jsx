import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { resetPasswordApi } from "../../api/auth";
import { useAuth } from "../../context/AuthContext";
import { Button, Input } from "../../components/common/UI";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { refetch } = useAuth();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPasswordApi(token, password);
      toast.success("Password reset successful");
      await refetch();
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-card">
        <h1 className="mb-1 text-2xl font-bold text-gray-800">Reset password</h1>
        <p className="mb-6 text-sm text-gray-500">Enter your new password below.</p>

        <form onSubmit={handleSubmit}>
          <Input
            label="New Password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" loading={loading} className="w-full">
            Reset Password
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;

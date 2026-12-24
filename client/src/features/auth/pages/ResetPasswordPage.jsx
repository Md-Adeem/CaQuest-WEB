import AuthLayout from "../components/AuthLayout";
import { Button } from "../../../shared/components/DesignSystem";
import { HiEye, HiEyeOff } from "react-icons/hi";
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../shared/utils/api";

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await api.put(`/auth/reset-password/${token}`, { password });
      setSuccess(true);
      toast.success(response.data.message);
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title={success ? "Password updated." : "Reset your password."}
      description={success ? "You can now sign in using your new password." : "Enter a new password with at least six characters."}>
      {success ? <Button onClick={() => navigate("/login")}>Go to sign in</Button> : (
        <>
          {error && <p className="cq-auth-error" role="alert">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-password">New password</label>
              <div className="cq-auth-password">
                <input id="reset-password" type={showPassword ? "text" : "password"} value={password}
                  onChange={(event) => setPassword(event.target.value)} className="input-field" autoComplete="new-password" required minLength={6} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide new password" : "Show new password"}>
                  {showPassword ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="reset-confirm">Confirm password</label>
              <div className="cq-auth-password">
                <input id="reset-confirm" type={showConfirm ? "text" : "password"} value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)} className="input-field" autoComplete="new-password" required minLength={6} />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} aria-label={showConfirm ? "Hide confirmation" : "Show confirmation"}>
                  {showConfirm ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>
              {confirmPassword && password !== confirmPassword && <p className="cq-auth-error mt-2">Passwords do not match</p>}
            </div>
            <Button type="submit" className="w-full" disabled={loading || password !== confirmPassword}>
              {loading ? "Updating…" : "Reset password"}
            </Button>
          </form>
        </>
      )}
      <Button to="/login" variant="secondary" className="mt-5">Back to sign in</Button>
    </AuthLayout>
  );
};

export default ResetPasswordPage;

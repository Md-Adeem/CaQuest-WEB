import AuthLayout from "../components/AuthLayout";
import { Button, FormInput } from "../../../shared/components/DesignSystem";
import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../../../shared/utils/api";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    if (!email.toLowerCase().endsWith("@gmail.com") && !email.toLowerCase().endsWith("@caquest.com")) {
      toast.error("Only @gmail.com addresses are allowed");
      return;
    }

    try {
      setLoading(true);
      const response = await api.post("/auth/forgot-password", { email });
      setSent(true);
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title={sent ? "Check your email." : "Forgot your password?"} description={sent ? "If a reset link was sent, it will arrive in your inbox." : "Enter your email address to request a password reset link."}>
      {sent ? (
        <div className="cq-auth-confirm" aria-live="polite">
          <p className="cq-muted break-words">{email}</p>
          <Button className="mt-4" variant="secondary" onClick={() => setSent(false)}>Try again</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput id="recovery-email" label="Email address" type="email" autoComplete="email" value={email}
            onChange={(event) => setEmail(event.target.value)} placeholder="you@gmail.com" required />
          <Button type="submit" disabled={loading} className="w-full">{loading ? "Sending…" : "Send reset link"}</Button>
        </form>
      )}
      <Button to="/login" variant="secondary" className="mt-5">Back to sign in</Button>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;

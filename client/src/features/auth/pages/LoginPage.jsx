import AuthLayout from "../components/AuthLayout";
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import LoginForm from "../components/LoginForm";
import toast from "react-hot-toast";
import { GoogleLogin } from '@react-oauth/google';

const LoginPage = () => {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = async (formData) => {
    try {
      setLoading(true);
      const user = await login(formData.email, formData.password);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === "admin" ? "/admin" : from, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      const user = await googleLogin(credentialResponse.credential);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === "admin" ? "/admin" : from, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Google login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back." description="Sign in to continue your CA preparation.">
      <div className="cq-auth-google">
        <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => toast.error("Google login Failed")}
          useOneTap theme="outline" size="large" shape="pill" />
      </div>
      <p className="cq-auth-divider">Or continue with email</p>
      <LoginForm onSubmit={handleLogin} loading={loading} />
    </AuthLayout>
  );
};

export default LoginPage;

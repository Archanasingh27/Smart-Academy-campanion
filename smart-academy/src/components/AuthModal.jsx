import React, { useState } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { showError, showSuccess } from "../utils/toast";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";

const AuthModal = ({ role: initialRole }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgot, setIsForgot] = useState(false);
  const [role, setRole] = useState(initialRole);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    fullName: "",
    id: "",
  });
  const [emailForReset, setEmailForReset] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (isLogin) {
      if (!form.email || !form.password) {
        showError("Please enter email and password.");
        setLoading(false);
        return;
      }

      try {
        let data;
        if (role === "student") {
          data = await authAPI.loginStudent(form.email, form.password);
        } else {
          data = await authAPI.loginFaculty(form.email, form.password);
        }

        // store token and user if returned
        if (data?.token) localStorage.setItem("token", data.token);
        if (data?.user) localStorage.setItem("user", JSON.stringify(data.user));
        setLoading(false);
        showSuccess("Login successful!");
        navigate(role === "student" ? "/student/dashboard" : "/faculty/dashboard");
      } catch (err) {
        setLoading(false);
        showError(err?.message || JSON.stringify(err));
      }
    } else {
      if (!form.email || !form.password || !form.fullName || !form.id) {
        showError("Please fill all fields.");
        setLoading(false);
        return;
      }
       try {
         if (role === "student") {
           await authAPI.registerStudent(form.email, form.password, form.fullName, form.id);
         } else {
           await authAPI.registerFaculty(form.email, form.password, form.fullName, form.id);
         }
         setLoading(false);
         showSuccess("Registration successful! Please check your email to verify your account.");
         setIsLogin(true);
       } catch (err) {
         setLoading(false);
         showError(err?.message || JSON.stringify(err));
       }
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!emailForReset) {
      showError("Please enter your email.");
      setLoading(false);
      return;
    }
    try {
      await authAPI.forgotPassword(emailForReset);
      setLoading(false);
      showSuccess("Password reset link sent! Check your email.");
      setIsForgot(false);
    } catch (err) {
      setLoading(false);
      showError(err?.message || JSON.stringify(err));
    }
  };

  return (
    <div>
      <div className="flex justify-center gap-2 mb-4">
        <Button
          variant={role === "student" ? "default" : "outline"}
          onClick={() => setRole("student")}
          size="sm"
        >
          Student
        </Button>
        <Button
          variant={role === "faculty" ? "default" : "outline"}
          onClick={() => setRole("faculty")}
          size="sm"
        >
          Faculty
        </Button>
      </div>

      {!isForgot ? (
        <form className="flex flex-col gap-4" onSubmit={handleAuth}>
          {!isLogin && (
            <>
              <Input
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                required
              />
              <Input
                name="id"
                placeholder={role === "student" ? "Student ID" : "Faculty ID"}
                value={form.id}
                onChange={handleChange}
                required
              />
            </>
          )}
          <Input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <Input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading
              ? isLogin
                ? "Logging in..."
                : "Registering..."
              : isLogin
              ? "Login"
              : "Register"}
          </Button>
        </form>
      ) : (
        <form className="flex flex-col gap-4" onSubmit={handleForgot}>
          <Input
            type="email"
            placeholder="Enter your email"
            value={emailForReset}
            onChange={(e) => setEmailForReset(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </Button>
        </form>
      )}

      <div className="mt-4 text-center text-sm">
        {!isForgot ? (
          <>
            {isLogin ? (
              <>
                New to SAC Portal?{" "}
                <button className="text-blue-600 hover:underline" onClick={() => setIsLogin(false)}>
                  Register
                </button>
                <br />
                <button className="text-blue-600 hover:underline mt-2" onClick={() => setIsForgot(true)}>
                  Forgot Password?
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button className="text-blue-600 hover:underline" onClick={() => setIsLogin(true)}>
                  Login
                </button>
              </>
            )}
          </>
        ) : (
          <button className="text-blue-600 hover:underline" onClick={() => setIsForgot(false)}>
            Back to Login
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
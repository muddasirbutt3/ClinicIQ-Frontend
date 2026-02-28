import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { resetPassword } from "../services/Api";

function ResetPassword() {
  const { token } = useParams();
  console.log(token);
  const [loading, setLoading] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const validate = () => {
    if (!password) {
      setError("Password is required");
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)
    ) {
      setError(
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character",
      );
    }
    if (confirmPassword) {
      setError("Confirm password is required");
    } else if (password !== confirmPassword) {
      setError("Passwords do not match");
    }
    return Object.keys(newErrors).length === 0;
  };
  async function handleResetPassword() {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await resetPassword({ password, token });
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  return <div>ResetPassword</div>;
}

export default ResetPassword;

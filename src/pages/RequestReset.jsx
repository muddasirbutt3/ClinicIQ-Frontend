import React, { useState } from "react";
import { requestReset } from "../services/Api";

function RequestReset() {
  const [email, setEmail] = useState();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  async function handleRequestReset() {
    e.preventDefault();
    if (!email) {
      setError("Email is required");
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Invalid email");
    }
    try {
      setLoading(true);
      const response = await requestReset({ email });
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  return <div>RequestReset</div>;
}

export default RequestReset;

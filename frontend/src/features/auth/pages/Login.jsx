import React from "react";
import { useState } from "react";
import ReusableForm from "../components/ReusableForm";
import { Link, useNavigate } from "react-router-dom";
import "../auth.scss";
import { useAuth } from "../hooks/useAuth";

function Login() {
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const fields = [
    {
      label: "email",
      name: "email",
      id: "email",
      type: "email",
      placeholder: "enter your eamil",
      required: true,
    },
    {
      label: "password",
      name: "password",
      id: "password",
      type: "password",
      placeholder: "enter your password",
      required: true,
    },
  ];

  async function Login(data) {
    try {
      const { email, password } = data;
      await handleLogin({ email, password });
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  }
  if (loading) {
    return <main>Loading...</main>;
  }
  return (
    <main className="container">
      <ReusableForm
        heading="Login"
        fields={fields}
        btnLabel="Login"
        onSubmit={Login}
      />
      <p>
        Aready has account?<Link to="/"> SignUp</Link>
      </p>
    </main>
  );
}

export default Login;

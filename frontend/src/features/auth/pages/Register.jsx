import React from "react";
import ReusableForm from "../components/ReusableForm";
import { Link, useNavigate } from "react-router-dom";
import "../auth.scss";
import { useAuth } from "../hooks/useAuth";

function Register() {
  const { loading, handleRegister } = useAuth();
  const navigate = useNavigate();
  const fields = [
    {
      label: "username",
      name: "username",
      id: "username",
      type: "text",
      placeholder: "enter your username",
      required: true,
    },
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

  async function RegisterUser(data) {
    console.log(data);
    try {
      const { username, email, password } = data;
      await handleRegister({ username, email, password });
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  }

  if (loading) {
    return <main>Loading...</main>;
  }
  return (
    <div>
      <main className="container">
        <ReusableForm
          heading="Register"
          fields={fields}
          btnLabel="Register"
          onSubmit={RegisterUser}
        />
        <p>
          Aready has account?<Link to="/login"> SignIn</Link>
        </p>
      </main>
    </div>
  );
}

export default Register;

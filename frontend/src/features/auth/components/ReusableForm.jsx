import React, { useState } from "react";
import "../auth.scss";

function ReusableForm({ heading, fields, btnLabel, onSubmit }) {
  const [userData, setUserData] = useState({});
  const [error, setError] = useState({});
  

  function handleChange(e) {
    const { name, value } = e.target;
    setUserData((pre) => ({
      ...pre,
      [name]: value,
    }));
  }

  function validate() {
    const newError = {};
    for (let field of fields) {
      if (!userData[field.name] || userData[field.name] === "") {
        newError[field.name] = `${field.name} is required`;
      }
    }
    setError(newError);
    return Object.keys(newError).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (validate()) {
      onSubmit(userData);
    }
  }

  return (
    <section>
      <h2 className="heading">{heading}</h2>
      <form className="form" onSubmit={handleSubmit} action="">
        {fields.map((field, i) => (
          <div className="input-group" key={i}>
            <label className="input-label" htmlFor={field.id}>
              {field.label}
            </label>
            <input
              className="input"
              type={field.type}
              name={field.name}
              value={userData[field.name] || ""}
              onChange={handleChange}
              placeholder={field.placeholder}
            />
            {error[field.name] && <p className="error">{error[field.name]}</p>}
          </div>
        ))}
        <button className="btn btn-primary" type="submit">
          {btnLabel}
        </button>
      </form>
    </section>
  );
}

export default ReusableForm;

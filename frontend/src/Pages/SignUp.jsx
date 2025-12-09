import React, { useState } from 'react';
import "./Signup.css";
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
function SignUp() {



  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("SignUp Successful!");
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
        <h2>Create Account</h2>

        <div className="input-group">
          <label>Full Name</label>
          <input type="text"

            {...register("name", {
              required: "FullName is Required"
            })}
            placeholder="Enter your name" />
        </div>
        {errors.name && <span className="error" style={{ color: "red" }}>{errors.name.message}</span>}

        <div className="input-group">
          <label>Email</label>
          <input type="email"
            {...register("email", {
              required: "email is Required",
              pattern: {
                value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                message: "Invalid email address"
              }
            })}

            placeholder="Enter your email" />
        </div>
        {errors.email && <span className="error" style={{ color: "red" }}>{errors.email.message}</span>}

        <div className="input-group">
          <label>Password</label>
          <input type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters"
              },
              maxLength: {
                value: 12,
                message: "Password cannot exceed 12 characters"
              }
            })}
            placeholder="Create a password" />
        </div>
        {errors.password && <span className="error" style={{ color: "red" }}>{errors.password.message}</span>}
        <div className="input-group">
          <label>Gender</label>
          <select
            {...register("gender", { required: "Please select your gender" })}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        {errors.gender && <span className="error" style={{ color: "red" }}>{errors.gender.message}</span>}
        <Link to='/login' style={{ color: "white" }}>  already Have an Account ? login now</Link>

        <button className="signup-btn" type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignUp;

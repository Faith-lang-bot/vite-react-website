import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from "./SignupForm.module.css";

function SignupForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    repeatPassword: ""
  });

  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function onSubmit(event) {
    event.preventDefault();

    // 1. Check for empty fields
    if (!formData.firstName.trim() || !formData.email.trim() || !formData.password.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    // 2. Email Format Validation (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address (e.g., name@example.com)");
      return;
    }

    // 3. Password Match Validation
    if (formData.password !== formData.repeatPassword) {
      alert("Passwords do not match!");
      return;
    }

    // 4. Save to localStorage
    localStorage.setItem("user", JSON.stringify({
      email: formData.email.toLowerCase().trim(), // Normalize email
      password: formData.password,
      firstName: formData.firstName
    }));

    alert("Account created successfully!");
    navigate("/login"); 
  }

  return (
    <section className={styles.loginContainer}>
      <div className={styles.loginContent}>
        <h2>CREATE AN ACCOUNT</h2>
        <form onSubmit={onSubmit} className={styles.formContent}>

          <label>First Name:</label>
          <input
            type='text'
            name='firstName'
            placeholder='Enter your first name'
            value={formData.firstName}
            onChange={handleChange}
            required 
          />

          <label>Last Name:</label>
          <input
            type='text'
            name='lastName'
            placeholder='Enter your last name'
            value={formData.lastName}
            onChange={handleChange}
            required
          />

          <label>Email Address:</label>
          <input
            type='email'
            name='email'
            placeholder='Enter your email address'
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password:</label>
          <input
            type='password'
            name='password'
            placeholder='Set password'
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label>Repeat Password:</label>
          <input
            type='password'
            name='repeatPassword'
            placeholder='Repeat password'
            value={formData.repeatPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">SignUp</button>
        </form>
      </div>
    </section>
  );
}

export default SignupForm;
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Added Link
import styles from "./LoginForm.module.css";

function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const onSubmit = (event) => {
    event.preventDefault();

    // Retrieve the user from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No account found. Please signup first!");
      navigate("/signup"); // Better UX: take them to signup
      return;
    }

    // Use .trim() to avoid issues with accidental whitespace
    const isEmailMatch = formData.email.trim() === storedUser.email;
    const isPasswordMatch = formData.password === storedUser.password;

    if (isEmailMatch && isPasswordMatch) {
      alert("Login Successful");
      navigate("/home");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <section className={styles.loginContainer}>
      <div className={styles.loginContent}>
        <h2>LOGIN</h2>
        <form onSubmit={onSubmit} className={styles.formContent}>
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className={styles.loginBtn}>Login</button>
        </form>

        <p className={styles.signupLink}>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginForm;
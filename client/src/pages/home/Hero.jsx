import { useState } from "react";
import "./hero.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { apiUrl } from '../../Utils/Config.js';

const Hero = () => {
  const [error, setError] = useState(null); // Error state
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      phoneNumber: "",
      role: "",
      password: "",
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      phoneNumber: Yup.string()
      .min(10, "Phonenumber must be at least 8 characters")
        .max(16, "Phone number cannot exceed 16 characters")
        .required("Phone number is required"),
      role: Yup.string().required("Role is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .max(16, "Password cannot exceed 16 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await fetch(`${apiUrl}/api/users/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (data && data.success) {
          console.log("Navigation to /aboutus triggered");
          setError(null);
          navigate("/aboutus");
          alert("Registered successfully");
        } else {
          setError(data.message || "Registration failed");
        }
      } catch (error) {
        console.error("Error during registration:", error);
        setError("An unexpected error occurred. Please try again.");
      }
    },
  });

  return (
    <div className="hero-content">
      <div className="hero-content1">
        <h2 className="titlr">Make your House Clean As Mine</h2>
        <div className="sign-up-form">
          <h2>Create an account to view more</h2>
          {error && <div className="error-message">{error}</div>} {/* Display error at the top */}
          <form onSubmit={formik.handleSubmit} noValidate>
            <div>
              <label htmlFor="username">Full Name</label>
              <input
                id="username"
                name="username"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.username}
              />
              {formik.touched.username && formik.errors.username && (
                <div>{formik.errors.username}</div>
              )}
            </div>

            <div>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
              />
              {formik.touched.email && formik.errors.email && <div>{formik.errors.email}</div>}
            </div>

            <div>
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.phoneNumber}
              />
              {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                <div>{formik.errors.phoneNumber}</div>
              )}
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
              />
              {formik.touched.password && formik.errors.password && (
                <div>{formik.errors.password}</div>
              )}
            </div>

            <div>
              <label htmlFor="role">Role</label>
              <select
                id="role"
                name="role"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.role}
              >
                <option value="">Select Role</option>
                <option value="customer">Customer</option>
                <option value="serviceProvider">Service Provider</option>
              </select>
              {formik.touched.role && formik.errors.role && <div>{formik.errors.role}</div>}
            </div>

            <button type="submit">Sign Up</button>
            <p>
              Already have an account? <a href="/aboutus">Login</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Hero;

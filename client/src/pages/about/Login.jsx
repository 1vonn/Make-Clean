import { useState } from "react";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate, NavLink } from "react-router-dom"; // Use NavLink for SPA behavior
import { apiUrl } from '../../Utils/Config.js';
import useAuthStore from "../Zustand/authStore.js"; // Import Zustand store
import './login.css';

const LoginForm = () => {
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth); // Zustand store

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      password: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('Password is required'),
    }),
    onSubmit: async (values) => {
      try {
        const response = await fetch(`${apiUrl}/api/users/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        const data = await response.json(); // Parse JSON response

        if (!response.ok) {
          throw new Error(data.message || `Login failed!`);
        }

        if (data.success && data.user) { // Ensure `user` exists before accessing role
          setError(null);
          setAuth({ 
            token: data.token, 
            role: data.user.role,
            userId: data.user.id // ✅ Corrected placement
          });

          // Role-based redirection
          const routes = {
            admin: "/admin",
            customer: "/services",
            serviceProvider: "/serviceprovider"
          };
          navigate(routes[data.user.role] || "/");

          alert("Logged in successfully");
        } else {
          setError(data.message || "Invalid login credentials.");
        }
      } catch (error) {
        console.error("Error during login:", error);
        setError(error.message || "An unexpected error occurred. Please try again.");
      }
    },
  });

  return (
    <div className='login'>
      <div className="login-container">
        <h2>Login To Explore More</h2>
        <form onSubmit={formik.handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="error">{formik.errors.email}</div>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="error">{formik.errors.password}</div>
            )}
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" className="button-login">Login</button>
          <p>
            Do not have an account? <NavLink to="/">Sign up</NavLink>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
 
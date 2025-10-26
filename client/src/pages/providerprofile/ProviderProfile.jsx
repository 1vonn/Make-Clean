import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import useAuthStore from "../Zustand/authStore.js"; // Import Zustand store
import { apiUrl } from "../../Utils/Config.js"; // Base API URL
// import "./custommer.css";
const ProviderProfile = () => {
  const { userId } = useAuthStore(); // Get userId from Zustand
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`${apiUrl}/api/users/users/${userId}`);
        const data = await response.json();
        
        if (!response.ok) throw new Error(data.message || "Failed to fetch user");
        
        formik.setValues({
          username: data.data.username || "",
          email: data.data.email || "",
          phoneNumber: data.data.phoneNumber || ""
        });

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    if (userId) fetchUser();
  }, [userId]);

  // Formik for form handling
  const formik = useFormik({
    initialValues: { username: "", email: "", phoneNumber: "" },
    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phoneNumber: Yup.string().matches(/^\d{10}$/, "Enter a valid phone number"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await fetch(`${apiUrl}/api/users/users/${userId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Update failed");

        alert("Profile updated successfully!");
      } catch (err) {
        setError(err.message);
      }
    },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="profile-form">
      <h2>Update Profile</h2>
      <form onSubmit={formik.handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          name="username"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.username}
        />
        {formik.touched.username && formik.errors.username && <p className="error">{formik.errors.username}</p>}

        <label>Email</label>
        <input
          type="email"
          name="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.touched.email && formik.errors.email && <p className="error">{formik.errors.email}</p>}

        <label>Phone Number</label>
        <input
          type="text"
          name="phoneNumber"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.phoneNumber}
        />
        {formik.touched.phoneNumber && formik.errors.phoneNumber && <p className="error">{formik.errors.phoneNumber}</p>}

        <button type="submit" className="update-btn">Update Profile</button>
      </form>
    </div>
  );
};

export default ProviderProfile;

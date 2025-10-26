import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import "./serviceprovider.css";
import { apiUrl } from "../../Utils/Config.js";
import { useNavigate, Link } from "react-router-dom";

const CreateServiceForm = () => {
  const [file, setFile] = useState(null);
  const [serviceId, setServiceId] = useState(null);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      service: "",
      availability: "",
      price: "",
      location: "",
      experience: "",
      phone: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      service: Yup.string()
        .oneOf(["House Cleaning", "Dishwashing"], "Invalid service type")
        .required("Service is required"),
      availability: Yup.string()
        .oneOf(["Monday_Friday", "Saturday_Monday"], "Invalid availability")
        .required("Availability is required"),
      price: Yup.number()
        .typeError("Price must be a number")
        .positive("Price must be greater than 0")
        .required("Price is required"),
      location: Yup.string()
        .oneOf(["Nairobi", "Muranga", "Thika"], "Invalid location")
        .required("Location is required"),
      experience: Yup.string().required("Experience is required"),
      phone: Yup.string()
        .matches(/^\d{10}$/, "Phone number must be 10 digits")
        .required("Phone number is required"),
    }),
    onSubmit: async (values) => {
      if (!file) {
        alert("Please upload a service image");
        return;
      }

      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => formData.append(key, value));
      formData.append("serviceImage", file);

      try {
        const response = await fetch(`${apiUrl}/api/providers/create-service`, {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        if (response.ok) {
          setServiceId(data.data.id);
          alert(`Service created successfully! Your Service ID is: ${data.data.id}. Wait for approval.`);
          navigate("/serviceprovider"); 
        } else {
          alert(data.error);
        }
      } catch (error) {
        console.error("Error:", error);
        alert("Failed to create service. Please try again.");
      }
    },
  });

  return (
    <div className="serviceForm">
      <div className="profile-links">
        <Link to="/my-profile">My Profile</Link> 
         <Link to="/service-status">Service Status</Link>
      </div>
      <form onSubmit={formik.handleSubmit} encType="multipart/form-data" className="service-form">
        <div>
          <label>Name</label>
          <input type="text" name="name" {...formik.getFieldProps("name")} />
          {formik.touched.name && formik.errors.name && <p>{formik.errors.name}</p>}
        </div>

        <div>
          <label>Service</label>
          <select name="service" {...formik.getFieldProps("service")}>
            <option value="">Select Service</option>
            <option value="House Cleaning">House Cleaning</option>
            <option value="Dishwashing">Dishwashing</option>
          </select>
          {formik.touched.service && formik.errors.service && <p>{formik.errors.service}</p>}
        </div>

        <div>
          <label>Availability</label>
          <select name="availability" {...formik.getFieldProps("availability")}>
            <option value="">Select Availability</option>
            <option value="Monday_Friday">Monday - Friday</option>
            <option value="Saturday_Monday">Saturday - Monday</option>
          </select>
          {formik.touched.availability && formik.errors.availability && <p>{formik.errors.availability}</p>}
        </div>

        <div>
          <label>Price</label>
          <input type="number" name="price" {...formik.getFieldProps("price")} />
          {formik.touched.price && formik.errors.price && <p>{formik.errors.price}</p>}
        </div>

        <div>
          <label>Location</label>
          <select name="location" {...formik.getFieldProps("location")}>
            <option value="">Select Location</option>
            <option value="Nairobi">Nairobi</option>
            <option value="Muranga">Muranga</option>
            <option value="Thika">Thika</option>
          </select>
          {formik.touched.location && formik.errors.location && <p>{formik.errors.location}</p>}
        </div>

        <div>
          <label>Experience</label>
          <textarea name="experience" {...formik.getFieldProps("experience")}></textarea>
          {formik.touched.experience && formik.errors.experience && <p>{formik.errors.experience}</p>}
        </div>

        <div>
          <label>Phone</label>
          <input type="text" name="phone" {...formik.getFieldProps("phone")} />
          {formik.touched.phone && formik.errors.phone && <p>{formik.errors.phone}</p>}
        </div>

        <div>
          <label>Service Image</label>
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
        </div>

        <button type="submit">Create Service</button>
      </form>
      {serviceId && <p>Your Service ID: {serviceId}</p>}
    </div>
  );
};

export default CreateServiceForm;

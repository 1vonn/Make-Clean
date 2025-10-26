import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./book.css";

const BookNow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const service = location.state?.service || {}; // Get service data

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const bookingData = {
      name: formData.name,
      contact: formData.contact,
      serviceName: service.service,
      serviceProvider: service.name,
      location: service.location,
      price: service.price
    };

    try {
      const response = await fetch("http://localhost:5006/api/orders/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Booking successful! Your Order ID is: ${data.data?.id || "Not received"}`);
        navigate(`/rateservice/${service.id}`); // Redirect to rating page
      } else {
        alert(`Booking failed: ${data.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Book Now</h2>
      <form onSubmit={handleSubmit} className="booking-form">
        {/* User Inputs */}
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="input"
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Your Contact"
          value={formData.contact}
          onChange={handleChange}
          className="input"
          required
        />

        {/* Pre-filled Fields */}
        <input type="text" value={service.name} disabled className="input" />
        <input type="text" value={service.service} disabled className="input" />
        <input type="text" value={service.location} disabled className="input" />
        <input type="text" value={`KES ${service.price}`} disabled className="input" />

        <button type="submit" className="book-btn">Confirm Booking</button>
      </form>
    </div>
  );
};

export default BookNow;

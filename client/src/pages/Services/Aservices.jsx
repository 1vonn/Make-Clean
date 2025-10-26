import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiUrl } from '../../Utils/Config.js';
import "./Aservice.css";

const ApprovedService = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(""); // Service type filter
  const [selectedLocation, setSelectedLocation] = useState(""); // Location filter
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${apiUrl}/api/providers/approved`)
      .then((response) => response.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          const approvedServices = data.data.filter((service) => service.status === "approved");
          if (approvedServices.length > 0) {
            setServices(approvedServices);
          } else {
            setError("No approved services found.");
          }
        } else {
          setError("No services available.");
        }
      })
      .catch(() => setError("Failed to fetch services"))
      .finally(() => setLoading(false));
  }, []);

  // Filter services based on selected category and location
  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory ? service.service.toLowerCase() === selectedCategory.toLowerCase() : true;
    const matchesLocation = selectedLocation ? service.location.toLowerCase() === selectedLocation.toLowerCase() : true;
    return matchesCategory && matchesLocation;
  });

  if (loading) return <p>Loading services...</p>;
  if (error) return <p>{error}</p>;
  if (services.length === 0) return <p>No services found.</p>;

  return (
    <div className="p-4">
      {/* Filter Buttons for Service Type */}
      <div className="mb-4 flex gap-4">
        <button 
          className={`filter-btn ${selectedCategory === "house cleaning" ? "active" : ""}`} 
          onClick={() => setSelectedCategory("house cleaning")}
        >
          House Cleaning
        </button>
        <button 
          className={`filter-btn ${selectedCategory === "dishwashing" ? "active" : ""}`} 
          onClick={() => setSelectedCategory("dishwashing")}
        >
          Dishwashing
        </button>
        <button 
          className="filter-btn" 
          onClick={() => setSelectedCategory("")}
        >
          Show All
        </button>
      </div>

      {/* Filter Buttons for Location */}
      <div className="mb-4 flex gap-4">
        <button 
          className={`filter-btn ${selectedLocation === "nairobi" ? "active" : ""}`} 
          onClick={() => setSelectedLocation("nairobi")}
        >
          Nairobi
        </button>
        <button 
          className={`filter-btn ${selectedLocation === "muranga" ? "active" : ""}`} 
          onClick={() => setSelectedLocation("muranga")}
        >
          Murang'a
        </button>
        <button 
          className={`filter-btn ${selectedLocation === "thika" ? "active" : ""}`} 
          onClick={() => setSelectedLocation("thika")}
        >
          Thika
        </button>
        <button 
          className="filter-btn" 
          onClick={() => setSelectedLocation("")}
        >
          Show All
        </button>
      </div>

      {/* Display Filtered Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredServices.map((service) => (
          <div key={service.id} className="border p-4 rounded-lg shadow-lg">
            <img
              src={`${apiUrl}${service.serviceImage}`}
              alt={service.service}
              className="w-full h-40 object-cover rounded-md"
            />
            <p className="provider">Service Provider: <strong>{service.name}</strong></p>
            <p className="service-type">Service: {service.service}</p>
            <p className="location">Location: {service.location}</p>
            <p className="availability">Availability: {service.availability}</p>
            <p className="ex">Experience: {service.experience}</p>
            <p className="price">Price: KES {service.price}</p>
            <p className="phone">Phone: {service.phone}</p>
            
            <button
              className="book-now-btn"
              onClick={() => navigate(`/booknow`, { state: { service } })}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApprovedService;

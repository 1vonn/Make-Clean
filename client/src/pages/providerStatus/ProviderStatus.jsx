import { useState } from "react";
import { apiUrl } from "../../Utils/Config.js";
import "./providerStatus.css";

const ProviderStatus = () => {
  const [serviceId, setServiceId] = useState("");
  const [serviceData, setServiceData] = useState(null);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [updatedData, setUpdatedData] = useState({});

  const checkStatus = async () => {
    setError(null);
    setServiceData(null);
    setIsEditing(false);

    if (!serviceId) {
      setError("Please enter a valid Service ID.");
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/api/providers/${serviceId}`);
      const data = await response.json();

      if (response.ok) {
        setServiceData(data.data);
        setUpdatedData(data.data);
      } else {
        setError(data.message || "Failed to fetch service status.");
      }
    } catch (error) {
      console.error("Error fetching service status:", error);
      setError("An error occurred. Please try again later.");
    }
  };

  const handleInputChange = (e) => {
    setUpdatedData({ ...updatedData, [e.target.name]: e.target.value });
  };

  const updateDetails = async () => {
    try {
      const response = await fetch(`${apiUrl}/api/providers/${serviceId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });
      const data = await response.json();

      if (response.ok) {
        setServiceData(data.data);
        setIsEditing(false);
      } else {
        setError(data.message || "Failed to update service details.");
      }
    } catch (error) {
      console.error("Error updating service details:", error);
      setError("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="service-status-container">
      <h2>Check & Update Service Status</h2>
      <input
        type="text"
        placeholder="Enter Service ID"
        value={serviceId}
        onChange={(e) => setServiceId(e.target.value)}
      />
      <button onClick={checkStatus}>Check Status</button>

      {error && <p className="error-message">{error}</p>}

      {serviceData && (
        <div className="service-details">
          <h3>Service Details</h3>
          {isEditing ? (
            <>
              <input
                type="text"
                name="name"
                value={updatedData.name || ""}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="phone"
                value={updatedData.phone || ""}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="experience"
                value={updatedData.experience || ""}
                onChange={handleInputChange}
              />
              <input
                type="number"
                name="price"
                value={updatedData.price || ""}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="availability"
                value={updatedData.availability || ""}
                onChange={handleInputChange}
              />
              <button onClick={updateDetails}>Save Changes</button>
              <button onClick={() => setIsEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
              <p><strong>Name:</strong> {serviceData.name}</p>
              <p><strong>Contact:</strong> {serviceData.phone}</p>
              <p><strong>Experience:</strong> {serviceData.experience}</p>
              <p><strong>Price:</strong> {serviceData.price}</p>
              <p><strong>Service Type:</strong> {serviceData.service}</p>
              <p><strong>Availability:</strong> {serviceData.availability}</p>
              <p><strong>Status:</strong> {serviceData.status}</p>
              <button onClick={() => setIsEditing(true)}>Edit</button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ProviderStatus;
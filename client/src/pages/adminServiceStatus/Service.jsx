import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./service.css";

const apiUrl = "http://localhost:5006/api/providers"; // Adjust if needed

const ServiceList = () => {
  const [services, setServices] = useState([]);

  // Fetch all services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${apiUrl}/`);
        const data = await response.json();
        if (data.success) {
          setServices(data.data);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices();
  }, []);

  // Function to approve a service
  const approveService = async (serviceId) => {
    try {
      const response = await fetch(`${apiUrl}/approve/${serviceId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();
      if (data.success) {
        alert("Service approved successfully!");
        setServices((prevServices) =>
          prevServices.map((service) =>
            service.id === serviceId ? { ...service, status: "approved" } : service
          )
        );
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Error approving service:", error);
      alert("An error occurred while approving the service.");
    }
  };

  // Function to reject a service
  const rejectService = async (serviceId) => {
    try {
      const response = await fetch(`${apiUrl}/reject/${serviceId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();
      if (data.success) {
        alert("Service rejected successfully!");
        setServices((prevServices) =>
          prevServices.map((service) =>
            service.id === serviceId ? { ...service, status: "rejected" } : service
          )
        );
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Error rejecting service:", error);
      alert("An error occurred while rejecting the service.");
    }
  };

  return (
    <div className="admin-provider">
      <div className="admin-links">
        <ul>
          <li className="header-nav-item">
            <Link to="/approvedserviceproviders">Approved Service Providers</Link>
          </li>
          <li className="header-nav-item">
            <Link to="/rejectedserviceproviders">Rejected Service Providers</Link>
          </li>
        </ul>
      </div>
      <h2>Service Providers</h2>
      {services.length === 0 ? (
        <p>No services available.</p>
      ) : (
        <table border="1" className="servicetable">
          <thead>
            <tr>
              <th>Name</th>
              <th>Service</th>
              <th>Location</th>
              <th>Phone</th>
              <th>Experience</th>
              {/* <th>Availability</th> */}
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id}>
                <td>{service.name}</td>
                <td>{service.service}</td>
                <td>{service.location}</td>
                <td>{service.phone}</td>
                <td>{service.experience} years</td>
                {/* <td>{service.availability ? "Available" : "Not Available"}</td> */}
                <td>KES {service.price}</td>
                <td><strong>{service.status}</strong></td>
                <td>
                  {service.status !== "approved" && (
                    <button onClick={() => approveService(service.id)}>Approve</button>
                  )}
                  {service.status !== "rejected" && (
                    <button onClick={() => rejectService(service.id)}>Reject</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ServiceList;

import { useEffect, useState } from "react";
import { apiUrl } from '../../Utils/Config.js'; // Ensure this is correctly set
import "./approved.css";

const ApprovedService = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${apiUrl}/api/providers/approved`)
      .then((response) => response.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          setServices(data.data);
        } else {
          setError("No approved service providers found.");
        }
      })
      .catch(() => setError("Failed to fetch approved services"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading services...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="approved-services-container">
      <h2>Approved Service Providers</h2>
      <table className="service-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Service</th>
            <th>Location</th>
            <th>Experience</th>
            <th>Price</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service.id}>
              <td>{service.name}</td>
              <td>{service.service}</td>
              <td>{service.location}</td>
              <td>{service.experience} years</td>
              <td>KES {service.price}</td>
              <td>{service.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApprovedService;

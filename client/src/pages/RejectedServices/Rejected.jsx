import { useEffect, useState } from "react";
import { apiUrl } from "../../Utils/Config.js"; // Ensure you have the correct API URL
import "./rejected.css"

const RejectedServices = () => {
  const [rejectedServices, setRejectedServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${apiUrl}/api/providers/rejected`)
      .then((response) => response.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          setRejectedServices(data.data);
        } else {
          setError("No rejected services found.");
        }
      })
      .catch(() => setError("Failed to fetch rejected services"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading rejected services...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="rejected-container">
      <h2>Rejected Service Providers</h2>
      <table className="rejected-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Service</th>
            <th>Location</th>
            <th>Experience</th>
            <th>Price</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rejectedServices.map((service) => (
            <tr key={service.id}>
              <td>{service.name}</td>
              <td>{service.service}</td>
              <td>{service.location}</td>
              <td>{service.experience} years</td>
              <td>KES {service.price}</td>
              <td>{service.phone}</td>
              <td className="rejected-status">{service.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RejectedServices;

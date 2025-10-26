import { useEffect, useState } from "react";
import "./rated.css";

const RatedServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRatedServices = async () => {
      try {
        const response = await fetch("http://localhost:5006/api/ratings"); // ✅ Corrected API endpoint
        const data = await response.json();

        if (data.success) {
          setServices(data.data);
        } else {
          setError("No rated services found.");
        }
      } catch (err) {
        setError("Error fetching services.");
      } finally {
        setLoading(false);
      }
    };

    fetchRatedServices();
  }, []);

  return (
    <div className="services-container">
      <h2>Top Rated Services</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <div className="services-grid">
        {services.length > 0 ? (
          services.map((service) => (
            <div key={service.id} className="service-card">
              <h3>{service.serviceName}</h3>
              <p><strong>Provider:</strong> {service.serviceProvider}</p>
              <p><strong>Location:</strong> {service.location}</p>
              <p><strong>Price:</strong> KES {service.price}</p>

              <div className="ratings">
                <strong>Average Rating:</strong>{" "}
                <span>
                  {service.ratings && service.ratings.length > 0
                    ? (
                        service.ratings.reduce((acc, r) => acc + r.rating, 0) /
                        service.ratings.length
                      ).toFixed(1)
                    : "No ratings yet"}{" "}
                  ⭐
                </span>
              </div>
            </div>
          ))
        ) : (
          <p>No rated services available.</p>
        )}
      </div>
    </div>
  );
};

export default RatedServices;

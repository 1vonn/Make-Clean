import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./rating.css";

const RateService = () => {
  const { serviceId } = useParams(); 
  const navigate = useNavigate();

  const [serviceDetails, setServiceDetails] = useState(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  // Fetch Service Details (Provider Name & Service Type)
  useEffect(() => {
    const fetchServiceDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5006/api/providers/${serviceId}`); // ✅ Correct API URL
        const data = await response.json();

        if (data.success) {
          setServiceDetails(data.data); // ✅ Correct data access
        } else {
          console.error("Failed to fetch service details");
        }
      } catch (error) {
        console.error("Error fetching service details:", error);
      }
    };

    fetchServiceDetails();
  }, [serviceId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating < 1 || rating > 5) {
      alert("Please select a rating between 1 and 5 stars.");
      return;
    }

    const response = await fetch("http://localhost:5006/api/ratings/rate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ serviceId, rating, comment }),
    });

    const data = await response.json();
    if (data.success) {
      alert("Thank you for your rating!");
      navigate("/services"); 
    } else {
      alert("Failed to submit rating.");
    }
  };

  return (
    <div className="rating-form">
      <h2>Rate This Service</h2>

      {/* Show Loading State */}
      {!serviceDetails ? (
        <p>Loading service details...</p>
      ) : (
        <>
          <p><strong>Service:</strong> {serviceDetails.service}</p>
          <p><strong>Provider:</strong> {serviceDetails.name}</p>

          <form onSubmit={handleSubmit}>
            {/* Star Rating */}
            <div className="stars">
              {[...Array(5)].map((_, index) => {
                const starValue = index + 1;
                return (
                  <span
                    key={index}
                    className={`star ${starValue <= (hover || rating) ? "active" : ""}`}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHover(starValue)}
                    onMouseLeave={() => setHover(rating)}
                  >
                    ★
                  </span>
                );
              })}
            </div>

            <textarea 
              value={comment} 
              onChange={(e) => setComment(e.target.value)} 
              placeholder="Leave a comment (optional)" 
              className="input"
            ></textarea>

            <button type="submit" className="book-btn">Submit Rating</button>
          </form>
        </>
      )}
    </div>
  );
};

export default RateService;

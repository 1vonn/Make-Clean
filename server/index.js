// import multer from "multer";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import userRoutes from "./routes/user.route.js";
import providerRoute from "./routes/service.route.js";
import bookingRoute from "./routes/booking.route.js";
import ratingRoute from "./routes/rating.route.js";

dotenv.config();
const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static uploads
app.use("/uploads", express.static("uploads"));

// Use routes
app.use("/api/users", userRoutes);
app.use("/api/providers", providerRoute);
app.use("/api/orders", bookingRoute);
app.use("/api/ratings",ratingRoute);

const PORT = process.env.PORT || 5006;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

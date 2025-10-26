// import multer from "multer";
// import path from "path";

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // Ensure you have an 'uploads' folder in your project
//   },
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });

// const upload = multer({ storage });

// export default upload;
export const createProvider = async (req, res) => {
  try {
    console.log("Received data:", req.body); // Log incoming request data

    const {
      name,
      phoneNumber,
      serviceType,
      location,
      profilePic,
      servicePic,
      price,
      availability,
      experience,
    } = req.body;

    // Check for missing required fields
    if (!name || !phoneNumber || !serviceType || !location || !profilePic || !servicePic || !price || !availability || !experience) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Ensure price is a valid number
    const numericPrice = Number(price);
    if (isNaN(numericPrice)) {
      return res.status(400).json({ success: false, message: "Invalid price format" });
    }

    // Ensure availability is an array (if applicable)
    const formattedAvailability = Array.isArray(availability) ? availability : JSON.parse(availability);

    // Create the new provider record
    const newProvider = await prisma.provider.create({
      data: {
        name,
        phoneNumber,
        serviceType, 
        location,
        profilePic,
        servicePic,
        price: numericPrice,
        availability: formattedAvailability,
        experience,
      },
    });

    return res.status(201).json({ success: true, data: newProvider });
  } catch (error) {
    console.error("Error creating provider:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

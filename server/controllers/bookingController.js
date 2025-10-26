import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


export const getAllBookings = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany();
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
export const createBooking = async (req, res) => {
  try {
    const { name, contact, serviceName, serviceProvider, location, price } = req.body;

    if (!name || !contact || !serviceName || !serviceProvider || !location || !price) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const booking = await prisma.booking.create({
      data: {
        name,
        contact,
        serviceName,
        serviceProvider,
        location,
        price: parseFloat(price),
      },
    });

    res.status(201).json({
      success: true,
      message: "Booking successful! Your Order ID is: " + booking.id, // ✅ Show Order ID
      data: booking,
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Get a single booking by ID
export const getBookingById = async (req, res) => {
  const { id } = req.params;
  
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: parseInt(id) }, // Ensure ID is an integer
    });

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    console.error("Error fetching booking by ID:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// export const getOrdersForProvider = async (req, res) => {
//   try {
//     const { serviceProvider } = req.params;
//     console.log("Received Service Provider:", serviceProvider); // ✅ Debugging

//     if (!serviceProvider) {
//       return res.status(400).json({ success: false, message: "Service provider name is required" });
//     }

//     // Fetch bookings where serviceProvider matches
//     const bookings = await prisma.booking.findMany({
//       where: { serviceProvider }, // ✅ Use serviceProvider instead of serviceId
//       include: {
//         service: true,
//         customer: true,
//       },
//     });

//     console.log("Found Orders:", bookings.length); // ✅ Debugging

//     if (bookings.length === 0) {
//       return res.status(404).json({ success: false, message: "No orders found for this service provider." });
//     }

//     return res.status(200).json({ success: true, data: bookings });
//   } catch (error) {
//     console.error("Error fetching orders:", error);
//     return res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };

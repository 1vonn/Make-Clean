import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const rateService = async (req, res) => {
  try {
    let { serviceId, rating, comment } = req.body;

    // Ensure serviceId is valid
    serviceId = parseInt(serviceId, 10);
    if (isNaN(serviceId)) {
      return res.status(400).json({ success: false, message: "Invalid service ID" });
    }

    // Check if the service exists
    const existingService = await prisma.service.findUnique({
      where: { id: serviceId },
      select: { id: true }, // Fetch only ID since it's used for relation
    });

    if (!existingService) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }

    // Create the rating with correct relation mapping
    const newRating = await prisma.rating.create({
      data: {
        service: { connect: { id: serviceId } }, // ✅ Proper way to link foreign key
        rating,
        comment,
      },
    });

    res.status(201).json({ success: true, data: newRating });
  } catch (error) {
    console.error("Error submitting rating:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};



// Get a single rating by ID
export const getRatingById = async (req, res) => {
    try {
      const { id } = req.params;
  
      // Ensure rating ID is valid
      const ratingId = parseInt(id, 10);
      if (isNaN(ratingId)) {
        return res.status(400).json({ success: false, message: "Invalid rating ID" });
      }
  
      // Fetch the rating along with service details
      const rating = await prisma.rating.findUnique({
        where: { id: ratingId },
        include: { service: true }, // ✅ Include related service details
      });
  
      if (!rating) {
        return res.status(404).json({ success: false, message: "Rating not found" });
      }
  
      res.status(200).json({ success: true, data: rating });
    } catch (error) {
      console.error("Error fetching rating:", error);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  };
  
  export const getAllRatedServices = async (req, res) => {
    try {
      const ratedServices = await prisma.service.findMany({
        where: { ratings: { some: {} } }, // Only fetch services with ratings
        include: {
          ratings: true,
        },
      });
  
      // Transform data to include serviceName and serviceProvider explicitly
      const formattedServices = ratedServices.map(service => ({
        serviceName: service.service, // Assuming 'service' is the service name
        serviceProvider: service.name, // Assuming 'name' is the provider's name
        availability: service.availability,
        price: service.price,
        location: service.location,
        experience: service.experience,
        phone: service.phone,
        serviceImage: service.serviceImage,
        status: service.status,
        ratings: service.ratings.map(rating => ({
          rating: rating.rating,
          comment: rating.comment,
          createdAt: rating.createdAt,
        })),
      }));
  
      res.status(200).json({ success: true, data: formattedServices });
    } catch (error) {
      console.error("Error fetching rated services:", error);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  };
  
  
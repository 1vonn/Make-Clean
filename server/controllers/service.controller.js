import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const createService = async (req, res) => {
  try {
    const { name, service, availability, price, location, experience, phone } = req.body;

    // Ensure a service image is uploaded
    if (!req.file) {
      return res.status(400).json({ success: false, error: "Service image is required" });
    }

    // Construct image URL
    const imageUrl = `/uploads/${req.file.filename}`;

    // Create a new service in the database
    const newService = await prisma.service.create({
      data: {
        name,
        service,
        availability,
        price: parseFloat(price), // Convert price to a number
        location,
        experience,
        phone,
        serviceImage: imageUrl,
      },
    });

    return res.status(201).json({ 
      success: true, 
      message: "Service created successfully", 
      data: newService, 
      serviceId: newService.id // Explicitly returning the service ID
    });
  } catch (error) {
    console.error("Error creating service:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};




export const getServiceProviderById = async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch the service provider by ID
    const serviceProvider = await prisma.service.findUnique({
      where: { id: Number(id) }, // Convert to number if ID is numeric
    });

    // Check if the service provider exists
    if (!serviceProvider) {
      return res.status(404).json({ success: false, message: "Service provider not found" });
    }

    return res.status(200).json({ success: true, data: serviceProvider });
  } catch (error) {
    console.error("Error fetching service provider:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};





// Approve a service provider
export const approveService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    // Find the service provider by ID
    const service = await prisma.service.update({
      where: { id: parseInt(serviceId) },
      data: { status: "approved" }, // Update the status to 'approved'
    });

    if (!service) {
      return res.status(404).json({ success: false, message: "Service provider not found" });
    }

    return res.status(200).json({ success: true, message: "Service provider approved", data: service });
  } catch (error) {
    console.error("Error approving service provider:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// Reject a service provider
export const rejectService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    // Find the service provider by ID
    const service = await prisma.service.update({
      where: { id: parseInt(serviceId) },
      data: { status: "rejected" }, // Update the status to 'rejected'
    });

    if (!service) {
      return res.status(404).json({ success: false, message: "Service provider not found" });
    }

    return res.status(200).json({ success: true, message: "Service provider rejected", data: service });
  } catch (error) {
    console.error("Error rejecting service provider:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// getAllServices method to include the status 
export const getAllServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany();
    return res.status(200).json({ success: true, data: services });
  } catch (error) {
    console.error("Error fetching services:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


export const getApprovedServices = async (req, res) => {
  try {
    // Fetch only approved service providers
    const approvedServices = await prisma.service.findMany({
      where: { status: "approved" },
    });

    return res.status(200).json({ success: true, data: approvedServices });
  } catch (error) {
    console.error("Error fetching approved services:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getRejectedServices = async (req, res) => {
  try {
    // Fetch only rejected service providers
    const rejectedServices = await prisma.service.findMany({
      where: { status: "rejected" },
    });

    if (rejectedServices.length === 0) {
      return res.status(404).json({ success: false, message: "No rejected services found." });
    }

    return res.status(200).json({ success: true, data: rejectedServices });
  } catch (error) {
    console.error("Error fetching rejected services:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const updateServiceProvider = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, service, availability, price, location, experience, phone, status } = req.body;

    // Check if the service provider exists
    const existingService = await prisma.service.findUnique({
      where: { id: Number(id) },
    });

    if (!existingService) {
      return res.status(404).json({ success: false, message: "Service provider not found" });
    }

    // If a new image is uploaded, update the image URL
    let imageUrl = existingService.serviceImage;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    // Update the service provider
    const updatedService = await prisma.service.update({
      where: { id: Number(id) },
      data: {
        name,
        service,
        availability,
        price: price ? parseFloat(price) : existingService.price,
        location,
        experience,
        phone,
        status,
        serviceImage: imageUrl,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Service provider updated successfully",
      data: updatedService,
    });
  } catch (error) {
    console.error("Error updating service provider:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

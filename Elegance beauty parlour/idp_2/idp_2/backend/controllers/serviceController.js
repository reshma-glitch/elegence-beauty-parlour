const Service = require("../models/Service");

const defaultServices = [
  { name: "Haircut", price: 300, duration: "30 mins" },
  { name: "Facial", price: 800, duration: "45 mins" },
  { name: "Manicure", price: 500, duration: "40 mins" },
  { name: "Pedicure", price: 600, duration: "45 mins" },
  { name: "Makeup", price: 1500, duration: "60 mins" },
];

const seedServicesIfEmpty = async () => {
  const count = await Service.countDocuments();
  if (count === 0) {
    await Service.insertMany(defaultServices);
  }
};

const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ name: 1 });
    return res.status(200).json(services);
  } catch (error) {
    return res.status(500).json({ message: "Could not fetch services.", error: error.message });
  }
};

module.exports = { getServices, seedServicesIfEmpty };

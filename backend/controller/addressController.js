import Address from "../models/Address.js";

// Save Address
// import Address from "../models/Address.js";

export const saveAddress = async (req, res) => {
  try {
    const { userId, fullName, phone, addressLine, city, state, pincode } = req.body;

    // ✅ validation
    if (!userId || !fullName || !phone || !addressLine) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    const address = await Address.create({
      userId,
      fullName,
      phone,
      addressLine,
      city,
      state,
      pincode,
    });

    res.status(201).json({
      message: "Address saved successfully",
      address,
    });

  } catch (error) {
    console.log("ADDRESS ERROR:", error); // 🔥 VERY IMPORTANT
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export const getAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({
      userId: req.params.userId,
    });

    res.json(addresses);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};
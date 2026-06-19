const adminAuth = (req, res, next) => {
  try {
    if (!req.role) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (req.role !== "admin") {
      return res.status(403).json({ message: "Admin only access" });
    }

    next();
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export default adminAuth;
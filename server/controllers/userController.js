import { Users } from "../models/userModel.js";

// Get Status
export async function getStatus(req, res) {
  try {
    const total = await Users.countDocuments();
    const active = await Users.countDocuments({ status: "Active" });
    const InActive = await Users.countDocuments({ status: "InActive" });
    res.json({ total, active, InActive });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetch statistics", error: error.message });
  }
}

// Search Users

export async function searchUsers(req, res) {
  try {
    const query = req.params.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const searchQuery = {
      $or: [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } },
        { phone: { $regex: query, $options: "i" } },
        { status: { $regex: query, $options: "i" } },
      ],
    };

    const total = await Users.countDocuments(searchQuery);

    res.json({
      users,
      currentPages: page,
      totalPages: Math.ceil(total / limit),
      totalUsers: total,
    });

    const users = await Users.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  } catch (error) {
    res.status(500).json({ message: "Error fetching", error: error.message });
  }
}

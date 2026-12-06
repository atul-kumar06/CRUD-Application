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
    const users = await Users.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      users,
      currentPages: page,
      totalPages: Math.ceil(total / limit),
      totalUsers: total,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching", error: error.message });
  }
}

// Get users
export async function getAllUsers(req, res) {
  try {
    const query = req.params.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const total = await Users.countDocuments();
    const users = await Users.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      users,
      currentPages: page,
      totalPages: Math.ceil(total / limit),
      totalUsers: total,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching", error: error.message });
  }
}

// Get single users
export async function getUserById(req, res) {
  try {
    const user = await Users.findById(req.params.id);
    if (!user) return res.json(404).json({ message: "user not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching", error: error.message });
  }
}

// create user

export async function createUsers(req, res) {
  try {
    const { name, email, status, phone } = req.body;

    if (!name || !email || !phone) {
      return res
        .status(400)
        .json({ message: "Name,email and phone number are required" });
    }

    const existingEntry = await Users.findOne({ email });

    if (existingEntry) {
      return res.status(400).json({ message: "User already exists" });
    }
    const user = new Users({
      name,
      email,
      phone,
      status: status || "Active",
    });

    await user.save();
    res
      .status(201)
      .json({ user, message: "record has been saved in database" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching", error: error.message });
  }
}

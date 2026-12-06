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
    res
      .status(500)
      .json({ message: "Error fetching all users", error: error.message });
  }
}

// Get single users
export async function getUserById(req, res) {
  try {
    const user = await Users.findById(req.params.id);
    if (!user) return res.json(404).json({ message: "user not found" });
    res.json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching defined user", error: error.message });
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
    res
      .status(500)
      .json({ message: "Error creating users", error: error.message });
  }
}

// Update User
export async function updateUser(req, res) {
  try {
    const { name, email, phone, status } = req.body;
    if (!email) {
      const exists = await Users.find({ email, _id: { $ne: req.params.id } });
      if (exists) {
        return res.status(400).json({ message: "Email alreday exists" });
      }
    }
    const user = await Users.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, status },
      { new: true, runValidators: true },
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating users", error: error.message });
  }
}

// Delete User
export async function deleteUser(req, res) {
  try {
    const user = await Users.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not existed" });
    res.json({ message: "User deleted successfully", success: true });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting user", error: error.message });
  }
}

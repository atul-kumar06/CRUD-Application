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

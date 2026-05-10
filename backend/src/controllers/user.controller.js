import { User } from "../models/User.js";

export async function getProfile(req, res, next) {
  try {
    const user = await User.findOne({ username: req.params.username }).select("-email");
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.json({ user });
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const updates = (({ name, bio, avatar }) => ({ name, bio, avatar }))(req.body);
    Object.entries(updates).forEach(([key, value]) => {
      if (value !== undefined) req.user[key] = value;
    });
    await req.user.save();
    res.json({ user: req.user });
  } catch (error) {
    next(error);
  }
}

export async function uploadAvatar(req, res, next) {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error("Image file is required");
    }
    req.user.avatar = `/uploads/${req.file.filename}`;
    await req.user.save();
    res.json({ avatar: req.user.avatar });
  } catch (error) {
    next(error);
  }
}

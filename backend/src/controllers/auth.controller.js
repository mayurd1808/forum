import { User } from "../models/User.js";
import { signToken } from "../utils/token.js";

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio,
    role: user.role,
    reputation: user.reputation,
    postCount: user.postCount,
    commentCount: user.commentCount
  };
}

export async function register(req, res, next) {
  try {
    const { name, username, email, password } = req.body;
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      res.status(409);
      throw new Error("Email or username is already registered");
    }

    const user = await User.create({ name, username, email, password });
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }
    if (user.status !== "active") {
      res.status(403);
      throw new Error("This account is suspended");
    }

    user.lastActiveAt = new Date();
    await user.save();

    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res) {
  res.json({ user: publicUser(req.user) });
}

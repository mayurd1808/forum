import slugify from "slugify";
import { Category } from "../models/Category.js";

export async function listCategories(_req, res, next) {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json({ categories });
  } catch (error) {
    next(error);
  }
}

export async function createCategory(req, res, next) {
  try {
    const { name, description, color } = req.body;
    const category = await Category.create({
      name,
      description,
      color,
      slug: slugify(name, { lower: true, strict: true })
    });
    res.status(201).json({ category });
  } catch (error) {
    next(error);
  }
}

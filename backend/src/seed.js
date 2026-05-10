import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { Category } from "./models/Category.js";
import { User } from "./models/User.js";

dotenv.config();

const categories = [
  { name: "General", slug: "general", description: "Open discussion and introductions.", color: "#0f766e" },
  { name: "Development", slug: "development", description: "Programming, architecture, and tooling.", color: "#2563eb" },
  { name: "Design", slug: "design", description: "UX, UI, accessibility, and product thinking.", color: "#c2410c" },
  { name: "Showcase", slug: "showcase", description: "Share projects and get feedback.", color: "#7c3aed" }
];

async function seed() {
  await connectDB();
  await Category.bulkWrite(
    categories.map((category) => ({
      updateOne: {
        filter: { slug: category.slug },
        update: { $setOnInsert: category },
        upsert: true
      }
    }))
  );

  const email = "admin@example.com";
  const existingAdmin = await User.findOne({ email });
  if (!existingAdmin) {
    await User.create({
      name: "Forum Admin",
      username: "admin",
      email,
      password: "AdminPass123",
      role: "admin",
      bio: "Community moderator and platform administrator."
    });
  }

  console.log("Seed complete. Admin login: admin@example.com / AdminPass123");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

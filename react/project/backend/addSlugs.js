import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB\n");

  const products = await Product.find({}).sort({ _id: 1 });
  console.log(`Found ${products.length} products\n`);

  const used = new Set();
  let updated = 0;

  for (const p of products) {
    const base = slugify(p.title || "product");
    let slug = base;
    let n = 2;
    while (used.has(slug)) slug = `${base}-${n++}`;
    used.add(slug);

    if (p.slug === slug) {
      console.log(`unchanged   ${p.title}  ->  ${slug}`);
      continue;
    }

    p.slug = slug;
    await p.save();
    updated++;
    console.log(`updated     ${p.title}  ->  ${slug}`);
  }

  console.log(`\nDone. ${updated} updated, ${products.length - updated} already correct.`);
  process.exit(0);
};

run().catch((e) => {
  console.error("Error:", e.message);
  process.exit(1);
});
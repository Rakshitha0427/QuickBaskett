import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { seedCategories, seedProducts } from './catalog-seed.js';
import { Category, Product, User } from './app.js';

await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quickbasket');
const docs = await Promise.all(seedCategories.map(([name, icon, color]) => Category.findOneAndUpdate({ name }, { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), icon, color }, { upsert: true, new: true })));
const categoriesByName = new Map(docs.map(category => [category.name, category]));
for (const product of seedProducts) {
  const category = categoriesByName.get(product.categoryName);
  if (!category) throw new Error(`Seed category not found: ${product.categoryName}`);
  await Product.findOneAndUpdate(
    { name: product.name },
    { ...product, category: category._id, imageFallback: product.image, active: true },
    { upsert: true, new: true },
  );
}
for (const [email, password, name, role] of [[process.env.ADMIN_EMAIL || 'admin@quickbasket.local', process.env.ADMIN_PASSWORD || 'ChangeMe123!', 'QuickBasket Admin', 'admin'], [process.env.DELIVERY_EMAIL || 'delivery@quickbasket.local', process.env.DELIVERY_PASSWORD || 'ChangeMe123!', 'Demo Delivery Partner', 'delivery']]) {
  await User.findOneAndUpdate({ email }, { email, name, role, password: await bcrypt.hash(password, 12) }, { upsert: true, new: true });
}
console.log(`Seeded ${seedProducts.length} synthetic demo products, ${seedCategories.length} categories, and demo admin/delivery accounts.`);
await mongoose.disconnect();

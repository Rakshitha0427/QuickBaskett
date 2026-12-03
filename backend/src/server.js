import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const port = Number(process.env.PORT || 4000);
try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quickbasket');
  app.listen(port, () => console.log(`QuickBasket API running at http://localhost:${port}`));
} catch (error) {
  console.error('Could not connect to MongoDB. Start MongoDB and check MONGODB_URI.', error.message);
  process.exit(1);
}

import mongoose from 'mongoose';
import { IDatabaseConnection } from './database';
import { urlSchema } from './schema';

const crentials = {
  auth: {
    username: process.env.DATABASE_USER ?? 'root',
    password: process.env.DATABASE_PASSWORD ?? 'root',
  },
  authSource: 'admin',
};

const DATABASE_URI =
  process.env.DATABASE_URL ?? 'mongodb://localhost:27017/url_shortener';

export class MongoDBConnection implements IDatabaseConnection {
  async connect(): Promise<typeof mongoose.Model> {
    try {
      const client = await mongoose.connect(DATABASE_URI, crentials);
      const Url = client.model('url', urlSchema);
      return Url;
    } catch (err) {
      console.error('Erro ao conectar com o MongoDB', err);
      process.exit(1);
    }
  }
}

import mongoose from 'mongoose';

const { Schema } = mongoose;

export const urlSchema = new Schema({
  _id: {
    type: String,
    required: true,
    trim: true,
  },
  url: {
    type: String,
    required: true,
    unique: true,
  },
  created_at: { type: Date, default: Date.now() },
});

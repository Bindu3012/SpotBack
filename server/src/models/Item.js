import mongoose from "mongoose";

export const ITEM_TYPES = ["LOST", "FOUND"];
export const ITEM_CATEGORIES = [
  "ELECTRONICS",
  "ID_CARDS",
  "BOOKS",
  "ACCESSORIES",
  "OTHER",
];
export const ITEM_STATUSES = ["OPEN", "CLAIMED", "RESOLVED"];

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 80,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 500,
    },
    type: {
      type: String,
      required: true,
      enum: ITEM_TYPES,
    },
    category: {
      type: String,
      required: true,
      enum: ITEM_CATEGORIES,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    occurredAt: {
      type: Date,
      required: true,
    },
    contactNote: {
      type: String,
      trim: true,
      maxlength: 160,
      default: "",
    },
    status: {
      type: String,
      enum: ITEM_STATUSES,
      default: "OPEN",
    },
    // Existing records remain valid because both image fields are optional.
    imageUrl: {
      type: String,
      trim: true,
      default: "",
    },
    imagePublicId: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

itemSchema.index({ status: 1, type: 1, createdAt: -1 });

const Item = mongoose.models.Item || mongoose.model("Item", itemSchema);
export default Item;

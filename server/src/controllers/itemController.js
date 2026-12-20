import mongoose from "mongoose";
import Item from "../models/Item.js";
import {
  deleteItemImage,
  isCloudinaryConfigured,
  uploadItemImage,
} from "../config/cloudinary.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function isValidObjectId(id) {
  return mongoose.isValidObjectId(id);
}

export async function getItems(req, res, next) {
  try {
    const query = req.validated?.query ?? req.query;
    const { type, status, category, search, page = 1, limit = 12 } = query;
    const filter = {};

    if (type) filter.type = type;
    if (status) filter.status = status;
    if (category) filter.category = category;

    if (search) {
      const expression = new RegExp(escapeRegex(search), "i");
      filter.$or = [
        { title: expression },
        { description: expression },
        { location: expression },
      ];
    }

    const numericPage = Number(page);
    const numericLimit = Number(limit);
    const skip = (numericPage - 1) * numericLimit;

    const [items, total] = await Promise.all([
      Item.find(filter).sort({ createdAt: -1 }).skip(skip).limit(numericLimit).lean(),
      Item.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: items,
      pagination: {
        page: numericPage,
        limit: numericLimit,
        total,
        pages: Math.ceil(total / numericLimit),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getItemById(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid item ID" });
    }

    const item = await Item.findById(req.params.id).lean();
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    return next(error);
  }
}

export async function createItem(req, res, next) {
  let uploadedImage;

  try {
    const body = req.validated?.body ?? req.body;

    if (body.type === "FOUND" && !req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a photo when reporting a found item.",
      });
    }

    if (req.file && !isCloudinaryConfigured()) {
      return res.status(503).json({
        success: false,
        message: "Photo uploads are not configured yet. Add your Cloudinary credentials to server/.env.",
      });
    }

    if (req.file) {
      uploadedImage = await uploadItemImage(req.file.buffer);
    }

    const item = await Item.create({
      ...body,
      occurredAt: new Date(body.occurredAt),
      imageUrl: uploadedImage?.secure_url ?? "",
      imagePublicId: uploadedImage?.public_id ?? "",
    });

    return res.status(201).json({
      success: true,
      message: "Item reported successfully",
      data: item,
    });
  } catch (error) {
    if (uploadedImage?.public_id) {
      try {
        await deleteItemImage(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error("Could not clean up uploaded image:", cleanupError.message);
      }
    }
    return next(error);
  }
}

export async function updateItemStatus(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid item ID" });
    }

    const body = req.validated?.body ?? req.body;
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status: body.status },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Item status updated successfully",
      data: item,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteItem(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid item ID" });
    }

    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    if (item.imagePublicId) {
      try {
        await deleteItemImage(item.imagePublicId);
      } catch (imageError) {
        // The database record is already deleted; log a cleanup issue without failing the request.
        console.error("Could not delete item image from Cloudinary:", imageError.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Item deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
}

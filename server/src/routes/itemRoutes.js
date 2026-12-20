import { Router } from "express";
import {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  updateItemStatus,
} from "../controllers/itemController.js";
import { parseItemImage } from "../middleware/uploadImage.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  createItemSchema,
  listItemsQuerySchema,
  updateStatusSchema,
} from "../validators/itemValidator.js";

const router = Router();

router.get("/", validateRequest(listItemsQuerySchema, "query"), getItems);
router.get("/:id", getItemById);
// Multer parses multipart/form-data before Zod validates the text fields.
router.post("/", parseItemImage, validateRequest(createItemSchema), createItem);
router.patch("/:id/status", validateRequest(updateStatusSchema), updateItemStatus);
router.delete("/:id", deleteItem);

export default router;

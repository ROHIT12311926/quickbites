import express from "express";
import {
  createGroupCart,
  joinGroupCart,
  getGroupCart,
  addItemToGroupCart,
  removeItemFromGroupCart,
  checkoutGroupCart,
} from "../controllers/groupCartController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
router.use(protect);

router.post("/", createGroupCart);
router.post("/join/:code", joinGroupCart);
router.get("/:code", getGroupCart);
router.post("/:code/items", addItemToGroupCart);
router.delete("/:code/items/:itemId", removeItemFromGroupCart);
router.post("/:code/checkout", checkoutGroupCart);

export default router;

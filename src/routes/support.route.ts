import express from "express";
import { validate } from "../middleware/validate.middleware";
import {
  supportCreateSchema,
  supportUpdateSchema,
} from "../schema/support.schema";
import { supportController } from "../controllers/support.controller";

const supportRouter = express.Router();

supportRouter.get("/", supportController.getAll);

supportRouter.post(
  "/",
  validate(supportCreateSchema),
  supportController.create,
);

supportRouter.patch(
  "/:id",
  validate(supportUpdateSchema),
  supportController.update,
);

supportRouter.delete("/:id", supportController.delete);

export default supportRouter;

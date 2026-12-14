import { asyncHandler } from "../utils/async-handler";
import { Request, Response } from "express";
import { sendResponse } from "../utils/send-response";
import { supportService } from "../services/support.service";

export const supportController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    sendResponse(res, await supportService.getAll());
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id as string;
    sendResponse(res, await supportService.getById(id));
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    sendResponse(res, await supportService.create(req.body));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id as string;
    sendResponse(res, await supportService.update(id, req.body));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const id = req.params.id as string;
    sendResponse(res, await supportService.delete(id));
  }),
};

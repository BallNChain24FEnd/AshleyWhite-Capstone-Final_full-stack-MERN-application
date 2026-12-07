import { Router } from "express";

import {
    getBrands,
    getBrandBySlug
} from "../controllers/brandController.js";

const router = Router();

// Public fashion house routes
router.get("/", getBrands);
router.get("/:slug", getBrandBySlug);

export default router;

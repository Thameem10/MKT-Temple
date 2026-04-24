import express from "express";
import { apiAuth } from "@middlewares/apiAuth";
import {
  changeAdminPassword,
  dashboard,
  login,
  register
} from "@/controllers/authController";
import { auth } from "@/middlewares/auth";
import {
  createService,
  deleteServiceById,
  editServiceById,
  services,
  serviceTypes,
  updateService,
  updateServiceStatus
} from "@/controllers/serviceController";
import {
  categoryUpload,
  logoUpload,
  galleryUpload
} from "@/middlewares/uploads";
import {
  categories,
  createCategory,
  updateCategory,
  editCategoryById,
  deleteCategoryById,
  updateCategoryStatus
} from "@/controllers/categoryController";
import {
  createGallery,
  updateGallery,
  galleries,
  deleteGalleryById,
  editGalleryById,
  deleteGalleryImageById,
  updateGalleryStatus
} from "@/controllers/galleryController";
import {
  createFestival,
  updateFestival,
  festival,
  deleteFestivalById,
  editFestivalById,
  festivalTypes
} from "@/controllers/festivalController";
import { upsertSetting, getSetting } from "@/controllers/settingController";
import {
  createTempleTiming,
  updateTempleTiming,
  templeTimings,
  deleteTempleTimingById,
  editTempleTimingById,
  updateTempleTimingStatus
} from "@/controllers/templeTimingController";
import {
  createTempleResource,
  updateTempleResource,
  templeResources,
  deleteTempleResourceById,
  editTempleResourceById,
  updateTempleResourceStatus
} from "@/controllers/templeResourceController";
import { resourceUpload } from "@/middlewares/uploads";
import { getContact } from "@/controllers/contactController";
import { getVolunteer } from "@/controllers/volunteerController";
const adminRoutes = express.Router();

adminRoutes.post("/v1/register", [apiAuth], register);
adminRoutes.post("/v1/login", [apiAuth], login);
adminRoutes.get("/v1/services", [apiAuth, auth], services);
adminRoutes.post("/v1/services/create", [apiAuth, auth], createService);
adminRoutes.get("/v1/services/:id/edit", [apiAuth, auth], editServiceById);
adminRoutes.delete(
  "/v1/services/:id/delete",
  [apiAuth, auth],
  deleteServiceById
);
adminRoutes.post("/v1/services/update", [apiAuth, auth], updateService);
adminRoutes.get("/v1/service-types", [apiAuth, auth], serviceTypes);
adminRoutes.put(
  "/v1/services/update-status",
  [apiAuth, auth],
  updateServiceStatus
);
adminRoutes.get("/v1/categories", [apiAuth, auth], categories);
adminRoutes.post(
  "/v1/categories/create",
  [apiAuth, auth, categoryUpload],
  createCategory
);
adminRoutes.post(
  "/v1/categories/update",
  [apiAuth, auth, categoryUpload],
  updateCategory
);
adminRoutes.put(
  "/v1/categories/update-status",
  [apiAuth, auth],
  updateCategoryStatus
);
adminRoutes.get("/v1/categories/:id/edit", [apiAuth, auth], editCategoryById);
adminRoutes.delete(
  "/v1/categories/:id/delete",
  [apiAuth, auth],
  deleteCategoryById
);
adminRoutes.post(
  "/v1/gallery/create",
  [apiAuth, auth, galleryUpload],
  createGallery
);
adminRoutes.post(
  "/v1/gallery/update",
  [apiAuth, auth, galleryUpload],
  updateGallery
);
adminRoutes.put(
  "/v1/gallery/update-status",
  [apiAuth, auth],
  updateGalleryStatus
);
adminRoutes.get("/v1/gallery/:id", [apiAuth, auth], galleries);
adminRoutes.delete(
  "/v1/gallery/:id/delete",
  [apiAuth, auth],
  deleteGalleryById
);
adminRoutes.delete(
  "/v1/galleryImage/:id/delete",
  [apiAuth, auth],
  deleteGalleryImageById
);
adminRoutes.get("/v1/gallery/:id/edit", [apiAuth, auth], editGalleryById);
adminRoutes.post("/v1/festival/create", [apiAuth, auth], createFestival);
adminRoutes.post("/v1/festival/update", [apiAuth, auth], updateFestival);
adminRoutes.get("/v1/festival", [apiAuth, auth], festival);
adminRoutes.delete(
  "/v1/festival/:id/delete",
  [apiAuth, auth],
  deleteFestivalById
);
adminRoutes.get("/v1/festival/:id/edit", [apiAuth, auth], editFestivalById);
adminRoutes.get("/v1/festival-types", [apiAuth, auth], festivalTypes);
adminRoutes.get("/v1/dashboard", [apiAuth, auth], dashboard);
adminRoutes.post(
  "/v1/setting/create",
  [apiAuth, auth, logoUpload],
  upsertSetting
);
adminRoutes.put("/v1/change-password", [apiAuth, auth], changeAdminPassword);
adminRoutes.get("/v1/contact-us", [apiAuth, auth], getContact);
adminRoutes.get("/v1/volunteer-us", [apiAuth, auth], getVolunteer);
adminRoutes.get("/v1/setting", [apiAuth, auth, logoUpload], getSetting);
adminRoutes.get("/v1/temple-timing", [apiAuth, auth], templeTimings);
adminRoutes.post(
  "/v1/temple-timing/create",
  [apiAuth, auth],
  createTempleTiming
);
adminRoutes.get(
  "/v1/temple-timing/:id/edit",
  [apiAuth, auth],
  editTempleTimingById
);
adminRoutes.post(
  "/v1/temple-timing/update",
  [apiAuth, auth],
  updateTempleTiming
);
adminRoutes.delete(
  "/v1/temple-timing/:id/delete",
  [apiAuth, auth],
  deleteTempleTimingById
);
adminRoutes.put(
  "/v1/temple-timing/update-status",
  [apiAuth, auth],
  updateTempleTimingStatus
);

adminRoutes.get("/v1/temple-resource", [apiAuth, auth], templeResources);
adminRoutes.post(
  "/v1/temple-resource/create",
  [apiAuth, auth, resourceUpload],
  createTempleResource
);
adminRoutes.get(
  "/v1/temple-resource/:id/edit",
  [apiAuth, auth],
  editTempleResourceById
);
adminRoutes.post(
  "/v1/temple-resource/update",
  [apiAuth, auth, resourceUpload],
  updateTempleResource
);
adminRoutes.delete(
  "/v1/temple-resource/:id/delete",
  [apiAuth, auth],
  deleteTempleResourceById
);
adminRoutes.put(
  "/v1/temple-resource/update-status",
  [apiAuth, auth],
  updateTempleResourceStatus
);

export default adminRoutes;

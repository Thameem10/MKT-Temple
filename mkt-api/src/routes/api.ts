import express from "express";
import { apiAuth } from "@middlewares/apiAuth";
import { servicesApi } from "@/controllers/serviceController";
import { templeTimingsApi } from "@/controllers/templeTimingController";
import { templeResourcesApi } from "@/controllers/templeResourceController";
import { categoriesApi } from "@/controllers/categoryController";
import { galleries, galleriesApi } from "@/controllers/galleryController";
import { festivalBasedOnMonth } from "@/controllers/festivalController";
import {
  subscribe,
  volunteerUs,
  contactUs
} from "@/controllers/newsletterController";
import { getSetting } from "@/controllers/settingController";

const apiRoutes = express.Router();

apiRoutes.get("/v1/services", [apiAuth], servicesApi);
apiRoutes.get("/v1/categories", [apiAuth], categoriesApi);
apiRoutes.get("/v1/gallery/:id", [apiAuth], galleriesApi);
apiRoutes.get("/v1/festival", [apiAuth], festivalBasedOnMonth);
apiRoutes.post("/v1/newsletter", [apiAuth], subscribe);
apiRoutes.post("/v1/volunteer-us", [apiAuth], volunteerUs);
apiRoutes.post("/v1/contact-us", [apiAuth], contactUs);
apiRoutes.get("/v1/temple-times", [apiAuth], templeTimingsApi);
apiRoutes.get("/v1/temple-resources", [apiAuth], templeResourcesApi);
apiRoutes.get("/v1/setting", [apiAuth], getSetting);

export default apiRoutes;

import api from "./api";

export const adminLogin = async (params: {
  username: string;
  password: string;
  remember_me: boolean;
}) => {
  return api.post("/admin/api/v1/login", params);
};

export const getAdminProfile = async (username: string) => {
  return api.get(`/admin/api/v1/edit-profile/${username}`);
};

export const getAllService = async () => {
  return api.get("/admin/api/v1/services");
};

export const createService = async (params: {
  name: string;
  status: string;
  name_in_tamil: string;
  description: string;
  price: number;
  duration: string;
  type: string;
  icon: string;
  requirements: string[];
  benefits: string[];
}) => {
  return api.post("/admin/api/v1/services/create", params);
};

export const updateService = async (params: {
  service_id: number;
  name: string;
  name_in_tamil: string;
  description: string;
  price: number;
  duration: string;
  type: string;
  icon: string;
  requirements: string[];
  benefits: string[];
}) => {
  return api.post("/admin/api/v1/services/update", params);
};

export const deleteServiceById = async (service_id: number) => {
  return api.delete(`/admin/api/v1/services/${service_id}/delete`);
};

export const getServiceType = async () => {
  return api.get("/admin/api/v1/service-types");
};

export const getAllGalleryCategory = async () => {
  return api.get("/admin/api/v1/categories");
};

export const getAllGalleryByCategoryId = async (
  category_id: number,
  page = 1
) => {
  return api.get(`/admin/api/v1/gallery/${category_id}`);
};

export const createGalleryCategory = async (params: {
  name: string;
  date: string;
  description: string;
  thumb_file?: File;
}) => {
  const formData = new FormData();

  formData.append("name", params.name);
  formData.append("description", params.description);
  formData.append("date", params.date);
  formData.append("status", "published");

  if (params.thumb_file) {
    formData.append("thumb_file", params.thumb_file);
  }

  return api.post("/admin/api/v1/categories/create", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

export const updateGalleryCategory = async (params: {
  category_id: number;
  name: string;
  date: string;
  description: string;
  thumb_file?: File;
}) => {
  const formData = new FormData();

  formData.append("category_id", params.category_id.toString());
  formData.append("name", params.name);
  formData.append("description", params.description);
  formData.append("date", params.date);

  if (params.thumb_file) {
    formData.append("thumb_file", params.thumb_file);
  }

  return api.post("/admin/api/v1/categories/update", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

export const deleteGalleryCategoryById = async (category_id: number) => {
  return api.delete(`/admin/api/v1/categories/${category_id}/delete`);
};

export const createGallery = async (params: {
  category_name: string;
  name: string;
  date: string;
  description: string;
  thumb_file?: string | null;
  images?: string[];
}) => {
  const formData = new FormData();

  formData.append("category_name", params.category_name);
  formData.append("name", params.name);
  formData.append("description", params.description);
  formData.append("date", params.date);

  if (params.thumb_file) {
    formData.append("thumb_file", params.thumb_file); // must match multer field
  }

  params.images?.forEach((file) => {
    formData.append("images", file);
  });

  return api.post("/admin/api/v1/gallery/create", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

export const updateGallery = async (params: {
  category_name: string;
  gallery_id: number;
  name: string;
  date: string;
  description: string;
  thumb_file?: string | null;
  images?: string[];
}) => {
  const formData = new FormData();

  formData.append("category_name", params.category_name);
  formData.append("gallery_id", params.gallery_id.toString());
  formData.append("name", params.name);
  formData.append("description", params.description);
  formData.append("date", params.date);

  if (params.thumb_file) {
    formData.append("thumb_file", params.thumb_file);
  }

  params.images?.forEach((file) => {
    formData.append("images", file);
  });

  return api.post("/admin/api/v1/gallery/update", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};

export const deleteGalleryById = async (gallery_id: number) => {
  return api.delete(`/admin/api/v1/gallery/${gallery_id}/delete`);
};

export const getAllFestival = async () => {
  return api.get("/admin/api/v1/festival");
};

export const createFestival = async (params: {
  name: string;
  name_in_tamil: string;
  date: string;
  time: string;
  description: string;
  location: string;
  type: string;
  activities: string[];
}) => {
  return api.post("/admin/api/v1/festival/create", params);
};

export const updateFestival = async (params: {
  festival_id: number;
  name: string;
  name_in_tamil: string;
  date: string;
  time: string;
  description: string;
  location: string;
  type: string;
  activities: string[];
}) => {
  return api.post("/admin/api/v1/festival/update", params);
};

export const deleteFestivalById = async (festival_id: number) => {
  return api.delete(`/admin/api/v1/festival/${festival_id}/delete`);
};

export const getFestivalType = async () => {
  return api.get("/admin/api/v1/festival-types");
};

export const dashboard = async () => {
  return api.get("/admin/api/v1/dashboard");
};
export const createNewsLetter = async (params: {
  email: string;
  recaptchaToken: string;
}) => {
  return api.post("/api/v1/newsletter", params);
};

export const getApiService = async () => {
  return api.get("/api/v1/services");
};

export const getApiGalleryCategory = async () => {
  return api.get("/api/v1/categories");
};

export const getApiGalleryByCategoryId = async (
  category_id: number,
  page = 1
) => {
  return api.get(`/api/v1/gallery/${category_id}`);
};

export const getApiFestivalBasedOnMonth = async (
  month: number,
  year: number,
  page: number = 1
) => {
  return api.get("/api/v1/festival", {
    params: {
      month,
      year,
      page
    }
  });
};

export const createApiContact = async (params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) => {
  return api.post("/api/v1/contact-us", params);
};

export const createApiVolunteer = async (params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) => {
  return api.post("/api/v1/volunteer-us", params);
};

export const getDashBoard = async () => {
  return api.get("/admin/api/v1/dashboard");
};

export const getApiTempleTimes = async () => {
  return api.get("/api/v1/temple-times");
};

export const getApiSetting = async () => {
  return api.get("/api/v1/setting");
};

export const createSetting = async (formData: FormData) => {
  return api.post("/admin/api/v1/setting/create", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};

export const getSetting = async () => {
  return api.get("/admin/api/v1/setting");
};

export const editProfile = async (params: {
  username: string;
  oldPassword: string;
  newPassword: string;
}) => {
  return api.put("/admin/api/v1/change-password", params);
};

export const getAllContact = async () => {
  return api.get("/admin/api/v1/contact-us");
};

export const getAllVolunteer = async () => {
  return api.get("/admin/api/v1/volunteer-us");
};

export const deleteGalleryImageById = async (gallery_image_id: number) => {
  return api.delete(`/admin/api/v1/galleryImage/${gallery_image_id}/delete`);
};

export const updateServiceStatus = async (params: {
  service_id: number;
  status: string;
}) => {
  return api.put("/admin/api/v1/services/update-status", params);
};

export const updateGalleryCategoryStatus = async (params: {
  category_id: number;
  status: string;
}) => {
  return api.put("/admin/api/v1/categories/update-status", params);
};

export const updateGalleryStatus = async (params: {
  gallery_id: number;
  status: string;
}) => {
  return api.put("/admin/api/v1/gallery/update-status", params);
};

export const getAllTempleTiming = async () => {
  return api.get("/admin/api/v1/temple-timing");
};

export const createTempleTiming = async (params: {
  icon?: string;
  time: string;
  ritual: string;
  ritual_in_tamil: string;
  description: string;
}) => {
  return api.post("/admin/api/v1/temple-timing/create", params);
};

export const updateTempleTiming = async (params: {
  timing_id: number;
  icon?: string;
  time: string;
  ritual: string;
  ritual_in_tamil: string;
  description: string;
}) => {
  return api.post("/admin/api/v1/temple-timing/update", params);
};

export const deleteTempleTimingById = async (timing_id: number) => {
  return api.delete(`/admin/api/v1/temple-timing/${timing_id}/delete`);
};

export const updateTempleTimingStatus = async (params: {
  timing_id: number;
  status: string;
}) => {
  return api.put("/admin/api/v1/temple-timing/update-status", params);
};

export const getAllTempleResource = async (page: number = 1) => {
  return api.get(`/admin/api/v1/temple-resource?page=${page}`);
};

export const createTempleResource = async (formData: FormData) => {
  return api.post("/admin/api/v1/temple-resource/create", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};

export const updateTempleResource = async (formData: FormData) => {
  return api.post("/admin/api/v1/temple-resource/update", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};

export const deleteTempleResourceById = async (resource_id: number) => {
  return api.delete(`/admin/api/v1/temple-resource/${resource_id}/delete`);
};

export const updateTempleResourceStatus = async (params: {
  resource_id: number;
  status: string;
}) => {
  return api.put("/admin/api/v1/temple-resource/update-status", params);
};

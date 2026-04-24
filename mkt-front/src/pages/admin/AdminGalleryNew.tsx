import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, ChevronLeft, ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import GalleryForm from "../../components/admin/GalleryForm";
import {
  GalleryItem,
  GalleryItemFormData,
  CategoryItem,
  CategoryItemFormData
} from "../../interfaces";
import CategoryForm from "../../components/admin/CategoryForm";
import confirmToast from "../../components/admin/ConfirmBox";
import {
  getAllGalleryCategory,
  getAllGalleryByCategoryId,
  createGalleryCategory,
  updateGalleryCategory,
  deleteGalleryCategoryById,
  createGallery,
  updateGallery,
  deleteGalleryById,
  deleteGalleryImageById,
  updateGalleryCategoryStatus,
  updateGalleryStatus
} from "../../services/services";
import { PreviewImage } from "../../interfaces/index";

export function AdminGalleryNew() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [editingImage, setEditingImage] = useState<GalleryItem | null>(null);
  const [formData, setFormData] = useState<GalleryItemFormData>({
    name: "",
    description: "",
    category_name: "",
    date: "",
    images: [],
    thumbnail: null
  });

  const [selectedCateFile, setSelectedCateFile] = useState<File | null>(null);
  const [categoryItems, setCategoryItems] = useState<CategoryItem[]>([]);
  const [viewPage, setViewPage] = useState(true);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(
    null
  );
  const [categoryFormData, setCategoryFormData] =
    useState<CategoryItemFormData>({
      name: "",
      description: "",
      thumb_file: "",
      date: ""
    });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [imagePreviews, setImagePreviews] = useState<PreviewImage[]>([]);
  const [selectedCategoryName, setSelectedCategoryName] = useState<string>("");

  const formatDateForInput = (dateString: string) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";

    const [year, month, day] = dateString.split("T")[0].split("-");
    return `${day}-${month}-${year}`;
  };

  {
    /*Get all Category */
  }
  const fetchCategory = async () => {
    try {
      const response = await getAllGalleryCategory();
      if (Array.isArray(response.data.data.datas)) {
        setCategoryItems(response.data.data.datas);
        setViewPage(true);
      } else {
        setCategoryItems([]);
        toast.error(response.data.message);
        setViewPage(true);
      }
    } catch (error: any) {
      toast.error(error.response.data.message);
      setViewPage(true);
    }
  };

  {
    /*Get all Gallery */
  }
  const fetchGallery = async (categoryId: string | null, reset = false) => {
    if (!categoryId) return;

    let nextPage = page;

    if (reset) {
      setGalleryItems([]);
      setHasMore(true);
      nextPage = 1;
      setPage(1);
    }

    setSelectedCategory(categoryId);

    try {
      const response = await getAllGalleryByCategoryId(
        Number(categoryId),
        nextPage
      );

      const data = response?.data?.data;
      const newItems = data?.datas || [];

      if (Array.isArray(newItems)) {
        setViewPage(false);

        setGalleryItems((prev) => (reset ? newItems : [...prev, ...newItems]));
        const currentPage = data.currentPage;
        const totalPages = data.totalPages;

        setHasMore(currentPage < totalPages); // more pages exist
        setPage(currentPage + 1); // prepare next page
      } else {
        setGalleryItems([]);
        toast.error("Invalid data format from server");
        setViewPage(false);
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Error fetching gallery");
      setViewPage(false);
    }
  };

  const handleOpenModalCate = (categoryItems?: CategoryItem) => {
    if (categoryItems) {
      setEditingCategory(categoryItems);
      setCategoryFormData({
        name: categoryItems.name,
        description: categoryItems.description,
        thumb_file: categoryItems.thumbnail_image_url,
        date: formatDateForInput(categoryItems.date)
      });
    } else {
      setEditingCategory(null);
      setCategoryFormData({
        name: "",
        description: "",
        thumb_file: "",
        date: ""
      });
    }
    setIsCategoryModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.thumbnail) {
      toast.error("Thumbnail is required");
      return;
    }

    try {
      if (editingImage) {
        // UPDATE GALLERY
        const response = await updateGallery({
          gallery_id: Number(editingImage.id),
          category_name: formData.category_name,
          name: formData.name,
          description: formData.description,
          date: formData.date, // already YYYY-MM-DD
          thumb_file: formData.thumbnail || undefined,
          images: formData.images
        });

        toast.success(response.data.message);
      } else {
        // CREATE GALLERY
        const response = await createGallery({
          category_name: formData.category_name,
          name: formData.name,
          description: formData.description,
          date: formData.date,
          thumb_file: formData.thumbnail || undefined,
          images: formData.images
        });
        toast.success(response.data.message);
      }

      fetchGallery(selectedCategory, true);
      setIsModalOpen(false);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const handleCateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingCategory) {
        // UPDATE
        const response = await updateGalleryCategory({
          category_id: Number(editingCategory.id),
          name: categoryFormData.name,
          description: categoryFormData.description,
          date: categoryFormData.date,
          thumb_file: selectedCateFile || undefined
        });

        toast.success(response.data.message);
      } else {
        // CREATE
        const response = await createGalleryCategory({
          name: categoryFormData.name,
          description: categoryFormData.description,
          date: categoryFormData.date,
          thumb_file: selectedCateFile || undefined
        });

        toast.success(response.data.message);
      }

      fetchCategory();
      setIsCategoryModalOpen(false);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const toggleCategoryStatus = async (id: any) => {
    try {
      confirmToast("Are you sure you want to change status?", async () => {
        const currentData = categoryItems.find((c) => c.id === id);
        if (!currentData) {
          toast.error("Category not found");
          return;
        }
        const updatedStatus =
          currentData.status === "published" ? "inactive" : "published";
        const response = await updateGalleryCategoryStatus({
          category_id: id,
          status: updatedStatus
        });
        if (response.data.success) {
          toast.success(response.data.message);
          fetchCategory();
        }
      });
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  };

  const toggleGalleryStatus = (id: any) => {
    try {
      confirmToast("Are you sure you want to change status?", async () => {
        const currentData = galleryItems.find((c) => c.id === id);
        if (!currentData) {
          toast.error("Image not found");
          return;
        }
        const updatedStatus =
          currentData.status === "published" ? "inactive" : "published";
        const response = await updateGalleryStatus({
          gallery_id: id,
          status: updatedStatus
        });
        if (response.data.success) {
          toast.success(response.data.message);
          fetchCategory();
        }
      });
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  };

  const deleteGalleryImage = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this Gallery Image?")) {
      try {
        const response: any = await deleteGalleryImageById(id);
        if (response.data.success) {
          toast.success(response.data.message);
        }
      } catch (error: any) {
        toast.error(error.response.data.message);
      }
      fetchGallery(selectedCategory, true);
    }
  };

  const deleteGallery = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this Gallery Item?")) {
      try {
        const response = await deleteGalleryById(id);
        toast.success(response.data.message);
      } catch (error: any) {
        toast.error(error.response.data.message);
      }
      fetchGallery(selectedCategory, true);
    }
  };

  const deleteCategory = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this Category?")) {
      try {
        const response = await deleteGalleryCategoryById(id);
        toast.success(response.data.message);
      } catch (error: any) {
        toast.error(error.response.data.message);
      }
      fetchCategory();
    }
  };

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];

    // Store file for API submission
    setSelectedCateFile(file);

    // Optional: Preview image
    const previewUrl = URL.createObjectURL(file);

    setCategoryFormData((prev: any) => ({
      ...prev,
      thumb_file: previewUrl // only for preview
    }));

    // Reset input so same file can be selected again
    e.target.value = "";
  };

  const handleGalleryThumbnailChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];

    // Set preview
    setThumbnailPreview(URL.createObjectURL(file));

    // Update formData
    setFormData((prev: any) => ({
      ...prev,
      thumbnail: file
    }));

    // Reset input
    e.target.value = "";
  };

  const handleGalleryImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const files = Array.from(e.target.files);

    // Create preview objects
    const newPreviews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file)
    }));

    // Update image previews
    setImagePreviews((prev: any) => [...prev, ...newPreviews]);

    // Update formData images array
    setFormData((prev: any) => ({
      ...prev,
      images: [...prev.images, ...files]
    }));

    e.target.value = "";
  };

  const handleRemoveImage = (index: number) => {
    const removed = imagePreviews[index]; // get it FIRST

    if (!removed) return;

    // If EXISTING image → call API once
    if (removed.isExisting && removed.id) {
      deleteGalleryImage(removed.id);
    }

    // If NEW image → revoke URL
    if (!removed.isExisting) {
      URL.revokeObjectURL(removed.url);
    }

    // Now update preview state
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));

    // Remove only NEW images from formData
    setFormData((prev: any) => ({
      ...prev,
      images: prev.images.filter((file: any) => file !== removed.file)
    }));
  };

  const handleRemoveThumbnail = () => {
    if (thumbnailPreview?.startsWith("blob:")) {
      URL.revokeObjectURL(thumbnailPreview);
    }
    setThumbnailPreview("");
    // Remove from formData
    setFormData((prev: any) => ({
      ...prev,
      thumbnail: ""
    }));
  };

  const handleOpenModal = (galleryItems?: GalleryItem) => {
    if (galleryItems) {
      setEditingImage(galleryItems);
      setThumbnailPreview(galleryItems.thumbnail_image_url);
      setImagePreviews(
        galleryItems.gallery_images.map((img: any) => ({
          id: img.id,
          url: img.image_url,
          isExisting: true
        }))
      );
      // form data → ONLY files
      setFormData({
        name: galleryItems.name,
        description: galleryItems.description,
        thumbnail: thumbnailPreview,
        images: imagePreviews.map((img: any) => img.preview),
        category_name: galleryItems.gallery_categories.name,
        date: formatDateForInput(galleryItems.date)
      });
    } else {
      setEditingImage(null);

      setFormData({
        name: "",
        description: "",
        thumbnail: null,
        images: [],
        category_name: selectedCategoryName,
        date: ""
      });

      setThumbnailPreview(null);
      setImagePreviews([]);
    }

    setIsModalOpen(true);
  };

  useEffect(() => {
    return () => {
      if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
      imagePreviews.forEach((img) => URL.revokeObjectURL(img.url));
    };
  }, []);

  useEffect(() => {
    fetchCategory();
  }, []);
  console.log(formData);
  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
            Gallery Management
          </h1>
          <p className="text-gray-600">Manage temple photos and media</p>
        </div>
        {viewPage ? (
          <button
            onClick={() => handleOpenModalCate()}
            className="bg-maroon text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800"
          >
            <Plus className="w-5 h-5" />
            Add New Category
          </button>
        ) : (
          <button
            onClick={() => handleOpenModal()}
            className="bg-maroon  text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800"
          >
            <Plus className="w-5 h-5" />
            Add New Image
          </button>
        )}
      </div>
      {viewPage ? (
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryItems.map((item: any) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-100 rounded-lg overflow-hidden"
            >
              <div className="aspect-video relative group">
                <img
                  src={item.thumbnail_image_url}
                  alt={item.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  onClick={() => {
                    fetchGallery(item.id, true);
                    setSelectedCategoryName(item.name);
                    setViewPage(false);
                  }}
                />
                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm p-2 rounded-full">
                  <ImageIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <button
                    onClick={() => toggleCategoryStatus(item.id)}
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </button>
                </div>
                <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div>
                    <button
                      onClick={() => handleOpenModalCate(item)}
                      className="p-2 bg-white rounded-full text-blue-600 hover:text-blue-800"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteCategory(item.id)}
                      className="p-2 bg-white rounded-full text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <span>{formatDate(item.date)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <>
          <button
            onClick={() => {
              setViewPage(true);
              fetchCategory();
            }}
            className="mb-8 inline-flex items-center gap-2 text-maroon hover:text-maroon/80 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Category
          </button>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-50 rounded-lg overflow-hidden"
              >
                <div className="aspect-video relative group">
                  <img
                    src={item.thumbnail_image_url}
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleOpenModal(item)}
                      className="p-2 bg-white rounded-full text-blue-600 hover:text-blue-800"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteGallery(Number(item.id))}
                      className="p-2 bg-white rounded-full text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <button
                      onClick={() => toggleGalleryStatus(item.id)}
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === "published"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {item.status.charAt(0).toUpperCase() +
                        item.status.slice(1)}
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{item.gallery_categories.name}</span>
                    <span>{formatDate(item.date)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {hasMore && (
            <div className="p-6 flex justify-center items-center">
              <button
                onClick={() => fetchGallery(selectedCategory, false)}
                className="mt-4 px-4 py-2 bg-maroon  text-white rounded-lg"
              >
                Load More
              </button>
            </div>
          )}
        </>
      )}

      {/* Category Form Modal */}
      {isCategoryModalOpen && (
        <CategoryForm
          categoryFormData={categoryFormData}
          setCategoryFormData={setCategoryFormData}
          handleCateSubmit={handleCateSubmit}
          handleThumbnailChange={handleThumbnailChange}
          setIsCategoryModalOpen={setIsCategoryModalOpen}
          editingCategory={editingCategory}
        />
      )}

      {/* Gallery Form Modal */}
      {isModalOpen && (
        <GalleryForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          handleGalleryThumbnailChange={handleGalleryThumbnailChange}
          handleGalleryImageChange={handleGalleryImageChange}
          thumbnailPreview={thumbnailPreview}
          imagePreviews={imagePreviews}
          handleRemoveImage={handleRemoveImage}
          handleRemoveThumbnail={handleRemoveThumbnail}
          setIsModalOpen={setIsModalOpen}
          editingImage={editingImage}
        />
      )}
    </>
  );
}

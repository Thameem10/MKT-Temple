export interface GalleryItem {
  id?: string;
  name: string;
  description: string;
  image: string;
  category_name: string;
  date: string;
  status: "published" | "draft";
  gallery_categories: {
    name: string;
  };
  gallery_images: {
    image_url: string[];
  }[];
  thumbnail_image_url: string;
}

export interface GalleryItemFormData {
  name: string;
  description: string;
  category_name: string;
  date: string;
  images: string[];
  thumbnail: string | null;
}

export interface CategoryItem {
  id: string;
  name: string;
  description: string;
  thumbnail_image: string;
  date: string;
  status: string;
  thumbnail_image_url: string;
}
export interface CategoryItemFormData {
  name: string;
  description: string;
  thumb_file: string;
  date: string;
}

export interface PreviewImage {
  file?: File;
  url: string;
  id?: number;
  isExisting: boolean;
}

export interface Galleryprops {
  formData: GalleryItemFormData;
  setFormData: React.Dispatch<React.SetStateAction<GalleryItemFormData>>;
  handleSubmit: (e: React.FormEvent) => void;
  setIsModalOpen: (open: boolean) => void;
  handleGalleryThumbnailChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handleGalleryImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleRemoveImage: (index: number) => void;
  handleRemoveThumbnail: () => void;
  thumbnailPreview: string | null;
  imagePreviews: PreviewImage[];
  editingImage: GalleryItem | null;
}

export interface Categoryprops {
  categoryFormData: CategoryItemFormData;
  setCategoryFormData: React.Dispatch<
    React.SetStateAction<CategoryItemFormData>
  >;
  handleCateSubmit: (e: React.FormEvent) => void;
  handleThumbnailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setIsCategoryModalOpen: (open: boolean) => void;
  editingCategory: CategoryItem | null;
}

export interface TempleTiming {
  id: number;
  icon?: string;
  time: string;
  ritual: string;
  ritual_in_tamil: string;
  description: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface TempleTimingFormData {
  icon?: string;
  time: string;
  ritual: string;
  ritual_in_tamil: string;
  description: string;
}

export interface TempleTimingProps {
  formData: TempleTimingFormData;
  setFormData: React.Dispatch<React.SetStateAction<TempleTimingFormData>>;
  handleSubmit: (e: React.FormEvent) => void;
  setIsModalOpen: (open: boolean) => void;
  editingTiming: TempleTiming | null;
}

export interface TempleResource {
  id: number;
  name: string;
  name_in_tamil: string;
  description: string;
  image: string;
  image_url: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface TempleResourceFormData {
  name: string;
  name_in_tamil: string;
  description: string;
  image_file: File | string | null;
}

export interface TempleResourceProps {
  formData: TempleResourceFormData;
  setFormData: React.Dispatch<React.SetStateAction<TempleResourceFormData>>;
  handleSubmit: (e: React.FormEvent) => void;
  setIsModalOpen: (open: boolean) => void;
  editingResource: TempleResource | null;
  imagePreview: string | null;
  setImagePreview: (url: string | null) => void;
  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

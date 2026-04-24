import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import toast from "react-hot-toast";
import InfiniteScroll from "react-infinite-scroll-component";
import {
  getApiGalleryCategory,
  getApiGalleryByCategoryId
} from "../services/services";

interface CategoryImage {
  id: number;
  name: string;
  description: string;
  thumbnail_image: string;
  slug?: string;
  date: string;
  thumbnail_image_url: string;
}

interface GalleyImage {
  id: number;
  name: string;
  description: string;
  image: string;
  date: string;
  thumbnail_image_url: string;
  gallery_images: {
    image_url: string[];
  }[];
}

export function Gallery() {
  const [viewPage, setViewPage] = useState(true);
  const [category, setCategory] = useState<CategoryImage[]>([]);
  const [gallery, setGallery] = useState<GalleyImage[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryImage | null>(null);

  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(-1);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const [nextOffset, setNextOffset] = useState(0);
  const limit = 10;

  const formatDate = (dateString: string) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${day}-${month}-${year}`;
  };

  const fetchCategory = async () => {
    try {
      const response = await getApiGalleryCategory();
      if (Array.isArray(response.data.data.datas)) {
        setCategory(response.data.data.datas);
        setViewPage(true);
        console.log(response);
        console.log(category);
      } else {
        setCategory([]);
        toast.error(response.data.message);
        setViewPage(false);
      }
    } catch (error: any) {
      toast.error(error.response.data.message);
      setViewPage(false);
    }
  };

  const fetchGallery = async (categoryId: string | null, reset = false) => {
    if (!categoryId) return;

    let nextPage = page;

    if (reset) {
      setGallery([]);
      setHasMore(true);
      nextPage = 1;
      setPage(1);
    }
    try {
      const response = await getApiGalleryByCategoryId(
        Number(categoryId),
        nextPage
      );
      console.log("FULL API:", response.data);

      const data = response?.data?.data;
      const newItems = data?.datas || [];

      if (Array.isArray(newItems)) {
        setViewPage(false);

        setGallery((prev) => (reset ? newItems : [...prev, ...newItems]));
        const currentPage = data.currentPage;
        const totalPages = data.totalPages;

        setHasMore(currentPage < totalPages); // more pages exist
        setPage(currentPage + 1); // prepare next page
      } else {
        setGallery([]);
        toast.error("Invalid data format from server");
        setViewPage(false);
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Error fetching gallery");
      setViewPage(false);
    }
  };

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) =>
      prev < flattenedGallery.length - 1 ? prev + 1 : prev
    );
  };

  const flattenedGallery = gallery.flatMap((item) => {
    const images = [
      {
        id: `${item.id}-thumb`,
        url: item.thumbnail_image_url,
        name: item.name,
        date: item.date
      },
      ...item.gallery_images.map((img: any) => ({
        id: `${item.id}-${img.id}`,
        url: img.image_url,
        name: item.name,
        date: item.date
      }))
    ];

    return images;
  });

  const selectedImage =
    selectedImageIndex !== -1 ? flattenedGallery[selectedImageIndex] : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;

    const distance = touchStartX - touchEndX;

    // Minimum swipe distance
    if (distance > 50) {
      handleNextImage();
    } else if (distance < -50) {
      handlePrevImage();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  return (
    <section className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <Camera className="w-8 h-8 text-maroon" />
            <h1 className="text-4xl font-poppins font-bold text-brown">
              Temple Gallery
            </h1>
          </div>
          <p className="text-lg text-brown/80 max-w-2xl mx-auto">
            Explore divine moments captured during various occasions at our
            temple
          </p>
        </motion.div>
        {viewPage ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {category.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-lg"
                onClick={() => {
                  setNextOffset(10);
                  setSelectedCategory(topic);
                  setViewPage(false);
                  fetchGallery(String(topic.id), true);
                }}
              >
                <img
                  src={topic.thumbnail_image_url}
                  alt={topic.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-white font-poppins font-bold text-xl mb-2">
                    {topic.name}
                  </h3>
                  <p className="text-white/80 text-sm mb-2">
                    {topic.description}
                  </p>
                  <p className="text-white/60 text-sm">
                    {formatDate(topic.date)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div>
            <button
              onClick={() => {
                setNextOffset(0);
                (fetchCategory(), setViewPage(true));
                setGallery([]);
                setViewPage(false);
              }}
              className="mb-8 inline-flex items-center gap-2 text-maroon hover:text-maroon/80 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Back to Gallery
            </button>
            <h2 className="text-2xl font-poppins font-bold text-brown mb-4">
              {selectedCategory && selectedCategory.name}
            </h2>
            <p className="text-brown/80 mb-8">
              {selectedCategory && selectedCategory.description}
            </p>
            <InfiniteScroll
              dataLength={flattenedGallery.length}
              next={() => fetchGallery(String(selectedCategory?.id), false)}
              hasMore={hasMore}
              loader={<h4>Loading...</h4>}
              endMessage={
                <p className="text-white/60 text-sm">No more images to load</p>
              }
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {flattenedGallery.map((image, index) => (
                  <motion.div
                    key={image.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-lg"
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <img
                      src={image.url}
                      alt={image.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <h3 className="text-white font-poppins font-bold">
                          {image.name}
                        </h3>
                        <p className="text-white/80 text-sm">
                          {formatDate(image.date)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </InfiniteScroll>
          </div>
        )}

        {/* Slideshow Modal */}
        {gallery && selectedImageIndex !== -1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
            onClick={() => setSelectedImageIndex(-1)}
          >
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={() => setSelectedImageIndex(-1)}
                className="cursor-pointer touch-manipulation text-white/70 hover:text-white transition-colors"
              >
                <X className="w-7 h-7 sm:w-8 sm:h-8" />
              </button>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              disabled={selectedImageIndex === 0}
              className="absolute z-20 left-2 sm:left-6 lg:left-96 top-1/2 -translate-y-1/2 p-2 sm:p-0 cursor-pointer text-white/70 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12  text-black bg-white border rounded-full" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              disabled={selectedImageIndex === flattenedGallery.length - 1}
              className="absolute z-20 right-2 sm:right-6 lg:right-96 top-1/2 -translate-y-1/2 p-2 sm:p-0 cursor-pointer text-white/70 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-black bg-white border rounded-full" />
            </button>

            <div
              className="w-full sm:max-w-7xl lg:max-w-[38vw] xl:max-w-[38vw] mx-2 sm:mx-4 bg-white rounded-none sm:rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative w-full flex items-center justify-center max-h-[75vh] sm:max-h-[80vh] lg:max-h-[85vh] px-2 sm:px-6"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={selectedImage?.url}
                  alt={selectedImage?.name}
                  className="w-full max-h-[75vh] sm:max-h-[80vh] lg:max-h-[85vh] mt-2 sm:mt-4 lg:mt-6 object-contain object-center"
                />
              </div>

              <div className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-2xl font-poppins font-bold text-brown mb-1 sm:mb-2">
                  {selectedImage?.name}
                </h3>
                <p className="text-sm sm:text-base text-brown/60">
                  {selectedImage && formatDate(selectedImage.date)}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

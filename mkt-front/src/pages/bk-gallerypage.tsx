import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import api from "../services/api";

interface GalleryImage {
  id: number;
  url: string;
  title: string;
  date: string;
}

interface GalleryTopic {
  id: string;
  title: string;
  description: string;
  date: string;
  coverImage: string;
  images: GalleryImage[];
}

export function Gallery() {
  const [topics, setTopics] = useState<GalleryTopic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<GalleryTopic | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(-1);

  const fetchGallery = async () => {
    try {
      const response = await api.get(`/galleryManangement`);
      const data = response.data.data
      console.log(data);
      if (data) {
        setTopics(Object.values(data));
      } else {
        setTopics([]);
      }
    } catch (error) {
      alert(`Error : ${error}`);
    }
  }

  const handlePrevImage = () => {
    if (selectedTopic && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    }
  };

  const handleNextImage = () => {
    if (selectedTopic && selectedImageIndex < selectedTopic.images.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (selectedTopic && selectedImageIndex !== -1) {
      if (e.key === 'ArrowLeft') handlePrevImage();
      if (e.key === 'ArrowRight') handleNextImage();
      if (e.key === 'Escape') {
        setSelectedImageIndex(-1);
        setSelectedTopic(null);
      }
    }
  };

  React.useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedImageIndex, selectedTopic]);

  useEffect(() => {
    fetchGallery();
  },[]);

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
            <h1 className="text-4xl font-poppins font-bold text-brown">Temple Gallery</h1>
          </div>
          <p className="text-lg text-brown/80 max-w-2xl mx-auto">
            Explore divine moments captured during various occasions at our temple
          </p>
        </motion.div>

        {!selectedTopic ? (
          // Topics Grid
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-lg"
                onClick={() => setSelectedTopic(topic)}
              >
                <img
                  src={topic.coverImage}
                  alt={topic.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-white font-poppins font-bold text-xl mb-2">{topic.title}</h3>
                  <p className="text-white/80 text-sm mb-2">{topic.description}</p>
                  <p className="text-white/60 text-sm">{topic.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          // Images Grid for Selected Topic
          <div>
            <button
              onClick={() => setSelectedTopic(null)}
              className="mb-8 inline-flex items-center gap-2 text-maroon hover:text-maroon/80 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Back to Gallery
            </button>
            
            <h2 className="text-2xl font-poppins font-bold text-brown mb-4">{selectedTopic.title}</h2>
            <p className="text-brown/80 mb-8">{selectedTopic.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {selectedTopic.images.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-lg"
                  onClick={() => setSelectedImageIndex(index)}
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="text-white font-poppins font-bold">{image.title}</h3>
                      <p className="text-white/80 text-sm">{image.date}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

          {/* Slideshow Modal */}
          {selectedTopic && selectedImageIndex !== -1 && (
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
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={selectedImageIndex === 0}
              >
                <ChevronLeft className="w-8 h-8" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={selectedImageIndex === selectedTopic.images.length - 1}
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              <div
                className="max-w-7xl w-full mx-4 bg-white rounded-xl overflow-hidden shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <div className="relative aspect-video">
                  <img
                    src={selectedTopic.images[selectedImageIndex].url}
                    alt={selectedTopic.images[selectedImageIndex].title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-poppins font-bold text-brown mb-2">
                    {selectedTopic.images[selectedImageIndex].title}
                  </h3>
                  <p className="text-brown/60">
                    {selectedTopic.images[selectedImageIndex].date}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
      </div>
    </section>
  );
}
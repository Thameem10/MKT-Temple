import React from "react";
import { motion } from "framer-motion";
import {
  History,
  MapPin,
  Clock,
  ChevronRight,
  Camera,
  Users,
  BookOpen,
  BookTemplate as Temple
} from "lucide-react";
import { Link } from "react-router-dom";
import "../styles.css";

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
  >
    <Icon className="w-8 h-8 text-maroon mb-4" />
    <h3 className="font-poppins font-semibold text-lg text-brown mb-2">
      {title}
    </h3>
    <p className="text-brown/80">{description}</p>
  </motion.div>
);

export function About() {
  const features = [
    {
      icon: Camera,
      title: "Virtual Tour",
      description:
        "Experience a 360° virtual tour of our sacred temple premises"
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Join our vibrant community of devotees and spiritual seekers"
    },
    {
      icon: BookOpen,
      title: "Sacred Texts",
      description: "Access ancient scriptures and spiritual knowledge"
    }
  ];

  return (
    <section className="pt-5 md:py-16 lg:py-16">
      <div className="container mx-auto px-4">
        {/* Main Content */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-lg overflow-hidden shadow-lg bg-gradient-to-br from-maroon/5 to-maroon/10 p-8 h-[400px] flex flex-col items-center justify-center bg-image-opacity"
            >
              {/* <Temple className="w-24 h-24 text-maroon mb-6" /> */}
              <div className="relative top-[3.0rem] md:top-[5.0rem] lg:top-[7.5rem] flex items-center flex-col">
                <h3 className="text-2xl font-poppins font-bold text-white mb-2 text-center">
                  Sri Manmatha Karuneshvarar Temple
                </h3>
                <p className="text-white text-center mb-4">
                  A sacred space for spiritual enlightenment and divine
                  connection
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}

                >
                  <Link to="/gallery"
                    className="bg-maroon text-white px-4 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-maroon/90 transition">
                    View Gallery
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </motion.button>
              </div>
            </motion.div>
          </div>
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-poppins font-bold text-brown mb-6">
                About Our Temple
              </h2>
              <p className="text-lg text-brown/80 mb-6">
                Sri Manmatha Karuneshvarar Temple, also known as Kallang
                Gasworks Sivan Temple, stands as a beacon of spiritual
                enlightenment on Kallang Road in Singapore. Established on
                January 1, 1888, this sacred temple is dedicated to Lord Shiva
                and serves as a vital spiritual center for the Tamil community.
              </p>
              <div className="space-y-4 mb-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <History className="w-6 h-6 text-maroon mt-1" />
                  <div>
                    <h3 className="font-poppins font-semibold text-brown">
                      Rich Heritage
                    </h3>
                    <p className="text-brown/80">
                      Founded by Hindu employees of the Municipal Gasworks
                      depot, the temple received its 99-year lease in 1909,
                      covering 8,255 sqft of sacred ground.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-start gap-3"
                >
                  <MapPin className="w-6 h-6 text-maroon mt-1" />
                  <div>
                    <h3 className="font-poppins font-semibold text-brown">
                      Historical Location
                    </h3>
                    <p className="text-brown/80">
                      Located near the historic Kallang Gasworks, the temple
                      served the spiritual needs of the growing Hindu community
                      in the area.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-start gap-3"
                >
                  <Clock className="w-6 h-6 text-maroon mt-1" />
                  <div>
                    <h3 className="font-poppins font-semibold text-brown">
                      Continuous Growth
                    </h3>
                    <p className="text-brown/80">
                      Major renovations in 1937 and 1974 have preserved and
                      enhanced the temple's beauty, maintaining its spiritual
                      significance for generations.
                    </p>
                  </div>
                </motion.div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-maroon text-white px-6 py-3 rounded-full hover:bg-maroon/90 transition flex items-center gap-2"
                onClick={() => (window.location.href = "/about-us")}
              >
                Learn More About Our History
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Features Grid
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div> */}
      </div>
    </section>
  );
}

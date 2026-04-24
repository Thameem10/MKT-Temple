import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Flame, Gift, BookOpen, IndianRupee } from "lucide-react";
import { getApiService } from "../services/services";

interface Service {
  id: string;
  name: string;
  name_in_tamil: string;
  description: string;
  price: number;
  icon: any;
  duration: string;
  benefits: string[];
  requirements: string[];
}

const iconMap: Record<string, React.ElementType> = {
  Star,
  Flame,
  Gift,
  BookOpen
};

export function Services() {
  const IconRenderer: React.FC<{
    iconName: string;
    props?: React.SVGProps<SVGSVGElement>;
  }> = ({ iconName, props }) => {
    const Icon =
      iconMap[iconName as keyof typeof iconMap] || (() => <div>Icon</div>);
    return <Icon {...props} />;
  };
  const [services, setServices] = useState<Service[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = async () => {
    try {
      const response = await getApiService();
      if (Array.isArray(response.data.data.services)) {
        setServices(response.data.data.services);
      } else {
        setServices([]);
        setError(`Failed to load services. Please try again later.`);
      }
    } catch (error) {
      setServices([]);
      setError(`Failed to load services. Please try again later.`);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <section className="pb-12 bg-gradient-to-b from-cream to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 mb-4"
          >
            <Star className="w-8 h-8 text-maroon" />
            <h2 className="text-3xl font-poppins font-bold text-brown">
              Temple Services
            </h2>
          </motion.div>
          <p className="text-lg text-brown/80 max-w-2xl mx-auto">
            Experience divine blessings through our carefully curated selection
            of traditional temple services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="w-12 h-12 bg-maroon/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-maroon/20 transition-colors">
                  {/* <service.icon className="w-6 h-6 text-maroon" /> */}
                  <IconRenderer
                    iconName={service.icon}
                    props={{ className: "w-6 h-6 text-maroon" }}
                  />
                </div>
                <h3 className="font-poppins font-bold text-xl text-brown mb-1">
                  {service.name}
                </h3>
                <p className="tamil-text text-lg text-maroon mb-2">
                  {service.name_in_tamil}
                </p>
                <p className="text-brown/70 mb-4">{service.description}</p>
                <div className="flex items-center gap-4 mb-4">
                  {service.id !== "prasadam" && (
                    <div className="flex flex-row bg-cream px-3 py-1 rounded-full text-maroon/90 text-sm font-medium">
                      <p className="w-5 h-4 gap-1">S$</p>
                      {service.price}
                    </div>
                  )}
                  <div className="bg-cream px-3 py-1 rounded-full text-maroon/90 text-sm font-medium">
                    {service.duration}
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <p className="tamil-text text-lg text-maroon mb-2">
                    Requirements :
                  </p>

                  <p className="text-sm text-brown/80">
                    {service.requirements.join(", ")}
                  </p>
                </div>
                <div className="space-y-2 mt-4">
                  <p className="tamil-text text-lg text-maroon mb-2">
                    Benefits :
                  </p>

                  <p className="text-sm text-brown/80">
                    {service.benefits.join(", ")}
                  </p>
                </div>
              </div>

              {/* <div className="p-6 mt-auto">
                <Link
                  to="/bookings"
                  className="block w-full bg-maroon text-white py-2 rounded-lg font-medium hover:bg-maroon/90 transition-colors text-center"
                >
                  Book Now
                </Link>
              </div> */}
            </motion.div>
          ))}
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-cream rounded-xl p-8 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="font-poppins font-bold text-2xl text-brown mb-4">
              Need Help Choosing a Service?
            </h3>
            <p className="text-brown/80 mb-6">
              Our temple priests are available to guide you in selecting the
              most appropriate service based on your spiritual needs and
              specific requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/bookings"
                className="bg-maroon text-white px-6 py-3 rounded-full font-medium hover:bg-maroon/90 transition-colors flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Schedule Consultation
              </Link>
              <Link
                to="/contact"
                className="bg-white text-maroon px-6 py-3 rounded-full font-medium hover:bg-cream transition-colors flex items-center gap-2"
              >
                <Users className="w-5 h-5" />
                Contact Us
              </Link>
              <button className="bg-white text-maroon px-6 py-3 rounded-full font-medium hover:bg-cream transition-colors flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Service Guide
              </button>
            </div>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}

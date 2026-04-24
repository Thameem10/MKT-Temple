import { motion } from "framer-motion";
import {
  History,
  Users,
  Landmark,
  ScrollText,
  Download,
  ExternalLink
} from "lucide-react";

export function AboutUs() {
  const committeeMembers = [
    {
      name: "Mr. Ramachandran",
      position: "Chairman",
      description: "Serving since 2015, leading temple development initiatives"
    },
    {
      name: "Mrs. Lakshmi Priya",
      position: "Secretary",
      description: "Managing temple operations and community relations"
    },
    {
      name: "Mr. Venkatesh",
      position: "Treasurer",
      description: "Overseeing financial management and transparency"
    },
    {
      name: "Dr. Sundaram",
      position: "Committee Member",
      description: "Cultural programs and education coordinator"
    }
  ];

  const financialReports = [
    {
      year: "2025",
      title: "Annual Financial Statement",
      description: "Detailed income and expenditure report"
    },
    {
      year: "2025",
      title: "Audit Report",
      description: "Independent auditor's assessment"
    },
    {
      year: "2025",
      title: "Annual Financial Statement",
      description: "Previous year's financial overview"
    }
  ];

  return (
    <section className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4">
        {/* Temple History Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 mb-4">
              <History className="w-8 h-8 text-maroon" />
              <h1 className="text-4xl font-poppins font-bold text-brown">
                Our History
              </h1>
            </div>
            <p className="text-lg text-brown/80 max-w-3xl mx-auto">
              Discover the rich heritage and spiritual journey of Sri Manmatha
              Karuneshvarar Temple
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-poppins font-bold text-brown mb-4">
                Early Beginnings
              </h2>
              <p className="text-brown/80 mb-4">
                Established on January 1, 1888, by Hindu employees of the
                Municipal Gasworks depot, our temple has been a beacon of
                spiritual enlightenment for over 135 years. The temple received
                its 99-year lease in 1909, covering 8,255 sqft of sacred ground.
              </p>
              <p className="text-brown/80">
                The temple's architecture reflects traditional South Indian
                temple design, with intricate carvings and sacred motifs that
                have been carefully preserved through generations.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-poppins font-bold text-brown mb-4">
                Growth & Development
              </h2>
              <p className="text-brown/80 mb-4">
                Major renovations in 1937 and 1974 have enhanced the temple's
                beauty while preserving its historical significance. The temple
                has grown from a small shrine to a major spiritual center,
                serving thousands of devotees.
              </p>
              <p className="text-brown/80">
                Today, the temple stands as a testament to the devotion and
                perseverance of the Hindu community, continuing to serve as a
                vital center for worship and cultural preservation.
              </p>
            </div>
          </div>
        </motion.div>
        {/* Management Committee Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-0 md:space-x-1 lg:space-x-3 mb-4">
              <Users className="w-11 h-11 md:w-8 md:h-8 lg:w-8 lg:h-8 text-maroon" />
              <h2 className="text-2xl font-poppins font-bold text-brown w-56 md:w-full lg:w-full">
                Management Committee
              </h2>
            </div>
            <p className="text-lg text-brown/80 max-w-3xl mx-auto">
              Meet our dedicated team of volunteers who manage and maintain the
              temple
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {committeeMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="w-16 h-16 bg-maroon/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-maroon" />
                </div>
                <h3 className="text-xl font-poppins font-bold text-brown mb-2">
                  {member.name}
                </h3>
                <p className="text-maroon font-medium mb-2">
                  {member.position}
                </p>
                <p className="text-brown/70">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        {/* Financial Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <div className="text-center mb-12 mt-16">
            <div className="inline-flex items-center space-x-0 md:space-x-1 lg:space-x-3 mb-4">
              <Landmark className="w-11 h-11 md:w-8 md:h-8 lg:w-8 lg:h-8 text-maroon" />
              <h2 className="text-2xl font-poppins font-bold text-brown w-52 md:w-full lg:w-full">
                Financial Information
              </h2>
            </div>
            <p className="text-lg text-brown/80 max-w-3xl mx-auto">
              Transparency in financial management and utilization of resources
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {financialReports.map((report, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-maroon/10 rounded-lg p-6 hover:border-maroon/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <ScrollText className="w-6 h-6 text-maroon" />
                    <span className="bg-maroon/10 text-maroon px-3 py-1 rounded-full text-sm">
                      {report.year}
                    </span>
                  </div>
                  <h3 className="font-poppins font-bold text-lg text-brown mb-2">
                    {report.title}
                  </h3>
                  <p className="text-brown/70 mb-4">{report.description}</p>
                  <button className="flex items-center gap-2 text-maroon hover:text-maroon/80 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-cream rounded-lg">
              <h3 className="font-poppins font-bold text-xl text-brown mb-4">
                Financial Transparency
              </h3>
              <p className="text-brown/80 mb-4">
                We maintain complete transparency in all financial matters. Our
                accounts are audited annually by certified accountants, and
                reports are made available to all stakeholders.
              </p>
              <button className="flex items-center gap-2 text-maroon hover:text-maroon/80 transition-colors">
                <ExternalLink className="w-4 h-4" />
                <span>View Detailed Financial Policy</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

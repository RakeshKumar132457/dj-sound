"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import PageHeader from "@/components/common/PageHeader";
import ServiceDetail from "@/components/services/ServiceDetail";
import ContactCTA from "@/components/home/ContactCTA";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiMusic, FiUsers, FiHeart, FiTruck } from "react-icons/fi";

export default function ServicesPage() {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const services = [
    {
      id: "jagran",
      title: t("services.jagran.title"),
      description: t("services.jagran.description"),
      icon: <FiMusic className="w-12 h-12" />,
      image: "https://placehold.co/1200x800",
      features: [
        "High-quality sound system with clear vocals",
        "Professional microphones for singers and speakers",
        "Backup power options for uninterrupted performance",
        "Ambient lighting setup for the event area",
        "Experienced technicians for smooth operation",
        "Custom setup based on venue size and requirements",
      ],
      color: "from-primary-400 to-primary-600",
    },
    {
      id: "satsang",
      title: t("services.satsang.title"),
      description: t("services.satsang.description"),
      icon: <FiUsers className="w-12 h-12" />,
      image: "https://placehold.co/1200x800",
      features: [
        "Premium sound equipment for clear devotional music",
        "Multiple microphone setup for speakers and performers",
        "Balanced sound distribution for large gatherings",
        "Subtle lighting arrangements for spiritual ambiance",
        "Technical support throughout the event",
        "Setup and dismantling handled professionally",
      ],
      color: "from-secondary-400 to-secondary-600",
    },
    {
      id: "wedding",
      title: t("services.wedding.title"),
      description: t("services.wedding.description"),
      icon: <FiHeart className="w-12 h-12" />,
      image: "https://placehold.co/1200x800",
      features: [
        "Complete DJ setup with premium sound system",
        "Extensive music library covering all genres and preferences",
        "Professional lighting systems including laser and LED options",
        "Customized playlist creation for different wedding events",
        "Announcements and coordination for wedding ceremonies",
        "State-of-the-art equipment for exceptional sound quality",
      ],
      color: "from-accent-400 to-accent-600",
    },
    {
      id: "mobile",
      title: t("services.mobile.title"),
      description: t("services.mobile.description"),
      icon: <FiTruck className="w-12 h-12" />,
      image: "https://placehold.co/1200x800",
      features: [
        "Mobile sound system mounted on decorated vehicles",
        "High-power speakers for outdoor environments",
        "Battery-backed systems for continuous operation",
        "Energetic baraat and procession music selection",
        "Coordination with wedding planners and photographers",
        "Experienced DJs to keep the energy high",
      ],
      color: "from-primary-600 to-secondary-600",
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title={t("services.title")}
        subtitle={t("services.subtitle")}
        bgImage="https://placehold.co/1920x600"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <ServiceDetail key={service.id} service={service} isReversed={index % 2 !== 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="section-title mx-auto after:left-1/2 after:-translate-x-1/2">
              Service Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the right package for your event requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-aos="fade-up">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-primary-100 p-6 text-center">
                <h3 className="text-2xl font-bold text-primary-700">Basic Package</h3>
                <div className="text-4xl font-bold mt-4 text-primary-800">₹15,000</div>
                <div className="text-primary-600 mt-1">per event</div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Standard sound system
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Up to 4 hours of service
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Basic lighting setup
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    1 technician
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-xl overflow-hidden transform scale-105 z-10 border-2 border-primary-500">
              <div className="bg-primary-600 p-6 text-center text-white">
                <div className="inline-block bg-white text-primary-600 px-3 py-1 rounded-full text-sm font-bold mb-2">
                  MOST POPULAR
                </div>
                <h3 className="text-2xl font-bold">Standard Package</h3>
                <div className="text-4xl font-bold mt-4">₹25,000</div>
                <div className="text-primary-100 mt-1">per event</div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Premium sound system
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Up to 8 hours of service
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Advanced lighting effects
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    2 technicians
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Backup equipment
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-accent-400 to-accent-600 p-6 text-center text-white">
                <h3 className="text-2xl font-bold">Premium Package</h3>
                <div className="text-4xl font-bold mt-4">₹40,000</div>
                <div className="text-accent-100 mt-1">per event</div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Top-tier sound system
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Unlimited hours (full day)
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Premium lighting show
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    3-4 technicians
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Complete backup systems
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Custom effects & props
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}

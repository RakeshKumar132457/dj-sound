"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import PageHeader from "@/components/common/PageHeader";
import EquipmentCard from "@/components/equipment/EquipmentCard";
import ContactCTA from "@/components/home/ContactCTA";
import AOS from "aos";
import "aos/dist/aos.css";
import { FiMusic, FiRadio, FiVideo, FiMonitor } from "react-icons/fi";

export default function EquipmentPage() {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const categories = [
    {
      id: "sound",
      title: "Sound Systems",
      icon: <FiMusic className="w-8 h-8" />,
      equipment: [
        {
          id: "jbl-speakers",
          name: "JBL SRX Speakers",
          description:
            "Professional-grade speakers with exceptional clarity and power for large venues.",
          specs: [
            "2000W RMS Power",
            "136dB Max SPL",
            "20Hz-20kHz Frequency Response",
            "Built-in DSP",
          ],
          image: "https://placehold.co/600x400",
        },
        {
          id: "yamaha-mixer",
          name: "Yamaha MGP32X Mixer",
          description: "Premium analog mixer with digital effects for versatile sound control.",
          specs: [
            "32 Input Channels",
            "16 Mic Preamps",
            "USB Audio Interface",
            "Dual Digital Effects Processors",
          ],
          image: "https://placehold.co/600x400",
        },
        {
          id: "shure-mics",
          name: "Shure SM58 Microphones",
          description:
            "Industry-standard vocal microphones with exceptional durability and sound quality.",
          specs: [
            "Cardioid Polar Pattern",
            "Pneumatic Shock Mount",
            "50Hz-15kHz Frequency Response",
            "Built-in Spherical Wind Filter",
          ],
          image: "https://placehold.co/600x400",
        },
      ],
    },
    {
      id: "lighting",
      title: "Lighting Equipment",
      icon: <FiMonitor className="w-8 h-8" />,
      equipment: [
        {
          id: "par-lights",
          name: "LED PAR Lights",
          description:
            "High-brightness RGB LED lights for versatile color effects and ambiance creation.",
          specs: ["RGBW Color Mixing", "DMX Control", "25° Beam Angle", "Sound-Activated Modes"],
          image: "https://placehold.co/600x400",
        },
        {
          id: "moving-heads",
          name: "Moving Head Lights",
          description: "Dynamic automated lights with precise movement and powerful beam effects.",
          specs: [
            "540° Pan / 270° Tilt",
            "7 Colors + White",
            "8 Replaceable Gobos",
            "Prism Effect",
          ],
          image: "https://placehold.co/600x400",
        },
      ],
    },
    {
      id: "dj",
      title: "DJ Equipment",
      icon: <FiRadio className="w-8 h-8" />,
      equipment: [
        {
          id: "pioneer-cdj",
          name: "Pioneer CDJ-2000NXS2",
          description:
            "Professional DJ multimedia player with advanced features for seamless performance.",
          specs: [
            "7-Inch Touch Screen",
            "Multi-format Playback",
            "Pro DJ Link",
            "Quantize Function",
          ],
          image: "https://placehold.co/600x400",
        },
        {
          id: "pioneer-mixer",
          name: "Pioneer DJM-900NXS2",
          description:
            "Industry-standard 4-channel DJ mixer with premium sound quality and effects.",
          specs: ["64-Bit Digital Signal Processing", "Sound Color FX", "Beat FX", "Pro DJ Link"],
          image: "https://placehold.co/600x400",
        },
      ],
    },
    {
      id: "mobile",
      title: "Mobile Setup",
      icon: <FiVideo className="w-8 h-8" />,
      equipment: [
        {
          id: "battery-system",
          name: "Mobile Battery System",
          description: "High-capacity battery system for powering outdoor and mobile sound setups.",
          specs: [
            "3000W Power Output",
            "8-10 Hours Runtime",
            "Multiple Output Types",
            "Fast Charging Capability",
          ],
          image: "https://placehold.co/600x400",
        },
        {
          id: "vehicle-mount",
          name: "Vehicle Mounting System",
          description:
            "Custom-designed racks and mounts for safely securing equipment on vehicles.",
          specs: [
            "Heavy-duty Steel Construction",
            "Vibration Dampening",
            "Quick-Release Mechanisms",
            "Weather Resistant",
          ],
          image: "https://placehold.co/600x400",
        },
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title={t("equipment.title")}
        subtitle={t("equipment.subtitle")}
        bgImage="https://placehold.co/1920x600"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
            <p className="text-xl text-gray-700 mb-8">{t("equipment.description")}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="text-primary-600 text-5xl font-bold mb-2">50+</div>
                <div className="text-gray-700">Speakers</div>
              </div>
              <div className="text-center">
                <div className="text-primary-600 text-5xl font-bold mb-2">20+</div>
                <div className="text-gray-700">Amplifiers</div>
              </div>
              <div className="text-center">
                <div className="text-primary-600 text-5xl font-bold mb-2">100+</div>
                <div className="text-gray-700">Light Fixtures</div>
              </div>
              <div className="text-center">
                <div className="text-primary-600 text-5xl font-bold mb-2">30+</div>
                <div className="text-gray-700">Microphones</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {categories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`py-20 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center mb-12" data-aos="fade-up">
              <div className="bg-primary-100 p-4 rounded-full text-primary-600 mr-4">
                {category.icon}
              </div>
              <h2 className="text-3xl font-bold">{category.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.equipment.map((item, itemIndex) => (
                <div key={item.id} data-aos="fade-up" data-aos-delay={itemIndex * 100}>
                  <EquipmentCard equipment={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 bg-primary-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="section-title">Technical Support</h2>
              <p className="text-lg text-gray-700 mb-6">
                Our team includes experienced technicians who ensure all equipment is properly set
                up and functioning flawlessly throughout your event. We provide:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-600 mr-2 mt-1"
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
                  <div>
                    <h3 className="font-semibold text-lg text-gray-500">
                      Pre-event Setup & Testing
                    </h3>
                    <p className="text-gray-600">
                      We arrive well before the event starts to set up and thoroughly test all
                      equipment.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-600 mr-2 mt-1"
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
                  <div>
                    <h3 className="font-semibold text-lg text-gray-500">On-site Technical Team</h3>
                    <p className="text-gray-600">
                      Skilled technicians remain present throughout the event to handle any
                      technical requirements.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-600 mr-2 mt-1"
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
                  <div>
                    <h3 className="font-semibold text-lg text-gray-500">Backup Equipment</h3>
                    <p className="text-gray-600">
                      We always bring backup equipment to ensure there are no disruptions even in
                      case of technical issues.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-primary-600 mr-2 mt-1"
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
                  <div>
                    <h3 className="font-semibold text-lg text-gray-500">
                      Professional Dismantling
                    </h3>
                    <p className="text-gray-600">
                      After the event concludes, our team efficiently packs up all equipment with
                      minimal disruption.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative" data-aos="fade-left">
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="https://placehold.co/800x600"
                  alt="Technical team setting up equipment"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-500 rounded-lg z-[-1]" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent-500 rounded-lg z-[-1]" />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";

import {
  Cpu,
  RadioTower,
  Cloud,
  Bot,
} from "lucide-react";

const services = [
  {
    title: "Smart Energy",
    description:
      "Reliable and sustainable energy infrastructure solutions for businesses, institutions, and communities.",
    icon: Cpu,
  },

  {
    title: "Connectivity Infrastructure",
    description:
      "High-performance wireless and network infrastructure solutions that keep your systems connected everywhere.",
    icon: RadioTower,
  },

  {
    title: "Cloud & Computing",
    description:
      "Scalable cloud, computing, and data-center solutions designed for performance, resilience, and growth.",
    icon: Cloud,
  },

  {
    title: "Automation & AI",
    description:
      "Intelligent automation and AI-powered systems that optimize operations, efficiency, and decision-making.",
    icon: Bot,
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main>
        
        <section className="bg-[#020817] text-white py-20">

          <div className="container-custom pt-10">

            <div className="text-center mb-16">

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                What We Do
              </p>

              <h2 className="text-5xl font-bold mb-6">
                Solutions Built
                for the Future
              </h2>

              <p className="text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Cloudalign delivers reliable, scalable, and sustainable infrastructure solutions across energy, connectivity, cloud computing, and automation.
              </p>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <div
                    key={index}
                    className="
                      bg-white/5
                      border
                      border-white/10
                      rounded-3xl
                      p-8
                      hover:border-cyan-500/40
                      hover:bg-white/10
                      transition
                      duration-300
                      group
                    "
                  >

                    <div
                      className="
                        w-16
                        h-16
                        rounded-2xl
                        bg-cyan-500/10
                        flex
                        items-center
                        justify-center
                        mb-6
                        group-hover:bg-cyan-500/20
                        transition
                      "
                    >
                      <Icon
                        size={32}
                        className="text-cyan-400"
                      />
                    </div>

                    <h3 className="text-2xl font-semibold mb-4">
                      {service.title}
                    </h3>

                    <p className="text-slate-300 leading-relaxed">
                      {service.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";

const projects = [
  {
    title: "Solar Infrastructure Deployment",
    category: "Energy",
    description:
      "Large-scale solar infrastructure solutions designed for sustainable and reliable power delivery.",
    image:
      "/images/hero/hero-main.png",
  },

  {
    title: "Enterprise Network Deployment",
    category: "Connectivity",
    description:
      "High-performance wireless and enterprise network infrastructure for mission-critical operations.",
    image:
      "/images/hero/hero-main.png",
  },

  {
    title: "Cloud Data Center Solutions",
    category: "Cloud & Computing",
    description:
      "Scalable and resilient computing infrastructure solutions optimized for uptime and performance.",
    image:
      "/images/hero/hero-main.png",
  },

  {
    title: "Automation & Smart Monitoring",
    category: "Automation",
    description:
      "Intelligent monitoring and automation systems for operational efficiency and predictive maintenance.",
    image:
      "/images/hero/hero-main.png",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-[#020817] text-white py-20">

          <div className="container-custom pt-10">

            <div className="text-center mb-16">

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                Featured Work
              </p>

              <h2 className="text-5xl font-bold mb-6">
                Engineering Projects
                Built for Reliability
              </h2>

              <p className="text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Cloudalign develops future-ready infrastructure projects focused on performance, sustainability, connectivity, and intelligent operations.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-10">

              {projects.map((project, index) => (
                <div
                  key={index}
                  className="
                    bg-white/5
                    backdrop-blur-xl
                    border
                    border-white/10
                    rounded-3xl
                    overflow-hidden
                    hover:border-cyan-500/40
                    transition
                    duration-300
                    group
                  "
                >

                  <div
                    className="h-72 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        `url(${project.image})`,
                    }}
                  />

                  <div className="p-8">

                    <p className="text-cyan-400 text-sm uppercase tracking-[3px] mb-3">
                      {project.category}
                    </p>

                    <h3 className="text-3xl font-semibold mb-4 group-hover:text-cyan-400 transition">
                      {project.title}
                    </h3>

                    <p className="text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
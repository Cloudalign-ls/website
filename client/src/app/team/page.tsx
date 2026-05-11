import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";

const teamMembers = [
  {
    name: "Rethabile Mabaso",
    role: "Managing Director",
    image: "/images/hero/hero-main.png",
  },

  {
    name: "Sebuoeng Lethaha",
    role: "Office Administrator",
    image: "/images/hero/hero-main.png",
  },

  {
    name: "Thibello Letseka",
    role: "Solutions Architect",
    image: "/images/hero/hero-main.png",
  },


  {
    name: "Tiisetso Moroke",
    role: "Project Coordinator",
    image: "/images/hero/hero-main.png",
  },

  {
    name: "Ts'epo Masita",
    role: "Maintenance Manager",
    image: "/images/hero/hero-main.png",
  },
];

export default function TeamPage() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-[#020817] text-white py-20">

          <div className="container-custom pt-10">

            <div className="text-center mb-16">

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                Leadership & Expertise
              </p>

              <h2 className="text-5xl font-bold mb-6">
                The People Behind
                Cloudalign
              </h2>

              <p className="text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Our team combines engineering expertise, innovation, and operational excellence to deliver future-ready infrastructure solutions.
              </p>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {teamMembers.map((member, index) => (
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
                    className="h-80 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        `url(${member.image})`,
                    }}
                  />

                  <div className="p-6 text-center">

                    <h3 className="text-2xl font-semibold mb-2 group-hover:text-cyan-400 transition">
                      {member.name}
                    </h3>

                    <p className="text-cyan-400">
                      {member.role}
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
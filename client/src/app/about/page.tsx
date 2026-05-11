import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-[#020817] text-white py-20">

          <div className="container-custom grid md:grid-cols-2 gap-16 pt-10">

            <div>

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                Who We Are
              </p>

              <h2 className="text-4xl font-bold mb-6">
                Engineering Innovation
                for a Connected Future
              </h2>

              <p className="text-slate-300 leading-relaxed mb-6">
                Cloudalign is a technology-driven engineering company focused on delivering reliable infrastructure solutions across energy, connectivity, cloud computing, and intelligent automation.
              </p>

              <p className="text-slate-300 leading-relaxed">
                We combine innovation, sustainability, and technical expertise to help organizations build resilient and future-ready systems.
              </p>

            </div>

            <div className="space-y-8">

              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

                <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
                  Our Mission
                </h3>

                <p className="text-slate-300 leading-relaxed">
                  To design, deploy, and support reliable infrastructure that keeps our customers powered and connected.
                </p>

              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

                <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
                  Our Vision
                </h3>

                <p className="text-slate-300 leading-relaxed">
                  A world that is always powered and connected.
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
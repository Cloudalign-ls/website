import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";

const products = [
  {
    name: "Enterprise Network Switch",
    category: "Networking",
    price: "R 18,500",
    image: "/images/hero/hero-main.png",
  },

  {
    name: "Solar Power Solution",
    category: "Energy",
    price: "R 42,000",
    image: "/images/hero/hero-main.png",
  },

  {
    name: "Cloud Server Infrastructure",
    category: "Cloud Computing",
    price: "R 65,000",
    image: "/images/hero/hero-main.png",
  },

  {
    name: "AI Monitoring System",
    category: "Automation",
    price: "R 24,000",
    image: "/images/hero/hero-main.png",
  },
];

export default function EcommercePage() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-[#020817] text-white py-20">

          <div className="container-custom pt-10">

            <div className="text-center mb-16">

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                Products & Solutions
              </p>

              <h2 className="text-5xl font-bold mb-6">
                Infrastructure Technology
                Marketplace
              </h2>

              <p className="text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Browse enterprise-grade products and infrastructure solutions designed for reliability, performance, and sustainability.
              </p>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {products.map((product, index) => (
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
                    className="h-64 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        `url(${product.image})`,
                    }}
                  />

                  <div className="p-6">

                    <p className="text-cyan-400 text-sm uppercase tracking-[3px] mb-3">
                      {product.category}
                    </p>

                    <h3 className="text-2xl font-semibold mb-4 group-hover:text-cyan-400 transition">
                      {product.name}
                    </h3>

                    <p className="text-3xl font-bold mb-6">
                      {product.price}
                    </p>

                    <button
                      className="
                        w-full
                        bg-cyan-500
                        hover:bg-cyan-600
                        rounded-2xl
                        py-3
                        font-semibold
                        transition
                        duration-300
                      "
                    >
                      Request Quote
                    </button>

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
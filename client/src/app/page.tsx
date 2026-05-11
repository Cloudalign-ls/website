import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>

        <section
          className="
          relative
          min-h-[65.8vh]
          bg-cover
          bg-center
          bg-no-repeat
          bg-fixed
          flex
          items-start
          pt-0
        "
          style={{
            backgroundImage:
              "url('/images/hero/hero-main.png')",
          }}
        >

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/30" />

              <div className="container-custom relative z-10 pt-20">

                  <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-6">
                  Sustainable. Secure. Reliable.
                  </p>

                  <h1 className="text-white text-4xl md:text-[3rem] font-extrabold leading-tight max-w-4xl">
                  Sustainable, Secure Uptime for You and Your Business
                  </h1>

                  <p className="text-slate-200 text-base mt-5 max-w-xl leading-relaxed">
                  Cloudalign delivers smart infrastructure solutions
                  in energy, connectivity, computing, and automation
                  to ensure your systems perform reliably —
                  every hour, every day.
                  </p>

              </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
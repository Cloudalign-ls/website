import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";

import {
  Quote,
} from "lucide-react";

const testimonials = [
  {
    name: "Mpho Ramakatsa",
    location: "Maseru, Lesotho",
    feedback:
      "Cloudalign delivered reliable infrastructure solutions that significantly improved our operational efficiency and connectivity.",
  },

  {
    name: "Lineo Thabane",
    location: "Berea, Lesotho",
    feedback:
      "Professional team, excellent technical expertise, and outstanding support throughout our deployment project.",
  },

  {
    name: "Kabelo Molefi",
    location: "Mafeteng, Lesotho",
    feedback:
      "Their intelligent automation systems helped streamline our operations and improve system reliability.",
  },

  {
    name: "Nthabiseng Mokhethi",
    location: "Leribe, Lesotho",
    feedback:
      "Cloudalign provided scalable and future-ready solutions tailored perfectly to our infrastructure needs.",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-[#020817] text-white py-20">

          <div className="container-custom pt-10">

            <div className="text-center mb-16">

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                Client Feedback
              </p>

              <h2 className="text-5xl font-bold mb-6">
                Trusted by
                Businesses & Organizations
              </h2>

              <p className="text-slate-300 max-w-3xl mx-auto leading-relaxed">
                We pride ourselves on delivering reliable, innovative, and sustainable infrastructure solutions that create long-term value.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-8">

              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="
                    bg-white/5
                    backdrop-blur-xl
                    border
                    border-white/10
                    rounded-3xl
                    p-10
                    hover:border-cyan-500/40
                    transition
                    duration-300
                  "
                >

                  <div className="mb-6">

                    <div
                      className="
                        w-16
                        h-16
                        rounded-2xl
                        bg-cyan-500/10
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Quote
                        size={32}
                        className="text-cyan-400"
                      />
                    </div>

                  </div>

                  <p className="text-slate-300 leading-relaxed text-lg mb-8">
                    "{testimonial.feedback}"
                  </p>

                  <div>

                    <h3 className="text-2xl font-semibold mb-2">
                      {testimonial.name}
                    </h3>

                    <p className="text-cyan-400">
                      {testimonial.location}
                    </p>

                  </div>

                </div>
              ))}

            </div>

            {/* Future Submission Section */}

            <div
              className="
                mt-20
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-10
                text-center
              "
            >

              <h3 className="text-4xl font-bold mb-6">
                Share Your Experience
              </h3>

              <p className="text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
                We value client feedback. In the future, customers will be able to submit testimonials directly through this platform for review and approval.
              </p>

              <button
                className="
                  bg-cyan-500
                  hover:bg-cyan-600
                  px-10
                  py-4
                  rounded-2xl
                  font-semibold
                  transition
                  duration-300
                "
              >
                Coming Soon
              </button>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
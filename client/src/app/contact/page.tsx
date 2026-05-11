import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-[#020817] text-white py-20">

          <div className="container-custom grid lg:grid-cols-2 gap-16 pt-10">

            {/* Contact Information */}

            <div>

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                Reach Out
              </p>

              <h2 className="text-5xl font-bold mb-8">
                Let’s Build
                Something Reliable
              </h2>

              <p className="text-slate-300 leading-relaxed mb-10 max-w-xl">
                Whether you need infrastructure solutions, connectivity systems, cloud services, or intelligent automation — our team is ready to help.
              </p>

              <div className="space-y-8">

                <div className="flex items-start gap-5">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center">
                    <MapPin
                      size={28}
                      className="text-cyan-400"
                    />
                  </div>

                  <div>

                    <h3 className="text-2xl font-semibold mb-2">
                      Location
                    </h3>

                    <p className="text-slate-300">
                      Khubetsoana, Lerakong, Berea
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-5">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center">
                    <Phone
                      size={28}
                      className="text-cyan-400"
                    />
                  </div>

                  <div>

                    <h3 className="text-2xl font-semibold mb-2">
                      Phone
                    </h3>

                    <p className="text-slate-300">
                      +266 5813 1235
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-5">

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center">
                    <Mail
                      size={28}
                      className="text-cyan-400"
                    />
                  </div>

                  <div>

                    <h3 className="text-2xl font-semibold mb-2">
                      Email
                    </h3>

                    <p className="text-slate-300">
                      info@cloudalign.co.ls
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* Contact Form */}

            <div
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-10
              "
            >

              <h3 className="text-3xl font-semibold mb-8">
                Send a Message
              </h3>

              <form className="space-y-6">

                <div>

                  <label className="block mb-2 text-sm text-slate-300">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your full name"
                    className="
                      w-full
                      bg-white/5
                      border
                      border-white/10
                      rounded-2xl
                      px-5
                      py-4
                      text-white
                      outline-none
                      focus:border-cyan-500
                    "
                  />

                </div>

                <div>

                  <label className="block mb-2 text-sm text-slate-300">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="
                      w-full
                      bg-white/5
                      border
                      border-white/10
                      rounded-2xl
                      px-5
                      py-4
                      text-white
                      outline-none
                      focus:border-cyan-500
                    "
                  />

                </div>

                <div>

                  <label className="block mb-2 text-sm text-slate-300">
                    Message
                  </label>

                  <textarea
                    rows={5}
                    placeholder="Write your message..."
                    className="
                      w-full
                      bg-white/5
                      border
                      border-white/10
                      rounded-2xl
                      px-5
                      py-4
                      text-white
                      outline-none
                      focus:border-cyan-500
                    "
                  />

                </div>

                <button
                  className="
                    w-full
                    bg-cyan-500
                    hover:bg-cyan-600
                    rounded-2xl
                    py-4
                    font-semibold
                    text-lg
                    transition
                    duration-300
                  "
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}
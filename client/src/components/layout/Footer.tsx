import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        bg-[#020817CC]
        backdrop-blur-xl
        border-t
        border-white/10
        text-white
      "
    >

      <div className="container-custom py-4">

        <div className="grid md:grid-cols-3 gap-6 items-start">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-bold mb-2">
              <span className="text-white">
                Cloud
              </span>

              <span className="text-cyan-500">
                align
              </span>
            </h2>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Sustainable, Secure Uptime
              for You and Your Business.
            </p>

            <div className="flex gap-3 mt-5">

              <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:border-cyan-500 hover:text-cyan-500 transition cursor-pointer">
                <a href="https://www.linkedin.com/company/cloudalignlesotho/posts/?feedView=all" 
                target="_blank"><FaLinkedinIn size={16} /></a>
              </div>

              <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:border-cyan-500 hover:text-cyan-500 transition cursor-pointer">
                <a href="https://www.facebook.com/profile.php?id=61566308195920" 
                target="_blank"><FaFacebookF size={16} /></a>
              </div>

              <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:border-cyan-500 hover:text-cyan-500 transition cursor-pointer">
                <a href="https://www.instagram.com/cloudalign_ls/"
                target="_blank"><FaInstagram size={16} /></a>
              </div>

              <a
                href="https://www.google.com/maps?q=-29.273697,27.529179"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-10
                  h-10
                  rounded-full
                  border
                  border-slate-700
                  flex
                  items-center
                  justify-center
                  hover:border-cyan-500
                  hover:text-cyan-500
                  transition
                  cursor-pointer
                "
              >
                <FaMapMarkerAlt size={16} />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold mb-3">
              Quick Links
            </h3>

            <ul className="grid grid-cols-2 gap-y-2 text-slate-400 text-sm">

              <a href="/"><li className="hover:text-cyan-500 transition cursor-pointer">
                Home
              </li></a>

              <a href="/testimonials"><li className="hover:text-cyan-500 transition cursor-pointer">
                Testimonials
              </li></a>

              <a href="/ecommerce"><li className="hover:text-cyan-500 transition cursor-pointer">
                E-Commerce
              </li></a>

              <a href="/team"><li className="hover:text-cyan-500 transition cursor-pointer">
                Team
              </li></a>

              <a href="/services"><li className="hover:text-cyan-500 transition cursor-pointer">
                Services
              </li></a>

               <a href="/about"><li className="hover:text-cyan-500 transition cursor-pointer">
                About
              </li></a>

              <a href="/projectss"><li className="hover:text-cyan-500 transition cursor-pointer">
                Projects
              </li></a>

              <a href="/contact"><li className="hover:text-cyan-500 transition cursor-pointer">
                Contact
              </li></a>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-lg font-semibold mb-3">
              Contact
            </h3>

            <div className="space-y-3 text-slate-400 text-sm">

              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-cyan-500 mt-0.5"
                />

                <p>
                  Khubetsoana, Lerakong, Berea
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-cyan-500"
                />

                <p>+266 5813 1235</p>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-cyan-500"
                />

                <p>info@cloudalign.co.ls</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-slate-800">

        <div className="container-custom py-3 flex flex-col md:flex-row justify-between items-center gap-3">

          <p className="text-slate-500 text-sm">
            © 2026 Cloudalign. All rights reserved.
          </p>

          <p className="text-slate-500 text-sm">
            Engineering • Energy • Connectivity • Automation
          </p>

        </div>

      </div>

    </footer>
  );
}
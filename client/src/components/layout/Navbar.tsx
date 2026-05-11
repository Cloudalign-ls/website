"use client";

import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "E-Commerce", path: "/ecommerce" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Team", path: "/team" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  return (
    <nav
      className="
        w-full
        bg-transparent
        absolute
        top-0 
        left-0
        z-50
      "
    >
      <div className="container-custom flex items-center justify-between h-16">

        <div className="flex items-center gap-3">

          <Image
            src="/images/logo.png"
            alt="Cloudalign Logo"
            width={44}
            height={44}
            className="object-contain"
          />    

          <h1 className="text-4xl font-bold tracking-tight">
            <span className="text-white">
              Cloud
            </span>
            <span className="text-cyan-500">
              align
            </span>
          </h1>

        </div>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className="
              text-white
              hover:text-cyan-400
              font-medium
              transition
              duration-300
            "
            >
              {link.name}
            </Link>
          ))}
        </div>

      </div>
    </nav>
  );
}
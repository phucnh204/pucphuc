import {
  PhoneCall,
  Facebook,
  Mail,
  Globe,
} from "lucide-react";
import React from "react";

function Footer() {
  return (
      <footer className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white pt-20 pb-10 overflow-hidden">

        {/* Background glow effect */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-500/10 blur-[120px] rounded-full" />

        <div className="relative container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* ================= CONTACT ================= */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-blue-400 tracking-wide">
              Liên hệ
            </h4>

            <div className="flex flex-col gap-4 text-sm">

              <a
                  href="tel:0989861548"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <PhoneCall className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">
                Hotline và zalo: <strong className="text-white">0989 861 548</strong>
              </span>
              </a>

              <a
                  href="mailto:nguyenhuuphuc2004.ct@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300 break-all">
                Email: <strong className="text-white">
                  nguyenhuuphuc2004.ct@gmail.com
                </strong>
              </span>
              </a>

            </div>
          </div>

          {/* ================= SOCIAL ================= */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-blue-400 tracking-wide">
              Kết nối
            </h4>

            <div className="flex flex-col gap-4 text-sm">

              <a
                  href="https://www.facebook.com/huu.phuc.413186"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-blue-600/20 transition-all duration-300 hover:scale-105"
              >
                <Facebook className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">
                Facebook: <strong className="text-white">HữU PhÚc</strong>
              </span>
              </a>

              <a
                  href="/"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-amber-500/20 transition-all duration-300 hover:scale-105"
              >
                <Globe className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">
                Website PucPhuc
              </span>
              </a>

            </div>
          </div>

        </div>



      </footer>
  );
}

export default Footer;
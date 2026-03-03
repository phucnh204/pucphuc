import { Divider } from "antd/lib";
import {
  Clock,
  Facebook,
  FacebookIcon,
  Globe,
  HelpCircle,
  HelpCircleIcon,
  HelpingHand,
  MailIcon,
  MessageCircle,
  PhoneCall,
  PhoneCallIcon,
} from "lucide-react";
import React from "react";

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">


          {/* Liên hệ */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">
              Liên hệ
            </h4>
            <div className="">
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <a
                    href="/chinh-sach-bao-mat"
                    className="text-white hover:text-amber-100 hover:underline"
                >
                  <PhoneCall className="w-4 h-4 text-blue-400" />
                  <span>Hotline: 0989 861 548</span>
                </a>
                <span className="text-gray-400">|</span>
                <a
                    href="/dieu-khoan-su-dung"
                    className="text-white hover:text-amber-100 hover:underline"
                >
                  <FacebookIcon className="w-4 h-4 text-blue-400" />
                  <a
                      href="https://www.facebook.com/huu.phuc.413186"
                      className="hover:text-blue-400 transition"
                  >
                    <span>Facebook</span>
                  </a>
                </a>


              </div>
            </div>

          </div>


        </div>

        {/* Chính sách */}

      </div>
    </footer>
  );
}

export default Footer;


// import { FafacebookF, FaInstagram, FaGlobal,FaYoutube } from "react-icons";

export default function Footer() {
  return (
    <footer className="bg-[#16423C] text-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* About Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#E9B44C]">Al-Falah Hub</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            A digital platform sharing authentic Islamic knowledge, names, articles,
            and spiritual guidance to bring people closer to Deen.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-[#E9B44C]">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-[#E9B44C] transition">Home</li>
            <li className="hover:text-[#E9B44C] transition">Islamic Names</li>
            <li className="hover:text-[#E9B44C] transition">Articles</li>
            <li className="hover:text-[#E9B44C] transition">Zakat Calculator</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-[#E9B44C]">Resources</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-[#E9B44C] transition">Ask a Scholar</li>
            <li className="hover:text-[#E9B44C] transition">Naats</li>
            <li className="hover:text-[#E9B44C] transition">Q&A Section</li>
            <li className="hover:text-[#E9B44C] transition">Daily Articles</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-[#E9B44C]">Contact</h4>
          <p className="text-sm text-gray-300 mb-3">📍 Karachi, Pakistan</p>
          <p className="text-sm text-gray-300 mb-3">✉ info@alfalahhub.com</p>
          <p className="text-sm text-gray-300 mb-4">📞 +92 300 1234567</p>

          <div className="flex gap-4 mt-3">
            {/* <a href="#" className="hover:text-[#E9B44C] transition text-lg"><FaGlobal /></a>
            <a href="#" className="hover:text-[#E9B44C] transition text-lg"><FafacebookF /></a>
            <a href="#" className="hover:text-[#E9B44C] transition text-lg"><FaInstagram /></a>
            <a href="#" className="hover:text-[#E9B44C] transition text-lg"><FaYoutube /></a> */}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} Al-Falah Hub. All rights reserved.
      </div>
    </footer>
  );
}
// export default function FeaturedContent() {
//   const cards = [
//     {
//       title: "Islamic Names",
//       icon: "📖",
//     },
//     {
//       title: "Daily Articles",
//       icon: "📰",
//     },
//     {
//       title: "Soulful Naats",
//       icon: "🎵",
//     },
//     {
//       title: "Ask a Scholar",
//       icon: "🕋",
//     },
//   ];

//   return (
//     <section className="bg-white py-12">
//       <div className="max-w-6xl mx-auto px-6">
//         <h2 className="text-2xl font-semibold text-[#16423C] mb-6">
//           Featured Content
//         </h2>

//         <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
//           {cards.map((card) => (
//             <div
//               key={card.title}
//               className="bg-[#F8F6F0] hover:bg-[#E9B44C]/20 p-6 rounded-2xl text-center shadow transition"
//             >
//               <div className="text-4xl mb-3">{card.icon}</div>
//               <h3 className="text-lg font-medium text-[#16423C]">{card.title}</h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";

export default function FeaturedContent() {
  const cards = [
    { title: "Islamic Names", icon: "📖" },
    { title: "Daily Articles", icon: "📰" },
    { title: "Written Naats", icon: "✍️" },
    { title: "Audio Naats", icon: "🎧" },
    { title: "Video Naats", icon: "🎥" },
    { title: "Age Calculator", icon: "🧮" },
    { title: "Zakat Calculator", icon: "💰" },
    { title: "Ask a Scholar", icon: "🕋" },

  ];

  return (
    <section className="py-16 bg-white relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold mb-12 text-[#16423C]">
          Featured Content
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-[#F8F6F0] p-8 rounded-2xl shadow hover:shadow-lg hover:-translate-y-2 transition transform text-center"
            >
              <div className="text-5xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-semibold text-[#16423C]">
                {card.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
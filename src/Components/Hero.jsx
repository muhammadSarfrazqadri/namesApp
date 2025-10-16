// export default function Hero() {
//   return (
//     <section className="bg-gradient-to-r from-[#F8F6F0] to-[#EDEBE3] text-center py-16 relative overflow-hidden">
//       <div className="max-w-3xl mx-auto">
//         <h1 className="text-3xl md:text-4xl font-bold text-[#16423C]">
//           Discover Knowledge & Guidance
//         </h1>
//         <p className="text-gray-600 mt-2">
//           Your Comprehensive Source for Islamic Insights.
//         </p>

//         <div className="flex justify-center gap-4 mt-8 flex-wrap">
//           <button className="bg-[#E9B44C] hover:bg-[#cf9b3e] text-white px-5 py-2 rounded-full transition">
//             Calculate Zakat
//           </button>
//           <button className="bg-[#16423C] hover:bg-[#10302B] text-white px-5 py-2 rounded-full transition">
//             Find an Islamic Name
//           </button>
//           <button className="bg-[#E9B44C] hover:bg-[#cf9b3e] text-white px-5 py-2 rounded-full transition">
//             Read the Latest Article
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }


import pattern from "../assets/images/Hero-bg-Arch-image.jpg";


export default function Hero() {
  return (
    <section
      className="relative bg-[#F8F6F0] py-30 text-center overflow-hidden"
      style={{
        backgroundImage: `url(${pattern})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-[#16423C]/70 mix-blend-multiply"></div>

      <div className="relative z-10 mx-auto text-start container text-white animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Discover Knowledge & Guidance
        </h1>
        <p className="text-lg text-gray-200 mb-8">
          Your Comprehensive Source for Islamic Insights
        </p>

        <div className="flex flex-wrap justify-start gap-4">
          <button className="bg-[#e6ad43] hover:bg-[#d4a03e] text-white px-6 py-2 rounded-sm font-medium transition transform hover:scale-105">
            Calculate Zakat
          </button>
          <button className="bg-[#e6ad43] hover:bg-[#d4a03e] text-white px-6 py-2 rounded-sm font-medium transition transform hover:scale-105">
            Find an Islamic Name
          </button>
          <button className="bg-[#e6ad43] hover:bg-[#d4a03e] text-white px-6 py-2 rounded-sm font-medium transition transform hover:scale-105">
            Read the Latest Article
          </button>
        </div>
      </div>
    </section>
  );
}
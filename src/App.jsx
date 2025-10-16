import Card from "./Components/Cards";
import FeaturedContent from "./Components/FeaturedContent";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";

export default function App() {
  return (
    <div className="bg-[#EDEBE3] min-h-screen font-sans">
      <Navbar />
      <Hero />
      <FeaturedContent />
      <Card />
      <Footer />
    </div>
  );
}
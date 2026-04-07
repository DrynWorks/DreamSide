import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShopSection from "./components/ShopSection";
import MediaSection from "./components/MediaSection";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      <div className="bg-[#8B0000] overflow-hidden whitespace-nowrap py-2">
        <span className="inline-block animate-marquee text-[9px] tracking-[4px] uppercase text-white">
          DREAMSIDE &nbsp;&nbsp;&nbsp; NEW DROP COMING SOON &nbsp;&nbsp;&nbsp; DREAMSIDE &nbsp;&nbsp;&nbsp; STREETWEAR FROM THE INSIDE &nbsp;&nbsp;&nbsp; DREAMSIDE &nbsp;&nbsp;&nbsp; NEW DROP COMING SOON &nbsp;&nbsp;&nbsp;
        </span>
      </div>
      <Hero />
      <ShopSection />
      <MediaSection />
      <Footer />
      <MusicPlayer />
    </main>
  );
}
import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
      </main>
    </div>
  );
}

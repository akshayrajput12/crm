import { headerData } from "../data/headerData";
import { heroData } from "../data/heroData";
import { featuresData } from "../data/featuresData";
import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturesSection from "../components/FeaturesSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white relative">
      <Header data={headerData} />

      <main>
        <Hero data={heroData} />
        <FeaturesSection data={featuresData} />
      </main>
    </div>
  );
}

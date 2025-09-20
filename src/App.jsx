import { Features } from "tailwindcss";
import Banner from "./components/elements/Banner";
import Hero from "./components/herosection/Hero";

import ContactUs from "./components/contact/ContactUs";
import FeatureSection from "./components/featuresection/FeatureSection";
import Pricing from "./components/pricing/Pricing";
import Work from "./components/workwithus/Work";

import "./index.css";

function App() {
  return (
    <div>
      <Banner />
      <Hero />
      <FeatureSection />
      <Pricing />
      <Work />
      <ContactUs />
    </div>
  );
}

export default App;

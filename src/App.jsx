import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Features from "./sections/Features";
import Portfolio from "./sections/Portfolio";
import Pricing from "./sections/Pricing";
import Team from "./sections/Team";
import FAQ from "./sections/FAQ";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

function Home() {
  return (
    <div className="bg-slate-950 text-white overflow-hidden">
      <Navbar />

      <Hero />

      <Services />

      <Features />

      <Portfolio />

      <Pricing />

      <FAQ />

      <Team />

      <Contact />

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Website */}
        <Route path="/" element={<Home />} />

        {/* Legal Pages */}
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
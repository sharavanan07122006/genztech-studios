import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Explore from "./sections/Explore";
import Projects from "./sections/Projects";
import Team from "./sections/Team";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import AdminDashboard from "./sections/AdminDashboard";

function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Explore />
        <Projects />
        <Team />
        <Journey />
        <Contact />
      </main>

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

        {/* Private Admin Route (Not linked publicly) */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import Hero from "./components/Hero";
import Specialties from "./components/Specialties";
import SupportMessage from "./components/SupportMessage";
import AboutTherapist from "./components/AboutTherapist";
import FAQ from "./components/FAQ";
import Credentials from "./components/Credentials";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Specialties />
      <SupportMessage />
      <AboutTherapist />
      <FAQ />
      <Credentials />
      <Footer />
    </main>
  );
}

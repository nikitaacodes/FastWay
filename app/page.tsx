import Finsol from "./components/Finsol";
import Footer from "./components/Footer";
import Fordev from "./components/Fordev";
import HeroCart from "./components/HeroCart";
import Navbar from "./components/Navbar";
import Pricingplan from "./components/Pricingplan";
import Seccomp from "./components/Seccomp";
import Success from "./components/Success";
import Whoisitfor from "./components/Whoisitfor";
import Whysec from "./components/Whysec";

export default function Home() {
  return (
    <div className="textured-bg min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <HeroCart />
      <Whysec />
      <Whoisitfor />
      <Fordev />
      <Seccomp />
      <Success />
      <Pricingplan />
      <Finsol />
      <Footer />
    </div>
  );
}

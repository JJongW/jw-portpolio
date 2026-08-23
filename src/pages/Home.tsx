import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import Journey from "../components/Journey";
import Articles from "../components/Articles";
import Footer from "../components/Footer";
import Grain from "../components/Grain";

export default function Home() {
  return (
    <>
      <Grain />
      <Nav />
      <div className="page-scroll">
        <div className="frame frame--light">
          <Hero />
          <About />
        </div>
        <div className="frame frame--dark">
          <Work />
          <Journey />
          <Articles />
        </div>
      </div>
      <Footer />
    </>
  );
}

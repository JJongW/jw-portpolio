import { useReducedMotion, motion } from "framer-motion";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import Journey from "../components/Journey";
import Articles from "../components/Articles";
import Profile from "../components/Profile";
import Footer from "../components/Footer";
import Grain from "../components/Grain";
import { useSeamRadius } from "../hooks/useSeamRadius";

export default function Home() {
  const reduceMotion = useReducedMotion();
  const borderRadius = useSeamRadius();

  return (
    <>
      <Grain />
      <Nav />
      <div className="page-scroll">
        <div className="frame frame--light">
          <Hero />
          <About />
        </div>
        <motion.div
          className="frame frame--dark"
          style={reduceMotion ? undefined : { borderRadius }}
        >
          <Work />
          <Journey />
          <Articles />
          <Profile />
        </motion.div>
      </div>
      <Footer />
    </>
  );
}

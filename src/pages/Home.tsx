import { useEffect } from "react";
import { useReducedMotion, motion } from "framer-motion";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import MoreWork from "../components/MoreWork";
import Journey from "../components/Journey";
import Articles from "../components/Articles";
import Profile from "../components/Profile";
import Footer from "../components/Footer";
import Grain from "../components/Grain";
import { useSeamRadius } from "../hooks/useSeamRadius";

export default function Home() {
  const reduceMotion = useReducedMotion();
  const borderRadius = useSeamRadius();

  // 케이스/아티클에서 /#work, /#contact 등으로 돌아왔을 때 해당 위치로 이동한다.
  useEffect(() => {
    const hash = location.hash;
    if (!hash) return;
    const t = setTimeout(() => {
      if (hash === "#contact") scrollTo(0, document.documentElement.scrollHeight);
      else document.querySelector(hash)?.scrollIntoView();
    }, 120);
    return () => clearTimeout(t);
  }, []);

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
          <MoreWork />
          <Journey />
          <Articles />
          <Profile />
        </motion.div>
      </div>
      <Footer />
    </>
  );
}

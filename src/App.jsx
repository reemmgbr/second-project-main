import { gsap } from "gsap";
import React, { useEffect } from "react";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./App.css";
import Company from "./components/Company/Company";
import WorkingProcess from "./components/WorkingProses/WorkingProses";
import Service from "./components/Service/Service";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
  useEffect(() => {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });
  }, []);

  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Company />
          <WorkingProcess />
          <Service/>
        </div>
      </div>
    </>
  );
}

export default App;

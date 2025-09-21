import React, { useState, useEffect } from "react";
import { Navigation } from "./components/navigation";
import { Header } from "./components/header";
import { Home } from "./components/home";
import { About } from "./components/about";
// import { Services } from "./components/services";
import { Gallery } from "./components/gallery";
import { Committee } from "./components/committee";
import { KeynoteSpeakers } from "./components/keynote-speakers";
import { Contact } from "./components/contact";
import { CountDown } from "./components/countdown";
import JsonData from "./data/data.json";
import SmoothScroll from "smooth-scroll";
import "./App.css";

export const scroll = new SmoothScroll('a[href*="#"]', {
  speed: 1000,
  speedAsDuration: true,
});

const App = () => {
  const [landingPageData, setLandingPageData] = useState({});
  useEffect(() => {
    setLandingPageData(JsonData);
  }, []);

  return (
    <div>
      <Navigation />
      <Header data={landingPageData.Header} />
      <CountDown />
      {/* <CountDown data={landingPageData.CountDown} /> */}
      <Home data={landingPageData.Home} />
      <About data={landingPageData.About} />
      {/* <Services data={landingPageData.Services} /> */}
      <Gallery data={landingPageData.Gallery} />
      <Committee data={landingPageData.Committee} />
      <KeynoteSpeakers data={landingPageData.KeynoteSpeakers} />
      <Contact data={landingPageData.Contact} />
    </div>
  );
};

export default App;

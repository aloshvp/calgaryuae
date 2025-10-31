import "./styles/homestyle.css";
import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import Header from "./components/common/Header";
import Banner from "./components/home/Banner";

const HomeAbout = dynamic(() => import("./components/home/HomeAbout"), { suspense: true, });
const HomeDiscover = dynamic(() => import("./components/home/HomeDiscover"), { suspense: true, });
const HomeUnmatched = dynamic(() => import("./components/home/HomeUnmatched"), { suspense: true, });
const ProjectSection = dynamic(() => import("./components/home/ProjectSection"), { suspense: true, });
const HomeSlider = dynamic(() => import("./components/home/HomeSlider"), { suspense: true, });
const BestGroup = dynamic(() => import("./components/home/BestGroup"), { suspense: true, });
const OurEsteemedPartners = dynamic(() => import("./components/home/OurEsteemedPartners"), { suspense: true });
const Location = dynamic(() => import("./components/home/Location"), { suspense: true, });
const NewsAndEvents = dynamic(() => import("./components/home/NewsAndEvents"), { suspense: true });
const Footer = dynamic(() => import("./components/common/Footer"), { suspense: true, });

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <Banner />

        <Suspense>
          <HomeAbout />
        </Suspense>

        <Suspense>
          <HomeDiscover />
        </Suspense>

        <Suspense>
          <HomeUnmatched />
        </Suspense>

        <Suspense>
          <ProjectSection />
        </Suspense>

        {/* <Suspense>
          <HomeSlider />
        </Suspense> */}

        {/* <Suspense>
          <BestGroup />
        </Suspense> */}

        {/* <Suspense>
          <OurEsteemedPartners />
        </Suspense> */}

        {/* <Suspense>
          <Location />
        </Suspense> */}

        {/* <Suspense>
          <NewsAndEvents />
        </Suspense> */}
      </main>

      <Suspense>
        <Footer />
      </Suspense>
    </div>
  );
}

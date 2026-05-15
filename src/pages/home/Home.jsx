import React from "react";
import HeroSec from "./components/HeroSec";
import FeaturedSalonsSec from "./components/FeaturedSalonsSec";
import CategoriesSec from "./components/CategoriesSec";
import TrendingServicesSec from "./components/TrendingServicesSec";
import TestimonialsSec from "./components/TestimonialsSec";
import DownloadAppSec from "./components/DownloadAppSec";

export default function Home() {
  return (
    <>
      <HeroSec />
      <FeaturedSalonsSec />
      <CategoriesSec />
      <TrendingServicesSec />
      <TestimonialsSec />
      <DownloadAppSec />
    </>
  );
}

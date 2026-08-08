import React, { useState } from "react";

//Layout HOC
import DefaultLayout from "../Layouts/Default.layout";

//Components
import PosterSlider from "../Components/PosterSlider/PosterSlider.Component";
import EntertainmentCard from "../Components/Entertainment/EntertainmentCard.Component";
import HeroCarousel from "../Components/HeroCarousel/HeroCarousel.Component";

const HomePage = () => {
  //states
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [premierMovies, setPremierMovies] = useState([]);
  const [onlineStreamEvents, setOnlineStreamEvents] = useState([]);
  const [topRatedIndian, setTopRatedIndian] = useState([]);

  return (
    <>
      <HeroCarousel />

      <div Class="container mx-auto px-4 md:px-12 my-8">
        <h1 class="text-2xl font-bold text-gray-800 sm:ml-3 ml-0 my-3">
          Best of Entertainment
        </h1>
        <EntertainmentCard />
      </div>

      <div class="container mx-auto px-4 md:px-12 my-8">
        <PosterSlider
          title="Recommended Movies"
          subtitle="List of recommended movies"
          posters={recommendedMovies}
          isDark={false}
        />
      </div>

      <div class="bg-premier-800 py-12">
        <div class="container mx-auto px-4 md:px-12 my-8 flex flex-col gap-3">
          <div class="hidden md:flex">
            <img
              src="https://i.pinimg.com/originals/0d/a5/56/0da556be226d5dc221d98b57efd9c1f6.png"
              alt="Rupay"
              class="w-full h-full object-cover"
            />
          </div>
          <PosterSlider
            title="Premier Movies"
            subtitle="List of premier movies"
            subject="New Releases every Friday"
            posters={premierMovies}
            isDark={false}
          />
        </div>
      </div>

      <div class="container mx-auto px-4 md:px-12 my-8">
        <PosterSlider
          title="Online Streaming Events"
          subtitle="List of online streaming events"
          posters={onlineStreamEvents}
          isDark={false}
        />
      </div>
    </>
  );
};

export default DefaultLayout(HomePage);

import React from "react";
import { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slider from "react-slick";

const HeroCarousel = () => {
  const [images, setImages] = useState([
    { id: 1, url: "/image1.jpg", title: "Image 1" },
    { id: 2, url: "/image2.jpg", title: "Image 2" },
    { id: 3, url: "/image3.jpg", title: "Image 3" },
  ]);
  return (
    <>
      <div class="lg:hidden">
        <Slider />
        {images.map((image) => (
          <div class="w-full h-56 md:h-80 py-3 " key={image.id}>
            <img
              src={image.url}
              alt={image.title}
              class="w-full h-full rounded-md object-cover"
            />
          </div>
        ))}
      </div>

      <div class="hidden lg:block"></div>
    </>
  );
};

export default HeroCarousel;

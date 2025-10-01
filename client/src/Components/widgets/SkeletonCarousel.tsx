import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../index.css';
import { SlArrowLeft, SlArrowRight } from 'react-icons/sl';

function SkeletonCarousel({cards}) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
  };
  const slider = React.useRef(null);

  return (
    <div className="w-[100%] h-[100%]">
      <div className="flex flex-col">
        <h1 className="text-4xl font-grover">#Game</h1>
        <Slider ref={slider} {...settings}>
          {Array(cards)
            .fill(0)
            .map((item, index) => (
              <div>
                <Skeleton
                  key={index}
                  width={300}
                  height={250}
                  borderRadius="10px"
                />
              </div>
            ))}
        </Slider>
        <div className="mt-2.5 flex justify-between">
          <button
            className="hover:cursor-pointer"
            onClick={() => slider?.current?.slickPrev()}
          >
            <SlArrowLeft />
          </button>
          <button
            className="hover:cursor-pointer justify-end"
            onClick={() => slider?.current?.slickNext()}
          >
            <SlArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}




export default SkeletonCarousel;

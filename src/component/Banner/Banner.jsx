import React from "react";
import { Link } from "react-router";

const Banner = () => {
  return (
    <div className=" w-full bg-red-100 flex items-center justify-center py-10">
      <div className="carousel w-full md:w-11/12">
        <div
          id="slide1"
          className="carousel-item flex-col flex md:flex-row items-center justify-center gap-10  relative w-full"
        >
          <div className="space-y-2 text-center md:text-start p-2 md:p-0 ">
            <h1 className="text-red-600 text-3xl font-extrabold italic">
              Discover New Recipe Every Day
            </h1>
            <p className="font-bold text-sm text-gray-600">
              Explore unique Cuisines and add you own signature dishes.
            </p>

            <Link
              className="btn border-none bg-red-600 text-white text-sm font-semibold"
              to={"/allrecipe"}
            >
              Explore Recipe
            </Link>
          </div>

          <div className="rounded-full">
            <img
              className="w-80 h-80 rounded-full"
              src="https://i.ibb.co/4RP0XThL/brooke-lark-oaz0rays-ASk-unsplash.jpg"
              alt=""
            />
          </div>

          <div className="absolute left-5 right-5 top-1/2   flex -translate-y-1/2 text-center md:text-start p-2 md:p-0 transform justify-between">
            <a href="#slide4" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div
          id="slide2"
          className="carousel-item flex-col flex md:flex-row items-center justify-center gap-10 relative w-full"
        >
          <div className="space-y-2 text-center md:text-start p-2 md:p-0 ">
            <h1 className="text-red-600 text-3xl font-extrabold italic">
              Share Your Cooking Passion
            </h1>
            <p className="font-bold text-sm text-gray-600">
              Join a vibrant food-lover commiunity and inspire others
            </p>

            <Link
              className="btn border-none bg-red-600 text-white text-sm font-semibold"
              to={"/addrecipe"}
            >
              Add Recipe
            </Link>
          </div>

          <div className="rounded-full">
            <img
              className="w-80 h-80 rounded-full"
              src="https://i.ibb.co/HfMR6LhW/anh-nguyen-kc-A-c3f-3-FE-unsplash.jpg"
              alt=""
            />
          </div>

          <div className="absolute left-5 right-5 top-1/2   flex -translate-y-1/2 text-center md:text-start p-2 md:p-0 transform justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div
          id="slide3"
          className="carousel-item flex-col flex md:flex-row items-center justify-center gap-10 relative w-full"
        >
          <div className="space-y-2 text-center md:text-start p-2 md:p-0 ">
            <h1 className="text-red-600 text-3xl font-extrabold italic">
               Cook, Click & Inspire
            </h1>
            <p className="font-bold text-sm text-gray-600">
              Make your food famous with just one click.
            </p>

            <Link
              className="btn border-none bg-red-600 text-white text-sm font-semibold"
              to={"/myrecipe"}
            >
              My Recipe
            </Link>
          </div>

          <div className="rounded-full">
            <img
              className="w-80 h-80 rounded-full"
              src="https://i.ibb.co/Fbn5K3Ft/anna-pelzer-IGf-IGP5-ONV0-unsplash.jpg"
              alt=""
            />
          </div>

          <div className="absolute left-5 right-5 top-1/2   flex -translate-y-1/2 text-center md:text-start p-2 md:p-0 transform justify-between">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide4" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div
          id="slide4"
          className="carousel-item flex-col flex md:flex-row items-center justify-center gap-10 relative w-full"
        >
          <div className="space-y-2 text-center md:text-start p-2 md:p-0 ">
            <h1 className="text-red-600 text-3xl font-extrabold italic">
              Share Your Cooking Passion
            </h1>
            <p className="font-bold text-sm text-gray-600">
              Join a vibrant food-lover commiunity and inspire others
            </p>

            <Link
              className="btn border-none bg-red-600 text-white text-sm font-semibold"
              to={"/addrecipe"}
            >
              Add Recipe
            </Link>
          </div>

            <div className="rounded-full">
            <img
              className="w-80 h-80 rounded-full"
              src="https://i.ibb.co/HfMR6LhW/anh-nguyen-kc-A-c3f-3-FE-unsplash.jpg"
              alt=""
            />
          </div>

          <div className="absolute left-5 right-5 top-1/2   flex -translate-y-1/2 text-center md:text-start p-2 md:p-0 transform justify-between">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;

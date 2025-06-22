import React, { useContext } from "react";
import { Link } from "react-router";
import { ThemeContext } from "../../assets/ThemeContext/TemeProvider";
import { Typewriter } from "react-simple-typewriter";

const Banner = () => {
  const {theme}=useContext(ThemeContext)
  return (
    <div className={`w-full flex items-center justify-center py-10 ${theme==="dark"?'bg-gray-800 text-white':'bg-red-100 text-red-600'}`}>
      <div className="carousel w-full md:w-11/12">
        <div
          id="slide1"
          className="carousel-item flex-col flex md:flex-row items-center justify-center gap-10  relative w-full"
        >
          <div className="space-y-2 text-center md:text-start p-2 md:p-0 ">
            <h1 className=" text-3xl font-extrabold italic">
              
              <span>
                <Typewriter

                words={['Discover  New Recipe Everyday']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
                
                ></Typewriter>
              </span>
            </h1>
            <p className="font-bold text-sm t">
              Explore unique Cuisines and add you own signature dishes.
            </p>

            <Link
              className="btn border-non  text-white text-sm bg-red-600 font-semibold"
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
            <h1 className=" text-3xl font-extrabold italic">
             
              <span>
                <Typewriter

                words={['Share Your Cooking Passion']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
                
                ></Typewriter>
                </span>
            </h1>
            <p className="font-bold text-sm t">
              Join a vibrant food-lover commiunity and inspire others
            </p>

            <Link
              className="btn border-non text-white text-sm bg-red-600 font-semibold"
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
            <h1 className=" text-3xl font-extrabold italic">
               
               
               <span>
                <Typewriter

                words={['Cook, Click & Inspire']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
                
                ></Typewriter>
                </span>

            </h1>
            <p className="font-bold text-sm t">
              Make your food famous with just one click.
            </p>

            <Link
              className="btn border-non text-white text-sm bg-red-600 font-semibold"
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
            <h1 className=" text-3xl font-extrabold italic">
              Share Your Cooking Passion


              <span>
                <Typewriter

                words={['Share Your Cooking Passion']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
                
                ></Typewriter>
                </span>

            </h1>
            <p className="font-bold text-sm t">
              Join a vibrant food-lover commiunity and inspire others
            </p>

            <Link
              className="btn border-non text-white text-sm bg-red-600 font-semibold"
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

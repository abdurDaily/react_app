import React from "react";
import heroImg from "../../images/hero.png";
import { CiSearch } from "react-icons/ci";

const Hero = () => {
  return (
    <section
      className="h-screen bg-no-repeat bg-cover bg-center flex justify-center "
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="mt-[150px] md:mt-[130px]">
        <h1 className="text-center justify-start text-white text-3xl md:text-6xl font-medium font-popins capitalize md:leading-[83.20px]">
          Make your interior more
          <br />
          minimalistic & modern
        </h1>

        <p className="my-3 opacity-80 text-center justify-start text-white/80 text-[16px]  font-popins leading-8">
          Turn your room with panto into a lot more <br /> minimalist and modern
          with ease and speed
        </p>

        <div className="text-center z-10 px-3 absolute w-full   md:w-80 left-[50%] trnsform translate-x-[-50%] ">
          <input
            className="w-full md:w-80 bg-white/50 py-2 px-5 border border-gray-300 rounded-full focus:outline-none focus:text-gray-600"
            type="text"
            placeholder="Search furniture"
          />

          <div className=" bg-orange-400 p-1 text-white rounded-full text-xl absolute right-[5%] md:right-0  top-[50%] -translate-y-[50%]">
            <CiSearch />
          </div>
        </div>
      </div>

      <div className="z-[1] absolute inset-x-0 h-2/4 bg-gradient-to-t from-white   via-transparent to-transparent -bottom-3"></div>
    </section>
  );
};

export default Hero;

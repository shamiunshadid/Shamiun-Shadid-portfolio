import React from "react";

const HeroSection = () => {
  return (
    <div className="max-w-3xl mx-auto p-4 mt-32">
      <div className="flex justify-between">
        <div className="">
          <h1 className="text-4xl font-bold">SHAMIUN SHADID</h1>
          <h2>Building cool things</h2>
        </div>

        <div className="w-[100px] h-[100px] bg-neutral-700 overflow-hidden rounded-md"></div>
      </div>
      <p className="text-lg max-w-lg text-gray-700">
        Building responsive, accessible, and performant applications that users
        love.Passionate about creating digital experiences that solve real-world
        problems. Currently focused on modern technologies.
      </p>
    </div>
  );
};

export default HeroSection;

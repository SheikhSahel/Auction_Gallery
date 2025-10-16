import React from "react";

const Hero = () => {
  const scrollToAuctions = () => {
    const element = document.getElementById('auctions');
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="min-h-[calc(100vh-5rem)] sm:min-h-[calc(100vh-10rem)] bg-center bg-cover flex items-center"
      style={{
        backgroundImage: "url(https://i.ibb.co/XZ3BRCG6/Banner-min.jpg)",
      }}
    >
      <div className="flex items-center justify-center w-full lg:w-1/2 px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="max-w-md w-full">
          <h1 className="mb-4 sm:mb-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Hello there
          </h1>
          <p className="mb-5 sm:mb-6 text-white text-sm sm:text-base leading-relaxed">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <button 
            onClick={scrollToAuctions}
            className="btn btn-primary hover:bg-[#FFD337] hover:text-[#003EA4] rounded-lg text-white transition-all duration-300 w-full sm:w-auto"
          >
            Explore Auctions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;

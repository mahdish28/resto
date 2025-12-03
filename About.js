import React from 'react';

const About = () => {
  return (
    <div className="w-full min-h-screen pt-28 px-4 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image Section */}
        <div className="relative">
        
          
          <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-lg shadow-xl hidden md:block">
            <p className="font-bold text-2xl">10+</p>
            <p className="text-sm">Years of Experience</p>
          </div>
        </div>

        {/* Text Section */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Story</h2>
         
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
             Sourcing 100% of our vegetables from local farmers. Every dish is made with love, passion, and a touch of creativity.
          </p>
          <button className="text-primary font-bold border-b-2 border-primary pb-1 hover:text-orange-800">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
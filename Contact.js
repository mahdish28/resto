import React from 'react';

const Contact = () => {
  return (
    <div className="w-full min-h-screen pt-24 pb-10 px-4 bg-gray-900 text-white flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-400"> Send us a message!</p>
        </div>

        <form className="bg-gray-800 p-8 md:p-10 rounded-2xl shadow-2xl">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col">
              <label className="mb-2 text-sm text-gray-400">Name</label>
              <input className="p-3 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-primary" type="text" />
            </div>
            <div className="flex flex-col">
              <label className="mb-2 text-sm text-gray-400">Email</label>
              <input className="p-3 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-primary" type="email" />
            </div>
          </div>
          
          <div className="flex flex-col mb-6">
            <label className="mb-2 text-sm text-gray-400">Message</label>
            <textarea className="p-3 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-primary" rows="5"></textarea>
          </div>
          
          <button className="w-full bg-primary py-4 rounded-xl font-bold text-lg hover:bg-orange-700 transition duration-300">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
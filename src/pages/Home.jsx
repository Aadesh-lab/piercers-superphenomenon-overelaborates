import React, { useState, useEffect } from 'react';
import Header from '../components/Header';

const Home = () => {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      
      // TODO: Uncomment when backend is ready
      // const response = await fetch('/api/home');
      // const data = await response.json();
      // setHomeData(data);
      
      // Mock data for development
      const mockData = {
        hero: {
          title: "Unleash Pure Performance",
          subtitle: "Experience the ultimate driving machine with our latest sports car collection",
          ctaText: "Explore Collection",
          backgroundImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80"
        },
        navigation: {
          logo: "SportsCar Pro",
          menuItems: [
            { label: "Home", path: "/" },
            { label: "Models", path: "/models" },
            { label: "About", path: "/about" },
            { label: "Contact", path: "/contact" }
          ]
        },
        featured: {
          model: "GT-R Sport",
          price: "Starting at $89,999",
          specs: {
            power: "600 HP",
            speed: "0-60 mph in 3.2s",
            topSpeed: "205 mph"
          }
        }
      };
      
      setHomeData(mockData);
    } catch (err) {
      setError('Failed to load home data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black">
        <div className="animate-pulse">
          <div className="h-20 bg-gray-800 mb-8"></div>
          <div className="h-96 bg-gray-800 rounded-lg mx-4"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <button 
            onClick={fetchHomeData}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header 
        logo={homeData?.navigation?.logo}
        menuItems={homeData?.navigation?.menuItems}
      />
      
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homeData?.hero?.backgroundImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            {homeData?.hero?.title}
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {homeData?.hero?.subtitle}
          </p>
          
          <button className="inline-flex items-center px-8 py-4 bg-red-600 text-white font-bold text-lg rounded-lg hover:bg-red-700 transform hover:scale-105 transition-all duration-200 shadow-2xl">
            {homeData?.hero?.ctaText}
          </button>
        </div>
        
        {/* Floating Car Specs */}
        <div className="absolute bottom-10 left-10 bg-black bg-opacity-80 backdrop-blur-sm p-6 rounded-xl border border-gray-800">
          <h3 className="text-2xl font-bold text-red-500 mb-2">
            {homeData?.featured?.model}
          </h3>
          <p className="text-gray-300 mb-4">{homeData?.featured?.price}</p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-white">{homeData?.featured?.specs?.power}</div>
              <div className="text-xs text-gray-400">POWER</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">{homeData?.featured?.specs?.speed}</div>
              <div className="text-xs text-gray-400">ACCELERATION</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">{homeData?.featured?.specs?.topSpeed}</div>
              <div className="text-xs text-gray-400">TOP SPEED</div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
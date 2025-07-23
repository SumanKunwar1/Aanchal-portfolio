import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';

interface VideoItem {
  id: number;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  isPortrait: boolean;
}

const Portfolio = () => {
  // Placeholder video data - users can replace URLs with their actual content
  const [videos] = useState<VideoItem[]>([
    {
      id: 1,
      title: "Beauty Reel",
      description: "Daily beauty routine aesthetic video",
      url: "https://www.tiktok.com/@hbcoop_/video/7402337092879027486?q=ads%20ai&t=1753261282206 ", // Replace with actual URL
      thumbnail: "https://www.piclumen.com/wp-content/uploads/2024/12/ai-portrait-daily-white-woman.webp",
      isPortrait: true
    },
    {
      id: 2,
      title: "Technology video",
      description: " ",
      url: "https://www.facebook.com/share/v/19d9h8RN88/", // Replace with actual URL
      thumbnail: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600",
      isPortrait: false
    },
    {
      id: 3,
      title: "Wellness Journey",
      description: "Skincare awareness reel",
      url: "https://www.tiktok.com/@bring_it_to_life/video/7513903947090824455?is_from_webapp=1", // Replace with actual URL
      thumbnail: "https://images.pexels.com/photos/374632/pexels-photo-374632.jpeg?auto=compress&cs=tinysrgb&w=400",
      isPortrait: true
    },
    {
      id: 4,
      title: "Creative Beauty",
      description: "",
      url: "https://www.tiktok.com/@deepstudio.dubai/video/7470890330863193352?is_from_webapp=1&sender_device=pc", // Replace with actual URL
      thumbnail: "https://images.squarespace-cdn.com/content/v1/6131d787e93278616cc968e9/a4680e73-fdd0-493f-920c-b6bc5dae01ae/Vermeulen+-+Beauty+Stock+Image+Set?format=1500w",
      isPortrait: false
    },
    {
      id: 5,
      title: "Automobiles' Ads Reel",
      description: "",
      url: "https://www.tiktok.com/@meroad.ai/video/7526381188886334734?q=ai%20nepali%20automobile%20ads&t=1753262919343", // Replace with actual URL
      thumbnail: "https://cdn.pixabay.com/photo/2023/10/19/17/11/bmw-8327255_1280.jpg",
      isPortrait: true
    },
    {
      id: 6,
      title: "Organic Local Farmers' Market Reel",
      description: "",
      url: "https://www.tiktok.com/@localfarm.nepal/video/7513277210908708114?q=ai%20nepali%20food%20ads&t=1753262701960", // Replace with actual URL
      thumbnail: "https://img.freepik.com/premium-photo/farmers-markets-organic-farming-sustainable-agriculture-local-food-production_641503-136341.jpg",
      isPortrait: false
    },
    {
      id: 7,
      title: "Nepali Culture Reel",
      description: "",
      url: "https://www.tiktok.com/@ainepalsage8/video/7509679890292116767?q=ai%20nepali%20food%20ads&t=1753262701960", // Replace with actual URL
      thumbnail: "https://easy-peasy.ai/cdn-cgi/image/quality=80,format=auto,width=700/https://media.easy-peasy.ai/bfc5918b-c74a-4057-8ea1-f9da6dea739d/43420c41-0a6f-44d3-b023-e59c143bccc9.png",
      isPortrait: true
    },
    {
      id: 8,
      title: "Dish Cleaning Soap Reel",
      description: "",
      url: "https://www.facebook.com/reel/4066572213587461", // Replace with actual URL
      thumbnail: "https://www.shutterstock.com/shutterstock/videos/3695794879/thumb/1.jpg?ip=x480",
      isPortrait: false
    }
  ]);

  const openVideo = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold title-gradient mb-6">My Work</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my creative journey through video content creation
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Adaptive Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className={`group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-700 hover:border-purple-500 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl ${
                video.isPortrait ? 'md:row-span-2' : 'lg:col-span-2'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Thumbnail */}
              <div className="absolute inset-0">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>

              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold mb-2">{video.title}</h3>
                  <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {video.description}
                  </p>
                </div>
              </div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={() => openVideo(video.url)}
                  className="bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-4 transition-all duration-300 transform hover:scale-110"
                >
                  <Play className="w-8 h-8 text-white ml-1" />
                </button>
              </div>

              {/* External Link */}
              <button
                onClick={() => openVideo(video.url)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-purple-600 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110"
              >
                <ExternalLink className="w-4 h-4 text-white" />
              </button>

              {/* Format Indicator */}
              <div className="absolute top-4 left-4 bg-black/50 rounded-full px-3 py-1 text-xs text-white font-medium">
                {video.isPortrait ? '9:16' : '16:9'}
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default Portfolio;
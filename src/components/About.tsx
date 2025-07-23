import React from 'react';
import { Monitor, Scissors, Palette, MessageSquare, Bitcoin, Cpu, Mic, Code } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Adobe Premiere Pro', icon: Monitor, color: 'text-purple-400' },
    { name: 'CapCut', icon: Scissors, color: 'text-pink-400' },
    { name: 'Canva', icon: Palette, color: 'text-blue-400' },
    { name: 'Video Editing', icon: Monitor, color: 'text-green-400' },
    { name: 'Communication', icon: MessageSquare, color: 'text-yellow-400' },
    { name: 'Scripting (ChatGPT)', icon: Code, color: 'text-indigo-400' },
    { name: 'Bitcoin', icon: Bitcoin, color: 'text-orange-400' },
    { name: 'Tech Trends', icon: Cpu, color: 'text-red-400' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold title-gradient mb-6">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div className="space-y-6">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">My Story</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a passionate Video Content Creator with a unique background in Civil Engineering. 
                My journey from blueprints to video frames has given me a distinctive perspective on 
                storytelling and visual communication.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                Currently pursuing my B.E. in Civil Engineering while actively creating compelling 
                video content that resonates with audiences. I believe in the power of visual 
                storytelling to inspire, educate, and create meaningful impact.
              </p>
              <p className="text-gray-300 leading-relaxed">
                My expertise spans from technical video editing to creative content strategy, 
                blending analytical thinking with creative expression to produce engaging content 
                across various platforms.
              </p>
            </div>
          </div>

          {/* Skills Grid */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Skills & Tools</h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-8 h-8 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                      <span className="text-white font-medium text-sm">{skill.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            Let's Collaborate
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "Video Content Creator",
      company: "Sammi & Sounds Tech Co",
      period: "Feb 2025 – Present",
      location: "Remote",
      description: "Creating engaging video content for social media platforms, managing content strategy, and producing high-quality reels and promotional videos.",
      isActive: true
    },
    {
      id: 2,
      title: "Junior Client Service Executive",
      company: "B and B Soft Tech",
      period: "Aug 2024 – Feb 2025",
      location: "Lalitpur",
      description: "Managed client relationships, coordinated project deliverables, and provided technical support for software solutions.",
      isActive: false
    },
    {
      id: 3,
      title: "Vice Class Representative",
      company: "Lalitpur Engineering College",
      period: "2021 – 2024",
      location: "Lalitpur",
      description: "Represented student interests, organized academic events, and facilitated communication between students and faculty.",
      isActive: false
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold title-gradient mb-6">Experience</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey combining creativity with technical expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 to-pink-400"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:items-center`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full border-4 border-gray-900 z-10">
                  {exp.isActive && (
                    <div className="absolute inset-0 bg-purple-400 rounded-full animate-ping"></div>
                  )}
                </div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 transform hover:scale-105">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-purple-400" />
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          exp.isActive 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                            : 'bg-gray-700 text-gray-400'
                        }`}>
                          {exp.isActive ? 'Current' : 'Past'}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                    <h4 className="text-lg text-purple-400 font-medium mb-3">{exp.company}</h4>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4 text-gray-400 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
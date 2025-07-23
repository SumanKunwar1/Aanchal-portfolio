import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      id: 1,
      degree: "B.E. in Civil Engineering",
      institution: "Lalitpur Engineering College",
      period: "2021 – 2025 (Expected)",
      location: "Lalitpur, Nepal",
      description: "Pursuing Bachelor's degree in Civil Engineering with focus on structural design, project management, and sustainable construction practices.",
      status: "In Progress",
      icon: GraduationCap,
      color: "text-purple-400"
    },
    {
      id: 2,
      degree: "+2 Science",
      institution: "United Academy",
      period: "Completed 2020",
      location: "Nepal",
      description: "Completed higher secondary education in Science stream with strong foundation in Physics, Chemistry, and Mathematics.",
      status: "Completed",
      icon: Award,
      color: "text-pink-400"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold title-gradient mb-6">Education</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Academic foundation that shapes my analytical and creative thinking
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            return (
              <div
                key={edu.id}
                className="bg-gray-900 border border-gray-700 rounded-2xl p-8 shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 transform hover:scale-105 group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-xl bg-gray-800 border border-gray-700 group-hover:border-purple-500 transition-colors duration-300`}>
                    <Icon className={`w-8 h-8 ${edu.color} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    edu.status === 'In Progress' 
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                      : 'bg-green-500/20 text-green-400 border border-green-500/30'
                  }`}>
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                  {edu.degree}
                </h3>
                <h4 className="text-lg text-purple-400 font-medium mb-4">{edu.institution}</h4>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed">{edu.description}</p>

                {/* Decorative Element */}
                <div className="mt-6 h-1 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skills Gained */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Skills Gained Through Education</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Analytical Thinking',
              'Project Management',
              'Technical Documentation',
              'Problem Solving',
              'Research & Development',
              'Team Leadership',
              'Communication',
              'Critical Analysis'
            ].map((skill, index) => (
              <span
                key={skill}
                className="bg-gray-900 border border-gray-700 hover:border-purple-500 px-4 py-2 rounded-full text-gray-300 hover:text-white transition-all duration-300 transform hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
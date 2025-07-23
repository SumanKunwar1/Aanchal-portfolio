import React from 'react';
import { 
  Monitor, 
  Scissors, 
  Palette, 
  MessageSquare, 
  Bitcoin, 
  Cpu, 
  Code, 
  FileText,
  Mail,
  Presentation
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Video & Creative Tools",
      skills: [
        { name: "Adobe Premiere Pro", level: 90, icon: Monitor, color: "from-purple-500 to-blue-500" },
        { name: "CapCut", level: 85, icon: Scissors, color: "from-pink-500 to-red-500" },
        { name: "Canva", level: 88, icon: Palette, color: "from-blue-500 to-cyan-500" },
        { name: "Microsoft PowerPoint", level: 80, icon: Presentation, color: "from-orange-500 to-yellow-500" }
      ]
    },
    {
      title: "Communication & Content",
      skills: [
        { name: "Scripting (ChatGPT)", level: 85, icon: Code, color: "from-green-500 to-teal-500" },
        { name: "Communication", level: 92, icon: MessageSquare, color: "from-indigo-500 to-purple-500" },
        { name: "Content Writing", level: 78, icon: FileText, color: "from-gray-500 to-gray-600" },
        { name: "Email Marketing", level: 75, icon: Mail, color: "from-red-500 to-pink-500" }
      ]
    },
    {
      title: "Tech & Trends",
      skills: [
        { name: "Bitcoin Basics", level: 70, icon: Bitcoin, color: "from-yellow-500 to-orange-500" },
        { name: "Tech Trends", level: 80, icon: Cpu, color: "from-cyan-500 to-blue-500" }
      ]
    }
  ];

  const interests = [
    { name: "Storytelling", icon: FileText, color: "text-purple-400" },
    { name: "Lifestyle", icon: MessageSquare, color: "text-pink-400" },
    { name: "Social Impact", icon: MessageSquare, color: "text-green-400" },
    { name: "Tech Trends", icon: Cpu, color: "text-blue-400" },
    { name: "Wellness", icon: MessageSquare, color: "text-teal-400" },
    { name: "Badminton", icon: MessageSquare, color: "text-yellow-400" },
    { name: "Content Creation", icon: Monitor, color: "text-red-400" }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold title-gradient mb-6">Skills & Interests</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technical expertise and personal passions that drive my creative work
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Skills with Progress Bars */}
        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title} className="bg-gray-800 border border-gray-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">{category.title}</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {category.skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group"
                      style={{ animationDelay: `${(categoryIndex * 100) + (index * 100)}ms` }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Icon className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                          <span className="text-white font-medium">{skill.name}</span>
                        </div>
                        <span className="text-gray-400 text-sm font-medium">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out transform origin-left`}
                          style={{ 
                            width: `${skill.level}%`,
                            animation: `progressFill 2s ease-out ${(categoryIndex * 0.2) + (index * 0.1)}s both`
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Interests Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Interests & Passions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              return (
                <div
                  key={interest.name}
                  className="bg-gray-800 border border-gray-700 hover:border-purple-500 rounded-xl p-4 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className={`w-8 h-8 ${interest.color} mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`} />
                  <span className="text-white text-sm font-medium">{interest.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
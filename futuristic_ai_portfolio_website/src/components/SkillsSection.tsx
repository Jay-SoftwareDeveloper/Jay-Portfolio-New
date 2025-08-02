import { useEffect, useState } from "react";

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("skills");
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      name: "Frontend",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Three.js"],
      proficiency: 95,
      icon: "🎨",
      color: "from-blue-400 to-purple-400",
    },
    {
      name: "Backend",
      skills: ["Node.js", "Python", "GraphQL", "REST APIs", "Microservices"],
      proficiency: 90,
      icon: "⚙️",
      color: "from-green-400 to-blue-400",
    },
    {
      name: "Database",
      skills: ["MongoDB", "PostgreSQL", "Redis", "Convex", "Prisma"],
      proficiency: 85,
      icon: "🗄️",
      color: "from-orange-400 to-red-400",
    },
    {
      name: "DevOps",
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
      proficiency: 80,
      icon: "☁️",
      color: "from-purple-400 to-pink-400",
    },
    {
      name: "AI/ML",
      skills: ["TensorFlow", "PyTorch", "OpenAI API", "Computer Vision", "NLP"],
      proficiency: 75,
      icon: "🤖",
      color: "from-yellow-400 to-orange-400",
    },
    {
      name: "Mobile",
      skills: ["React Native", "Flutter", "iOS", "Android", "Expo"],
      proficiency: 70,
      icon: "📱",
      color: "from-pink-400 to-red-400",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-gray-900 to-orange-400 bg-clip-text text-transparent">
            SKILLS & EXPERTISE
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={category.name}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredSkill(category.name)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                  
                  {/* Circular progress */}
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-gray-200"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        strokeDashoffset={`${2 * Math.PI * 40 * (1 - category.proficiency / 100)}`}
                        className="transition-all duration-1000 ease-out"
                        style={{
                          strokeDashoffset: isVisible 
                            ? `${2 * Math.PI * 40 * (1 - category.proficiency / 100)}`
                            : `${2 * Math.PI * 40}`
                        }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f97316" />
                          <stop offset="100%" stopColor="#eab308" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-700">{category.proficiency}%</span>
                    </div>
                  </div>
                </div>

                {/* Skills list - shown on hover */}
                <div className={`transition-all duration-300 ${
                  hoveredSkill === category.name ? "opacity-100 max-h-40" : "opacity-0 max-h-0"
                } overflow-hidden`}>
                  <div className="space-y-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill}
                        className="px-3 py-1 bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-700 text-sm rounded-full text-center font-medium"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

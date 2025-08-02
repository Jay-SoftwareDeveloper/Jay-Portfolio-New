import { useEffect, useState } from "react";

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("about");
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const technologies = [
    { name: "React", icon: "⚛️" },
    { name: "TypeScript", icon: "📘" },
    { name: "Node.js", icon: "🟢" },
    { name: "Python", icon: "🐍" },
    { name: "AWS", icon: "☁️" },
    { name: "Docker", icon: "🐳" },
    { name: "GraphQL", icon: "🔗" },
    { name: "MongoDB", icon: "🍃" },
  ];

  return (
    <section id="about" className="py-20 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-gray-900 to-orange-400 bg-clip-text text-transparent">
            ABOUT ME
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="w-96 h-96 mx-auto md:mx-0 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 p-1 shadow-2xl shadow-orange-400/30 group transition-transform duration-500 hover:scale-105">
                <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    src="images/Jay.jpeg"
                    alt="Portrait of Jay"
                    className="object-cover w-full h-full rounded-full border-4 border-white shadow-lg group-hover:shadow-orange-300/60 transition-all duration-500"
                    style={{ aspectRatio: '1/1' }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                I'm a full-stack developer with hands-on experience as a Software Engineer at E Care Medical Group, Mindquest Technology, and Cyient. I've built secure, scalable applications using React, Node.js, .NET, and deployed them on Azure and AWS. My work spans healthcare, analytics, and enterprise systems.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Alongside development, I’ve led DevOps efforts - automating CI/CD pipelines with Azure DevOps and GitHub Actions, containerizing apps with Docker, and managing infrastructure with Kubernetes and Terraform. I focus on delivering reliable, efficient solutions that drive real-world impact.
              </p>

              <div className="pt-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Technologies I Love</h3>
                <div className="grid grid-cols-4 gap-4">
                  {technologies.map((tech, index) => (
                    <div
                      key={tech.name}
                      className="group p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-gradient-to-br hover:from-orange-50 hover:to-yellow-50 border border-gray-100"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                        {tech.icon}
                      </div>
                      <div className="text-sm font-medium text-gray-700 group-hover:text-orange-600 transition-colors">
                        {tech.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

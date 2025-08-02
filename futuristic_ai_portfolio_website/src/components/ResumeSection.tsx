import { useEffect, useState } from "react";

export function ResumeSection() {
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

    const element = document.getElementById("resume");
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const downloadResume = () => {
    // In a real app, this would download an actual resume file
    const link = document.createElement("a");
    link.href = "/images/Jayanth_Resume.pdf";
    link.download = "Jayanth_Resume.pdf";
    link.click();
  };

  const timeline = [
    {
      year: "2025",
      title: "Software Developer",
      company: "Ecare Medical Group",
      description: "Built and deployed healthcare apps on Azure with secure dashboards and 60% faster CI/CD delivery.",
    },
    {
      year: "2025",
      title: "Master's in Computer Science",
      company: "University of Houston",
      description: "Specialized in cloud computing, big data analytics, and secure system design with a 3.7 GPA.",
    },
    {
      year: "2024",
      title: "Teaching Assitant",
      company: "University of Houston",
      description: "Guided 100+ students on DevSecOps, cloud security, and CI/CD practices using AWS and GitHub.",
    },
    {
      year: "2024",
      title: "Full Stack Data Analyst",
      company: "Extern",
      description: "Delivered sentiment analysis dashboards using NLP, Python, and AWS with 95% model accuracy.",
    },
    {
      year: "2023",
      title: "Software Engineer",
      company: "MindQuest Technologies",
      description: "Built scalable HR systems using React and Node.js, improving workflow performance by 30%.",
    },
    {
      year: "2023",
      title: "Bachelor's of Technology in Computer Science",
      company: "KL University",
      description: "Graduated with 3.7 GPA; focused on Cybersecurity, AI, and backend systems engineering.",
    },
    {
      year: "2022",
      title: "Software Engineer",
      company: "CYIENT",
      description: "Hardened internal tools with OWASP practices and automated threat response using MISP and TheHive.",
    },
  ];

  return (
    <section id="resume" className="py-20 bg-gradient-to-br from-gray-50 to-orange-50/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-gray-900 to-orange-400 bg-clip-text text-transparent">
            EXPERIENCE
          </h2>

          <div className="max-w-4xl mx-auto">
            {/* Download Resume Button */}
            <div className="text-center mb-16">
              <button
                onClick={downloadResume}
                className="group relative px-8 py-4 bg-gradient-to-r from-orange-400 to-yellow-400 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-orange-400/50 hover:scale-105 transform"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Full Resume
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-400 to-yellow-400" />

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className="relative flex items-start gap-8"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {/* Timeline dot */}
                    <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center shadow-lg shadow-orange-400/30">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-orange-600">{item.year}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                      <h4 className="text-lg font-semibold text-orange-600 mb-3">{item.company}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

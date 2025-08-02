import { useEffect, useState } from "react";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    // In a real app, this would download an actual resume file
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "resume.pdf";
    link.click();
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/30 to-yellow-50/30" />
      
      <div className={`text-center z-10 max-w-4xl mx-auto px-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-orange-400 to-yellow-400 bg-clip-text text-transparent leading-tight">
            BUILDING SMARTER
            <br />
            <span className="text-5xl md:text-7xl">EXPERIENCES</span>
            <br />
            <span className="text-4xl md:text-6xl">WITH CODE</span>
          </h1>
          
          <div className="h-1 w-32 bg-gradient-to-r from-orange-400 to-yellow-400 mx-auto mb-8 rounded-full shadow-lg shadow-orange-400/50" />
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Hi, I'm <span className="font-semibold text-orange-400">Jayanth Manthrigalla</span>, a DevOps Engineer &Full stack Developer
            crafting the future of digital experiences.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={scrollToProjects}
            className="group relative px-8 py-4 bg-gradient-to-r from-orange-400 to-yellow-400 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-orange-400/50 hover:scale-105 transform"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          
          <button
            onClick={downloadResume}
            className="group px-8 py-4 border-2 border-orange-400 text-orange-400 font-semibold rounded-full transition-all duration-300 hover:bg-orange-400 hover:text-white hover:shadow-lg hover:shadow-orange-400/30 hover:scale-105 transform"
          >
            Download Resume
          </button>
        </div>

        <div className="mt-16 animate-bounce">
          <svg className="w-6 h-6 mx-auto text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

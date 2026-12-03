import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Development",
    description:
      "Building responsive modern web applications with clean and maintainable code.",
  },
  {
    icon: Rocket,
    title: "Teaching",
    description:
      "Simplifying complex concepts and helping aspiring developers build practical skills.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working with teams and clients to turn ideas into meaningful digital solutions.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Exploring modern technologies and continuously improving development skills.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
            Building the future, <span className="font-serif italic font-normal text-white"> one component at a time.</span>
          </h2>

          <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
            <p>I'm Hassan Raza a web development instructor and mernstack developer passionate about building modern web applications and sharing knowledge with aspiring developers. Currently I teach modern web & app development at Saylani Mass IT Training (SMIT) where I guide students through practical coding sessions hands on projects and real world web development concepts.</p>
            <p>Alongside teaching I've collaborated with ZEGOCLOUD and VideoSDK on technical projects and developer-focused tutorials working with modern web technologies and React.js integrations.</p>
            <p>I believe in continuous learning, writing clean code, solving real world problems and helping others grow in the ever evolving world of technology.</p>
          </div>

          <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
            <p className="text-xl font-medium italic text-foreground">
              "My goal is to build meaningful digital experiences, share knowledge and inspire the next generation of developers"
            </p>
          </div>
        </div>

        {/* Right Column - Hilights */}
        <div className="grid sm:grid-cols-2 gap-6">
          {highlights.map((item, idx) => (
            <div key={idx} className="glass p-6 rounded-2xl animate-fade-in" style={{animationDelay: `${(idx + 1) * 100}ms`}}>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};
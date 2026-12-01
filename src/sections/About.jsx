import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performace",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest tehnologies and best practices.",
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
            <p>I'm Hassan Raza, a passionate MERNStack Developer and Web & App Development Trainer with hands-on experience in building modern web applications.Currently, I'm working as a Modern Web & App Development Trainer at Saylani Mass IT Training (SMIT), where I mentor 250+ aspiring developers through practical coding sessions, project-based learning, and technical guidance.</p>
            <p>I've also collaborated with ZEGOCLOUD and VideoSDK on paid technical projects, developing React.js applications focused on real-time communication and AI-powered voice experiences.</p>
            <p>When I'm not coding, I enjoy solving problems, sharing knowledge, exploring new technologies, and building impactful digital products.</p>
          </div>

          <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
            <p className="text-xl font-medium italic text-foreground">
              "My mission is to create digital experiences that are not just functional but truly delightful products that users love to use and developers love to maintain."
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
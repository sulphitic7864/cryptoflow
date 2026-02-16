import { Shield, Handshake, Heart, Clock } from "lucide-react";

const values = [
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Reliability",
    description:
      "We show up consistently. Clear communication, dependable systems, and ongoing support are the foundation of everything we do.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Trust",
    description:
      "Your brand, privacy, and identity matter. We operate with full transparency and protect your interests at every stage.",
  },
  {
    icon: <Handshake className="h-6 w-6" />,
    title: "Respect",
    description:
      "We treat every creator as a partner. Your boundaries, goals, and comfort level always come first.",
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: "Passion",
    description:
      "We are genuinely passionate about helping creators grow, succeed, and build confidence through sustainable systems.",
  },
];

const Values = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-crypto-blue to-[#12141C]">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-crypto-purple/10 rounded-full blur-3xl animate-pulse-slow" />
        <div
          className="absolute bottom-1/3 right-10 w-96 h-96 bg-crypto-light-purple/10 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            What We Stand For
          </h2>
          <p className="text-gray-400">
            Our values guide how we work, communicate, and build long-term
            partnerships with creators.
          </p>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:shadow-xl hover:shadow-crypto-purple/5 group animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-crypto-purple/20 text-crypto-purple rounded-lg w-12 h-12 flex items-center justify-center mb-5 group-hover:bg-crypto-purple/30 transition-colors">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">
                {value.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;

import { useEffect, useState } from "react";

interface Particle {
  id: number;
  type: "seed" | "leaf" | "droplet";
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const ParticleBackground = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 20; i++) {
        const types: Array<"seed" | "leaf" | "droplet"> = ["seed", "leaf", "droplet"];
        newParticles.push({
          id: i,
          type: types[Math.floor(Math.random() * types.length)],
          left: Math.random() * 100,
          delay: Math.random() * 10,
          duration: 15 + Math.random() * 20,
          size: 0.5 + Math.random() * 1,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  const getParticleStyles = (particle: Particle) => {
    const baseStyles: React.CSSProperties = {
      left: `${particle.left}%`,
      animationDelay: `${particle.delay}s`,
      animationDuration: `${particle.duration}s`,
      transform: `scale(${particle.size})`,
      bottom: "-20px",
    };

    return baseStyles;
  };

  const getParticleClass = (type: string) => {
    switch (type) {
      case "seed":
        return "w-2 h-3 bg-earth rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%]";
      case "leaf":
        return "w-4 h-4 bg-gradient-to-br from-growth to-forest rounded-[0_80%_0_80%]";
      case "droplet":
        return "w-2 h-3 bg-sky-blue/60 rounded-[50%_50%_50%_50%_/_30%_30%_70%_70%]";
      default:
        return "";
    }
  };

  return (
    <div className="particles-container">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`particle ${getParticleClass(particle.type)}`}
          style={getParticleStyles(particle)}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;

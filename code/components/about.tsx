"use client";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image placeholder */}
          <div className="flex justify-center">
            <div className="w-80 h-80 bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl flex items-center justify-center border border-primary/20 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
              <img
                src="/profile-photo-rajesh-pal-developer.png"
                alt="Rajesh Pal"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Text content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate web developer with a strong interest in solving
              real-world problems through clean, efficient, and user-friendly
              web solutions. My journey in tech began with a fascination for
              creating intuitive and interactive web experiences.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Specializing in the MERN stack (MongoDB, Express, React, Node.js),
              I build full-stack applications that are scalable, maintainable,
              and optimized for performance. I enjoy learning new technologies,
              improving my problem-solving skills, and writing efficient code.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond development, I'm enthusiastic about coding challenges, data
              structures and algorithms (DSA), and contributing to projects that
              push me to grow as a developer. I believe in continuous learning
              and sharing knowledge within the tech community.
            </p>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-2 border border-accent text-accent hover:bg-accent/10 rounded-lg font-medium transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

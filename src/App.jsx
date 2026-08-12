import React from "react";

const navLinks = [
  { id: "summary", label: "Summary" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

const App = () => {
  const experience = 2;

  return (
    <div className="scroll-smooth min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600 selection:text-white">
      <div className="mx-auto w-full max-w-screen-xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 overflow-hidden rounded-[2rem] border border-red-600/20 bg-zinc-950/95 p-6 shadow-[0_40px_120px_rgba(244,63,94,0.18)] backdrop-blur-sm lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.8fr_1fr] lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-red-600/20 bg-red-600/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-red-400">
                Full-Stack Portfolio
              </div>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
                Bhuvaneshwar <span className="text-red-500">Patil</span>
              </h1>
              <p className="max-w-3xl text-base leading-7 text-red-200/85 sm:text-lg md:text-xl">
                I build polished enterprise web applications with modern React, Tailwind UI, and secure backend integrations — designed to perform beautifully on desktop and mobile.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-red-600/20 bg-zinc-900 p-5 shadow-sm shadow-red-950/10">
                  <p className="text-xs uppercase tracking-[0.35em] text-red-400">Email</p>
                  <a href="mailto:bhuvaneshwarpatil2512@gmail.com" className="mt-3 block truncate text-lg font-semibold text-white hover:text-red-300">
                    bhuvaneshwarpatil2512@gmail.com
                  </a>
                </div>
                <div className="rounded-3xl border border-red-600/20 bg-zinc-900 p-5 shadow-sm shadow-red-950/10">
                  <p className="text-xs uppercase tracking-[0.35em] text-red-400">Phone</p>
                  <p className="mt-3 text-lg font-semibold text-white">+91 87883 15652</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-[1.75rem] border border-red-600/20 bg-black/40 p-6 shadow-lg shadow-red-950/20">
              <p className="text-sm uppercase tracking-[0.35em] text-red-400">Let’s connect</p>
              <div className="grid gap-3 sm:grid-cols-1 md:grid-cols-1">
                <a href="mailto:bhuvaneshwarpatil2512@gmail.com" className="block rounded-3xl bg-red-600 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-red-700">
                  Contact Me
                </a>
                <a href="https://github.com/Bhuvaneshwarpatil2512" target="_blank" rel="noreferrer" className="block rounded-3xl border border-red-600 bg-transparent px-5 py-4 text-center text-sm font-semibold text-red-200 transition hover:border-red-500 hover:text-white">
                  GitHub Profile
                </a>
                <a href="https://linkedin.com/in/bhuvaneshwar-patil" target="_blank" rel="noreferrer" className="block rounded-3xl border border-red-600 bg-transparent px-5 py-4 text-center text-sm font-semibold text-red-200 transition hover:border-red-500 hover:text-white">
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </div>

        <nav className="mb-8 rounded-3xl border border-red-600/20 bg-zinc-950 px-4 py-4 text-sm text-red-200 shadow-lg shadow-red-950 sm:px-5">
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1 sm:justify-center">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="rounded-full border border-red-600/20 bg-zinc-900 px-3 py-2 text-xs uppercase tracking-[0.3em] text-red-200 transition hover:border-red-600 hover:bg-red-600/10 hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <main className="space-y-12">
          <section id="summary" className="rounded-[2rem] border border-red-600/20 bg-zinc-950/95 p-8 shadow-sm shadow-red-950/20">
            <div className="mb-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-3xl font-semibold text-white">Professional Summary</h2>
                <p className="mt-2 text-sm uppercase tracking-[0.35em] text-red-400">Careers & expertise</p>
              </div>
              <div className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm shadow-red-950/10">
                {experience}+ years working with modern web stacks
              </div>
            </div>
            <p className="text-lg leading-8 text-red-200 bg-zinc-900/90 p-8 rounded-[1.5rem] border border-red-600/20 shadow-inner shadow-red-950/10">
              B.E. graduate (8.9 CGPA) from D.Y. Patil Institute of Technology and a results-driven Full-Stack Developer with <strong className="text-red-400">{experience}+ years of experience</strong> building scalable enterprise applications using the MERN stack. Proven track record of delivering end-to-end solutions, including medical e-commerce platforms and ERP systems, featuring payment gateway and logistics API integrations, plus Tally Prime XML synchronization. I focus on responsive interfaces, secure authentication flows, and database schemas optimized for high performance.
            </p>
          </section>

          <section id="education" className="rounded-[2rem] border border-red-600/20 bg-zinc-950/95 p-8 shadow-sm shadow-red-950/20">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-3xl font-semibold text-white">Education & Certifications</h2>
                <p className="mt-2 text-sm uppercase tracking-[0.35em] text-red-400">Academic background</p>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[1.75rem] border border-red-600/20 bg-zinc-900 p-6 shadow-sm shadow-red-950/10">
                <h3 className="text-xl font-bold text-white">Agentic AI & Generative AI Course</h3>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-red-400">Currently Pursuing</p>
                <p className="mt-4 text-red-200/80">Enhancing technical stack with modern artificial intelligence architectures and generative models.</p>
              </div>
              <div className="rounded-[1.75rem] border border-red-600/20 bg-zinc-900 p-6 shadow-sm shadow-red-950/10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xl font-bold text-white">Bachelor of Computer Engineering (B.E)</h3>
                  <span className="rounded-full bg-red-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-red-400">2019 - 2023</span>
                </div>
                <p className="mt-3 text-red-200/80">Dr. D.Y. Patil Institute Of Technology (DPU), Pimpri/Pune</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-sm text-white border border-red-600/20">
                  CGPA: <span className="text-red-400">8.9/10</span>
                </p>
              </div>
            </div>
          </section>

          <section id="skills" className="rounded-[2rem] border border-red-600/20 bg-zinc-950/95 p-8 shadow-sm shadow-red-950/20">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-3xl font-semibold text-white">Technical Skills</h2>
                <p className="mt-2 text-sm uppercase tracking-[0.35em] text-red-400">Core toolkit</p>
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-4">
              <SkillCard title="Programming" skills={["JavaScript (ES6+)", "C", "C++", "HTML5", "CSS3"]} />
              <SkillCard title="Frameworks" skills={["React.js", "Node.js", "Express.js", "Redux Toolkit", "Tailwind CSS", "Bootstrap"]} />
              <SkillCard title="Database & DevOps" skills={["MongoDB", "Netlify", "GitHub", "AWS (S3, EC2, SES)"]} />
              <SkillCard title="Specialized" skills={["Razorpay", "Ekart Logistics", "Tally Prime XML API", "JWT/OAuth 2.0", "SOLID principles"]} />
            </div>
          </section>

          <section id="experience" className="rounded-[2rem] border border-red-600/20 bg-zinc-950/95 p-8 shadow-sm shadow-red-950/20">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-3xl font-semibold text-white">Professional Experience</h2>
                <p className="mt-2 text-sm uppercase tracking-[0.35em] text-red-400">Work highlights</p>
              </div>
            </div>
            <div className="space-y-6">
              <ExperienceCard 
                title="Software Developer" 
                company="SDLCcorp" 
                date="09/2024 - Present"
                details={[
                  'Engineered and optimized enterprise web applications including Logbet Casino, BHM Agrimart, and Al-Maskan Properties utilizing the MERN stack.',
                  'Built a modern property management frontend for Al-Maskan using React.js, implementing advanced search, filtering, and responsive UI components.',
                  'Optimized the BHM Agrimart eCommerce platform for high-traffic scalability, ensuring a seamless user experience and strict mobile responsiveness.',
                ]}
              />
              <ExperienceCard 
                title="Software Developer Intern" 
                company="SDLCcorp" 
                date="05/2024 - 09/2024"
                details={[
                  'Assisted in full-stack development of enterprise applications, designing clean, responsive interfaces using Tailwind CSS.',
                  'Designed scalable MongoDB schemas and developed robust RESTful APIs to handle complex data relationships and optimize retrieval times.',
                ]}
              />
            </div>
          </section>

          <section id="projects" className="rounded-[2rem] border border-red-600/20 bg-zinc-950/95 p-8 shadow-sm shadow-red-950/20">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-3xl font-semibold text-white">Featured Projects</h2>
                <p className="mt-2 text-sm uppercase tracking-[0.35em] text-red-400/90">Selected work</p>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <ProjectCard 
                title="Mediiapp (Maya Enterprises)" 
                link="View GitHub"
                githubUrl="https://github.com/Bhuvaneshwarpatil2512"
                details={[
                  'Developed a comprehensive medical e-commerce and logistics platform using the MERN stack.',
                  'Implemented secure payment processing utilizing Razorpay webhooks and integrated the Ekart API for automated logistics and pin-code serviceability checks.',
                ]}
              />
              <ProjectCard 
                title="Filingaro (ERP System)" 
                link="View GitHub"
                githubUrl="https://github.com/Bhuvaneshwarpatil2512"
                details={[
                  'Designed specialized backend workflows incorporating Tally Prime XML APIs to seamlessly synchronize complex company data.',
                  'Automated the management of stock items, ledgers, and financial records between web dashboards and localized Tally systems.',
                ]}
              />
              <ProjectCard 
                title="Apex Inventory Manager" 
                link="View GitHub"
                githubUrl="https://github.com/Bhuvaneshwarpatil2512"
                details={[
                  'Engineered a Node.js and MongoDB backend with efficient REST APIs tailored for large-scale order and stock management.',
                  'Implemented complex warehouse-factory mapping logic and secured the platform using strong role-based access control (RBAC) for diverse user permissions.',
                ]}
              />
              <ProjectCard 
                title="Logbet Games (Casino Platform)" 
                link="View GitHub"
                githubUrl="https://github.com/Bhuvaneshwarpatil2512"
                details={[
                  'Developed a high-performance, real-time gaming and betting platform utilizing the MERN stack.',
                  'Integrated WebSockets (Socket.io) for real-time live odds updates and implemented secure, encrypted payment processing for user wallets.',
                ]}
              />
              <ProjectCard 
                title="BHM Agrimart (eCommerce)" 
                link="View GitHub"
                githubUrl="https://github.com/Bhuvaneshwarpatil2512"
                details={[
                  'Engineered a scalable agricultural eCommerce marketplace, focusing on high-traffic performance and strict mobile responsiveness using React and Tailwind CSS.',
                  'Built comprehensive admin dashboards for vendor management, dynamic product filtering, and streamlined order processing.',
                ]}
              />
            </div>
          </section>

          <footer className="rounded-[2rem] border border-red-600/20 bg-zinc-950/95 px-6 py-8 text-center text-sm text-red-200 shadow-sm shadow-red-950/20">
            © {new Date().getFullYear()} Bhuvaneshwar Patil. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  );
};

const SkillCard = ({ title, skills }) => (
  <div className="rounded-3xl border border-red-600/20 bg-zinc-900 p-5 transition hover:border-red-500">
    <h3 className="text-red-500 font-bold mb-4 border-b border-red-600/20 pb-2">{title}</h3>
    <ul className="space-y-2 text-sm text-red-200">
      {skills.map((skill, index) => (
        <li key={index} className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          {skill}
        </li>
      ))}
    </ul>
  </div>
);

const ExperienceCard = ({ title, company, date, details }) => (
  <div className="rounded-3xl border border-red-600/20 bg-zinc-900 p-6 shadow-sm shadow-red-950/10">
    <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <h3 className="text-xl font-bold text-white">{title} <span className="text-red-500">@ {company}</span></h3>
      <span className="rounded-2xl bg-zinc-950 px-3 py-2 text-sm text-red-200 border border-red-600/20">{date}</span>
    </div>
    <ul className="space-y-3 text-red-200 text-sm">
      {details.map((detail, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="mt-1 h-2 w-2 rounded-full bg-red-500" />
          <span>{detail}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ProjectCard = ({ title, link, githubUrl, details }) => (
  <div className="flex h-full flex-col justify-between rounded-3xl border border-red-600/20 bg-zinc-900 p-6 transition hover:-translate-y-1 hover:border-red-500">
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <a href={githubUrl} target="_blank" rel="noreferrer" className="rounded-full border border-red-600/70 bg-red-600/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-red-500 transition hover:border-red-500 hover:bg-red-500/15 hover:text-white">
          {link}
        </a>
      </div>
      <ul className="space-y-3 text-sm text-red-200">
        {details.map((detail, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="mt-1 h-2 w-2 rounded-full bg-red-500" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default App;

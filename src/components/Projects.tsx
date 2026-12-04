
import { useState } from "react";

interface Project {
  category: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
}

const projects: Project[] = [
  {
    category: "Professional Experience",
    title: "ICT Attachment - Kilifi County Assembly",
    description:
      "Completed industrial attachment in the ICT Department supporting users, troubleshooting systems, maintaining ICT infrastructure and assisting in technology operations.",
    technologies: [
      "Technical Support",
      "Networking",
      "ICT Operations",
      "System Maintenance",
    ],
  },

  {
    category: "Freelancing",
    title: "Freelance Digital Solutions",
    description:
      "Providing professional web development, mobile application development, digital marketing, branding and software solutions to clients and organizations.",
    technologies: [
      "Web Development",
      "App Development",
      "Digital Marketing",
      "Branding",
    ],
  },

  {
    category: "Graphic Design",
    title: "Creative Design Portfolio",
    description:
      "Designing church posters, event graphics, social media creatives, logos and brand identity materials.",
    technologies: [
      "Photoshop",
      "Canva",
      "Brand Identity",
      "Social Media Design",
    ],
  },

  {
    category: "Education",
    title: "BSc Software Engineering",
    description:
      "Currently pursuing a Bachelor of Science in Software Engineering at Kirinyaga University while developing practical software engineering and leadership skills.",
    technologies: [
      "Programming",
      "Databases",
      "System Analysis",
      "Software Engineering",
    ],
  },

  {
    category: "Web Development",
    title: "Church Website Project",
    description:
      "Designed and developed a modern church website featuring ministries, leadership profiles, sermons, events and responsive user experiences.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },

  {
    category: "Web Development",
    title: "Koheleth International Organization Website",
    description:
      "Designed and developed a modern, responsive website for Koheleth International Organization. The platform showcases the organization's vision, leadership, ministries, events, projects and global outreach while providing an engaging user experience across all devices.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
      "UI/UX Design",
      "Frontend Development",
    ],
    liveUrl: "https://koheleth-fellowship-website.vercel.app/",
  },

  {
    category: "Full Stack Web Development",
    title: "ALEX CANDY ENTERPRISE Ordering Website",
    description:
      "Designed and developed an online ordering website for ALEX CANDY ENTERPRISE, enabling customers to explore products, place orders online and communicate directly through WhatsApp. The platform combines a Django REST Framework backend with a responsive React frontend.",
    technologies: [
      "Django REST Framework",
      "React",
      "TypeScript",
      "SQLite",
      "Online Ordering",
      "WhatsApp Integration",
    ],
    liveUrl: "https://alex-candy-enterprice.onrender.com/",
  },

  {
    category: "E-commerce & Web Development",
    title: "Brenda Wellness - International Wellness E-commerce Platform",
    description:
      "Developed an international wellness e-commerce platform offering wellness products, health and beauty essentials, and lifestyle products. The platform supports automatic currency detection, currency conversion and local-currency payments where supported. Customers can browse and shop in five languages: English, Spanish, French, Italian and German.",
    technologies: [
      "E-commerce",
      "Multilingual Support",
      "Currency Detection",
      "Currency Conversion",
      "International Payments",
      "Responsive Design",
    ],
    liveUrl: "https://www.brendawellnessonline.com/./",
  },

  {
    category: "Academic Project",
    title: "Multimedia Systems Project",
    description:
      "Applied multimedia concepts, interaction design principles and development methodologies through academic coursework and projects.",
    technologies: [
      "Multimedia",
      "UI Design",
      "Development",
    ],
  },
];

const services = [
  "Web Development",
  "Mobile Apps",
  "Digital Marketing",
  "Graphic Design",
];

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const designs = [
    { image: "/design1.png", title: "Fellowship Mobilisation" },
    { image: "/design2.png", title: "Church posters" },
    { image: "/design3.png", title: "Birthday flyers" },
    { image: "/design4.png", title: "Worship Night" },
    { image: "/design5.png", title: "Online Programmes" },
    { image: "/design6.png", title: "Birthday flyers" },
    { image: "/design7.png", title: "Conference flyer" },
    { image: "/design8.png", title: "Fellowship Mobilisation" },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-950 px-6 py-32"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-red-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-20 text-center">

          <p className="text-sm uppercase tracking-[0.3em] text-red-500">
            Portfolio
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-6xl">
            Projects, Leadership &
            <span className="block bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
              Digital Portfolio
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            A showcase of software engineering, leadership,
            freelancing, entrepreneurship and creative design work.
          </p>

        </div>

        {/* Founder Card */}

        <div
          className="
            mb-16
            rounded-3xl
            border
            border-red-500/30
            bg-gradient-to-r
            from-red-500/10
            to-orange-500/10
            p-10
            backdrop-blur-md
          "
        >

          <span className="text-sm uppercase tracking-wider text-red-400">
            Founder & Leadership
          </span>

          <h3 className="mt-3 text-3xl font-bold md:text-4xl">
            Founder — Sajims
          </h3>

          <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">
            Leading Sajims in delivering innovative software solutions,
            digital services, technology consulting and creative branding.
            Driving business growth through innovation and technology.
          </p>

          {/* Tags */}

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "Leadership",
              "Business Strategy",
              "Innovation",
              "Technology",
            ].map((tag) => (
              <span
                key={tag}
                className="
                  rounded-full
                  border
                  border-orange-500/20
                  bg-red-500/10
                  px-4
                  py-2
                  text-sm
                  text-red-400
                "
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Sajims Website Button */}

          <div className="mt-8">
            <a
              href="https://sajims-company.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-gradient-to-r
                from-red-500
                to-orange-500
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg
                shadow-red-500/25
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-red-500/40
                hover:from-red-600
                hover:to-orange-600
              "
            >
              Visit Sajims Website

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

        </div>

        {/* Services */}

        <div className="mb-16 grid gap-6 md:grid-cols-4">

          {services.map((service) => (
            <div
              key={service}
              className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900/40
                p-6
                text-center
                backdrop-blur-md
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-red-500/40
              "
            >
              <h4 className="font-semibold">
                {service}
              </h4>
            </div>
          ))}

        </div>

        {/* Projects Grid */}

        <div className="grid gap-8 lg:grid-cols-2">

          {projects.map((project) => (

            <div
              key={project.title}
              className="
                rounded-3xl
                border
                border-slate-800
                bg-slate-900/40
                p-8
                backdrop-blur-md
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-red-500/40
              "
            >

              <span className="text-sm text-red-400">
                {project.category}
              </span>

              <h3 className="mt-3 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-4 leading-relaxed text-slate-400">
                {project.description}
              </p>

              {/* Technologies */}

              <div className="mt-6 flex flex-wrap gap-3">

                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-full
                      border
                      border-slate-700
                      px-3
                      py-1
                      text-sm
                      text-slate-300
                    "
                  >
                    {tech}
                  </span>
                ))}

              </div>

              {/* Project Website Button */}

              {project.liveUrl && (
                <div className="mt-6">

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      rounded-full
                      bg-gradient-to-r
                      from-red-500
                      to-orange-500
                      px-5
                      py-2.5
                      text-sm
                      font-semibold
                      text-white
                      shadow-lg
                      shadow-red-500/20
                      transition-all
                      duration-300
                      hover:scale-105
                      hover:from-red-600
                      hover:to-orange-600
                      hover:shadow-red-500/40
                    "
                  >
                    Visit Website

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>

                </div>
              )}

            </div>

          ))}

        </div>

        {/* Graphic Design Showcase */}

        <div className="mt-24">

          <div className="mb-12 text-center">

            <h3 className="text-3xl font-bold">
              Graphic Design Showcase
            </h3>

            <p className="mt-4 text-slate-400">
              Selected branding, social media and creative design projects.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {designs.map((design) => (

              <div
                key={design.image}
                className="
                  group
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-800
                  bg-slate-900/40
                  backdrop-blur-md
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-red-500/40
                "
              >

                <img
                  src={design.image}
                  alt={design.title}
                  onClick={() => setSelectedImage(design.image)}
                  className="
                    h-72
                    w-full
                    cursor-pointer
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-110
                  "
                />

                <div className="p-6">

                  <h4 className="font-semibold">
                    {design.title}
                  </h4>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Lightbox */}

      {selectedImage && (

        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/90
            p-6
            backdrop-blur-md
          "
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="
              absolute
              right-8
              top-6
              text-5xl
              text-white
            "
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt="Preview"
            onClick={(e) => e.stopPropagation()}
            className="
              max-h-[90vh]
              max-w-[90vw]
              rounded-3xl
              shadow-2xl
            "
          />

        </div>

      )}

      <h6 className="mt-10 text-center text-slate-500">
        and many more...
      </h6>

    </section>
  );
};

export default Projects;

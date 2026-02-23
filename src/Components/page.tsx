const Page = () => {
  const projects = [
    {
      title: "Shoes Website",
      image: "shoe.png",
      description:
        "It is a responsive React.js Single-Page Application (SPA) designed for a modern footwear brand. It features a bold, high-contrast orange and tan aesthetic that creates an energetic and 'fierce' brand identity. Built with a component-based architecture, allowing users to browse categories instantly without page reloads.",
      link: "https://yourlink.com",
    },
    {
      title: "Hospital Appointment Booking Website",
      image: "Dept.png",
      description: "A comprehensive healthcare solution featuring a professional UI for appointment management. Utilizes CSS3 for a professional, high-contrast UI and a responsive grid system that adapts to any device, ensuring a smooth and interactive experience for patients and staff.",
      link: "https://yourlink.com",
    },
    {
      title: "Clone (Databox)",
      image: "Databox.png",
      description:
        "A precise recreation of the Databox dashboard. Leveraging HTML5 and React to ensure a fast-loading, data-heavy environment. It showcases complex state management and a clean, industrial design language suited for data analytics.",
      link: "https://yourlink.com",
    },
  ];

  return (
    <div className="p-10 font-sans min-h-screen bg-indigo-950">
    
      <h1 className="text-6xl font-bold text-center pb-5  bg-gradient-to-r from-cyan-300 via-cyan-100 to-fuchsia-600 bg-clip-text text-transparent">
        Recent Work
      </h1>

      <div className="flex flex-col gap-20 p-10 mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-row items-center "
          >
            {/* Image - Left Side */}
            {index % 2 === 0 ? <div className="w-3/5 -mr-10 z-20 flex flex-col ">
              <h2 className="text-3xl font-bold text-white mb-4 text-center">
                {project.title}
              </h2>
              <div className="bg-indigo-700 p-6 rounded-xl shadow-2xl">
                <p className="text-lg text-gray-200">
                  {project.description}
                </p>
                <p className="text-teal-400 font-mono mt-4 text-sm">
                  Link:{" "}

                </p>
              </div>
            </div> : <div className="w-3/5 relative">
              <div className="absolute rounded-xl" />
              <img
                src={project.image}
                alt={project.title}
                className="rounded-xl shadow-xl w-full"
              />
            </div>}

            {/* Content - Right Side */}
            {index % 2 === 0 ? <div className="w-3/5 relative">
              <div className="absolute rounded-xl" />
              <img
                src={project.image}
                alt={project.title}
                className="rounded-xl shadow-xl w-full"
              />
            </div> :
              <div className="w-3/5 -ml-10 z-20 flex flex-col ">
                <h2 className="text-3xl font-bold text-white mb-4 text-center">
                  {project.title}
                </h2>
                <div className="bg-indigo-700 p-6 rounded-xl shadow-2xl">
                  <p className="text-lg text-gray-200">
                    {project.description}
                  </p>
                  <p className="text-teal-400 font-mono mt-4 text-sm">
                    Link:{" "}

                  </p>
                </div>
              </div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;

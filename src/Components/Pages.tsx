const Pages = () => {
  const projects = [
    {
      title: "Shoes Website",
      image: "shoe.png",
      description: "It is a responsive React.js Single-Page Application (SPA) designed for a modern footwear brand. It features a bold, high-contrast orange and tan aesthetic that creates an energetic and 'fierce' brand identity. Built with a component-based architecture, allowing users to browse categories instantly without page reloads.",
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
      description: "A precise recreation of the Databox dashboard. Leveraging HTML5 and React to ensure a fast-loading, data-heavy environment. It showcases complex state management and a clean, industrial design language suited for data analytics.",
      link: "https://yourlink.com",
    }
  ];

  return (
    <section>
      <h1>Recent Work</h1>

      <div>
        {projects.map((project, index) => (
          <div key={index}>
            {/* Image Side */}
            <div>
              <img src={project.image} alt={project.title} />
            </div>

            {/* Content Side */}
            <div>
              <h2>{project.title}</h2>
              <div>
                <p>{project.description}</p>
                <p>
                  Link: <a href={project.link}>View Project</a>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pages;




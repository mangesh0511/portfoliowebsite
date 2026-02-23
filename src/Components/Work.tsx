const Work = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-indigo-950 p-10">
            <h1 className="text-5xl pb-5 font-bold text-center  bg-gradient-to-r from-cyan-300 from-45% to-fuchsia-900 to-55% bg-clip-text text-transparent">
                Recent Work</h1>

            <div className="flex flex-row items-center max-w-7xl w-full pb-10">
                <div className="w-3/5 rounded-xl">
                    <div className="z-10" />
                    <img src="shoe.png" alt="shoe website" className="w-full h-auto rounded" />
                </div>
                <div className="w-3/5 -ml-10 z-20 flex flex-col items-end ">
                    <h3 className="text-gray-100 text-4xl font-bold mb-4">
                        Shoes Website</h3>
                    <div className="bg-indigo-700 p-5 rounded-xl shadow-2xl ">
                        <p className="text-lg text-gray-200">
                            It is responsive React.js Single-Page Application (SPA) designed for a modern footwear brand. It features a bold, high-contrast orange and tan aesthetic that creates an energetic and "fierce" brand identity.
                            Built with a component-based architecture, allowing users to browse categories instantly without page reloads. It utilises CSS3 for a professional, high-contrast UI and a responsive grid system that adapts to any device. Leverages HTML5 and React to ensure a smooth, fast, and interactive shopping experience.
                        </p>
                        <p className="text-gray-100"> Link : </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-row items-center max-w-7xl w-full pb-10">
                {/* 1. Content Container (Now on the Left) */}
                {/* Note: We use -mr-32 to pull the image from the right over this box */}
                <div className="w-3/5 -mr-10 z-20 flex flex-col items-start text-left">
                    <h3 className="text-gray-100 text-4xl font-bold mb-4">
                        Hospital Appointment Website</h3>
                    <div className="bg-indigo-700 p-5 rounded-xl">
                        <p className="text-lg text-gray-100 text-left">
                            A comprehensive healthcare solution featuring a professional UI for appointment management. Utilizes CSS3 for a professional, high-contrast UI and a responsive grid system that adapts to any device, ensuring a smooth and interactive experience for patients and staff.
                        </p>
                    </div>
                </div>
                {/* 2. Image Container (Now on the Right) */}
                <div className="w-3/5 relative rounded-xl">
                    <div className="absolute z-10" />
                    <img src="Dept.png" alt="shoe website" className="w-full h-auto" />
                </div>
            </div>


            <div className="flex flex-row items-center max-w-7xl w-full pb-10">
                {/* 1. Image Container (Left Side) */}
                <div className="w-3/5 relative rounded-xl">
                    {/* Teal Tint Overlay */}
                    <div className="absolute z-10" />
                    <img src="Databox.png" alt="shoe website" className="w-full h-auto rounded" />
                </div>

                {/* 2. Content Container (Right Side with Negative Margin) */}
                <div className="w-3/5 -ml-10 z-20 flex flex-col items-end text-right">
                    <h3 className="text-gray-100 text-4xl font-bold mb-4">
                        Databox Clone</h3>
                    <div className="bg-indigo-700 p-5 rounded-xl shadow-2xl ">
                        <p className="text-lg text-gray-200">
                            A precise recreation of the Databox dashboard. Leveraging HTML5 and React to ensure a fast-loading, data-heavy environment. It showcases complex state management and a clean, industrial design language suited for data analytics
                            
                        </p>
                    </div>
                </div>
            </div>

        </div>

    )
}
export default Work;
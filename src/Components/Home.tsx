import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const handleClick = (route:string) => {
        navigate(route);
    };

    return (
        <div className="flex font-sans bg-linear-110 from-indigo-950 from-50% via-fuchsia-900 via-65% to-sky-300 to-95%">
        <div className="content-center ml-25">
            <h1 className="text-8xl text-gray-300 font-extrabold pb-3">
                {/* Hi */}
                Hi, I'm Mangesh
            </h1>
            <h2 className="text-6xl font-medium pb-6 bg-gradient-to-r from-cyan-300 from-10% to-fuchsia-900 to-60% bg-clip-text text-transparent">
                Front-End Developer.
            </h2>
            <p className="text-lg text-gray-300 pb-3">
                A self taught front-end developer with 2 months of internship. I build responsive and user-friendly websites. I focus on clean code and efficient design, ensuring seamless interaction that align with both user expectation and business objectives.  
            </p>
            <button onClick={() => handleClick("/Contact")}
            className="p-1.5 pl-5 pr-6 text-xl font-bold rounded-full text-gray-300 bg-linear-45 from-cyan-400 from-20% to-fuchsia-800 to-85%">
                Contact
            </button>
        </div>
        <div className="mr-20 w-5/6">
            <img className="w-200 h-182" 
            src="https://static.vecteezy.com/system/resources/thumbnails/041/641/689/small/3d-character-people-close-up-portrait-smiling-nice-3d-avartar-or-icon-png.png" alt="Profile Photo" />
        </div>
        </div>
    
    )
}
export default Home;
const About = () => {
  return (
    <div className="min-h-screen font-sans text-center p-60 pl-70 pr-70 bg-indigo-950">
     
        <h2 className="text-6xl font-bold text-center pb-5 bg-gradient-to-r from-cyan-300 from-45% to-fuchsia-900 to-55% bg-clip-text text-transparent">
            About
        </h2>
        <p className=" text-center text-gray-300 text-lg">
            I'm a junior front-end developer looking for new role in an exciting company. I focus on writing accessible HTML, using modern CSS and writing clean javaScript. When writing JavaScript code, I mostly use React but I can adaopt to whatever tools required. I'm based in Mumbai, India, but I'm happly working remotely and have experience in remote teams. I love being out in the nature. 
        </p>
        <div className="flex justify-center gap-5 p-6">
        <img className="size-10 rounded"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIxeNFO8PSlvOvudmrtLIOYdTpN6o77VKolQ&s" alt="html" />
        <img className="size-10 rounded " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq1o1ewram5DzG4C_D6rcC3pngQFdhkkWoGQ&s" alt="CSS"/>
        <img className="size-10 rounded" src="https://iconape.com/wp-content/files/ez/353342/svg/javascript-seeklogo.com.svg" alt="JavaScript" />
        <img className="size-10 rounded" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHR_P-7OxbDx2-EpUFbKc24Ee2jKJYms_gUw&s" alt="React" />
        <img className="size-10 rounded"src="https://git-scm.com/images/logos/logomark-orange@2x.png" alt="Git" />
        <img className="size-10 rounded" src="https://images.icon-icons.com/3685/PNG/512/github_logo_icon_229278.png" alt="GitHub" />
        </div>
    </div>
  )
}
export default About;
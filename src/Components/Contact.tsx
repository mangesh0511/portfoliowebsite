
const Contact = () => {
    return (
        <div className="min-h-screen font-sans justify-items-center content-center bg-indigo-950 ">
            <div>
                <h1 className="text-5xl font-extrabold text-center pb-5 bg-gradient-to-r from-cyan-300 from-10% to-fuchsia-900 to-60% bg-clip-text text-transparent">
                    Contact
                </h1>
            </div>
            <div className="flex  flex-wrap text-gray-300 gap-20" >
                <div className="flex flex-col justify-center gap-3 ">
                    <p className="flex gap-5 textlg items-center pb-5 font-medium ">
                        <button className="size-9 p-1.5 rounded-lg bg-linear-to-r from-cyan-300 from-20% to-fuchsia-800 to-85%">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-6">
                                <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                            </svg>
                        </button>
                        8369865564 / 9167937515 
                    </p>
                    <p className="flex gap-5 text-lg items-center pb-5 font-medium">
                        <button className="size-9 p-1.5 rounded-lg bg-linear-to-r from-cyan-300 from-20% to-fuchsia-800 to-85%">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-6">
                                <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                                <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                            </svg>
                        </button>
                        mangeshgupta7515@gmail.com
                    </p>
                    <p className="flex gap-5 text-lg items-center pb-3 font-medium ">
                        <button className="size-9 p-1.5 rounded-lg bg-linear-to-r from-cyan-300 from-20% to-fuchsia-800 to-85%">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-6">
                                <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" />
                            </svg>
                        </button>
                        Mumbai. Maharashtra
                    </p>
                    <div className="flex gap-10 justify-center">
                        <img className="size-8" src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/960px-LinkedIn_logo_initials.png" alt="linkedIn" />
                        <img className="size-8" src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Facebook_logo_%28square%29.png" alt="Facebook" />
                        <img className="size-8" src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" />
                    </div>
                </div>
                <div className="w-120 h-100 bg-indigo-900 rounded-2xl">
                    <form className="p-8">
                        <label htmlFor="name" className="m-1 text-gray-300 font-medium"> Name</label>
                        <input className="bg-indigo-400 text-gray-300 text-sm p-1 pl-3 mt-1 mb-2 w-105 rounded" id="name" name="name" placeholder="Your Name" />

                        <label htmlFor="email" className="m-1 text-gray-300 font-medium"> Email</label>
                        <input className="bg-indigo-400 text-gray-300 text-sm  p-1 pl-3 mt-1 mb-2 w-105 rounded" id="email" name="email" placeholder="contact@gmail.com" />

                        <label htmlFor="message" className=" text-gray-300 font-medium"> Message </label>
                        <textarea className="bg-indigo-400 text-gray-300 text-sm p-1 pl-3 mt-1 mb-2 w-105 h-30 rounded-md " id="message" name="message" placeholder="Enter your Message" />
                        <button className="rounded-full p-1 pl-5 pr-5 mt-3  text-gray-200 bg-linear-45 from-cyan-400 from-20% to-fuchsia-800 to-85%" type="submit">
                            Send message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Contact;
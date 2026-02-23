import { useNavigate } from 'react-router-dom';

const Nav = () => {
  const navigate = useNavigate();
  const handleClick = (route: string) => {
    navigate(route)
  };
  return (
    <div className="flex font-sans justify-around font-bold bg-indigo-950 text-gray-300 text-lg pt-2">
      <ul className="flex gap-50">
        <li className=" hover:text-white"
          onClick={() => handleClick("/Home")}> HOME </li>
        <li className=" hover:text-white"
          onClick={() => handleClick("/About")}> ABOUT </li>
      </ul>
      <ul className="flex gap-50">
        <li className=" hover:text-white"
          onClick={() => handleClick("/Work")}> WORK </li>
        <li className=" hover:text-white"
          onClick={() => handleClick("/Contact")}> CONTACT </li>
      </ul>
    </div>
  )
}
export default Nav;


focus
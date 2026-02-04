import React, { useEffect, useState } from "react";
import logo from "../assets/logo.jpg";
import { Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Projects", path: "/projects" },
    { id: 4, name: "Skills", path: "/skills" },
    { id: 5, name: "Contact", path: "/contact" },
    { id: 6, name: "Login", path: "/login" },
    { id: 7, name: "Signup", path: "/login" },
  ];

  return (
    <>
      {isMobile ? (
        <div className="nav-bar flex flex-col p-5 bg-red-500 text-white">
          <Menu size={20} onClick={toggleMenu} className="cursor-pointer" />

          {isOpen && (
            <div>
              <div className="logo mb-4">
                <img src={logo} alt="logo" className="w-12 h-12 rounded-md" />
              </div>

              <ul className="flex flex-col gap-4 font-bold items-center">
                {menuItems.map((item) => (
                  <li
                    key={item.id}
                    className="cursor-pointer"
                    onClick={() => {
                      navigate(item.path);
                      setIsOpen(false);
                    }}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="nav-bar flex justify-between p-5 bg-yellow-500 text-white">
          <div className="logo">
            <img src={logo} alt="logo" className="w-12 h-12 rounded-md" />
          </div>

          <ul className="flex gap-10 font-bold items-center">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className="cursor-pointer"
                onClick={() => navigate(item.path)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default NavBar;

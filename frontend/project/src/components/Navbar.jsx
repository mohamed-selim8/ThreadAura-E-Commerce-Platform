import Logo from "../assets/frontend_assets/logo.png";
import Mobile from "./Mobile";
// icons
import { Search, User, ShoppingBag, Menu } from "lucide-react";

// hooks
import { useMemo, useState, useContext } from "react";
import { MyLatest } from "../contexts/latest";
import { useLocation } from "react-router";
import { Link } from "react-router";
import { useNavigate } from "react-router";

function Navbar() {
  // get pathname
  const { pathname } = useLocation();
  const nav = useNavigate();

  //   all links in nav
  const navLinks = [
    {
      nav: "home",
      path: "/",
    },
    {
      nav: "collection",
      path: "/collection",
    },
    {
      nav: "about",
      path: "/about",
    },
    {
      nav: "contact",
      path: "/contact",
    },
  ];

  //   states
  const [readLinks] = useState(navLinks);
  const [open, setOpen] = useState(false);

  const [profileOpn, setProfileOpn] = useState(false);
   
  //   showing links
  const resultLinks = useMemo(() => {
    return readLinks.map((item, index) => {
      return (
        <div
          key={index}
          className={` duration-150 ease-linear pb-1 ${pathname === item.path ? "active  " : ""}`}
        >
          <Link to={item.path} className={` uppercase fw-bold`}>
            {item.nav}
          </Link>
        </div>
      );
    });
  }, [pathname, readLinks]);

  // extract context search to handel
  let { usersToken, setShow, showSearch, totalCart, userInfo } =
    useContext(MyLatest);

  // console.log(usersToken);

  // handel logOut

  function logOut() {
    if (usersToken && userInfo) {
      localStorage.removeItem("userToken");
      localStorage.removeItem("userInfo");

      nav("/login");
    }
  }


  return (
    <div className={` relative px-4  py-9  `}>
      <div className="flex justify-between items-center">
        {/* logo */}
        <img
          loading="lazy"
          src={Logo}
          alt="logo"
          className="w-30 cursor-pointer"
          onClick={() => (usersToken ? null : nav("/login"))}
        />
        {/* pages */}
        <div className={` items-center gap-x-6 hidden md:flex `}>
          {resultLinks}
        </div>
        {/* profile settings*/}
        <div className="flex items-center gap-x-5">
          {/* search icon */}
          <Search
            onClick={() => {
              setShow(!showSearch);
            }}
            className={`cursor-pointer ${pathname !== "/" && pathname !== "/collection" ? "hidden" : "block"}`}
          />

          {/* drop down list */}
          <div className="group relative ">
            <User
              onClick={() => {
                usersToken ? null : nav("/login");
                setProfileOpn(!profileOpn);
              }}
              className="cursor-pointer"
            />
            <div
              className={`
                ${usersToken ? " md:group-hover:block" : " md:group-hover:hidden"} ${profileOpn ? "block md:hidden" : "hidden"}  dropdown-menu absolute left-[-90%] translate-x-[-50%] md:right-[-200%] pt-4 cursor-pointer 

                `}
            >
              <div className="flex flex-col justify-center gap-y-2 bg-slate-400 text-white w-46 py-5 px-7 md:w-36 md:py-3 md:px-5 rounded-2xl">
                <Link
                  to={"/profile"}
                  className=" cursor-pointer text-center hover:text-black capitalize fw "
                >
                  my profile
                </Link>
                <hr />
                <Link
                  to={"/orders"}
                  className=" cursor-pointer text-center hover:text-black  capitalize fw"
                >
                  orders
                </Link>
                <hr />

                <button
                  type="button"
                  className=" cursor-pointer bg-orange-400 hover:bg-orange-500 rounded capitalize fw"
                  onClick={logOut}
                >
                  logout
                </button>
              </div>
            </div>
          </div>

          {/* cart */}
          <Link to={"/cart"} className="relative">
            <ShoppingBag />
            <p className="bg-black absolute aspect-square -bottom-1.25 -right-1.25 text-white text-[10px] leading-4 text-center w-4 rounded-full ">
              {totalCart()}
            </p>
          </Link>

          {/* menu mobile */}
          <Menu
            className="md:hidden cursor-pointer "
            onClick={() => setOpen(!open)}
          />
        </div>
      </div>
      {/* mobile menu */}
      {open && <Mobile opens={{ setOpen, open }} />}
    </div>
  );
}

export default Navbar;

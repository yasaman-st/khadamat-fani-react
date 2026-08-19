import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
const Nav = () => {
  const location = useLocation();

  const isAgentActive = location.pathname === "/agent";
  const isServiceActive = location.pathname === "/service";

  const { data: brandsData } = useQuery({
    queryKey: ["brands"],
    queryFn: () => {
      return axios
        .get(`http://yasaman.local:8001/brands`)
        .then((res) => res.data.data);
    },
  });

  const { data: servicesData } = useQuery({
    queryKey: ["services"],
    queryFn: () => {
      return axios
        .get("http://yasaman.local:8001/services")
        .then((res) => res.data.data);
    },
  });

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-0">
      <div className="container-fluid">
        <button
          className="navbar-toggler border--none"
          type="button"
          data-toggle="collapse"
          data-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon border--none"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-lg-center"
          id="navbarNavDropdown"
        >
          <ul className="navbar-nav justify-content-lg-center px-3">
            <li className="nav-item active">
              <Link
                className="nav-link py-3 px-3 px-lg-5 me-lg-3 hover--list--nav "
                to="/"
              >
                خانه
              </Link>
            </li>
            <li className="nav-item dropdown">
              <Link
                className={`nav-link py-3 px-3 px-lg-5 hover--list--nav   ${
                          isAgentActive ? "active" : ""
                        }`}
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
                id="navbarDropdownMenuLink"
                to="#"
              >
                نمایندگی ها
                <svg
                  className="pt-1 me-1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 8.72a.75.75 0 000 1.06l6.25 6.25a.75.75 0 001.06 0l6.25-6.25a.75.75 0 00-1.06-1.06L12 14.44 6.28 8.72a.75.75 0 00-1.06 0z"
                  ></path>
                </svg>
              </Link>
              <ul className="dropdown-menu bg-dark text-end">
                {brandsData?.map((brand) => {
                  return (
                    <li key={brand.id}>
                      <Link
                        className={`dropdown-item  hover--list--nav dropdown-menu-text-color`}
                        to={`/agent?id=${brand.id}&title=${brand.name}`}
                      >
                        {brand.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
            <li className="nav-item dropdown">
              <Link
                className={`nav-link py-3 px-3 px-lg-5 hover--list--nav d-flex align-items-end ${
                  isServiceActive ? "active" : ""
                }`}
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
                id="navbarDropdownMenuLink"
                to="#"
              >
                سرویس
                <svg
                  className="pt-1 me-1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 8.72a.75.75 0 000 1.06l6.25 6.25a.75.75 0 001.06 0l6.25-6.25a.75.75 0 00-1.06-1.06L12 14.44 6.28 8.72a.75.75 0 00-1.06 0z"
                  ></path>
                </svg>
              </Link>
              <ul className="dropdown-menu bg-dark text-end">
                {servicesData?.map((service) => {
                  return (
                    <li key={service.id}>
                      <Link
                        className="dropdown-item  hover--list--nav dropdown-menu-text-color"
                        to={`/service?id=${service.id}&title=${encodeURIComponent(service.name)}`}
                      >
                        {service.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link py-3 px-3 px-lg-5 hover--list--nav"
                to="/aboutUs"
              >
                درباره ما
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link py-3 px-3 px-lg-5 hover--list--nav"
                to="/contactUs"
              >
                تماس با ما
              </Link>
            </li>
             <li className="nav-item">
              <Link
                className="nav-link py-3 px-3 px-lg-5 hover--list--nav"
                to="/request"
              >
                ثبت درخواست
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Nav;

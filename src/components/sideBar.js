import React, { useState } from "react";
import { useSelector } from "react-redux";
import { ActionBtn } from "./actionBtn";

export function SideBar() {
  const availableroutes = useSelector((state) => state.auth.routes);
  const [showingSubRoute, setShowingSubRoute] = useState("");

  const updateShowingSubRoute = (subroute) => {
    setShowingSubRoute((prev) => (prev === subroute ? "" : subroute));
  };

  return (
    <aside className="app-sidebar sticky" id="sidebar">
      {/* ---------- LOGO ---------- */}
      <div className="main-sidebar-header">
        <button className="header-logo border-0 bg-transparent">
          <img
            src="/images/lawalx_logo.png"
            alt="logo"
            className="desktop-logo"
          />
          <img
            src="/images/lawalx_logo.png"
            alt="logo"
            className="toggle-logo"
          />
          <img
            src="/images/lawalx_logo.png"
            alt="logo"
            className="desktop-white"
          />
          <img
            src="/images/lawalx_logo.png"
            alt="logo"
            className="toggle-white"
          />
        </button>
      </div>

      {/* ---------- MENU ---------- */}
      <div className="main-sidebar" id="sidebar-scroll">
        <nav className="main-menu-container nav nav-pills flex-column sub-open">
          <div className="slide-left" id="slide-left">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="#7b8191"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path d="M13.293 6.293 7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z"></path>
            </svg>
          </div>

          <ul className="main-menu">
            {/* ---------- MAIN SECTION ---------- */}
            <li className="slide__category">
              <span className="category-name">Main</span>
            </li>

            <li className="slide">
              <a href="#" className="side-menu__item d-flex align-items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="side-menu__icon"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0V0z" fill="none" />
                  <path
                    d="M5 5h4v6H5zm10 8h4v6h-4zM5 17h4v2H5zM15 5h4v2h-4z"
                    opacity=".3"
                  />
                  <path d="M3 13h8V3H3v10zm2-8h4v6H5V5zm8 16h8V11h-8v10zm2-8h4v6h-4v-6zM13 3v6h8V3h-8zm6 4h-4V5h4v2zM3 21h8v-6H3v6zm2-4h4v2H5v-2z" />
                </svg>
                <span className="side-menu__label flex-grow-1">Dashboard</span>
                <span className="badge bg-success ms-auto menu-badge">1</span>
              </a>
            </li>

            {/* ---------- DYNAMIC ROUTES ---------- */}
            {Object.keys(availableroutes).map((category, i) => (
              <React.Fragment key={i}>
                <li className="slide__category">
                  <span className="category-name">{category}</span>
                </li>
                {availableroutes[category].map((subitem, j) => {
                  const hasSubRoutes = subitem.subRoutes?.length > 0;
                  const isOpen = showingSubRoute === subitem.name;
                  return (
                    <li key={`${category}-${j}`} className="slide">
                      {/* Parent Item */}
                      <button
                        className="side-menu__item bg-transparent border-0 d-flex align-items-center w-100 px-3 py-2 text-start"
                        onClick={() => updateShowingSubRoute(subitem.name)}
                        aria-expanded={isOpen}
                      >
                        <span className="d-flex align-items-center flex-grow-1">
                          {subitem.iconClass && (
                            <span className="me-2 d-flex align-items-center">
                              {subitem.iconClass}
                            </span>
                          )}
                          <span className="side-menu__label">
                            {subitem.name}
                          </span>
                        </span>
                        {hasSubRoutes && (
                          <i
                            className={`fa-solid fa-chevron-right ms-auto text-muted small transition ${
                              isOpen ? "rotate-90" : ""
                            }`}
                          ></i>
                        )}
                      </button>
                      {/* Sub Routes */}
                      {isOpen && hasSubRoutes && (
                        <ul className={`${isOpen ? "active" : ""}`}>
                          {subitem.subRoutes.map((subroute, k) => (
                            <li key={`${subitem.name}-${k}`} className="slide">
                              <ActionBtn
                                action={() => {
                                  console.log("todo");
                                }}
                                title={subroute}
                                additionalClass="side-menu__item border-0 bg-transparent text-start w-100 ps-5"
                                faclass="fa-solid fa-chevron-right text-muted small"
                                iconstart={true}
                              />
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </React.Fragment>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

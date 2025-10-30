import { useState } from "react";
import { changeSettings } from "../redux/Action";
import { useSelector, useDispatch } from "react-redux";
import {
  availableThemeStyles,
  switcherTabs,
  availableThemeColorOptions,
} from "./allConsts";
export const SwitcherComponent = ({ closeFunc, isOpen }) => {
  const [currentlyActive, setCurrentlyActive] = useState(switcherTabs[0]);
  const dispatch = useDispatch();
  const defaultStylesOption = useSelector(
    (state) => state.auth.defaultStylesOption
  );
  const defaultThemeOptions = useSelector(
    (state) => state.auth.defaultThemeOptions
  );
  const changeActiveTab = (newTab) => {
    setCurrentlyActive(newTab);
  };

  const changeDefaultOption = (settingsType, keyToChange, newValue) => {
    dispatch(changeSettings(settingsType, keyToChange, newValue));
  };
  const showStyle = { visibility: isOpen ? "visible" : "hidden" };
  return (
    <div
      className={`offcanvas ${
    defaultStylesOption.Directions === "RTL" ? "offcanvas-start" : "offcanvas-end"
  } ${isOpen ? "show" : ""}`}
      style={showStyle}
      tabIndex="-1"
      id="switcher-canvas"
      aria-labelledby="offcanvasRightLabel"
    >
      {/* Header */}
      <div
        className={`offcanvas-header border-bottom ${isOpen ? "show" : ""}`}
        style={showStyle}
      >
        <h5 className="offcanvas-title text-default" id="offcanvasRightLabel">
          Switcher
        </h5>
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={closeFunc}
        ></button>
      </div>

      {/* Body */}
      <div className={`offcanvas-body ${isOpen ? "show" : ""}`}>
        {/* Navigation Tabs */}
        <nav className="border-bottom border-block-end-dashed">
          <div
            className="nav nav-tabs nav-justified"
            id="switcher-main-tab"
            role="tablist"
          >
            {switcherTabs.map((item) => (
              <button
                key={item}
                className={`nav-link ${
                  currentlyActive === item ? "active" : ""
                }`}
                id={`switcher-tab-${item}`}
                type="button"
                role="tab"
                aria-selected={currentlyActive === item ? "true" : "false"}
                aria-controls={`switcher-panel-${item}`}
                onClick={() => changeActiveTab(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </nav>

        {/* Tab Content */}
        <div className="tab-content" id="nav-tabContent">
          {switcherTabs.indexOf(currentlyActive) === 0 && (
            <div
              className="tab-pane fade show active border-0"
              id="switcher-home"
              role="tabpanel"
              aria-labelledby="switcher-home-tab"
              tabIndex="0"
            >
              {Object.keys(availableThemeStyles).map((item) => {
                const theme = availableThemeStyles[item];
                switch (item) {
                  case "Vertical & Horizontal Menu Styles":
                    return (
                      <div className="navigation-menu-styles" key={item}>
                        <p className="switcher-style-head">{`${item}:`}</p>
                        <div className="row switcher-style gx-0 pb-2 gy-2">
                          {theme.options.map((value) => (
                            <div className="col-4" key={value}>
                              <div className="form-check switch-select">
                                <label
                                  className="form-check-label"
                                  htmlFor={`switcher-${value
                                    .replace(" ", "-")
                                    .toLowerCase()}`}
                                >
                                  {value}
                                </label>
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name="navigation-menu-styles"
                                  id={`switcher-${value
                                    .replace(" ", "-")
                                    .toLowerCase()}`}
                                  onChange={() =>
                                    changeDefaultOption("Style", item, value)
                                  }
                                  checked={defaultStylesOption[item] === value}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  case "Sidemenu Layout Styles":
                    return (
                      <div className="sidemenu-layout-styles" key={item}>
                        <p className="switcher-style-head">{`${item}:`}</p>
                        <div className="row switcher-style gx-0 pb-2 gy-2">
                          {theme.options.map((value) => (
                            <div className="col-sm-6" key={value}>
                              <div className="form-check switch-select">
                                <label
                                  className="form-check-label"
                                  htmlFor={`switcher-${value
                                    .replace(" ", "-")
                                    .toLowerCase()}`}
                                >
                                  {value}
                                </label>
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name="sidemenu-layout-styles"
                                  id={`switcher-${value
                                    .replace(" ", "-")
                                    .toLowerCase()}`}
                                  onChange={() =>
                                    changeDefaultOption("Style", item, value)
                                  }
                                  checked={defaultStylesOption[item] === value}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  default:
                    return (
                      <div key={item}>
                        <p className="switcher-style-head">{`${item}:`}</p>
                        <div className="row switcher-style gx-0 pb-2 gy-2">
                          {theme.options.map((value) => (
                            <div className="col-sm-6" key={value}>
                              <div className="form-check switch-select">
                                <label
                                  className="form-check-label"
                                  htmlFor={`switcher-${value
                                    .replace(" ", "-")
                                    .toLowerCase()}`}
                                >
                                  {value}
                                </label>
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name={`switcher-${item
                                    .replace(" ", "-")
                                    .toLowerCase()}`}
                                  id={`switcher-${value
                                    .replace(" ", "-")
                                    .toLowerCase()}`}
                                  onChange={() =>
                                    changeDefaultOption("Style", item, value)
                                  }
                                  checked={defaultStylesOption[item] === value}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                }
              })}
            </div>
          )}
          {switcherTabs.indexOf(currentlyActive) === 1 && (
            <div
              className={`tab-pane fade border-0 ${
                switcherTabs.indexOf(currentlyActive) === 1 ? "show active" : ""
              }`}
              id="switcher-profile"
              role="tabpanel"
              aria-labelledby="switcher-profile-tab"
              tabIndex="0"
            >
              <div>
                {Object.keys(availableThemeColorOptions).map((keyitem) => {
                  // Determine whether it's a non-theme or theme color section
                  const isNonTheme = !keyitem.includes("Theme");

                  if (isNonTheme) {
                    // 🧩 Non-theme color section
                    return (
                      <div className="theme-color" key={keyitem}>
                        <p className="switcher-style-head">{keyitem}:</p>
                        <div className="d-flex switcher-style pb-2">
                          {availableThemeColorOptions[keyitem].map((item) => {
                            const base = keyitem.split(" ")[0].toLowerCase();
                            const id =
                              item === "white"
                                ? `switcher-${base}-light`
                                : `switcher-${base}-${item}`;

                            return (
                              <div
                                className="form-check switch-select me-3"
                                key={item}
                              >
                                <input
                                  className={`form-check-input color-input color-${item}`}
                                  type="radio"
                                  name={keyitem.replace(" ", "-").toLowerCase()}
                                  id={id}
                                  onChange={() =>
                                    changeDefaultOption("Theme", keyitem, item)
                                  }
                                  checked={
                                    defaultThemeOptions[keyitem] === item
                                  }
                                />
                              </div>
                            );
                          })}
                        </div>
                        <div className="px-4 pb-3 text-muted fs-11">
                          Note: If you want to change {keyitem} dynamically,
                          change from below Theme Primary color picker.
                        </div>
                      </div>
                    );
                  } else {
                    // 🧩 Theme color section
                    return (
                      <div className="theme-colors" key={keyitem}>
                        <p className="switcher-style-head">{`${keyitem}:`}</p>
                        <div className="d-flex flex-wrap align-items-center switcher-style">
                          {availableThemeColorOptions[keyitem].map(
                            (item, index) => {
                              const base =
                                keyitem.split(" ")[1]?.toLowerCase() || "theme";
                              const id = `switcher-${base}-${index}`;

                              return (
                                <div
                                  className="form-check switch-select me-3"
                                  key={item}
                                >
                                  <input
                                    className={`form-check-input color-input color-${item}`}
                                    type="radio"
                                    name={keyitem
                                      .replace(" ", "-")
                                      .toLowerCase()}
                                    id={id}
                                    onChange={() =>
                                      changeDefaultOption(
                                        "Theme",
                                        keyitem,
                                        item
                                      )
                                    }
                                    checked={
                                      defaultThemeOptions[keyitem] === item
                                    }
                                  />
                                </div>
                              );
                            }
                          )}
                          <div className="form-check switch-select ps-0 mt-1 tooltip-static-demo color-bg-transparent">
                            <div className="theme-container-background"></div>
                            <div className="pickr-container-background"></div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                })}
              </div>
            </div>
          )}
          <div class="d-flex justify-content-between canvas-footer flex-wrap">
            <button id="reset-all" class="btn btn-danger w-100 m-1">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

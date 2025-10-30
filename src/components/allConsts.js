const switcherTabs = ["Theme Styles", "Theme Color"];
const allRoutesAvailable = {
  AdminRoutes: {
    Students: [
      {
        name: "Student",
        subRoutes: [
          "View Students By Class",
          "Promote Student",
          "All Student",
          "Clear & UnClear Students",
        ],
        iconClass: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="side-menu__icon"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0V0z" fill="none" />
            <path
              d="M19 5H5v14h14V5zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"
              opacity=".3"
            />
            <path d="M3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2zm2 0h14v14H5V5zm2 5h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z" />
          </svg>
        ),
      },
    ],
    "Exam & Record": [
      {
        name: "Exam & Record",
        subRoutes: ["Record Test & Exam", "Score Sheet", "Broad Sheet"],
        iconClass: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="side-menu__icon"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0V0z" fill="none" />
            <path
              d="M4 12c0 4.08 3.06 7.44 7 7.93V4.07C7.05 4.56 4 7.92 4 12z"
              opacity=".3"
            />
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93s3.05-7.44 7-7.93v15.86zm2-15.86c1.03.13 2 .45 2.87.93H13v-.93zM13 7h5.24c.25.31.48.65.68 1H13V7zm0 3h6.74c.08.33.15.66.19 1H13v-1zm0 9.93V19h2.87c-.87.48-1.84.8-2.87.93zM18.24 17H13v-1h5.92c-.2.35-.43.69-.68 1zm1.5-3H13v-1h6.93c-.04.34-.11.67-.19 1z" />
          </svg>
        ),
      },
      {
        name: "Student Report",
        subRoutes: [
          "View Student Report",
          "Psycomotor Domain",
          "Teachers Comment ",
        ],
        iconClass: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="side-menu__icon"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0V0z" fill="none" />
            <path d="M6.26 9L12 13.47 17.74 9 12 4.53z" opacity=".3" />
            <path d="M19.37 12.8l-7.38 5.74-7.37-5.73L3 14.07l9 7 9-7zM12 2L3 9l1.63 1.27L12 16l7.36-5.73L21 9l-9-7zm0 11.47L6.26 9 12 4.53 17.74 9 12 13.47z" />
          </svg>
        ),
      },
    ],
    "E-Learning": [
      {
        name: "E-Note",
        subRoutes: ["Add Notes", "All Enotes", "All Quiz"],
        iconClass: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="side-menu__icon"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0V0z" fill="none" />
            <path
              d="M13 4H6v16h12V9h-5V4zm3 14H8v-2h8v2zm0-6v2H8v-2h8z"
              opacity=".3"
            />
            <path d="M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" />
          </svg>
        ),
      },
    ],
    "Computer Based Test": [
      {
        name: "CBT",
        subRoutes: ["Add Question", "Question Bank", "Set Exam Time"],
        iconClass: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="side-menu__icon"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0V0z" fill="none" />
            <path
              d="M13 4H6v16h12V9h-5V4zm3 14H8v-2h8v2zm0-6v2H8v-2h8z"
              opacity=".3"
            />
            <path d="M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" />
          </svg>
        ),
      },
    ],
    Pages: [
      {
        name: "Pages",
        subRoutes: [
          "Add Session",
          "Add Subject",
          "Add Class",
          "My Profile",
          "All Staff",
        ],
        iconClass: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="side-menu__icon"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0V0z" fill="none" />
            <path
              d="M13 4H6v16h12V9h-5V4zm3 14H8v-2h8v2zm0-6v2H8v-2h8z"
              opacity=".3"
            />
            <path d="M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" />
          </svg>
        ),
      },
    ],
  },
  teachersRoutes: {},
  studentRoutes: {},
};
const availableThemeStyles = {
  "Theme color mode": { options: ["light", "Dark"], columns: 2 },
  Directions: { options: ["LTR", "RTL"], columns: 2 },
  "Navigation Styles": { options: ["Vertical", "Horizontal"], columns: 2 },
  "Vertical & Horizontal Menu Styles": {
    options: ["Menu Click", "Menu Hover", "Icon Click", "Icon Hover"],
    columns: 3,
  },
  "Sidemenu Layout Styles": {
    options: [
      "Default Menu",
      "Closed Menu",
      "Icon Text",
      "Icon Overlay",
      "Detached",
      "Double Menu",
    ],
    columns: 2,
  },
  "Page Styles": { options: ["Regular", "Classic", "Modern"], columns: 3 },
  "Layout Width Styles": { options: ["Full Width", "Boxed"], columns: 2 },
  "Menu Position": { options: ["Fixed", "Scrollable"], columns: 2 },
  "Header Position": { options: ["Ficed", "Scrollable"], columns: 2 },
  Loader: { options: ["Enable", "Disable"], columns: 2 },
};
const themeColors = [
  "primary-1",
  "primary-2",
  "primary-3",
  "primary-4",
  "primary-5",
];
const bgColors = ["bg-1", "bg-2", "bg-3", "bg-4", "bg-5"];
const availableColors = ["white", "dark", "primary", "gradient", "transparent"];
const availableThemeColorOptions = {
  "Menu Colors": availableColors,
  "Header Colors": availableColors,
  "Theme Primary": themeColors,
  "Theme Background": bgColors,
};
export {
  switcherTabs,
  availableThemeStyles,
  availableThemeColorOptions,
  allRoutesAvailable,
};

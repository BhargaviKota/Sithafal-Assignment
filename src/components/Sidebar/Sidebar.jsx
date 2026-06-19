import "./Sidebar.css";
import { Icon } from "@iconify/react";

const menuItems = [
  {
    name: "Dashboard",
    icon: "mdi:view-dashboard-outline",
  },
  {
    name: "Students",
    icon: "mdi:account-group-outline",
  },
  {
    name: "Completed Students",
    icon: "mdi:check-circle-outline",
  },
  {
    name: "Import Students Data",
    icon: "mdi:file-import-outline",
  },
  {
    name: "Announcements",
    icon: "mdi:bullhorn-outline",
  },
  {
    name: "Calendar",
    icon: "mdi:calendar-month-outline",
  },
  {
    name: "Knowledge Graph",
    icon: "mdi:graph-outline",
  },
  {
    name: "Policy Memos & Guidelines",
    icon: "mdi:file-document-outline",
  },
    {
    name: "Points of Contact",
    icon: "mdi:file-document-outline",
  },
    {
    name: "Q&A",
    icon: "pixel:question",
  },
    {
    name: "Quick Links",
    icon: "dashicons:admin-links",
  },
];

const bottomMenuTems=[
      {
    name: "Pill",
    icon: "mdi:shield-account-outline",
  },
  {
    name: "Settings",
    icon: "material-symbols:settings-outline",
  },
  {
    name: "Site Feedback",
    icon: "duo-icons:message-3",
  },
  {
    name: "Release Notes",
    icon: "tabler:notes",
  },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">USAF-SPC</div>

      <ul className="menu">
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={`menu-item ${
              item.name === "Students" ? "active" : ""
            }`}
          >
            <Icon
              icon={item.icon}
              className="menu-icon"
            />

            <span className="menu-name">{item.name}</span>
          </li>
        ))}
      </ul>

      <ul className="menu bottom">
        {bottomMenuTems.map((item) => (
          <li
            key={item.name}
            className={`menu-item ${
              item.name === "Students" ? "active" : ""
            }`}
          >
            <Icon
              icon={item.icon}
              className="menu-icon"
            />

            <span className="menu-name">{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
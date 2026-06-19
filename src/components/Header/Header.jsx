import "./Header.css";
import { Icon } from "@iconify/react";
function Header() {
  return (
    <header className="header">
      <Icon
        icon="mdi:bell-notification-outline"
        className="notification-icon"
      />
      <div className="profile-button">
        <Icon icon="tdesign:user" className="profile-icon" />
        <span>Profile</span>
      </div>
    </header>
  );
}

export default Header;

import React, { useState } from "react";
import {
    FaUserCircle
} from "react-icons/fa";
import "./Sidebar.css";
import logo from "../assets/Logo.png";
import ChatIcon from '@mui/icons-material/Chat';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsIcon from '@mui/icons-material/Settings';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import AutoModeIcon from '@mui/icons-material/AutoMode';
import defaultUser from "../assets/Duser.jpg";

function Sidebar({ onSelectChat }) {
    const [isOpen, setIsOpen] = useState(false); // menu labels overlay toggle

    return (
        <>
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-top">
                    <img src={logo} alt="Logo" className="sidebar-logo" />
                    <MenuIcon
                        className="sidebar-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        title="Toggle Labels"
                    />
                    <ChatIcon title="Chats" onClick={() => onSelectChat("chats")} />
                    <LocalPhoneIcon title="Calls" onClick={() => onSelectChat("status")} />
                    <AutoModeIcon title="Status" onClick={() => onSelectChat("calls")} />
                </div>

                <div className="sidebar-bottom">
                    <StarBorderIcon title="Starred" />
                    <SettingsIcon title="Settings" />
                    <img
                        src={defaultUser}
                        alt="Default User"
                        style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            objectFit: "cover",
                        }}
                        title="Profile"
                    />
                </div>
            </div>

            {/* Floating labels overlay */}
            {isOpen && (
                <div className="sidebar-labels-overlay">
                    <span>Chats</span>
                    <span>Status</span>
                    <span>Calls</span>
                    <div className="labels-bottom">
                        <span>Starred</span>
                        <span>Settings</span>
                        <span>Profile</span>
                    </div>
                </div>
            )}
        </>
    );
}

export default Sidebar;

import React from "react";
import { FaCheck, FaCheckDouble } from "react-icons/fa";

function StatusIcon({ status }) {
  switch (status) {
    case "sent":
      return <FaCheck title="Sent" />;
    case "delivered":
      return <FaCheckDouble title="Delivered" />;
    case "read":
      return <FaCheckDouble style={{ color: "blue" }} title="Read" />;
    default:
      return null;
  }
}
export default StatusIcon;

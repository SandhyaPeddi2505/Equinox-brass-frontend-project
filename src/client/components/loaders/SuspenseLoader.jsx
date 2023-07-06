import React from "react";

const SuspenseLoader = ({ className }) => (
  <div className={`suspense-loader ${className || "vh-100 vw-100"} absolute-center`} style={{ zIndex: 99999999 }}>
    <div className="eq-sidebar-loader">
      <div className="loader"></div>
    </div>
  </div>
);

export default SuspenseLoader;

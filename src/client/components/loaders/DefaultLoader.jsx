import React from "react";

const DefaultLoader = ({ className }) => (
  <div className={`default-loader ${className || "h-100 w-100"} absolute-center`} style={{ zIndex: 99999999 }}>
    <div className="eq-sidebar-loader">
      <div className="loader"></div>
    </div>
  </div>
);

export default DefaultLoader;

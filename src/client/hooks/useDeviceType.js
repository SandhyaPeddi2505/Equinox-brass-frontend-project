import { useState, useEffect } from "react";
import { isMobile, isTablet, isDesktop } from "react-device-detect";

const useDeviceType = () => {
  const [isDesktopDevice, setIsDesktopDevice] = useState(false);

  useEffect(() => {
    if (isDesktop) {
        setIsDesktopDevice(true);
    } else if (isMobile || isTablet) {
        setIsDesktopDevice(false);
    } else {
        const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
        setIsDesktopDevice(width >= 1024);
    }      
  }, []);

  return isDesktopDevice;
};

export default useDeviceType;

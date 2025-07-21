import { useState, useEffect } from 'react';

interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  screenWidth: number;
  screenHeight: number;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  userAgent: string;
}

export const useDeviceDetection = (): DeviceInfo => {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    screenWidth: 1920,
    screenHeight: 1080,
    deviceType: 'desktop',
    userAgent: ''
  });

  useEffect(() => {
    const detectDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;

      // Check for mobile devices using user agent
      const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
      const tabletRegex = /ipad|android(?!.*mobile)|kindle|silk/i;
      
      // Screen size breakpoints
      const isMobileScreen = screenWidth <= 768;
      const isTabletScreen = screenWidth > 768 && screenWidth <= 1024;
      const isDesktopScreen = screenWidth > 1024;

      // Combine user agent and screen size detection
      const isMobileUserAgent = mobileRegex.test(userAgent) && !tabletRegex.test(userAgent);
      const isTabletUserAgent = tabletRegex.test(userAgent);

      // Final device detection logic
      let deviceType: 'mobile' | 'tablet' | 'desktop';
      let isMobile, isTablet, isDesktop;

      if (isMobileUserAgent || (isMobileScreen && !isTabletUserAgent)) {
        deviceType = 'mobile';
        isMobile = true;
        isTablet = false;
        isDesktop = false;
      } else if (isTabletUserAgent || (isTabletScreen && !isMobileUserAgent)) {
        deviceType = 'tablet';
        isMobile = false;
        isTablet = true;
        isDesktop = false;
      } else {
        deviceType = 'desktop';
        isMobile = false;
        isTablet = false;
        isDesktop = true;
      }

      setDeviceInfo({
        isMobile,
        isTablet,
        isDesktop,
        screenWidth,
        screenHeight,
        deviceType,
        userAgent
      });
    };

    // Initial detection
    detectDevice();

    // Listen for window resize events
    window.addEventListener('resize', detectDevice);
    
    // Listen for orientation changes on mobile devices
    window.addEventListener('orientationchange', () => {
      // Delay to ensure dimensions are updated after orientation change
      setTimeout(detectDevice, 100);
    });

    // Cleanup event listeners
    return () => {
      window.removeEventListener('resize', detectDevice);
      window.removeEventListener('orientationchange', detectDevice);
    };
  }, []);

  return deviceInfo;
};

// Additional utility functions for specific detections
export const getMobileOS = (): string | null => {
  const userAgent = navigator.userAgent;
  
  if (/android/i.test(userAgent)) {
    return 'Android';
  } else if (/iPad|iPhone|iPod/.test(userAgent)) {
    return 'iOS';
  } else if (/windows phone/i.test(userAgent)) {
    return 'Windows Phone';
  }
  
  return null;
};

export const getBrowser = (): string => {
  const userAgent = navigator.userAgent;
  
  if (userAgent.includes('Firefox')) {
    return 'Firefox';
  } else if (userAgent.includes('Chrome')) {
    return 'Chrome';
  } else if (userAgent.includes('Safari')) {
    return 'Safari';
  } else if (userAgent.includes('Edge')) {
    return 'Edge';
  } else if (userAgent.includes('Opera')) {
    return 'Opera';
  }
  
  return 'Unknown';
};

export const isTouchDevice = (): boolean => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};
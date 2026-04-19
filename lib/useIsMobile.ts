import { useState, useEffect } from 'react';

/**
 * Hook to detect if the device is mobile
 * Uses window.matchMedia for best performance and accuracy
 * @param breakpoint - Width threshold in pixels (default: 768px for Tailwind md)
 * @returns boolean indicating if device width is below breakpoint
 */
export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Ensure we're on client side
    setIsHydrated(true);

    // Use matchMedia for better performance
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setIsMobile(e.matches);
    };

    // Set initial value
    setIsMobile(mediaQuery.matches);

    // Modern browsers support addEventListener
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } 
    // Fallback for older browsers
    else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, [breakpoint]);

  // Prevent hydration mismatch - return false until hydrated
  return isHydrated ? isMobile : false;
}

/**
 * Hook to get device info (requires ua-parser-js to be installed)
 * @returns object with device type, OS, browser info
 */
export function useDeviceInfo() {
  const [deviceInfo, setDeviceInfo] = useState({
    isMobile: false,
    isTablet: false,
    os: 'unknown',
  });

  useEffect(() => {
    try {
      const ua = navigator.userAgent;
      const isMobileDevice = /android|iphone|ipad|ipod|mobile/i.test(ua);
      const isTabletDevice = /ipad|android(?!.*mobile)/i.test(ua);
      const osMatch = ua.match(/(iOS|Android|Mac OS X|Windows|Linux)/);
      const os = osMatch ? osMatch[1] : 'unknown';

      setDeviceInfo({
        isMobile: isMobileDevice && !isTabletDevice,
        isTablet: isTabletDevice,
        os,
      });
    } catch (error) {
      console.warn('Device detection failed:', error);
    }
  }, []);

  return deviceInfo;
}

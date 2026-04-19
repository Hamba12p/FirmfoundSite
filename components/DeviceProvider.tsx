"use client";

import { createContext, useContext, ReactNode } from 'react';
import { useIsMobile, useDeviceInfo } from '@/lib/useIsMobile';

interface DeviceContextType {
  isMobile: boolean;
  isTablet: boolean;
  isMobileOrTablet: boolean;
  deviceInfo: {
    isMobile: boolean;
    isTablet: boolean;
    os: string;
  };
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

/**
 * Provider component for device detection
 * Wraps your app to provide device context to all child components
 */
export function DeviceProvider({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile(768);
  const deviceInfo = useDeviceInfo();
  const isTablet = useIsMobile(1024) && !isMobile;
  const isMobileOrTablet = isMobile || isTablet;

  const value: DeviceContextType = {
    isMobile,
    isTablet,
    isMobileOrTablet,
    deviceInfo,
  };

  return <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>;
}

/**
 * Hook to use device context
 * @throws Error if used outside of DeviceProvider
 */
export function useDevice(): DeviceContextType {
  const context = useContext(DeviceContext);
  if (context === undefined) {
    throw new Error('useDevice must be used within a DeviceProvider');
  }
  return context;
}

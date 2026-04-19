import { NextRequest, NextResponse } from 'next/server';

/**
 * Middleware for server-side device detection
 * Adds device detection headers to all requests
 * This prevents layout shifts by detecting device on server
 */
export function middleware(request: NextRequest) {
  const ua = request.headers.get('user-agent') || '';
  
  // Detect device type from user agent
  const isMobile = /android|iphone|ipod|mobile/i.test(ua);
  const isTablet = /ipad|android(?!.*mobile)/i.test(ua);
  const isDesktop = !isMobile && !isTablet;
  
  // Detect OS
  let os = 'unknown';
  if (/iOS|iPhone|iPad|iPod/.test(ua)) os = 'iOS';
  else if (/Android/.test(ua)) os = 'Android';
  else if (/Mac/.test(ua)) os = 'macOS';
  else if (/Windows/.test(ua)) os = 'Windows';
  else if (/Linux/.test(ua)) os = 'Linux';

  // Detect browser
  let browser = 'unknown';
  if (/Chrome\//.test(ua) && !/Edge/.test(ua)) browser = 'Chrome';
  else if (/Safari\//.test(ua) && !/Chrome/.test(ua)) browser = 'Safari';
  else if (/Firefox\//.test(ua)) browser = 'Firefox';
  else if (/Edge\//.test(ua) || /Edg\//.test(ua)) browser = 'Edge';

  // Create response with device headers
  const response = NextResponse.next();
  
  response.headers.set('x-is-mobile', isMobile ? 'true' : 'false');
  response.headers.set('x-is-tablet', isTablet ? 'true' : 'false');
  response.headers.set('x-is-desktop', isDesktop ? 'true' : 'false');
  response.headers.set('x-device-os', os);
  response.headers.set('x-device-browser', browser);

  return response;
}

// Apply middleware to all routes
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

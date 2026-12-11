export const LOCAL_DEMO_COOKIE = 'airbook-local-demo';

export function isLoopbackHost(host: string) {
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
}

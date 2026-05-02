export let config = {
  apiUrl: 'http://20.207.122.201',
  token: ''
};

export function configureLog(token: string, apiUrl?: string) {
  config.token = token;
  if (apiUrl) {
    config.apiUrl = apiUrl;
  }
}

export type LogStack = 'backend' | 'frontend';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export type BackendPackage = 'cache' | 'controller' | 'cron_job' | 'db' | 'domain' | 'handler' | 'repository' | 'route' | 'service';
export type FrontendPackage = 'api' | 'component' | 'hook' | 'page' | 'state' | 'style';
export type SharedPackage = 'auth' | 'config' | 'middleware' | 'utils';

export type LogPackage = BackendPackage | FrontendPackage | SharedPackage;

const validStacks = new Set(['backend', 'frontend']);
const validLevels = new Set(['debug', 'info', 'warn', 'error', 'fatal']);

const backendPackages = new Set(['cache', 'controller', 'cron_job', 'db', 'domain', 'handler', 'repository', 'route', 'service']);
const frontendPackages = new Set(['api', 'component', 'hook', 'page', 'state', 'style']);
const sharedPackages = new Set(['auth', 'config', 'middleware', 'utils']);

function validatePackageForStack(stack: LogStack, pkg: LogPackage): boolean {
  if (sharedPackages.has(pkg)) return true;
  if (stack === 'backend' && backendPackages.has(pkg as string)) return true;
  if (stack === 'frontend' && frontendPackages.has(pkg as string)) return true;
  return false;
}

/**
 * Reusable Log function that sends logs to the test server.
 * @param {LogStack} stack - 'backend' or 'frontend'
 * @param {LogLevel} level - 'debug', 'info', 'warn', 'error', 'fatal'
 * @param {LogPackage} packageName - Valid package name depending on stack
 * @param {string} message - Descriptive log message
 */
export async function Log(stack: LogStack, level: LogLevel, packageName: LogPackage, message: string): Promise<void> {
  const timestamp = new Date().toISOString();
  
  // Validation
  if (!validStacks.has(stack)) {
    console.error(`[LOGGER ERROR] Invalid stack: ${stack}. Must be 'backend' or 'frontend'.`);
    return;
  }
  if (!validLevels.has(level)) {
    console.error(`[LOGGER ERROR] Invalid level: ${level}. Must be one of: debug, info, warn, error, fatal.`);
    return;
  }
  if (!validatePackageForStack(stack, packageName)) {
    console.error(`[LOGGER ERROR] Invalid package '${packageName}' for stack '${stack}'.`);
    return;
  }

  // Also log to console locally
  console.log(`[${timestamp}] [${level.toUpperCase()}] [${stack}] [${packageName}] ${message}`);

  if (!config.token) {
    console.warn('Log middleware not configured with Auth token. Server log skipped.');
    return;
  }

  try {
    const response = await fetch(`${config.apiUrl}/evaluation-service/logs`, { // Updated to /logs per constraints
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.token}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });

    if (!response.ok) {
      console.error(`Failed to send log to server: ${response.status} ${response.statusText}`);
    } else {
       // Optional: you can debug log the response if needed, per the example it returns { logID, message }
       // const data = await response.json();
    }
  } catch (error) {
    console.error('Error sending log to test server:', error);
  }
}

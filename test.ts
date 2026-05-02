import { configureLog, Log } from './index';

async function runTests() {
    console.log("=== Testing Logging Middleware ===\n");

    // 1. Unconfigured logger (should warn)
    console.log("-> Testing without configuration:");
    await Log('backend', 'info', 'service', 'Test message without token');

    // 2. Configure logger with a fake token
    console.log("\n-> Configuring logger with fake token 'FAKE_JWT_TOKEN'...");
    configureLog('FAKE_JWT_TOKEN');

    // 3. Valid Backend Log
    console.log("\n-> Testing valid backend log:");
    await Log('backend', 'info', 'service', 'Backend service started correctly');

    // 4. Valid Frontend Log
    console.log("\n-> Testing valid frontend log:");
    await Log('frontend', 'warn', 'component', 'Frontend component rendered with warnings');

    // 5. Invalid Log (Wrong package for stack - should fail validation)
    console.log("\n-> Testing invalid log (Frontend stack with Backend package 'db'):");
    // @ts-ignore - we ignore TS here to test the runtime validation
    await Log('frontend', 'error', 'db', 'Tried to access DB from frontend directly');
    
    // 6. Invalid Log (Wrong level - should fail validation)
    console.log("\n-> Testing invalid log (Wrong alert level):");
    // @ts-ignore
    await Log('backend', 'critical', 'handler', 'This level does not exist');

    console.log("\n=== Test Complete ===");
}

runTests();

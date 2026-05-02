/**
 * Utility functions for registering and authenticating with the Evaluation Service.
 * You can write a small script utilizing these functions to get your access_token.
 */

const BASE_URL = 'http://20.207.122.201';

export interface RegistrationData {
    email: string;
    name: string;
    mobileNo: string;
    githubUsername: string;
    rollNo: string;
    accessCode: string; // From the email
}

export interface AuthData {
    email: string;
    name: string;
    rollNo: string;
    accessCode: string;
    clientID: string;
    clientSecret: string;
}

/**
 * Register with the Evaluation Service to get clientID and clientSecret.
 * Note: You can register ONLY ONCE. Save clientID and clientSecret securely.
 */
export async function register(data: RegistrationData) {
    const response = await fetch(`${BASE_URL}/evaluation-service/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) {
        throw new Error(`Registration failed: ${response.status} ${response.statusText}`);
    }
    
    return response.json(); 
    // Returns: { email, name, rollNo, accessCode, clientID, clientSecret }
}

/**
 * Authenticate with the Evaluation Service to get the Authorization Token (access_token).
 */
export async function authenticate(data: AuthData) {
    const response = await fetch(`${BASE_URL}/evaluation-service/auth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error(`Authentication failed: ${response.status} ${response.statusText}`);
    }
    
    return response.json();
    // Returns: { token_type: "Bearer", access_token: "...", expires_in: ... }
}

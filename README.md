# Logging Middleware

This is the reusable logging package in TypeScript as per the submission guidelines.

## Setup

First, install dependencies:
```bash
npm install
```

Since the project uses TypeScript, ensure you compile it before using it in your backend or frontend apps.
Alternatively, you can just use `ts-node` or directly import the `.ts` files if your framework supports it (like Next.js).

## Usage

1. **Register and Authenticate**
   Before you can log, you need an access token. Use the helper functions in `auth.ts` or write a script to call them with your actual details like email, roll number, and accesscode from the email you received.
   
2. **Configure the Logger**
   Once you have the `access_token` from the authentication API, configure the logger:

   ```typescript
   import { configureLog, Log } from './logging_middleware';

   configureLog('QkbpxH');

   // Now use it anywhere in your codebase
   await Log(
       'backend', // or 'frontend'
       'info', // level
       'auth_module', // packageName
       'User logged in successfully' // message
   );
   ```

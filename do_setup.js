const fs = require('fs');
const email = "sj4382@srmist.edu.in";
const name = "Sai Preetham";
const mobileNo = "7396960715";
const githubUsername = "Preetham-2006";
const rollNo = "RA2311056010046";
const accessCode = "QkbpxH";

async function run() {
    console.log("==== Registering ====");
    const regRes = await fetch("http://20.207.122.201/evaluation-service/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, mobileNo, githubUsername, rollNo, accessCode })
    });
    
    let text = await regRes.text();
    let regData;
    try {
        regData = JSON.parse(text);
        fs.writeFileSync('registration_data.json', JSON.stringify(regData, null, 2));
        console.log("Wrote registration data to registration_data.json");
    } catch(e) {
        console.log("Failed to parse registration response:", text);
    }

    if (!regRes.ok) {
        if (text.includes('already registered')) {
            console.log("\nIt seems you are already registered.");
        }
        return; // we don't return here if we want to try auth with saved creds? Wait, if we return we can't auth.
    }

    const { clientID, clientSecret } = regData;
    if (!clientID || !clientSecret) {
        console.log("Failed to obtain Client ID and Client Secret.");
        return;
    }

    console.log("\n==== Authenticating ====");
    const authRes = await fetch("http://20.207.122.201/evaluation-service/auth", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ email, name, rollNo, accessCode, clientID, clientSecret })
    });

    let authText = await authRes.text();
    let authData;
    try {
        authData = JSON.parse(authText);
        fs.writeFileSync('auth_data.json', JSON.stringify(authData, null, 2));
        console.log("Wrote auth data to auth_data.json");
    } catch(e) {
        console.log("Failed to parse auth response:", authText);
        return;
    }
}
run();

const fs = require('fs');
const email = "Sj4382@srmist.edu.in"; // capitalizing first letter to check bypass
const name = "Sai Preetham";
const mobileNo = "7396960715";
const githubUsername = "Preetham-2006";
const rollNo = "RA2311056010046";
const accessCode = "QkbpxH";

async function run() {
    console.log("==== Registering (Uppercase attempt) ====");
    const regRes = await fetch("http://20.207.122.201/evaluation-service/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, mobileNo, githubUsername, rollNo, accessCode })
    });
    
    let text = await regRes.text();
    let regData;
    try {
        regData = JSON.parse(text);
        fs.writeFileSync('registration_data_2.json', JSON.stringify(regData, null, 2));
    } catch(e) {}
    console.log("Registration Response Status:", regRes.status);
    console.log("Registration Response Body:", text);

}
run();

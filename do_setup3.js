const fs = require('fs');
const name = "Sai Preetham";
const mobileNo = "7396960715";
const githubUsername = "Preetham-2006";
const rollNo = "RA2311056010046";
const accessCode = "QkbpxH";

async function attempt(emailVar) {
    const regRes = await fetch("http://20.207.122.201/evaluation-service/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailVar, name, mobileNo, githubUsername, rollNo, accessCode })
    });
    
    let text = await regRes.text();
    fs.writeFileSync(`reg_${emailVar.replace(/[^a-z0-9]/gi, '_')}.json`, text);
}

async function run() {
    await attempt("sj.4382@srmist.edu.in");
    await attempt("sj4382+1@srmist.edu.in");
}
run();

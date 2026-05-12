const os = require('os');
// info about user
const userInfo = os.userInfo();
console.log(userInfo);

// method returns the system uptime in seconds
console.log(os.uptime() / 60 / 60, 'hours');

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalmem: os.totalmem(),
    freeMem: os.freemem(),
}
console.log(currentOS);

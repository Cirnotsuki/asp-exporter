const exportMdb = require('./export-mdb');
const fs = require('fs');
const path = require('path');

(async function () {
    const mdbDir = path.join(__dirname, "../web/mdb");
    for(const mbdFile of fs.readdirSync(mdbDir)) {
        const mdbPath = path.join(mdbDir, mbdFile);
        
        await exportMdb(mdbPath);
    }

})()
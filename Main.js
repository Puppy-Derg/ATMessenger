const { BskyAgent, AtpAgent} = require('@atproto/api');
const FileSystem = require('fs');
const os = require('os');
const path = require('path');
fs.readFileSync(path.join(os.homedir(),".ATMessenger", "config.json"), 'utf8', (err, data) => {

});
var pds = 'Https://bsky.social';
var handle =
async function main() {

    const agent = new AtpAgent({service: pds})
    await agent.login({

    })
}
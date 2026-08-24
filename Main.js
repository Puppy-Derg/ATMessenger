const { BskyAgent, AtpAgent} = require('@atproto/api');
const FileSystem = require('fs');
const os = require('os');
const keytar = require('keytar');
const path = require('path');
const fs = require("node:fs");
const SERVICE_NAME = 'ATMessenger';
const defaultConfig = JSON.stringify({ pds: "Https://bsky.social", "handle" : "",  }, null, 2);

//vars
var config;
//config in b64 stored in keystore on device here are loading and unloading script
async function loadConfig(handle) {
    const b64 = await keytar.getPassword(SERVICE_NAME, handle);
    if (!b64) return null;
    const jsonStr = Buffer.from(b64, 'base64').toString('utf8');
    return JSON.parse(jsonStr);
}
async function saveConfig(config) {
    const jsonStr = JSON.stringify(config);
    const b64 = Buffer.from(jsonStr, 'utf8').toString('base64');
    await keytar.setPassword(SERVICE_NAME, config.handle, b64);
}
async function deleteConfig(handle) {
    await keytar.deletePassword(SERVICE_NAME, handle);
}

async function main() {

    config = await loadConfig('handle'); //will add input of handle later
    try {
        const agent = new AtpAgent({service: config.pds})
        await agent.login({
            identifier: config.handle,
            password: config.password
        });
    }
    catch (error) {
        //add error catch see why it errored and if its to do with incorrect password then get user to reinput passwd and username probs bring up old pass and username
        console.error(error);
        if (error instanceof TypeError) {
            //login missing
            await saveConfig({handle: 'yourname.bsky.social', password: 'your-app-password', pds: 'https://bsky.social'});
        }
    }
    console.log('Logged in!');
    console.log('DID:', agent.session.did);
    console.log('Handle:', agent.session.handle);

    // List DM conversations
    const convos = await agent.api.chat.bsky.convo.listConversations({});

    console.log('\nConversations:');
    convos.data.convos.forEach(convo => {
        console.log(`  - ID: ${convo.id}`);
        console.log(`    Last message: ${convo.text || '(none)'}`);
        console.log('');
    });

}
main().catch(console.error);
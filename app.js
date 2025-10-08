/** @typedef {import('pear-interface')} */ /* global Pear */

import RPC from 'bare-rpc'
import pearPipe from 'pear-pipe'

document.querySelector('h1').addEventListener('click', (e) => { e.target.innerHTML = '🍐' })

const pipe = pearPipe()

const rpc = new RPC(pipe)

async function sendRequest() {
    console.log('Sending request to main process...')

    const req = rpc.request(1)

    req.send('ping')

    console.log('Request sent, waiting for response...');

    const res = await req.reply()

    console.log('Response from main process:', JSON.parse(res))
}

sendRequest()
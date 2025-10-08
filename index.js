
import Runtime from 'pear-electron'
import Bridge from 'pear-bridge'
import RPC from 'bare-rpc'

const bridge = new Bridge()
await bridge.ready()

const runtime = new Runtime()
const pipe = await runtime.start({ bridge })

pipe.on('close', () => Pear.exit())

const rpc = new RPC(pipe, async (req) => {
    console.log(`Received command: ${req.command}`, req.data)

    switch (req.command) {
        case 1:
            req.reply('pong')
            break
        default:
            req.reply('Unknown command')
            break
    }
})




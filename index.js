
import Runtime from 'pear-electron'
import Bridge from 'pear-bridge'
import pearRun from 'pear-run'
import "pear-v2-modules-issue-worker-module"

const bridge = new Bridge()
await bridge.ready()

const runtime = new Runtime()
const pipe = await runtime.start({ bridge })

pipe.on('close', () => Pear.exit())

console.log('Pear.app.dir', Pear.app.dir)
console.log('Pear.app.appLink', Pear.app.applink)





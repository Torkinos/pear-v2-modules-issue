
import Runtime from 'pear-electron'
import Bridge from 'pear-bridge'
import pearRun from 'pear-run'

const bridge = new Bridge()
await bridge.ready()

const runtime = new Runtime()
const pipe = await runtime.start({ bridge })

pipe.on('close', () => Pear.exit())

console.log('Pear.app.dir', Pear.app.dir)
console.log('Pear.app.appLink', Pear.app.applink)

// run worker
const workerPipe = pearRun(
    Pear.app.applink + '/node_modules/pear-v2-modules-issue-worker-module/index.js',
)

Pear.teardown(() => {
    if (workerPipe) {
        workerPipe.end()
    }
})


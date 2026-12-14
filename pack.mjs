// Turn the source folder into a desktop app for the computer doing the build.
import { packager } from '@electron/packager'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
const { productName } = JSON.parse(readFileSync('package.json', 'utf8'))
const mac = process.platform === 'darwin'
const [folder] = await packager({
  dir: '.', name: productName, out: 'release', overwrite: true,
  appBundleId: 'local.learn.orbitbrowser', asar: true,
  icon: mac ? 'ui/Orbit.icns' : undefined,
  ignore: [/^\/(node_modules|release|lesson|tests|guide)(\/|$)/, /^\/(pack.mjs|README.md|package-lock.json|index.html|preview.png)$/]
})
if (mac) {
  const bundle = join(folder, productName + '.app')
  // Local ad hoc signature only. Publishing requires your own Developer ID.
  execFileSync('/usr/bin/codesign', ['--force', '--deep', '--sign', '-', bundle])
  execFileSync('/usr/bin/codesign', ['--verify', '--deep', '--strict', bundle])
}
console.log('Built in', folder)

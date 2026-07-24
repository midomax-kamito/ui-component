/*
 * Apply local patches (patches/) ONLY in this repo's own dev install.
 *
 * npm runs a package's `postinstall` even when it is installed as a dependency.
 * `patch-package` is a devDependency here, so it is NOT present in a consuming
 * app (e.g. Next.js apps using ui-components) — running it there fails the whole
 * install. The shipped dist/ needs no patching, so we skip when patch-package
 * cannot be resolved.
 */
let patchPackageEntry;
try {
  patchPackageEntry = require.resolve('patch-package'); // resolves the CLI entry
} catch (e) {
  process.exit(0); // consumer context — nothing to patch
}

// Invoke via the resolved path + current node binary so we do not depend on
// PATH / node_modules/.bin being present.
const { execFileSync } = require('child_process');
execFileSync(process.execPath, [patchPackageEntry], { stdio: 'inherit' });

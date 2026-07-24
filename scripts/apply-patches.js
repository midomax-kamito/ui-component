/*
 * Apply local patches (patches/) before the CRA/Storybook dev tooling runs.
 *
 * The react-scripts patch is a DEV-ONLY concern (teaches react-scripts to detect
 * Tailwind v4). It is invoked by the `start` / `storybook` / `build-storybook`
 * scripts — never on install — so a consuming app that installs ui-components as
 * a dependency runs nothing here and cannot break. The shipped dist/ needs no
 * patching.
 *
 * The guard below is belt-and-suspenders: patch-package is a devDependency, so
 * if it is somehow unavailable we skip silently instead of failing.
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

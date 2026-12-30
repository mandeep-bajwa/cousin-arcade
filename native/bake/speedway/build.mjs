// node bake/speedway/build.mjs   The bundle that bakes a track in a browser; bake9.py runs it for the tracks only this version has.
import { createRequire } from 'node:module'; import { plugin } from '../../games-js/speedway/patch.mjs'; const es = createRequire('/tmp/bake/x.js')('esbuild');
await es.build({ entryPoints: ['/tmp/bake/src/bake.js'], bundle: true, alias: { postprocessing: '/tmp/bake/src/nopost.js' }, format: 'iife', outfile: '/tmp/bake/bake.js', absWorkingDir: '/tmp/bake', preserveSymlinks: true, plugins: [plugin], nodePaths: ['/tmp/bake/node_modules'] });

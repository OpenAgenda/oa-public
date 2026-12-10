#!/usr/bin/env node

import '../utils/loadEnvironment.js';

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fork } from 'node:child_process';
import concurrently from 'concurrently';

const portalDir = process.env.PORTAL_DEV
  ? path.join(import.meta.dirname, '../boot') // when developping agenda-portal lib
  : process.cwd(); // when developping portal using agenda-portal

if (process.env.NODE_ENV === 'production') {
  fork('server');
  // return;
} else {
  const script = process.env.PORTAL_DEV ? 'dev' : 'server';

  const webpackBin = fileURLToPath(
    import.meta.resolve('webpack/bin/webpack.js'),
  );

  concurrently([
    {
      name: 'server',
      // restarts on changes to the modules the server imports; the views are
      // refreshed without a restart (see dev/watchViews.js)
      command: `"${process.execPath}" --watch --watch-preserve-output ${script}`,
      env: {
        NODE_ENV: 'development',
      },
    },
    {
      name: 'build',
      command: `${webpackBin} serve --config ${path.join(import.meta.dirname, 'webpack.inte.js')} --hot`,
      cwd: path.dirname(import.meta.dirname), // to use the good webpack
      env: {
        PORTAL_DIR: portalDir,
        NODE_ENV: process.env.NODE_ENV ?? 'development',
      },
    },
  ]);
}

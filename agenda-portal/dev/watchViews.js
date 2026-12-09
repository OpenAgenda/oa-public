import fs from 'node:fs';
import path from 'node:path';
import logs from '../lib/Log.js';

const log = logs('watchViews');

const pollInterval = 500;

function getPartialName(partialsDir, filePath) {
  const ext = path.extname(filePath);

  return path
    .relative(partialsDir, filePath)
    .slice(0, -ext.length)
    .replace(/[ -]/g, '_')
    .replace(/\\/g, '/');
}

function refreshPartial(hbs, partialsDir, filePath) {
  const templateName = getPartialName(partialsDir, filePath);

  if (fs.existsSync(filePath)) {
    hbs.registerPartial(templateName, fs.readFileSync(filePath, 'utf-8'));
  } else {
    // removed or renamed: a view still using it must fail here as it will in production
    hbs.handlebars.unregisterPartial(templateName);
  }
}

function getModificationTimes(viewsDir) {
  return new Map(
    fs
      .readdirSync(viewsDir, { recursive: true })
      .filter((filename) => filename.endsWith('.hbs'))
      .map((filename) => path.join(viewsDir, filename))
      .map((filePath) => [filePath, fs.statSync(filePath).mtimeMs]),
  );
}

// Polls rather than relying on fs.watch: a few dozen files are cheap to stat,
// and a host that ran out of inotify instances refuses the watch.
export default function watchViews(hbs, viewsDir, partialsDir, callback) {
  let known = getModificationTimes(viewsDir);
  let isRefreshing = false;

  async function refreshModified() {
    const current = getModificationTimes(viewsDir);
    const modified = [...new Set([...known.keys(), ...current.keys()])].filter(
      (filePath) => known.get(filePath) !== current.get(filePath),
    );

    known = current;

    if (!modified.length) {
      return;
    }

    modified.forEach((filePath) => {
      if (filePath.startsWith(partialsDir)) {
        refreshPartial(hbs, partialsDir, filePath);
      }

      delete hbs.cache[filePath];
    });

    await callback();
  }

  setInterval(async () => {
    if (isRefreshing) {
      return;
    }

    isRefreshing = true;

    try {
      await refreshModified();
    } catch (err) {
      log('failed to refresh the views: %s', err.message);
    } finally {
      isRefreshing = false;
    }
  }, pollInterval).unref();
}

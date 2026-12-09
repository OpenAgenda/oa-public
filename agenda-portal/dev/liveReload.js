const eventsPath = '/__dev/reload';

export const scriptPath = `${eventsPath}.js`;

// The server states which run and which version of the views it serves; the
// page reloads when that differs from what it was loaded with. A reconnection
// alone (idle timeout, sleep, network change) is not a reason to reload.
//
// A hidden tab closes its connection and catches up when shown again: browsers
// allow six connections per origin over HTTP/1.1, each open tab would hold one.
const clientScript = `(() => {
  const url = document.currentScript.src.replace(/\\.js$/, '');
  let loadedState;
  let source;

  function connect() {
    source = new EventSource(url);

    source.addEventListener('state', (event) => {
      if (loadedState === undefined) {
        loadedState = event.data;
      } else if (loadedState !== event.data) {
        window.location.reload();
      }
    });
    source.onerror = () => {
      // the browser reconnects by itself unless it gave up on the source
      if (source.readyState === EventSource.CLOSED) {
        setTimeout(connect, 500);
      }
    };
  }

  document.addEventListener('visibilitychange', () => {
    source.close();
    if (!document.hidden) connect();
  });

  connect();
})();
`;

export default function liveReload(app) {
  const clients = new Set();
  const bootId = Date.now();
  let version = 0;

  const send = (res) =>
    res.write(`event: state\ndata: ${bootId}:${version}\n\n`);

  // keeps idle connections open through proxies and tunnels
  setInterval(
    () => clients.forEach((res) => res.write(': ping\n\n')),
    30000,
  ).unref();

  app.get(scriptPath, (_req, res) => res.type('js').send(clientScript));

  app.get(eventsPath, (req, res) => {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.write('retry: 500\n\n');
    send(res);

    clients.add(res);
    req.on('close', () => clients.delete(res));
  });

  return function reload() {
    version += 1;
    clients.forEach(send);
  };
}

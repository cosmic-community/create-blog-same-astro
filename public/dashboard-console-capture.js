(function () {
  if (window.self === window.top) return;

  const logs = [];
  const MAX_LOGS = 500;

  const originalConsole = {
    log: console.log,
    warn: console.warn,
    error: console.error,
    info: console.info,
    debug: console.debug
  };

  function captureLog(level, args) {
    const timestamp = new Date().toISOString();
    const message = args
      .map(function (arg) {
        if (typeof arg === 'object' && arg !== null) {
          try {
            return JSON.stringify(arg, function (key, value) {
              if (typeof value === 'function') return '[Function]';
              if (value instanceof Error) return value.toString();
              return value;
            });
          } catch (e) {
            return '[Object]';
          }
        }
        return String(arg);
      })
      .join(' ');

    const logEntry = {
      timestamp: timestamp,
      level: level,
      message: message,
      url: window.location.href
    };

    logs.push(logEntry);
    if (logs.length > MAX_LOGS) logs.shift();

    try {
      window.parent.postMessage({ type: 'console-log', log: logEntry }, '*');
    } catch (e) {}
  }

  ['log', 'warn', 'error', 'info', 'debug'].forEach(function (level) {
    console[level] = function () {
      originalConsole[level].apply(console, arguments);
      captureLog(level, Array.prototype.slice.call(arguments));
    };
  });

  window.addEventListener('error', function (event) {
    captureLog('error', [event.message || 'Unknown error']);
  });

  window.addEventListener('unhandledrejection', function (event) {
    captureLog('error', ['Unhandled Promise Rejection:', String(event.reason)]);
  });

  function sendRouteChange() {
    try {
      window.parent.postMessage(
        {
          type: 'route-change',
          route: {
            pathname: window.location.pathname,
            search: window.location.search,
            hash: window.location.hash,
            href: window.location.href
          },
          timestamp: new Date().toISOString()
        },
        '*'
      );
    } catch (e) {}
  }

  function sendReady() {
    try {
      window.parent.postMessage(
        {
          type: 'console-capture-ready',
          url: window.location.href,
          timestamp: new Date().toISOString()
        },
        '*'
      );
    } catch (e) {}
    sendRouteChange();
  }

  // Patch history API for SPA navigation
  var originalPushState = history.pushState;
  var originalReplaceState = history.replaceState;

  history.pushState = function () {
    originalPushState.apply(history, arguments);
    sendRouteChange();
  };

  history.replaceState = function () {
    originalReplaceState.apply(history, arguments);
    sendRouteChange();
  };

  window.addEventListener('popstate', sendRouteChange);
  window.addEventListener('hashchange', sendRouteChange);

  if (document.readyState === 'complete') {
    sendReady();
  } else {
    window.addEventListener('load', sendReady);
  }
})();
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
var init_utils = __esm({
  "node_modules/unenv/dist/runtime/_internal/utils.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    __name(createNotImplementedError, "createNotImplementedError");
    __name(notImplemented, "notImplemented");
  }
});

// node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin, _performanceNow, nodeTiming, PerformanceEntry, PerformanceMark, PerformanceMeasure, PerformanceResourceTiming, PerformanceObserverEntryList, Performance, PerformanceObserver, performance;
var init_performance = __esm({
  "node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    init_utils();
    _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
    _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
    nodeTiming = {
      name: "node",
      entryType: "node",
      startTime: 0,
      duration: 0,
      nodeStart: 0,
      v8Start: 0,
      bootstrapComplete: 0,
      environment: 0,
      loopStart: 0,
      loopExit: 0,
      idleTime: 0,
      uvMetricsInfo: {
        loopCount: 0,
        events: 0,
        eventsWaiting: 0
      },
      detail: void 0,
      toJSON() {
        return this;
      }
    };
    PerformanceEntry = class {
      static {
        __name(this, "PerformanceEntry");
      }
      __unenv__ = true;
      detail;
      entryType = "event";
      name;
      startTime;
      constructor(name, options) {
        this.name = name;
        this.startTime = options?.startTime || _performanceNow();
        this.detail = options?.detail;
      }
      get duration() {
        return _performanceNow() - this.startTime;
      }
      toJSON() {
        return {
          name: this.name,
          entryType: this.entryType,
          startTime: this.startTime,
          duration: this.duration,
          detail: this.detail
        };
      }
    };
    PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
      static {
        __name(this, "PerformanceMark");
      }
      entryType = "mark";
      constructor() {
        super(...arguments);
      }
      get duration() {
        return 0;
      }
    };
    PerformanceMeasure = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceMeasure");
      }
      entryType = "measure";
    };
    PerformanceResourceTiming = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceResourceTiming");
      }
      entryType = "resource";
      serverTiming = [];
      connectEnd = 0;
      connectStart = 0;
      decodedBodySize = 0;
      domainLookupEnd = 0;
      domainLookupStart = 0;
      encodedBodySize = 0;
      fetchStart = 0;
      initiatorType = "";
      name = "";
      nextHopProtocol = "";
      redirectEnd = 0;
      redirectStart = 0;
      requestStart = 0;
      responseEnd = 0;
      responseStart = 0;
      secureConnectionStart = 0;
      startTime = 0;
      transferSize = 0;
      workerStart = 0;
      responseStatus = 0;
    };
    PerformanceObserverEntryList = class {
      static {
        __name(this, "PerformanceObserverEntryList");
      }
      __unenv__ = true;
      getEntries() {
        return [];
      }
      getEntriesByName(_name, _type) {
        return [];
      }
      getEntriesByType(type) {
        return [];
      }
    };
    Performance = class {
      static {
        __name(this, "Performance");
      }
      __unenv__ = true;
      timeOrigin = _timeOrigin;
      eventCounts = /* @__PURE__ */ new Map();
      _entries = [];
      _resourceTimingBufferSize = 0;
      navigation = void 0;
      timing = void 0;
      timerify(_fn, _options) {
        throw createNotImplementedError("Performance.timerify");
      }
      get nodeTiming() {
        return nodeTiming;
      }
      eventLoopUtilization() {
        return {};
      }
      markResourceTiming() {
        return new PerformanceResourceTiming("");
      }
      onresourcetimingbufferfull = null;
      now() {
        if (this.timeOrigin === _timeOrigin) {
          return _performanceNow();
        }
        return Date.now() - this.timeOrigin;
      }
      clearMarks(markName) {
        this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
      }
      clearMeasures(measureName) {
        this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
      }
      clearResourceTimings() {
        this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
      }
      getEntries() {
        return this._entries;
      }
      getEntriesByName(name, type) {
        return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
      }
      getEntriesByType(type) {
        return this._entries.filter((e) => e.entryType === type);
      }
      mark(name, options) {
        const entry = new PerformanceMark(name, options);
        this._entries.push(entry);
        return entry;
      }
      measure(measureName, startOrMeasureOptions, endMark) {
        let start;
        let end;
        if (typeof startOrMeasureOptions === "string") {
          start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
          end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
        } else {
          start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
          end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
        }
        const entry = new PerformanceMeasure(measureName, {
          startTime: start,
          detail: {
            start,
            end
          }
        });
        this._entries.push(entry);
        return entry;
      }
      setResourceTimingBufferSize(maxSize) {
        this._resourceTimingBufferSize = maxSize;
      }
      addEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.addEventListener");
      }
      removeEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.removeEventListener");
      }
      dispatchEvent(event) {
        throw createNotImplementedError("Performance.dispatchEvent");
      }
      toJSON() {
        return this;
      }
    };
    PerformanceObserver = class {
      static {
        __name(this, "PerformanceObserver");
      }
      __unenv__ = true;
      static supportedEntryTypes = [];
      _callback = null;
      constructor(callback) {
        this._callback = callback;
      }
      takeRecords() {
        return [];
      }
      disconnect() {
        throw createNotImplementedError("PerformanceObserver.disconnect");
      }
      observe(options) {
        throw createNotImplementedError("PerformanceObserver.observe");
      }
      bind(fn) {
        return fn;
      }
      runInAsyncScope(fn, thisArg, ...args) {
        return fn.call(thisArg, ...args);
      }
      asyncId() {
        return 0;
      }
      triggerAsyncId() {
        return 0;
      }
      emitDestroy() {
        return this;
      }
    };
    performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
  }
});

// node_modules/unenv/dist/runtime/node/perf_hooks.mjs
var init_perf_hooks = __esm({
  "node_modules/unenv/dist/runtime/node/perf_hooks.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    init_performance();
  }
});

// node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
var init_performance2 = __esm({
  "node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs"() {
    init_perf_hooks();
    if (!("__unenv__" in performance)) {
      const proto = Performance.prototype;
      for (const key of Object.getOwnPropertyNames(proto)) {
        if (key !== "constructor" && !(key in performance)) {
          const desc2 = Object.getOwnPropertyDescriptor(proto, key);
          if (desc2) {
            Object.defineProperty(performance, key, desc2);
          }
        }
      }
    }
    globalThis.performance = performance;
    globalThis.Performance = Performance;
    globalThis.PerformanceEntry = PerformanceEntry;
    globalThis.PerformanceMark = PerformanceMark;
    globalThis.PerformanceMeasure = PerformanceMeasure;
    globalThis.PerformanceObserver = PerformanceObserver;
    globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
    globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
  }
});

// node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime;
var init_hrtime = __esm({
  "node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
      const now = Date.now();
      const seconds = Math.trunc(now / 1e3);
      const nanos = now % 1e3 * 1e6;
      if (startTime) {
        let diffSeconds = seconds - startTime[0];
        let diffNanos = nanos - startTime[0];
        if (diffNanos < 0) {
          diffSeconds = diffSeconds - 1;
          diffNanos = 1e9 + diffNanos;
        }
        return [diffSeconds, diffNanos];
      }
      return [seconds, nanos];
    }, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
      return BigInt(Date.now() * 1e6);
    }, "bigint") });
  }
});

// node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream;
var init_read_stream = __esm({
  "node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    ReadStream = class {
      static {
        __name(this, "ReadStream");
      }
      fd;
      isRaw = false;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      setRawMode(mode) {
        this.isRaw = mode;
        return this;
      }
    };
  }
});

// node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream;
var init_write_stream = __esm({
  "node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    WriteStream = class {
      static {
        __name(this, "WriteStream");
      }
      fd;
      columns = 80;
      rows = 24;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      clearLine(dir, callback) {
        callback && callback();
        return false;
      }
      clearScreenDown(callback) {
        callback && callback();
        return false;
      }
      cursorTo(x, y, callback) {
        callback && typeof callback === "function" && callback();
        return false;
      }
      moveCursor(dx, dy, callback) {
        callback && callback();
        return false;
      }
      getColorDepth(env2) {
        return 1;
      }
      hasColors(count, env2) {
        return false;
      }
      getWindowSize() {
        return [this.columns, this.rows];
      }
      write(str, encoding, cb) {
        if (str instanceof Uint8Array) {
          str = new TextDecoder().decode(str);
        }
        try {
          console.log(str);
        } catch {
        }
        cb && typeof cb === "function" && cb();
        return false;
      }
    };
  }
});

// node_modules/unenv/dist/runtime/node/tty.mjs
var init_tty = __esm({
  "node_modules/unenv/dist/runtime/node/tty.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    init_read_stream();
    init_write_stream();
  }
});

// node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION;
var init_node_version = __esm({
  "node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    NODE_VERSION = "22.14.0";
  }
});

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";
var Process;
var init_process = __esm({
  "node_modules/unenv/dist/runtime/node/internal/process/process.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    init_tty();
    init_utils();
    init_node_version();
    Process = class _Process extends EventEmitter {
      static {
        __name(this, "Process");
      }
      env;
      hrtime;
      nextTick;
      constructor(impl) {
        super();
        this.env = impl.env;
        this.hrtime = impl.hrtime;
        this.nextTick = impl.nextTick;
        for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
          const value = this[prop];
          if (typeof value === "function") {
            this[prop] = value.bind(this);
          }
        }
      }
      // --- event emitter ---
      emitWarning(warning, type, code) {
        console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
      }
      emit(...args) {
        return super.emit(...args);
      }
      listeners(eventName) {
        return super.listeners(eventName);
      }
      // --- stdio (lazy initializers) ---
      #stdin;
      #stdout;
      #stderr;
      get stdin() {
        return this.#stdin ??= new ReadStream(0);
      }
      get stdout() {
        return this.#stdout ??= new WriteStream(1);
      }
      get stderr() {
        return this.#stderr ??= new WriteStream(2);
      }
      // --- cwd ---
      #cwd = "/";
      chdir(cwd2) {
        this.#cwd = cwd2;
      }
      cwd() {
        return this.#cwd;
      }
      // --- dummy props and getters ---
      arch = "";
      platform = "";
      argv = [];
      argv0 = "";
      execArgv = [];
      execPath = "";
      title = "";
      pid = 200;
      ppid = 100;
      get version() {
        return `v${NODE_VERSION}`;
      }
      get versions() {
        return { node: NODE_VERSION };
      }
      get allowedNodeEnvironmentFlags() {
        return /* @__PURE__ */ new Set();
      }
      get sourceMapsEnabled() {
        return false;
      }
      get debugPort() {
        return 0;
      }
      get throwDeprecation() {
        return false;
      }
      get traceDeprecation() {
        return false;
      }
      get features() {
        return {};
      }
      get release() {
        return {};
      }
      get connected() {
        return false;
      }
      get config() {
        return {};
      }
      get moduleLoadList() {
        return [];
      }
      constrainedMemory() {
        return 0;
      }
      availableMemory() {
        return 0;
      }
      uptime() {
        return 0;
      }
      resourceUsage() {
        return {};
      }
      // --- noop methods ---
      ref() {
      }
      unref() {
      }
      // --- unimplemented methods ---
      umask() {
        throw createNotImplementedError("process.umask");
      }
      getBuiltinModule() {
        return void 0;
      }
      getActiveResourcesInfo() {
        throw createNotImplementedError("process.getActiveResourcesInfo");
      }
      exit() {
        throw createNotImplementedError("process.exit");
      }
      reallyExit() {
        throw createNotImplementedError("process.reallyExit");
      }
      kill() {
        throw createNotImplementedError("process.kill");
      }
      abort() {
        throw createNotImplementedError("process.abort");
      }
      dlopen() {
        throw createNotImplementedError("process.dlopen");
      }
      setSourceMapsEnabled() {
        throw createNotImplementedError("process.setSourceMapsEnabled");
      }
      loadEnvFile() {
        throw createNotImplementedError("process.loadEnvFile");
      }
      disconnect() {
        throw createNotImplementedError("process.disconnect");
      }
      cpuUsage() {
        throw createNotImplementedError("process.cpuUsage");
      }
      setUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
      }
      hasUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
      }
      initgroups() {
        throw createNotImplementedError("process.initgroups");
      }
      openStdin() {
        throw createNotImplementedError("process.openStdin");
      }
      assert() {
        throw createNotImplementedError("process.assert");
      }
      binding() {
        throw createNotImplementedError("process.binding");
      }
      // --- attached interfaces ---
      permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
      report = {
        directory: "",
        filename: "",
        signal: "SIGUSR2",
        compact: false,
        reportOnFatalError: false,
        reportOnSignal: false,
        reportOnUncaughtException: false,
        getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
        writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
      };
      finalization = {
        register: /* @__PURE__ */ notImplemented("process.finalization.register"),
        unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
        registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
      };
      memoryUsage = Object.assign(() => ({
        arrayBuffers: 0,
        rss: 0,
        external: 0,
        heapTotal: 0,
        heapUsed: 0
      }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
      // --- undefined props ---
      mainModule = void 0;
      domain = void 0;
      // optional
      send = void 0;
      exitCode = void 0;
      channel = void 0;
      getegid = void 0;
      geteuid = void 0;
      getgid = void 0;
      getgroups = void 0;
      getuid = void 0;
      setegid = void 0;
      seteuid = void 0;
      setgid = void 0;
      setgroups = void 0;
      setuid = void 0;
      // internals
      _events = void 0;
      _eventsCount = void 0;
      _exiting = void 0;
      _maxListeners = void 0;
      _debugEnd = void 0;
      _debugProcess = void 0;
      _fatalException = void 0;
      _getActiveHandles = void 0;
      _getActiveRequests = void 0;
      _kill = void 0;
      _preload_modules = void 0;
      _rawDebug = void 0;
      _startProfilerIdleNotifier = void 0;
      _stopProfilerIdleNotifier = void 0;
      _tickCallback = void 0;
      _disconnect = void 0;
      _handleQueue = void 0;
      _pendingMessage = void 0;
      _channel = void 0;
      _send = void 0;
      _linkedBinding = void 0;
    };
  }
});

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess, getBuiltinModule, workerdProcess, unenvProcess, exit, features, platform, _channel, _debugEnd, _debugProcess, _disconnect, _events, _eventsCount, _exiting, _fatalException, _getActiveHandles, _getActiveRequests, _handleQueue, _kill, _linkedBinding, _maxListeners, _pendingMessage, _preload_modules, _rawDebug, _send, _startProfilerIdleNotifier, _stopProfilerIdleNotifier, _tickCallback, abort, addListener, allowedNodeEnvironmentFlags, arch, argv, argv0, assert, availableMemory, binding, channel, chdir, config, connected, constrainedMemory, cpuUsage, cwd, debugPort, disconnect, dlopen, domain, emit, emitWarning, env, eventNames, execArgv, execPath, exitCode, finalization, getActiveResourcesInfo, getegid, geteuid, getgid, getgroups, getMaxListeners, getuid, hasUncaughtExceptionCaptureCallback, hrtime3, initgroups, kill, listenerCount, listeners, loadEnvFile, mainModule, memoryUsage, moduleLoadList, nextTick, off, on, once, openStdin, permission, pid, ppid, prependListener, prependOnceListener, rawListeners, reallyExit, ref, release, removeAllListeners, removeListener, report, resourceUsage, send, setegid, seteuid, setgid, setgroups, setMaxListeners, setSourceMapsEnabled, setuid, setUncaughtExceptionCaptureCallback, sourceMapsEnabled, stderr, stdin, stdout, throwDeprecation, title, traceDeprecation, umask, unref, uptime, version, versions, _process, process_default;
var init_process2 = __esm({
  "node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    init_hrtime();
    init_process();
    globalProcess = globalThis["process"];
    getBuiltinModule = globalProcess.getBuiltinModule;
    workerdProcess = getBuiltinModule("node:process");
    unenvProcess = new Process({
      env: globalProcess.env,
      hrtime,
      // `nextTick` is available from workerd process v1
      nextTick: workerdProcess.nextTick
    });
    ({ exit, features, platform } = workerdProcess);
    ({
      _channel,
      _debugEnd,
      _debugProcess,
      _disconnect,
      _events,
      _eventsCount,
      _exiting,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _handleQueue,
      _kill,
      _linkedBinding,
      _maxListeners,
      _pendingMessage,
      _preload_modules,
      _rawDebug,
      _send,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      arch,
      argv,
      argv0,
      assert,
      availableMemory,
      binding,
      channel,
      chdir,
      config,
      connected,
      constrainedMemory,
      cpuUsage,
      cwd,
      debugPort,
      disconnect,
      dlopen,
      domain,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exitCode,
      finalization,
      getActiveResourcesInfo,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getMaxListeners,
      getuid,
      hasUncaughtExceptionCaptureCallback,
      hrtime: hrtime3,
      initgroups,
      kill,
      listenerCount,
      listeners,
      loadEnvFile,
      mainModule,
      memoryUsage,
      moduleLoadList,
      nextTick,
      off,
      on,
      once,
      openStdin,
      permission,
      pid,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      reallyExit,
      ref,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      send,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setMaxListeners,
      setSourceMapsEnabled,
      setuid,
      setUncaughtExceptionCaptureCallback,
      sourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      throwDeprecation,
      title,
      traceDeprecation,
      umask,
      unref,
      uptime,
      version,
      versions
    } = unenvProcess);
    _process = {
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      hasUncaughtExceptionCaptureCallback,
      setUncaughtExceptionCaptureCallback,
      loadEnvFile,
      sourceMapsEnabled,
      arch,
      argv,
      argv0,
      chdir,
      config,
      connected,
      constrainedMemory,
      availableMemory,
      cpuUsage,
      cwd,
      debugPort,
      dlopen,
      disconnect,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exit,
      finalization,
      features,
      getBuiltinModule,
      getActiveResourcesInfo,
      getMaxListeners,
      hrtime: hrtime3,
      kill,
      listeners,
      listenerCount,
      memoryUsage,
      nextTick,
      on,
      off,
      once,
      pid,
      platform,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      setMaxListeners,
      setSourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      title,
      throwDeprecation,
      traceDeprecation,
      umask,
      uptime,
      version,
      versions,
      // @ts-expect-error old API
      domain,
      initgroups,
      moduleLoadList,
      reallyExit,
      openStdin,
      assert,
      binding,
      send,
      exitCode,
      channel,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getuid,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setuid,
      permission,
      mainModule,
      _events,
      _eventsCount,
      _exiting,
      _maxListeners,
      _debugEnd,
      _debugProcess,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _kill,
      _preload_modules,
      _rawDebug,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      _disconnect,
      _handleQueue,
      _pendingMessage,
      _channel,
      _send,
      _linkedBinding
    };
    process_default = _process;
  }
});

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process = __esm({
  "node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process"() {
    init_process2();
    globalThis.process = process_default;
  }
});

// node_modules/nanoid/url-alphabet/index.js
var urlAlphabet;
var init_url_alphabet = __esm({
  "node_modules/nanoid/url-alphabet/index.js"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
  }
});

// node_modules/nanoid/index.browser.js
var nanoid;
var init_index_browser = __esm({
  "node_modules/nanoid/index.browser.js"() {
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    init_url_alphabet();
    nanoid = /* @__PURE__ */ __name((size = 21) => {
      let id = "";
      let bytes = crypto.getRandomValues(new Uint8Array(size |= 0));
      while (size--) {
        id += urlAlphabet[bytes[size] & 63];
      }
      return id;
    }, "nanoid");
  }
});

// src/lib/crypto.ts
var crypto_exports = {};
__export(crypto_exports, {
  decrypt: () => decrypt,
  encrypt: () => encrypt,
  generateId: () => generateId
});
function generateId(size = 21) {
  return nanoid(size);
}
async function getEncryptionKey(secret) {
  const keyData = encoder.encode(secret.padEnd(32, "0").slice(0, 32));
  return crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );
}
async function encrypt(plaintext, secret) {
  const key = await getEncryptionKey(secret);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoder.encode(plaintext)
  );
  const combined = new Uint8Array(iv.length + new Uint8Array(encrypted).length);
  combined.set(iv);
  combined.set(new Uint8Array(encrypted), iv.length);
  return btoa(String.fromCharCode(...combined));
}
async function decrypt(ciphertext, secret) {
  const key = await getEncryptionKey(secret);
  const combined = new Uint8Array(
    atob(ciphertext).split("").map((c) => c.charCodeAt(0))
  );
  const iv = combined.slice(0, 12);
  const data = combined.slice(12);
  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    data
  );
  return decoder.decode(decrypted);
}
var encoder, decoder;
var init_crypto = __esm({
  "src/lib/crypto.ts"() {
    "use strict";
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    init_index_browser();
    __name(generateId, "generateId");
    encoder = new TextEncoder();
    decoder = new TextDecoder();
    __name(getEncryptionKey, "getEncryptionKey");
    __name(encrypt, "encrypt");
    __name(decrypt, "decrypt");
  }
});

// src/lib/password.ts
var password_exports = {};
__export(password_exports, {
  generateTempPassword: () => generateTempPassword,
  hashPassword: () => hashPassword,
  verifyPassword: () => verifyPassword
});
async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const encoder3 = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder3.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: ITERATIONS,
      hash: "SHA-256"
    },
    keyMaterial,
    KEY_LENGTH
  );
  const hashArray = new Uint8Array(derivedBits);
  const saltHex = Array.from(salt).map((b) => b.toString(16).padStart(2, "0")).join("");
  const hashHex = Array.from(hashArray).map((b) => b.toString(16).padStart(2, "0")).join("");
  return `pbkdf2:${ITERATIONS}:${saltHex}:${hashHex}`;
}
async function verifyPassword(password, stored) {
  try {
    const parts = stored.split(":");
    if (parts[0] !== "pbkdf2" || parts.length !== 4) return false;
    const iterations = parseInt(parts[1], 10);
    const saltHex = parts[2];
    const expectedHashHex = parts[3];
    const salt = new Uint8Array(
      saltHex.match(/.{2}/g).map((byte) => parseInt(byte, 16))
    );
    const encoder3 = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      encoder3.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const derivedBits = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt,
        iterations,
        hash: "SHA-256"
      },
      keyMaterial,
      KEY_LENGTH
    );
    const hashArray = new Uint8Array(derivedBits);
    const hashHex = Array.from(hashArray).map((b) => b.toString(16).padStart(2, "0")).join("");
    return hashHex === expectedHashHex;
  } catch {
    return false;
  }
}
function generateTempPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const values = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(values).map((v) => chars[v % chars.length]).join("");
}
var ITERATIONS, KEY_LENGTH, SALT_LENGTH;
var init_password = __esm({
  "src/lib/password.ts"() {
    "use strict";
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    ITERATIONS = 1e4;
    KEY_LENGTH = 256;
    SALT_LENGTH = 16;
    __name(hashPassword, "hashPassword");
    __name(verifyPassword, "verifyPassword");
    __name(generateTempPassword, "generateTempPassword");
  }
});

// src/lib/jwt.ts
var jwt_exports = {};
__export(jwt_exports, {
  signJwt: () => signJwt,
  verifyJwt: () => verifyJwt
});
async function getKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    encoder2.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}
function base64UrlEncode(data) {
  const bytes = data instanceof ArrayBuffer ? new Uint8Array(data) : data;
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function base64UrlDecode(str) {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  const binary = atob(str);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}
async function signJwt(payload, secret, expirySeconds) {
  const now = Math.floor(Date.now() / 1e3);
  const fullPayload = {
    ...payload,
    iat: now,
    exp: now + expirySeconds
  };
  const header = { alg: "HS256", typ: "JWT" };
  const headerB64 = base64UrlEncode(encoder2.encode(JSON.stringify(header)));
  const payloadB64 = base64UrlEncode(encoder2.encode(JSON.stringify(fullPayload)));
  const signingInput = `${headerB64}.${payloadB64}`;
  const key = await getKey(secret);
  const signature = await crypto.subtle.sign("HMAC", key, encoder2.encode(signingInput));
  return `${signingInput}.${base64UrlEncode(signature)}`;
}
async function verifyJwt(token, secret) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, signatureB64] = parts;
    const signingInput = `${headerB64}.${payloadB64}`;
    const signature = base64UrlDecode(signatureB64);
    const key = await getKey(secret);
    const valid = await crypto.subtle.verify("HMAC", key, signature, encoder2.encode(signingInput));
    if (!valid) return null;
    const payload = JSON.parse(
      new TextDecoder().decode(base64UrlDecode(payloadB64))
    );
    const now = Math.floor(Date.now() / 1e3);
    if (payload.exp < now) return null;
    return payload;
  } catch {
    return null;
  }
}
var encoder2;
var init_jwt = __esm({
  "src/lib/jwt.ts"() {
    "use strict";
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_performance2();
    encoder2 = new TextEncoder();
    __name(getKey, "getKey");
    __name(base64UrlEncode, "base64UrlEncode");
    __name(base64UrlDecode, "base64UrlDecode");
    __name(signJwt, "signJwt");
    __name(verifyJwt, "verifyJwt");
  }
});

// src/worker.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/index.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/hono.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/hono-base.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/compose.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var compose = /* @__PURE__ */ __name((middleware, onError, onNotFound) => {
  return (context, next) => {
    let index2 = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index2) {
        throw new Error("next() called multiple times");
      }
      index2 = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        context.req.routeIndex = i;
      } else {
        handler = i === middleware.length && next || void 0;
      }
      if (handler) {
        try {
          res = await handler(context, () => dispatch(i + 1));
        } catch (err) {
          if (err instanceof Error && onError) {
            context.error = err;
            res = await onError(err, context);
            isError = true;
          } else {
            throw err;
          }
        }
      } else {
        if (context.finalized === false && onNotFound) {
          res = await onNotFound(context);
        }
      }
      if (res && (context.finalized === false || isError)) {
        context.res = res;
      }
      return context;
    }
    __name(dispatch, "dispatch");
  };
}, "compose");

// node_modules/hono/dist/context.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/request.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/http-exception.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/request/constants.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var GET_MATCH_RESULT = /* @__PURE__ */ Symbol();

// node_modules/hono/dist/utils/body.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var parseBody = /* @__PURE__ */ __name(async (request, options = /* @__PURE__ */ Object.create(null)) => {
  const { all = false, dot = false } = options;
  const headers = request instanceof HonoRequest ? request.raw.headers : request.headers;
  const contentType = headers.get("Content-Type");
  if (contentType?.startsWith("multipart/form-data") || contentType?.startsWith("application/x-www-form-urlencoded")) {
    return parseFormData(request, { all, dot });
  }
  return {};
}, "parseBody");
async function parseFormData(request, options) {
  const formData = await request.formData();
  if (formData) {
    return convertFormDataToBodyData(formData, options);
  }
  return {};
}
__name(parseFormData, "parseFormData");
function convertFormDataToBodyData(formData, options) {
  const form = /* @__PURE__ */ Object.create(null);
  formData.forEach((value, key) => {
    const shouldParseAllValues = options.all || key.endsWith("[]");
    if (!shouldParseAllValues) {
      form[key] = value;
    } else {
      handleParsingAllValues(form, key, value);
    }
  });
  if (options.dot) {
    Object.entries(form).forEach(([key, value]) => {
      const shouldParseDotValues = key.includes(".");
      if (shouldParseDotValues) {
        handleParsingNestedValues(form, key, value);
        delete form[key];
      }
    });
  }
  return form;
}
__name(convertFormDataToBodyData, "convertFormDataToBodyData");
var handleParsingAllValues = /* @__PURE__ */ __name((form, key, value) => {
  if (form[key] !== void 0) {
    if (Array.isArray(form[key])) {
      ;
      form[key].push(value);
    } else {
      form[key] = [form[key], value];
    }
  } else {
    if (!key.endsWith("[]")) {
      form[key] = value;
    } else {
      form[key] = [value];
    }
  }
}, "handleParsingAllValues");
var handleParsingNestedValues = /* @__PURE__ */ __name((form, key, value) => {
  if (/(?:^|\.)__proto__\./.test(key)) {
    return;
  }
  let nestedForm = form;
  const keys = key.split(".");
  keys.forEach((key2, index2) => {
    if (index2 === keys.length - 1) {
      nestedForm[key2] = value;
    } else {
      if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
}, "handleParsingNestedValues");

// node_modules/hono/dist/utils/url.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var splitPath = /* @__PURE__ */ __name((path) => {
  const paths = path.split("/");
  if (paths[0] === "") {
    paths.shift();
  }
  return paths;
}, "splitPath");
var splitRoutingPath = /* @__PURE__ */ __name((routePath) => {
  const { groups, path } = extractGroupsFromPath(routePath);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
}, "splitRoutingPath");
var extractGroupsFromPath = /* @__PURE__ */ __name((path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match2, index2) => {
    const mark = `@${index2}`;
    groups.push([mark, match2]);
    return mark;
  });
  return { groups, path };
}, "extractGroupsFromPath");
var replaceGroupMarks = /* @__PURE__ */ __name((paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--) {
      if (paths[j].includes(mark)) {
        paths[j] = paths[j].replace(mark, groups[i][1]);
        break;
      }
    }
  }
  return paths;
}, "replaceGroupMarks");
var patternCache = {};
var getPattern = /* @__PURE__ */ __name((label, next) => {
  if (label === "*") {
    return "*";
  }
  const match2 = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match2) {
    const cacheKey = `${label}#${next}`;
    if (!patternCache[cacheKey]) {
      if (match2[2]) {
        patternCache[cacheKey] = next && next[0] !== ":" && next[0] !== "*" ? [cacheKey, match2[1], new RegExp(`^${match2[2]}(?=/${next})`)] : [label, match2[1], new RegExp(`^${match2[2]}$`)];
      } else {
        patternCache[cacheKey] = [label, match2[1], true];
      }
    }
    return patternCache[cacheKey];
  }
  return null;
}, "getPattern");
var tryDecode = /* @__PURE__ */ __name((str, decoder2) => {
  try {
    return decoder2(str);
  } catch {
    return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match2) => {
      try {
        return decoder2(match2);
      } catch {
        return match2;
      }
    });
  }
}, "tryDecode");
var tryDecodeURI = /* @__PURE__ */ __name((str) => tryDecode(str, decodeURI), "tryDecodeURI");
var getPath = /* @__PURE__ */ __name((request) => {
  const url = request.url;
  const start = url.indexOf("/", url.indexOf(":") + 4);
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const hashIndex = url.indexOf("#", i);
      const end = queryIndex === -1 ? hashIndex === -1 ? void 0 : hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
      const path = url.slice(start, end);
      return tryDecodeURI(path.includes("%25") ? path.replace(/%25/g, "%2525") : path);
    } else if (charCode === 63 || charCode === 35) {
      break;
    }
  }
  return url.slice(start, i);
}, "getPath");
var getPathNoStrict = /* @__PURE__ */ __name((request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
}, "getPathNoStrict");
var mergePath = /* @__PURE__ */ __name((base, sub, ...rest) => {
  if (rest.length) {
    sub = mergePath(sub, ...rest);
  }
  return `${base?.[0] === "/" ? "" : "/"}${base}${sub === "/" ? "" : `${base?.at(-1) === "/" ? "" : "/"}${sub?.[0] === "/" ? sub.slice(1) : sub}`}`;
}, "mergePath");
var checkOptionalParameter = /* @__PURE__ */ __name((path) => {
  if (path.charCodeAt(path.length - 1) !== 63 || !path.includes(":")) {
    return null;
  }
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment)) {
      basePath += "/" + segment;
    } else if (/\:/.test(segment)) {
      if (/\?/.test(segment)) {
        if (results.length === 0 && basePath === "") {
          results.push("/");
        } else {
          results.push(basePath);
        }
        const optionalSegment = segment.replace("?", "");
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else {
        basePath += "/" + segment;
      }
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
}, "checkOptionalParameter");
var _decodeURI = /* @__PURE__ */ __name((value) => {
  if (!/[%+]/.test(value)) {
    return value;
  }
  if (value.indexOf("+") !== -1) {
    value = value.replace(/\+/g, " ");
  }
  return value.indexOf("%") !== -1 ? tryDecode(value, decodeURIComponent_) : value;
}, "_decodeURI");
var _getQueryParam = /* @__PURE__ */ __name((url, key, multiple) => {
  let encoded;
  if (!multiple && key && !/[%+]/.test(key)) {
    let keyIndex2 = url.indexOf("?", 8);
    if (keyIndex2 === -1) {
      return void 0;
    }
    if (!url.startsWith(key, keyIndex2 + 1)) {
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61) {
        const valueIndex = keyIndex2 + key.length + 2;
        const endIndex = url.indexOf("&", valueIndex);
        return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
      } else if (trailingKeyCode == 38 || isNaN(trailingKeyCode)) {
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) {
      return void 0;
    }
  }
  const results = {};
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) {
      valueIndex = -1;
    }
    let name = url.slice(
      keyIndex + 1,
      valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex
    );
    if (encoded) {
      name = _decodeURI(name);
    }
    keyIndex = nextKeyIndex;
    if (name === "") {
      continue;
    }
    let value;
    if (valueIndex === -1) {
      value = "";
    } else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded) {
        value = _decodeURI(value);
      }
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name]))) {
        results[name] = [];
      }
      ;
      results[name].push(value);
    } else {
      results[name] ??= value;
    }
  }
  return key ? results[key] : results;
}, "_getQueryParam");
var getQueryParam = _getQueryParam;
var getQueryParams = /* @__PURE__ */ __name((url, key) => {
  return _getQueryParam(url, key, true);
}, "getQueryParams");
var decodeURIComponent_ = decodeURIComponent;

// node_modules/hono/dist/request.js
var tryDecodeURIComponent = /* @__PURE__ */ __name((str) => tryDecode(str, decodeURIComponent_), "tryDecodeURIComponent");
var HonoRequest = class {
  static {
    __name(this, "HonoRequest");
  }
  /**
   * `.raw` can get the raw Request object.
   *
   * @see {@link https://hono.dev/docs/api/request#raw}
   *
   * @example
   * ```ts
   * // For Cloudflare Workers
   * app.post('/', async (c) => {
   *   const metadata = c.req.raw.cf?.hostMetadata?
   *   ...
   * })
   * ```
   */
  raw;
  #validatedData;
  // Short name of validatedData
  #matchResult;
  routeIndex = 0;
  /**
   * `.path` can get the pathname of the request.
   *
   * @see {@link https://hono.dev/docs/api/request#path}
   *
   * @example
   * ```ts
   * app.get('/about/me', (c) => {
   *   const pathname = c.req.path // `/about/me`
   * })
   * ```
   */
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
    this.#validatedData = {};
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex][1][key];
    const param = this.#getParamValue(paramKey);
    return param && /\%/.test(param) ? tryDecodeURIComponent(param) : param;
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex][1]);
    for (const key of keys) {
      const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
      if (value !== void 0) {
        decoded[key] = /\%/.test(value) ? tryDecodeURIComponent(value) : value;
      }
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name) {
      return this.raw.headers.get(name) ?? void 0;
    }
    const headerData = {};
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return this.bodyCache.parsedBody ??= await parseBody(this, options);
  }
  #cachedBody = /* @__PURE__ */ __name((key) => {
    const { bodyCache, raw: raw2 } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody) {
      return cachedBody;
    }
    const anyCachedKey = Object.keys(bodyCache)[0];
    if (anyCachedKey) {
      return bodyCache[anyCachedKey].then((body) => {
        if (anyCachedKey === "json") {
          body = JSON.stringify(body);
        }
        return new Response(body)[key]();
      });
    }
    return bodyCache[key] = raw2[key]();
  }, "#cachedBody");
  /**
   * `.json()` can parse Request body of type `application/json`
   *
   * @see {@link https://hono.dev/docs/api/request#json}
   *
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.json()
   * })
   * ```
   */
  json() {
    return this.#cachedBody("text").then((text2) => JSON.parse(text2));
  }
  /**
   * `.text()` can parse Request body of type `text/plain`
   *
   * @see {@link https://hono.dev/docs/api/request#text}
   *
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.text()
   * })
   * ```
   */
  text() {
    return this.#cachedBody("text");
  }
  /**
   * `.arrayBuffer()` parse Request body as an `ArrayBuffer`
   *
   * @see {@link https://hono.dev/docs/api/request#arraybuffer}
   *
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.arrayBuffer()
   * })
   * ```
   */
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  /**
   * Parses the request body as a `Blob`.
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.blob();
   * });
   * ```
   * @see https://hono.dev/docs/api/request#blob
   */
  blob() {
    return this.#cachedBody("blob");
  }
  /**
   * Parses the request body as `FormData`.
   * @example
   * ```ts
   * app.post('/entry', async (c) => {
   *   const body = await c.req.formData();
   * });
   * ```
   * @see https://hono.dev/docs/api/request#formdata
   */
  formData() {
    return this.#cachedBody("formData");
  }
  /**
   * Adds validated data to the request.
   *
   * @param target - The target of the validation.
   * @param data - The validated data to add.
   */
  addValidatedData(target, data) {
    this.#validatedData[target] = data;
  }
  valid(target) {
    return this.#validatedData[target];
  }
  /**
   * `.url()` can get the request url strings.
   *
   * @see {@link https://hono.dev/docs/api/request#url}
   *
   * @example
   * ```ts
   * app.get('/about/me', (c) => {
   *   const url = c.req.url // `http://localhost:8787/about/me`
   *   ...
   * })
   * ```
   */
  get url() {
    return this.raw.url;
  }
  /**
   * `.method()` can get the method name of the request.
   *
   * @see {@link https://hono.dev/docs/api/request#method}
   *
   * @example
   * ```ts
   * app.get('/about/me', (c) => {
   *   const method = c.req.method // `GET`
   * })
   * ```
   */
  get method() {
    return this.raw.method;
  }
  get [GET_MATCH_RESULT]() {
    return this.#matchResult;
  }
  /**
   * `.matchedRoutes()` can return a matched route in the handler
   *
   * @deprecated
   *
   * Use matchedRoutes helper defined in "hono/route" instead.
   *
   * @see {@link https://hono.dev/docs/api/request#matchedroutes}
   *
   * @example
   * ```ts
   * app.use('*', async function logger(c, next) {
   *   await next()
   *   c.req.matchedRoutes.forEach(({ handler, method, path }, i) => {
   *     const name = handler.name || (handler.length < 2 ? '[handler]' : '[middleware]')
   *     console.log(
   *       method,
   *       ' ',
   *       path,
   *       ' '.repeat(Math.max(10 - path.length, 0)),
   *       name,
   *       i === c.req.routeIndex ? '<- respond from here' : ''
   *     )
   *   })
   * })
   * ```
   */
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  /**
   * `routePath()` can retrieve the path registered within the handler
   *
   * @deprecated
   *
   * Use routePath helper defined in "hono/route" instead.
   *
   * @see {@link https://hono.dev/docs/api/request#routepath}
   *
   * @example
   * ```ts
   * app.get('/posts/:id', (c) => {
   *   return c.json({ path: c.req.routePath })
   * })
   * ```
   */
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
};

// node_modules/hono/dist/utils/html.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = /* @__PURE__ */ __name((value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
}, "raw");
var resolveCallback = /* @__PURE__ */ __name(async (str, phase, preserveCallbacks, context, buffer) => {
  if (typeof str === "object" && !(str instanceof String)) {
    if (!(str instanceof Promise)) {
      str = str.toString();
    }
    if (str instanceof Promise) {
      str = await str;
    }
  }
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return Promise.resolve(str);
  }
  if (buffer) {
    buffer[0] += str;
  } else {
    buffer = [str];
  }
  const resStr = Promise.all(callbacks.map((c) => c({ phase, buffer, context }))).then(
    (res) => Promise.all(
      res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context, buffer))
    ).then(() => buffer[0])
  );
  if (preserveCallbacks) {
    return raw(await resStr, callbacks);
  } else {
    return resStr;
  }
}, "resolveCallback");

// node_modules/hono/dist/context.js
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setDefaultContentType = /* @__PURE__ */ __name((contentType, headers) => {
  return {
    "Content-Type": contentType,
    ...headers
  };
}, "setDefaultContentType");
var createResponseInstance = /* @__PURE__ */ __name((body, init) => new Response(body, init), "createResponseInstance");
var Context = class {
  static {
    __name(this, "Context");
  }
  #rawRequest;
  #req;
  /**
   * `.env` can get bindings (environment variables, secrets, KV namespaces, D1 database, R2 bucket etc.) in Cloudflare Workers.
   *
   * @see {@link https://hono.dev/docs/api/context#env}
   *
   * @example
   * ```ts
   * // Environment object for Cloudflare Workers
   * app.get('*', async c => {
   *   const counter = c.env.COUNTER
   * })
   * ```
   */
  env = {};
  #var;
  finalized = false;
  /**
   * `.error` can get the error object from the middleware if the Handler throws an error.
   *
   * @see {@link https://hono.dev/docs/api/context#error}
   *
   * @example
   * ```ts
   * app.use('*', async (c, next) => {
   *   await next()
   *   if (c.error) {
   *     // do something...
   *   }
   * })
   * ```
   */
  error;
  #status;
  #executionCtx;
  #res;
  #layout;
  #renderer;
  #notFoundHandler;
  #preparedHeaders;
  #matchResult;
  #path;
  /**
   * Creates an instance of the Context class.
   *
   * @param req - The Request object.
   * @param options - Optional configuration options for the context.
   */
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  /**
   * `.req` is the instance of {@link HonoRequest}.
   */
  get req() {
    this.#req ??= new HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
    return this.#req;
  }
  /**
   * @see {@link https://hono.dev/docs/api/context#event}
   * The FetchEvent associated with the current request.
   *
   * @throws Will throw an error if the context does not have a FetchEvent.
   */
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no FetchEvent");
    }
  }
  /**
   * @see {@link https://hono.dev/docs/api/context#executionctx}
   * The ExecutionContext associated with the current request.
   *
   * @throws Will throw an error if the context does not have an ExecutionContext.
   */
  get executionCtx() {
    if (this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no ExecutionContext");
    }
  }
  /**
   * @see {@link https://hono.dev/docs/api/context#res}
   * The Response object for the current request.
   */
  get res() {
    return this.#res ||= createResponseInstance(null, {
      headers: this.#preparedHeaders ??= new Headers()
    });
  }
  /**
   * Sets the Response object for the current request.
   *
   * @param _res - The Response object to set.
   */
  set res(_res) {
    if (this.#res && _res) {
      _res = createResponseInstance(_res.body, _res);
      for (const [k, v] of this.#res.headers.entries()) {
        if (k === "content-type") {
          continue;
        }
        if (k === "set-cookie") {
          const cookies = this.#res.headers.getSetCookie();
          _res.headers.delete("set-cookie");
          for (const cookie of cookies) {
            _res.headers.append("set-cookie", cookie);
          }
        } else {
          _res.headers.set(k, v);
        }
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  /**
   * `.render()` can create a response within a layout.
   *
   * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
   *
   * @example
   * ```ts
   * app.get('/', (c) => {
   *   return c.render('Hello!')
   * })
   * ```
   */
  render = /* @__PURE__ */ __name((...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  }, "render");
  /**
   * Sets the layout for the response.
   *
   * @param layout - The layout to set.
   * @returns The layout function.
   */
  setLayout = /* @__PURE__ */ __name((layout) => this.#layout = layout, "setLayout");
  /**
   * Gets the current layout for the response.
   *
   * @returns The current layout function.
   */
  getLayout = /* @__PURE__ */ __name(() => this.#layout, "getLayout");
  /**
   * `.setRenderer()` can set the layout in the custom middleware.
   *
   * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
   *
   * @example
   * ```tsx
   * app.use('*', async (c, next) => {
   *   c.setRenderer((content) => {
   *     return c.html(
   *       <html>
   *         <body>
   *           <p>{content}</p>
   *         </body>
   *       </html>
   *     )
   *   })
   *   await next()
   * })
   * ```
   */
  setRenderer = /* @__PURE__ */ __name((renderer) => {
    this.#renderer = renderer;
  }, "setRenderer");
  /**
   * `.header()` can set headers.
   *
   * @see {@link https://hono.dev/docs/api/context#header}
   *
   * @example
   * ```ts
   * app.get('/welcome', (c) => {
   *   // Set headers
   *   c.header('X-Message', 'Hello!')
   *   c.header('Content-Type', 'text/plain')
   *
   *   return c.body('Thank you for coming')
   * })
   * ```
   */
  header = /* @__PURE__ */ __name((name, value, options) => {
    if (this.finalized) {
      this.#res = createResponseInstance(this.#res.body, this.#res);
    }
    const headers = this.#res ? this.#res.headers : this.#preparedHeaders ??= new Headers();
    if (value === void 0) {
      headers.delete(name);
    } else if (options?.append) {
      headers.append(name, value);
    } else {
      headers.set(name, value);
    }
  }, "header");
  status = /* @__PURE__ */ __name((status) => {
    this.#status = status;
  }, "status");
  /**
   * `.set()` can set the value specified by the key.
   *
   * @see {@link https://hono.dev/docs/api/context#set-get}
   *
   * @example
   * ```ts
   * app.use('*', async (c, next) => {
   *   c.set('message', 'Hono is hot!!')
   *   await next()
   * })
   * ```
   */
  set = /* @__PURE__ */ __name((key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  }, "set");
  /**
   * `.get()` can use the value specified by the key.
   *
   * @see {@link https://hono.dev/docs/api/context#set-get}
   *
   * @example
   * ```ts
   * app.get('/', (c) => {
   *   const message = c.get('message')
   *   return c.text(`The message is "${message}"`)
   * })
   * ```
   */
  get = /* @__PURE__ */ __name((key) => {
    return this.#var ? this.#var.get(key) : void 0;
  }, "get");
  /**
   * `.var` can access the value of a variable.
   *
   * @see {@link https://hono.dev/docs/api/context#var}
   *
   * @example
   * ```ts
   * const result = c.var.client.oneMethod()
   * ```
   */
  // c.var.propName is a read-only
  get var() {
    if (!this.#var) {
      return {};
    }
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    const responseHeaders = this.#res ? new Headers(this.#res.headers) : this.#preparedHeaders ?? new Headers();
    if (typeof arg === "object" && "headers" in arg) {
      const argHeaders = arg.headers instanceof Headers ? arg.headers : new Headers(arg.headers);
      for (const [key, value] of argHeaders) {
        if (key.toLowerCase() === "set-cookie") {
          responseHeaders.append(key, value);
        } else {
          responseHeaders.set(key, value);
        }
      }
    }
    if (headers) {
      for (const [k, v] of Object.entries(headers)) {
        if (typeof v === "string") {
          responseHeaders.set(k, v);
        } else {
          responseHeaders.delete(k);
          for (const v2 of v) {
            responseHeaders.append(k, v2);
          }
        }
      }
    }
    const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
    return createResponseInstance(data, { status, headers: responseHeaders });
  }
  newResponse = /* @__PURE__ */ __name((...args) => this.#newResponse(...args), "newResponse");
  /**
   * `.body()` can return the HTTP response.
   * You can set headers with `.header()` and set HTTP status code with `.status`.
   * This can also be set in `.text()`, `.json()` and so on.
   *
   * @see {@link https://hono.dev/docs/api/context#body}
   *
   * @example
   * ```ts
   * app.get('/welcome', (c) => {
   *   // Set headers
   *   c.header('X-Message', 'Hello!')
   *   c.header('Content-Type', 'text/plain')
   *   // Set HTTP status code
   *   c.status(201)
   *
   *   // Return the response body
   *   return c.body('Thank you for coming')
   * })
   * ```
   */
  body = /* @__PURE__ */ __name((data, arg, headers) => this.#newResponse(data, arg, headers), "body");
  /**
   * `.text()` can render text as `Content-Type:text/plain`.
   *
   * @see {@link https://hono.dev/docs/api/context#text}
   *
   * @example
   * ```ts
   * app.get('/say', (c) => {
   *   return c.text('Hello!')
   * })
   * ```
   */
  text = /* @__PURE__ */ __name((text2, arg, headers) => {
    return !this.#preparedHeaders && !this.#status && !arg && !headers && !this.finalized ? new Response(text2) : this.#newResponse(
      text2,
      arg,
      setDefaultContentType(TEXT_PLAIN, headers)
    );
  }, "text");
  /**
   * `.json()` can render JSON as `Content-Type:application/json`.
   *
   * @see {@link https://hono.dev/docs/api/context#json}
   *
   * @example
   * ```ts
   * app.get('/api', (c) => {
   *   return c.json({ message: 'Hello!' })
   * })
   * ```
   */
  json = /* @__PURE__ */ __name((object, arg, headers) => {
    return this.#newResponse(
      JSON.stringify(object),
      arg,
      setDefaultContentType("application/json", headers)
    );
  }, "json");
  html = /* @__PURE__ */ __name((html, arg, headers) => {
    const res = /* @__PURE__ */ __name((html2) => this.#newResponse(html2, arg, setDefaultContentType("text/html; charset=UTF-8", headers)), "res");
    return typeof html === "object" ? resolveCallback(html, HtmlEscapedCallbackPhase.Stringify, false, {}).then(res) : res(html);
  }, "html");
  /**
   * `.redirect()` can Redirect, default status code is 302.
   *
   * @see {@link https://hono.dev/docs/api/context#redirect}
   *
   * @example
   * ```ts
   * app.get('/redirect', (c) => {
   *   return c.redirect('/')
   * })
   * app.get('/redirect-permanently', (c) => {
   *   return c.redirect('/', 301)
   * })
   * ```
   */
  redirect = /* @__PURE__ */ __name((location, status) => {
    const locationString = String(location);
    this.header(
      "Location",
      // Multibyes should be encoded
      // eslint-disable-next-line no-control-regex
      !/[^\x00-\xFF]/.test(locationString) ? locationString : encodeURI(locationString)
    );
    return this.newResponse(null, status ?? 302);
  }, "redirect");
  /**
   * `.notFound()` can return the Not Found Response.
   *
   * @see {@link https://hono.dev/docs/api/context#notfound}
   *
   * @example
   * ```ts
   * app.get('/notfound', (c) => {
   *   return c.notFound()
   * })
   * ```
   */
  notFound = /* @__PURE__ */ __name(() => {
    this.#notFoundHandler ??= () => createResponseInstance();
    return this.#notFoundHandler(this);
  }, "notFound");
};

// node_modules/hono/dist/router.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var METHOD_NAME_ALL = "ALL";
var METHOD_NAME_ALL_LOWERCASE = "all";
var METHODS = ["get", "post", "put", "delete", "options", "patch"];
var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
var UnsupportedPathError = class extends Error {
  static {
    __name(this, "UnsupportedPathError");
  }
};

// node_modules/hono/dist/utils/constants.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var COMPOSED_HANDLER = "__COMPOSED_HANDLER";

// node_modules/hono/dist/hono-base.js
var notFoundHandler = /* @__PURE__ */ __name((c) => {
  return c.text("404 Not Found", 404);
}, "notFoundHandler");
var errorHandler = /* @__PURE__ */ __name((err, c) => {
  if ("getResponse" in err) {
    const res = err.getResponse();
    return c.newResponse(res.body, res);
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
}, "errorHandler");
var Hono = class _Hono {
  static {
    __name(this, "_Hono");
  }
  get;
  post;
  put;
  delete;
  options;
  patch;
  all;
  on;
  use;
  /*
    This class is like an abstract class and does not have a router.
    To use it, inherit the class and implement router in the constructor.
  */
  router;
  getPath;
  // Cannot use `#` because it requires visibility at JavaScript runtime.
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    const allMethods = [...METHODS, METHOD_NAME_ALL_LOWERCASE];
    allMethods.forEach((method) => {
      this[method] = (args1, ...args) => {
        if (typeof args1 === "string") {
          this.#path = args1;
        } else {
          this.#addRoute(method, this.#path, args1);
        }
        args.forEach((handler) => {
          this.#addRoute(method, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          handlers.map((handler) => {
            this.#addRoute(m.toUpperCase(), this.#path, handler);
          });
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") {
        this.#path = arg1;
      } else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute(METHOD_NAME_ALL, this.#path, handler);
      });
      return this;
    };
    const { strict, ...optionsWithoutStrict } = options;
    Object.assign(this, optionsWithoutStrict);
    this.getPath = strict ?? true ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone = new _Hono({
      router: this.router,
      getPath: this.getPath
    });
    clone.errorHandler = this.errorHandler;
    clone.#notFoundHandler = this.#notFoundHandler;
    clone.routes = this.routes;
    return clone;
  }
  #notFoundHandler = notFoundHandler;
  // Cannot use `#` because it requires visibility at JavaScript runtime.
  errorHandler = errorHandler;
  /**
   * `.route()` allows grouping other Hono instance in routes.
   *
   * @see {@link https://hono.dev/docs/api/routing#grouping}
   *
   * @param {string} path - base Path
   * @param {Hono} app - other Hono instance
   * @returns {Hono} routed Hono instance
   *
   * @example
   * ```ts
   * const app = new Hono()
   * const app2 = new Hono()
   *
   * app2.get("/user", (c) => c.text("user"))
   * app.route("/api", app2) // GET /api/user
   * ```
   */
  route(path, app2) {
    const subApp = this.basePath(path);
    app2.routes.map((r) => {
      let handler;
      if (app2.errorHandler === errorHandler) {
        handler = r.handler;
      } else {
        handler = /* @__PURE__ */ __name(async (c, next) => (await compose([], app2.errorHandler)(c, () => r.handler(c, next))).res, "handler");
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler);
    });
    return this;
  }
  /**
   * `.basePath()` allows base paths to be specified.
   *
   * @see {@link https://hono.dev/docs/api/routing#base-path}
   *
   * @param {string} path - base Path
   * @returns {Hono} changed Hono instance
   *
   * @example
   * ```ts
   * const api = new Hono().basePath('/api')
   * ```
   */
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  /**
   * `.onError()` handles an error and returns a customized Response.
   *
   * @see {@link https://hono.dev/docs/api/hono#error-handling}
   *
   * @param {ErrorHandler} handler - request Handler for error
   * @returns {Hono} changed Hono instance
   *
   * @example
   * ```ts
   * app.onError((err, c) => {
   *   console.error(`${err}`)
   *   return c.text('Custom Error Message', 500)
   * })
   * ```
   */
  onError = /* @__PURE__ */ __name((handler) => {
    this.errorHandler = handler;
    return this;
  }, "onError");
  /**
   * `.notFound()` allows you to customize a Not Found Response.
   *
   * @see {@link https://hono.dev/docs/api/hono#not-found}
   *
   * @param {NotFoundHandler} handler - request handler for not-found
   * @returns {Hono} changed Hono instance
   *
   * @example
   * ```ts
   * app.notFound((c) => {
   *   return c.text('Custom 404 Message', 404)
   * })
   * ```
   */
  notFound = /* @__PURE__ */ __name((handler) => {
    this.#notFoundHandler = handler;
    return this;
  }, "notFound");
  /**
   * `.mount()` allows you to mount applications built with other frameworks into your Hono application.
   *
   * @see {@link https://hono.dev/docs/api/hono#mount}
   *
   * @param {string} path - base Path
   * @param {Function} applicationHandler - other Request Handler
   * @param {MountOptions} [options] - options of `.mount()`
   * @returns {Hono} mounted Hono instance
   *
   * @example
   * ```ts
   * import { Router as IttyRouter } from 'itty-router'
   * import { Hono } from 'hono'
   * // Create itty-router application
   * const ittyRouter = IttyRouter()
   * // GET /itty-router/hello
   * ittyRouter.get('/hello', () => new Response('Hello from itty-router'))
   *
   * const app = new Hono()
   * app.mount('/itty-router', ittyRouter.handle)
   * ```
   *
   * @example
   * ```ts
   * const app = new Hono()
   * // Send the request to another application without modification.
   * app.mount('/app', anotherApp, {
   *   replaceRequest: (req) => req,
   * })
   * ```
   */
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function") {
        optionHandler = options;
      } else {
        optionHandler = options.optionHandler;
        if (options.replaceRequest === false) {
          replaceRequest = /* @__PURE__ */ __name((request) => request, "replaceRequest");
        } else {
          replaceRequest = options.replaceRequest;
        }
      }
    }
    const getOptions = optionHandler ? (c) => {
      const options2 = optionHandler(c);
      return Array.isArray(options2) ? options2 : [options2];
    } : (c) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      return [c.env, executionContext];
    };
    replaceRequest ||= (() => {
      const mergedPath = mergePath(this._basePath, path);
      const pathPrefixLength = mergedPath === "/" ? 0 : mergedPath.length;
      return (request) => {
        const url = new URL(request.url);
        url.pathname = url.pathname.slice(pathPrefixLength) || "/";
        return new Request(url, request);
      };
    })();
    const handler = /* @__PURE__ */ __name(async (c, next) => {
      const res = await applicationHandler(replaceRequest(c.req.raw), ...getOptions(c));
      if (res) {
        return res;
      }
      await next();
    }, "handler");
    this.#addRoute(METHOD_NAME_ALL, mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler) {
    method = method.toUpperCase();
    path = mergePath(this._basePath, path);
    const r = { basePath: this._basePath, path, method, handler };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error) {
      return this.errorHandler(err, c);
    }
    throw err;
  }
  #dispatch(request, executionCtx, env2, method) {
    if (method === "HEAD") {
      return (async () => new Response(null, await this.#dispatch(request, executionCtx, env2, "GET")))();
    }
    const path = this.getPath(request, { env: env2 });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env: env2,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise ? res.then(
        (resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))
      ).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
    return (async () => {
      try {
        const context = await composed(c);
        if (!context.finalized) {
          throw new Error(
            "Context is not finalized. Did you forget to return a Response object or `await next()`?"
          );
        }
        return context.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  /**
   * `.fetch()` will be entry point of your app.
   *
   * @see {@link https://hono.dev/docs/api/hono#fetch}
   *
   * @param {Request} request - request Object of request
   * @param {Env} Env - env Object
   * @param {ExecutionContext} - context of execution
   * @returns {Response | Promise<Response>} response of request
   *
   */
  fetch = /* @__PURE__ */ __name((request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  }, "fetch");
  /**
   * `.request()` is a useful method for testing.
   * You can pass a URL or pathname to send a GET request.
   * app will return a Response object.
   * ```ts
   * test('GET /hello is ok', async () => {
   *   const res = await app.request('/hello')
   *   expect(res.status).toBe(200)
   * })
   * ```
   * @see https://hono.dev/docs/api/hono#request
   */
  request = /* @__PURE__ */ __name((input, requestInit, Env, executionCtx) => {
    if (input instanceof Request) {
      return this.fetch(requestInit ? new Request(input, requestInit) : input, Env, executionCtx);
    }
    input = input.toString();
    return this.fetch(
      new Request(
        /^https?:\/\//.test(input) ? input : `http://localhost${mergePath("/", input)}`,
        requestInit
      ),
      Env,
      executionCtx
    );
  }, "request");
  /**
   * `.fire()` automatically adds a global fetch event listener.
   * This can be useful for environments that adhere to the Service Worker API, such as non-ES module Cloudflare Workers.
   * @deprecated
   * Use `fire` from `hono/service-worker` instead.
   * ```ts
   * import { Hono } from 'hono'
   * import { fire } from 'hono/service-worker'
   *
   * const app = new Hono()
   * // ...
   * fire(app)
   * ```
   * @see https://hono.dev/docs/api/hono#fire
   * @see https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
   * @see https://developers.cloudflare.com/workers/reference/migrate-to-module-workers/
   */
  fire = /* @__PURE__ */ __name(() => {
    addEventListener("fetch", (event) => {
      event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
    });
  }, "fire");
};

// node_modules/hono/dist/router/reg-exp-router/index.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/router/reg-exp-router/router.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/router/reg-exp-router/matcher.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var emptyParam = [];
function match(method, path) {
  const matchers = this.buildAllMatchers();
  const match2 = /* @__PURE__ */ __name(((method2, path2) => {
    const matcher = matchers[method2] || matchers[METHOD_NAME_ALL];
    const staticMatch = matcher[2][path2];
    if (staticMatch) {
      return staticMatch;
    }
    const match3 = path2.match(matcher[0]);
    if (!match3) {
      return [[], emptyParam];
    }
    const index2 = match3.indexOf("", 1);
    return [matcher[1][index2], match3];
  }), "match2");
  this.match = match2;
  return match2(method, path);
}
__name(match, "match");

// node_modules/hono/dist/router/reg-exp-router/node.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = ".*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/.*)";
var PATH_ERROR = /* @__PURE__ */ Symbol();
var regExpMetaChars = new Set(".\\+*[^]$()");
function compareKey(a, b) {
  if (a.length === 1) {
    return b.length === 1 ? a < b ? -1 : 1 : -1;
  }
  if (b.length === 1) {
    return 1;
  }
  if (a === ONLY_WILDCARD_REG_EXP_STR || a === TAIL_WILDCARD_REG_EXP_STR) {
    return 1;
  } else if (b === ONLY_WILDCARD_REG_EXP_STR || b === TAIL_WILDCARD_REG_EXP_STR) {
    return -1;
  }
  if (a === LABEL_REG_EXP_STR) {
    return 1;
  } else if (b === LABEL_REG_EXP_STR) {
    return -1;
  }
  return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
}
__name(compareKey, "compareKey");
var Node = class _Node {
  static {
    __name(this, "_Node");
  }
  #index;
  #varIndex;
  #children = /* @__PURE__ */ Object.create(null);
  insert(tokens, index2, paramMap, context, pathErrorCheckOnly) {
    if (tokens.length === 0) {
      if (this.#index !== void 0) {
        throw PATH_ERROR;
      }
      if (pathErrorCheckOnly) {
        return;
      }
      this.#index = index2;
      return;
    }
    const [token, ...restTokens] = tokens;
    const pattern = token === "*" ? restTokens.length === 0 ? ["", "", ONLY_WILDCARD_REG_EXP_STR] : ["", "", LABEL_REG_EXP_STR] : token === "/*" ? ["", "", TAIL_WILDCARD_REG_EXP_STR] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
    let node;
    if (pattern) {
      const name = pattern[1];
      let regexpStr = pattern[2] || LABEL_REG_EXP_STR;
      if (name && pattern[2]) {
        if (regexpStr === ".*") {
          throw PATH_ERROR;
        }
        regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
        if (/\((?!\?:)/.test(regexpStr)) {
          throw PATH_ERROR;
        }
      }
      node = this.#children[regexpStr];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[regexpStr] = new _Node();
        if (name !== "") {
          node.#varIndex = context.varIndex++;
        }
      }
      if (!pathErrorCheckOnly && name !== "") {
        paramMap.push([name, node.#varIndex]);
      }
    } else {
      node = this.#children[token];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k.length > 1 && k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[token] = new _Node();
      }
    }
    node.insert(restTokens, index2, paramMap, context, pathErrorCheckOnly);
  }
  buildRegExpStr() {
    const childKeys = Object.keys(this.#children).sort(compareKey);
    const strList = childKeys.map((k) => {
      const c = this.#children[k];
      return (typeof c.#varIndex === "number" ? `(${k})@${c.#varIndex}` : regExpMetaChars.has(k) ? `\\${k}` : k) + c.buildRegExpStr();
    });
    if (typeof this.#index === "number") {
      strList.unshift(`#${this.#index}`);
    }
    if (strList.length === 0) {
      return "";
    }
    if (strList.length === 1) {
      return strList[0];
    }
    return "(?:" + strList.join("|") + ")";
  }
};

// node_modules/hono/dist/router/reg-exp-router/trie.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var Trie = class {
  static {
    __name(this, "Trie");
  }
  #context = { varIndex: 0 };
  #root = new Node();
  insert(path, index2, pathErrorCheckOnly) {
    const paramAssoc = [];
    const groups = [];
    for (let i = 0; ; ) {
      let replaced = false;
      path = path.replace(/\{[^}]+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced) {
        break;
      }
    }
    const tokens = path.match(/(?::[^\/]+)|(?:\/\*$)|./g) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--) {
        if (tokens[j].indexOf(mark) !== -1) {
          tokens[j] = tokens[j].replace(mark, groups[i][1]);
          break;
        }
      }
    }
    this.#root.insert(tokens, index2, paramAssoc, this.#context, pathErrorCheckOnly);
    return paramAssoc;
  }
  buildRegExp() {
    let regexp = this.#root.buildRegExpStr();
    if (regexp === "") {
      return [/^$/, [], []];
    }
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
      if (handlerIndex !== void 0) {
        indexReplacementMap[++captureIndex] = Number(handlerIndex);
        return "$()";
      }
      if (paramIndex !== void 0) {
        paramReplacementMap[Number(paramIndex)] = ++captureIndex;
        return "";
      }
      return "";
    });
    return [new RegExp(`^${regexp}`), indexReplacementMap, paramReplacementMap];
  }
};

// node_modules/hono/dist/router/reg-exp-router/router.js
var nullMatcher = [/^$/, [], /* @__PURE__ */ Object.create(null)];
var wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
function buildWildcardRegExp(path) {
  return wildcardRegExpCache[path] ??= new RegExp(
    path === "*" ? "" : `^${path.replace(
      /\/\*$|([.\\+*[^\]$()])/g,
      (_, metaChar) => metaChar ? `\\${metaChar}` : "(?:|/.*)"
    )}$`
  );
}
__name(buildWildcardRegExp, "buildWildcardRegExp");
function clearWildcardRegExpCache() {
  wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
}
__name(clearWildcardRegExpCache, "clearWildcardRegExpCache");
function buildMatcherFromPreprocessedRoutes(routes) {
  const trie = new Trie();
  const handlerData = [];
  if (routes.length === 0) {
    return nullMatcher;
  }
  const routesWithStaticPathFlag = routes.map(
    (route) => [!/\*|\/:/.test(route[0]), ...route]
  ).sort(
    ([isStaticA, pathA], [isStaticB, pathB]) => isStaticA ? 1 : isStaticB ? -1 : pathA.length - pathB.length
  );
  const staticMap = /* @__PURE__ */ Object.create(null);
  for (let i = 0, j = -1, len = routesWithStaticPathFlag.length; i < len; i++) {
    const [pathErrorCheckOnly, path, handlers] = routesWithStaticPathFlag[i];
    if (pathErrorCheckOnly) {
      staticMap[path] = [handlers.map(([h]) => [h, /* @__PURE__ */ Object.create(null)]), emptyParam];
    } else {
      j++;
    }
    let paramAssoc;
    try {
      paramAssoc = trie.insert(path, j, pathErrorCheckOnly);
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
    if (pathErrorCheckOnly) {
      continue;
    }
    handlerData[j] = handlers.map(([h, paramCount]) => {
      const paramIndexMap = /* @__PURE__ */ Object.create(null);
      paramCount -= 1;
      for (; paramCount >= 0; paramCount--) {
        const [key, value] = paramAssoc[paramCount];
        paramIndexMap[key] = value;
      }
      return [h, paramIndexMap];
    });
  }
  const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
  for (let i = 0, len = handlerData.length; i < len; i++) {
    for (let j = 0, len2 = handlerData[i].length; j < len2; j++) {
      const map = handlerData[i][j]?.[1];
      if (!map) {
        continue;
      }
      const keys = Object.keys(map);
      for (let k = 0, len3 = keys.length; k < len3; k++) {
        map[keys[k]] = paramReplacementMap[map[keys[k]]];
      }
    }
  }
  const handlerMap = [];
  for (const i in indexReplacementMap) {
    handlerMap[i] = handlerData[indexReplacementMap[i]];
  }
  return [regexp, handlerMap, staticMap];
}
__name(buildMatcherFromPreprocessedRoutes, "buildMatcherFromPreprocessedRoutes");
function findMiddleware(middleware, path) {
  if (!middleware) {
    return void 0;
  }
  for (const k of Object.keys(middleware).sort((a, b) => b.length - a.length)) {
    if (buildWildcardRegExp(k).test(path)) {
      return [...middleware[k]];
    }
  }
  return void 0;
}
__name(findMiddleware, "findMiddleware");
var RegExpRouter = class {
  static {
    __name(this, "RegExpRouter");
  }
  name = "RegExpRouter";
  #middleware;
  #routes;
  constructor() {
    this.#middleware = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
    this.#routes = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
  }
  add(method, path, handler) {
    const middleware = this.#middleware;
    const routes = this.#routes;
    if (!middleware || !routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    if (!middleware[method]) {
      ;
      [middleware, routes].forEach((handlerMap) => {
        handlerMap[method] = /* @__PURE__ */ Object.create(null);
        Object.keys(handlerMap[METHOD_NAME_ALL]).forEach((p) => {
          handlerMap[method][p] = [...handlerMap[METHOD_NAME_ALL][p]];
        });
      });
    }
    if (path === "/*") {
      path = "*";
    }
    const paramCount = (path.match(/\/:/g) || []).length;
    if (/\*$/.test(path)) {
      const re = buildWildcardRegExp(path);
      if (method === METHOD_NAME_ALL) {
        Object.keys(middleware).forEach((m) => {
          middleware[m][path] ||= findMiddleware(middleware[m], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
        });
      } else {
        middleware[method][path] ||= findMiddleware(middleware[method], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
      }
      Object.keys(middleware).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(middleware[m]).forEach((p) => {
            re.test(p) && middleware[m][p].push([handler, paramCount]);
          });
        }
      });
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(routes[m]).forEach(
            (p) => re.test(p) && routes[m][p].push([handler, paramCount])
          );
        }
      });
      return;
    }
    const paths = checkOptionalParameter(path) || [path];
    for (let i = 0, len = paths.length; i < len; i++) {
      const path2 = paths[i];
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          routes[m][path2] ||= [
            ...findMiddleware(middleware[m], path2) || findMiddleware(middleware[METHOD_NAME_ALL], path2) || []
          ];
          routes[m][path2].push([handler, paramCount - len + i + 1]);
        }
      });
    }
  }
  match = match;
  buildAllMatchers() {
    const matchers = /* @__PURE__ */ Object.create(null);
    Object.keys(this.#routes).concat(Object.keys(this.#middleware)).forEach((method) => {
      matchers[method] ||= this.#buildMatcher(method);
    });
    this.#middleware = this.#routes = void 0;
    clearWildcardRegExpCache();
    return matchers;
  }
  #buildMatcher(method) {
    const routes = [];
    let hasOwnRoute = method === METHOD_NAME_ALL;
    [this.#middleware, this.#routes].forEach((r) => {
      const ownRoute = r[method] ? Object.keys(r[method]).map((path) => [path, r[method][path]]) : [];
      if (ownRoute.length !== 0) {
        hasOwnRoute ||= true;
        routes.push(...ownRoute);
      } else if (method !== METHOD_NAME_ALL) {
        routes.push(
          ...Object.keys(r[METHOD_NAME_ALL]).map((path) => [path, r[METHOD_NAME_ALL][path]])
        );
      }
    });
    if (!hasOwnRoute) {
      return null;
    } else {
      return buildMatcherFromPreprocessedRoutes(routes);
    }
  }
};

// node_modules/hono/dist/router/reg-exp-router/prepared-router.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/router/smart-router/index.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/router/smart-router/router.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SmartRouter = class {
  static {
    __name(this, "SmartRouter");
  }
  name = "SmartRouter";
  #routers = [];
  #routes = [];
  constructor(init) {
    this.#routers = init.routers;
  }
  add(method, path, handler) {
    if (!this.#routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    this.#routes.push([method, path, handler]);
  }
  match(method, path) {
    if (!this.#routes) {
      throw new Error("Fatal error");
    }
    const routers = this.#routers;
    const routes = this.#routes;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        for (let i2 = 0, len2 = routes.length; i2 < len2; i2++) {
          router.add(...routes[i2]);
        }
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError) {
          continue;
        }
        throw e;
      }
      this.match = router.match.bind(router);
      this.#routers = [router];
      this.#routes = void 0;
      break;
    }
    if (i === len) {
      throw new Error("Fatal error");
    }
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.#routes || this.#routers.length !== 1) {
      throw new Error("No active router has been determined yet.");
    }
    return this.#routers[0];
  }
};

// node_modules/hono/dist/router/trie-router/index.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/router/trie-router/router.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/hono/dist/router/trie-router/node.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var emptyParams = /* @__PURE__ */ Object.create(null);
var hasChildren = /* @__PURE__ */ __name((children) => {
  for (const _ in children) {
    return true;
  }
  return false;
}, "hasChildren");
var Node2 = class _Node2 {
  static {
    __name(this, "_Node");
  }
  #methods;
  #children;
  #patterns;
  #order = 0;
  #params = emptyParams;
  constructor(method, handler, children) {
    this.#children = children || /* @__PURE__ */ Object.create(null);
    this.#methods = [];
    if (method && handler) {
      const m = /* @__PURE__ */ Object.create(null);
      m[method] = { handler, possibleKeys: [], score: 0 };
      this.#methods = [m];
    }
    this.#patterns = [];
  }
  insert(method, path, handler) {
    this.#order = ++this.#order;
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const p = parts[i];
      const nextP = parts[i + 1];
      const pattern = getPattern(p, nextP);
      const key = Array.isArray(pattern) ? pattern[0] : p;
      if (key in curNode.#children) {
        curNode = curNode.#children[key];
        if (pattern) {
          possibleKeys.push(pattern[1]);
        }
        continue;
      }
      curNode.#children[key] = new _Node2();
      if (pattern) {
        curNode.#patterns.push(pattern);
        possibleKeys.push(pattern[1]);
      }
      curNode = curNode.#children[key];
    }
    curNode.#methods.push({
      [method]: {
        handler,
        possibleKeys: possibleKeys.filter((v, i, a) => a.indexOf(v) === i),
        score: this.#order
      }
    });
    return curNode;
  }
  #pushHandlerSets(handlerSets, node, method, nodeParams, params) {
    for (let i = 0, len = node.#methods.length; i < len; i++) {
      const m = node.#methods[i];
      const handlerSet = m[method] || m[METHOD_NAME_ALL];
      const processedSet = {};
      if (handlerSet !== void 0) {
        handlerSet.params = /* @__PURE__ */ Object.create(null);
        handlerSets.push(handlerSet);
        if (nodeParams !== emptyParams || params && params !== emptyParams) {
          for (let i2 = 0, len2 = handlerSet.possibleKeys.length; i2 < len2; i2++) {
            const key = handlerSet.possibleKeys[i2];
            const processed = processedSet[handlerSet.score];
            handlerSet.params[key] = params?.[key] && !processed ? params[key] : nodeParams[key] ?? params?.[key];
            processedSet[handlerSet.score] = true;
          }
        }
      }
    }
  }
  search(method, path) {
    const handlerSets = [];
    this.#params = emptyParams;
    const curNode = this;
    let curNodes = [curNode];
    const parts = splitPath(path);
    const curNodesQueue = [];
    const len = parts.length;
    let partOffsets = null;
    for (let i = 0; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.#children[part];
        if (nextNode) {
          nextNode.#params = node.#params;
          if (isLast) {
            if (nextNode.#children["*"]) {
              this.#pushHandlerSets(handlerSets, nextNode.#children["*"], method, node.#params);
            }
            this.#pushHandlerSets(handlerSets, nextNode, method, node.#params);
          } else {
            tempNodes.push(nextNode);
          }
        }
        for (let k = 0, len3 = node.#patterns.length; k < len3; k++) {
          const pattern = node.#patterns[k];
          const params = node.#params === emptyParams ? {} : { ...node.#params };
          if (pattern === "*") {
            const astNode = node.#children["*"];
            if (astNode) {
              this.#pushHandlerSets(handlerSets, astNode, method, node.#params);
              astNode.#params = params;
              tempNodes.push(astNode);
            }
            continue;
          }
          const [key, name, matcher] = pattern;
          if (!part && !(matcher instanceof RegExp)) {
            continue;
          }
          const child = node.#children[key];
          if (matcher instanceof RegExp) {
            if (partOffsets === null) {
              partOffsets = new Array(len);
              let offset = path[0] === "/" ? 1 : 0;
              for (let p = 0; p < len; p++) {
                partOffsets[p] = offset;
                offset += parts[p].length + 1;
              }
            }
            const restPathString = path.substring(partOffsets[i]);
            const m = matcher.exec(restPathString);
            if (m) {
              params[name] = m[0];
              this.#pushHandlerSets(handlerSets, child, method, node.#params, params);
              if (hasChildren(child.#children)) {
                child.#params = params;
                const componentCount = m[0].match(/\//)?.length ?? 0;
                const targetCurNodes = curNodesQueue[componentCount] ||= [];
                targetCurNodes.push(child);
              }
              continue;
            }
          }
          if (matcher === true || matcher.test(part)) {
            params[name] = part;
            if (isLast) {
              this.#pushHandlerSets(handlerSets, child, method, params, node.#params);
              if (child.#children["*"]) {
                this.#pushHandlerSets(
                  handlerSets,
                  child.#children["*"],
                  method,
                  params,
                  node.#params
                );
              }
            } else {
              child.#params = params;
              tempNodes.push(child);
            }
          }
        }
      }
      const shifted = curNodesQueue.shift();
      curNodes = shifted ? tempNodes.concat(shifted) : tempNodes;
    }
    if (handlerSets.length > 1) {
      handlerSets.sort((a, b) => {
        return a.score - b.score;
      });
    }
    return [handlerSets.map(({ handler, params }) => [handler, params])];
  }
};

// node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = class {
  static {
    __name(this, "TrieRouter");
  }
  name = "TrieRouter";
  #node;
  constructor() {
    this.#node = new Node2();
  }
  add(method, path, handler) {
    const results = checkOptionalParameter(path);
    if (results) {
      for (let i = 0, len = results.length; i < len; i++) {
        this.#node.insert(method, results[i], handler);
      }
      return;
    }
    this.#node.insert(method, path, handler);
  }
  match(method, path) {
    return this.#node.search(method, path);
  }
};

// node_modules/hono/dist/hono.js
var Hono2 = class extends Hono {
  static {
    __name(this, "Hono");
  }
  /**
   * Creates an instance of the Hono class.
   *
   * @param options - Optional configuration options for the Hono instance.
   */
  constructor(options = {}) {
    super(options);
    this.router = options.router ?? new SmartRouter({
      routers: [new RegExpRouter(), new TrieRouter()]
    });
  }
};

// node_modules/hono/dist/middleware/cors/index.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var cors = /* @__PURE__ */ __name((options) => {
  const defaults = {
    origin: "*",
    allowMethods: ["GET", "HEAD", "PUT", "POST", "DELETE", "PATCH"],
    allowHeaders: [],
    exposeHeaders: []
  };
  const opts = {
    ...defaults,
    ...options
  };
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      if (optsOrigin === "*") {
        return () => optsOrigin;
      } else {
        return (origin) => optsOrigin === origin ? origin : null;
      }
    } else if (typeof optsOrigin === "function") {
      return optsOrigin;
    } else {
      return (origin) => optsOrigin.includes(origin) ? origin : null;
    }
  })(opts.origin);
  const findAllowMethods = ((optsAllowMethods) => {
    if (typeof optsAllowMethods === "function") {
      return optsAllowMethods;
    } else if (Array.isArray(optsAllowMethods)) {
      return () => optsAllowMethods;
    } else {
      return () => [];
    }
  })(opts.allowMethods);
  return /* @__PURE__ */ __name(async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    __name(set, "set");
    const allowOrigin = await findAllowOrigin(c.req.header("origin") || "", c);
    if (allowOrigin) {
      set("Access-Control-Allow-Origin", allowOrigin);
    }
    if (opts.credentials) {
      set("Access-Control-Allow-Credentials", "true");
    }
    if (opts.exposeHeaders?.length) {
      set("Access-Control-Expose-Headers", opts.exposeHeaders.join(","));
    }
    if (c.req.method === "OPTIONS") {
      if (opts.origin !== "*") {
        set("Vary", "Origin");
      }
      if (opts.maxAge != null) {
        set("Access-Control-Max-Age", opts.maxAge.toString());
      }
      const allowMethods = await findAllowMethods(c.req.header("origin") || "", c);
      if (allowMethods.length) {
        set("Access-Control-Allow-Methods", allowMethods.join(","));
      }
      let headers = opts.allowHeaders;
      if (!headers?.length) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders) {
          headers = requestHeaders.split(/\s*,\s*/);
        }
      }
      if (headers?.length) {
        set("Access-Control-Allow-Headers", headers.join(","));
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: "No Content"
      });
    }
    await next();
    if (opts.origin !== "*") {
      c.header("Vary", "Origin", { append: true });
    }
  }, "cors2");
}, "cors");

// src/lib/email-provider.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  asambleas: () => asambleas,
  audit_log: () => audit_log,
  chat_mensajes: () => chat_mensajes,
  envios_correo: () => envios_correo,
  exportaciones: () => exportaciones,
  importaciones: () => importaciones,
  inmuebles: () => inmuebles,
  invitaciones: () => invitaciones,
  opciones: () => opciones,
  plantillas_email: () => plantillas_email,
  plataforma_config: () => plataforma_config,
  poderes: () => poderes,
  preguntas: () => preguntas,
  preguntas_asamblea: () => preguntas_asamblea,
  respuestas: () => respuestas,
  sesiones_asamblea: () => sesiones_asamblea,
  sorteos: () => sorteos,
  tenants: () => tenants,
  usuarios: () => usuarios,
  votaciones: () => votaciones,
  votosPregunta: () => votosPregunta
});
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/alias.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/column.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/entity.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var entityKind = /* @__PURE__ */ Symbol.for("drizzle:entityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(
      `Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`
    );
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}
__name(is, "is");

// node_modules/drizzle-orm/column.js
var Column = class {
  static {
    __name(this, "Column");
  }
  constructor(table, config2) {
    this.table = table;
    this.config = config2;
    this.name = config2.name;
    this.keyAsName = config2.keyAsName;
    this.notNull = config2.notNull;
    this.default = config2.default;
    this.defaultFn = config2.defaultFn;
    this.onUpdateFn = config2.onUpdateFn;
    this.hasDefault = config2.hasDefault;
    this.primary = config2.primaryKey;
    this.isUnique = config2.isUnique;
    this.uniqueName = config2.uniqueName;
    this.uniqueType = config2.uniqueType;
    this.dataType = config2.dataType;
    this.columnType = config2.columnType;
    this.generated = config2.generated;
    this.generatedIdentity = config2.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = void 0;
  generated = void 0;
  generatedIdentity = void 0;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  // ** @internal */
  shouldDisableInsert() {
    return this.config.generated !== void 0 && this.config.generated.type !== "byDefault";
  }
};

// node_modules/drizzle-orm/sql/sql.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/pg-core/columns/enum.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/pg-core/columns/common.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/column-builder.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var ColumnBuilder = class {
  static {
    __name(this, "ColumnBuilder");
  }
  static [entityKind] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: void 0,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: void 0,
      uniqueType: void 0,
      dataType,
      columnType,
      generated: void 0
    };
  }
  /**
   * Changes the data type of the column. Commonly used with `json` columns. Also, useful for branded types.
   *
   * @example
   * ```ts
   * const users = pgTable('users', {
   * 	id: integer('id').$type<UserId>().primaryKey(),
   * 	details: json('details').$type<UserDetails>().notNull(),
   * });
   * ```
   */
  $type() {
    return this;
  }
  /**
   * Adds a `not null` clause to the column definition.
   *
   * Affects the `select` model of the table - columns *without* `not null` will be nullable on select.
   */
  notNull() {
    this.config.notNull = true;
    return this;
  }
  /**
   * Adds a `default <value>` clause to the column definition.
   *
   * Affects the `insert` model of the table - columns *with* `default` are optional on insert.
   *
   * If you need to set a dynamic default value, use {@link $defaultFn} instead.
   */
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  /**
   * Adds a dynamic default value to the column.
   * The function will be called when the row is inserted, and the returned value will be used as the column value.
   *
   * **Note:** This value does not affect the `drizzle-kit` behavior, it is only used at runtime in `drizzle-orm`.
   */
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  /**
   * Alias for {@link $defaultFn}.
   */
  $default = this.$defaultFn;
  /**
   * Adds a dynamic update value to the column.
   * The function will be called when the row is updated, and the returned value will be used as the column value if none is provided.
   * If no `default` (or `$defaultFn`) value is provided, the function will be called when the row is inserted as well, and the returned value will be used as the column value.
   *
   * **Note:** This value does not affect the `drizzle-kit` behavior, it is only used at runtime in `drizzle-orm`.
   */
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  /**
   * Alias for {@link $onUpdateFn}.
   */
  $onUpdate = this.$onUpdateFn;
  /**
   * Adds a `primary key` clause to the column definition. This implicitly makes the column `not null`.
   *
   * In SQLite, `integer primary key` implicitly makes the column auto-incrementing.
   */
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  /** @internal Sets the name of the column to the key within the table definition if a name was not given. */
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
};

// node_modules/drizzle-orm/pg-core/foreign-keys.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/table.utils.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var TableName = /* @__PURE__ */ Symbol.for("drizzle:Name");

// node_modules/drizzle-orm/pg-core/foreign-keys.js
var ForeignKeyBuilder = class {
  static {
    __name(this, "ForeignKeyBuilder");
  }
  static [entityKind] = "PgForeignKeyBuilder";
  /** @internal */
  reference;
  /** @internal */
  _onUpdate = "no action";
  /** @internal */
  _onDelete = "no action";
  constructor(config2, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config2();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action === void 0 ? "no action" : action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action === void 0 ? "no action" : action;
    return this;
  }
  /** @internal */
  build(table) {
    return new ForeignKey(table, this);
  }
};
var ForeignKey = class {
  static {
    __name(this, "ForeignKey");
  }
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "PgForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
};

// node_modules/drizzle-orm/tracing-utils.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function iife(fn, ...args) {
  return fn(...args);
}
__name(iife, "iife");

// node_modules/drizzle-orm/pg-core/unique-constraint.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}
__name(uniqueKeyName, "uniqueKeyName");
var UniqueConstraintBuilder = class {
  static {
    __name(this, "UniqueConstraintBuilder");
  }
  constructor(columns, name) {
    this.name = name;
    this.columns = columns;
  }
  static [entityKind] = "PgUniqueConstraintBuilder";
  /** @internal */
  columns;
  /** @internal */
  nullsNotDistinctConfig = false;
  nullsNotDistinct() {
    this.nullsNotDistinctConfig = true;
    return this;
  }
  /** @internal */
  build(table) {
    return new UniqueConstraint(table, this.columns, this.nullsNotDistinctConfig, this.name);
  }
};
var UniqueOnConstraintBuilder = class {
  static {
    __name(this, "UniqueOnConstraintBuilder");
  }
  static [entityKind] = "PgUniqueOnConstraintBuilder";
  /** @internal */
  name;
  constructor(name) {
    this.name = name;
  }
  on(...columns) {
    return new UniqueConstraintBuilder(columns, this.name);
  }
};
var UniqueConstraint = class {
  static {
    __name(this, "UniqueConstraint");
  }
  constructor(table, columns, nullsNotDistinct, name) {
    this.table = table;
    this.columns = columns;
    this.name = name ?? uniqueKeyName(this.table, this.columns.map((column) => column.name));
    this.nullsNotDistinct = nullsNotDistinct;
  }
  static [entityKind] = "PgUniqueConstraint";
  columns;
  name;
  nullsNotDistinct = false;
  getName() {
    return this.name;
  }
};

// node_modules/drizzle-orm/pg-core/utils/array.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function parsePgArrayValue(arrayString, startFrom, inQuotes) {
  for (let i = startFrom; i < arrayString.length; i++) {
    const char = arrayString[i];
    if (char === "\\") {
      i++;
      continue;
    }
    if (char === '"') {
      return [arrayString.slice(startFrom, i).replace(/\\/g, ""), i + 1];
    }
    if (inQuotes) {
      continue;
    }
    if (char === "," || char === "}") {
      return [arrayString.slice(startFrom, i).replace(/\\/g, ""), i];
    }
  }
  return [arrayString.slice(startFrom).replace(/\\/g, ""), arrayString.length];
}
__name(parsePgArrayValue, "parsePgArrayValue");
function parsePgNestedArray(arrayString, startFrom = 0) {
  const result = [];
  let i = startFrom;
  let lastCharIsComma = false;
  while (i < arrayString.length) {
    const char = arrayString[i];
    if (char === ",") {
      if (lastCharIsComma || i === startFrom) {
        result.push("");
      }
      lastCharIsComma = true;
      i++;
      continue;
    }
    lastCharIsComma = false;
    if (char === "\\") {
      i += 2;
      continue;
    }
    if (char === '"') {
      const [value2, startFrom2] = parsePgArrayValue(arrayString, i + 1, true);
      result.push(value2);
      i = startFrom2;
      continue;
    }
    if (char === "}") {
      return [result, i + 1];
    }
    if (char === "{") {
      const [value2, startFrom2] = parsePgNestedArray(arrayString, i + 1);
      result.push(value2);
      i = startFrom2;
      continue;
    }
    const [value, newStartFrom] = parsePgArrayValue(arrayString, i, false);
    result.push(value);
    i = newStartFrom;
  }
  return [result, i];
}
__name(parsePgNestedArray, "parsePgNestedArray");
function parsePgArray(arrayString) {
  const [result] = parsePgNestedArray(arrayString, 1);
  return result;
}
__name(parsePgArray, "parsePgArray");
function makePgArray(array) {
  return `{${array.map((item) => {
    if (Array.isArray(item)) {
      return makePgArray(item);
    }
    if (typeof item === "string") {
      return `"${item.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
    }
    return `${item}`;
  }).join(",")}}`;
}
__name(makePgArray, "makePgArray");

// node_modules/drizzle-orm/pg-core/columns/common.js
var PgColumnBuilder = class extends ColumnBuilder {
  static {
    __name(this, "PgColumnBuilder");
  }
  foreignKeyConfigs = [];
  static [entityKind] = "PgColumnBuilder";
  array(size) {
    return new PgArrayBuilder(this.config.name, this, size);
  }
  references(ref2, actions = {}) {
    this.foreignKeyConfigs.push({ ref: ref2, actions });
    return this;
  }
  unique(name, config2) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    this.config.uniqueType = config2?.nulls;
    return this;
  }
  generatedAlwaysAs(as) {
    this.config.generated = {
      as,
      type: "always",
      mode: "stored"
    };
    return this;
  }
  /** @internal */
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref: ref2, actions }) => {
      return iife(
        (ref22, actions2) => {
          const builder = new ForeignKeyBuilder(() => {
            const foreignColumn = ref22();
            return { columns: [column], foreignColumns: [foreignColumn] };
          });
          if (actions2.onUpdate) {
            builder.onUpdate(actions2.onUpdate);
          }
          if (actions2.onDelete) {
            builder.onDelete(actions2.onDelete);
          }
          return builder.build(table);
        },
        ref2,
        actions
      );
    });
  }
  /** @internal */
  buildExtraConfigColumn(table) {
    return new ExtraConfigColumn(table, this.config);
  }
};
var PgColumn = class extends Column {
  static {
    __name(this, "PgColumn");
  }
  constructor(table, config2) {
    if (!config2.uniqueName) {
      config2.uniqueName = uniqueKeyName(table, [config2.name]);
    }
    super(table, config2);
    this.table = table;
  }
  static [entityKind] = "PgColumn";
};
var ExtraConfigColumn = class extends PgColumn {
  static {
    __name(this, "ExtraConfigColumn");
  }
  static [entityKind] = "ExtraConfigColumn";
  getSQLType() {
    return this.getSQLType();
  }
  indexConfig = {
    order: this.config.order ?? "asc",
    nulls: this.config.nulls ?? "last",
    opClass: this.config.opClass
  };
  defaultConfig = {
    order: "asc",
    nulls: "last",
    opClass: void 0
  };
  asc() {
    this.indexConfig.order = "asc";
    return this;
  }
  desc() {
    this.indexConfig.order = "desc";
    return this;
  }
  nullsFirst() {
    this.indexConfig.nulls = "first";
    return this;
  }
  nullsLast() {
    this.indexConfig.nulls = "last";
    return this;
  }
  /**
   * ### PostgreSQL documentation quote
   *
   * > An operator class with optional parameters can be specified for each column of an index.
   * The operator class identifies the operators to be used by the index for that column.
   * For example, a B-tree index on four-byte integers would use the int4_ops class;
   * this operator class includes comparison functions for four-byte integers.
   * In practice the default operator class for the column's data type is usually sufficient.
   * The main point of having operator classes is that for some data types, there could be more than one meaningful ordering.
   * For example, we might want to sort a complex-number data type either by absolute value or by real part.
   * We could do this by defining two operator classes for the data type and then selecting the proper class when creating an index.
   * More information about operator classes check:
   *
   * ### Useful links
   * https://www.postgresql.org/docs/current/sql-createindex.html
   *
   * https://www.postgresql.org/docs/current/indexes-opclass.html
   *
   * https://www.postgresql.org/docs/current/xindex.html
   *
   * ### Additional types
   * If you have the `pg_vector` extension installed in your database, you can use the
   * `vector_l2_ops`, `vector_ip_ops`, `vector_cosine_ops`, `vector_l1_ops`, `bit_hamming_ops`, `bit_jaccard_ops`, `halfvec_l2_ops`, `sparsevec_l2_ops` options, which are predefined types.
   *
   * **You can always specify any string you want in the operator class, in case Drizzle doesn't have it natively in its types**
   *
   * @param opClass
   * @returns
   */
  op(opClass) {
    this.indexConfig.opClass = opClass;
    return this;
  }
};
var IndexedColumn = class {
  static {
    __name(this, "IndexedColumn");
  }
  static [entityKind] = "IndexedColumn";
  constructor(name, keyAsName, type, indexConfig) {
    this.name = name;
    this.keyAsName = keyAsName;
    this.type = type;
    this.indexConfig = indexConfig;
  }
  name;
  keyAsName;
  type;
  indexConfig;
};
var PgArrayBuilder = class extends PgColumnBuilder {
  static {
    __name(this, "PgArrayBuilder");
  }
  static [entityKind] = "PgArrayBuilder";
  constructor(name, baseBuilder, size) {
    super(name, "array", "PgArray");
    this.config.baseBuilder = baseBuilder;
    this.config.size = size;
  }
  /** @internal */
  build(table) {
    const baseColumn = this.config.baseBuilder.build(table);
    return new PgArray(
      table,
      this.config,
      baseColumn
    );
  }
};
var PgArray = class _PgArray extends PgColumn {
  static {
    __name(this, "PgArray");
  }
  constructor(table, config2, baseColumn, range) {
    super(table, config2);
    this.baseColumn = baseColumn;
    this.range = range;
    this.size = config2.size;
  }
  size;
  static [entityKind] = "PgArray";
  getSQLType() {
    return `${this.baseColumn.getSQLType()}[${typeof this.size === "number" ? this.size : ""}]`;
  }
  mapFromDriverValue(value) {
    if (typeof value === "string") {
      value = parsePgArray(value);
    }
    return value.map((v) => this.baseColumn.mapFromDriverValue(v));
  }
  mapToDriverValue(value, isNestedArray = false) {
    const a = value.map(
      (v) => v === null ? null : is(this.baseColumn, _PgArray) ? this.baseColumn.mapToDriverValue(v, true) : this.baseColumn.mapToDriverValue(v)
    );
    if (isNestedArray)
      return a;
    return makePgArray(a);
  }
};

// node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = /* @__PURE__ */ Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}
__name(isPgEnum, "isPgEnum");
var PgEnumColumnBuilder = class extends PgColumnBuilder {
  static {
    __name(this, "PgEnumColumnBuilder");
  }
  static [entityKind] = "PgEnumColumnBuilder";
  constructor(name, enumInstance) {
    super(name, "string", "PgEnumColumn");
    this.config.enum = enumInstance;
  }
  /** @internal */
  build(table) {
    return new PgEnumColumn(
      table,
      this.config
    );
  }
};
var PgEnumColumn = class extends PgColumn {
  static {
    __name(this, "PgEnumColumn");
  }
  static [entityKind] = "PgEnumColumn";
  enum = this.config.enum;
  enumValues = this.config.enum.enumValues;
  constructor(table, config2) {
    super(table, config2);
    this.enum = config2.enum;
  }
  getSQLType() {
    return this.enum.enumName;
  }
};

// node_modules/drizzle-orm/subquery.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var Subquery = class {
  static {
    __name(this, "Subquery");
  }
  static [entityKind] = "Subquery";
  constructor(sql2, selection, alias, isWith = false) {
    this._ = {
      brand: "Subquery",
      sql: sql2,
      selectedFields: selection,
      alias,
      isWith
    };
  }
  // getSQL(): SQL<unknown> {
  // 	return new SQL([this]);
  // }
};
var WithSubquery = class extends Subquery {
  static {
    __name(this, "WithSubquery");
  }
  static [entityKind] = "WithSubquery";
};

// node_modules/drizzle-orm/tracing.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/version.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var version2 = "0.39.3";

// node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version2);
    }
    return iife(
      (otel2, rawTracer2) => rawTracer2.startActiveSpan(
        name,
        (span) => {
          try {
            return fn(span);
          } catch (e) {
            span.setStatus({
              code: otel2.SpanStatusCode.ERROR,
              message: e instanceof Error ? e.message : "Unknown error"
              // eslint-disable-line no-instanceof/no-instanceof
            });
            throw e;
          } finally {
            span.end();
          }
        }
      ),
      otel,
      rawTracer
    );
  }
};

// node_modules/drizzle-orm/view-common.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var ViewBaseConfig = /* @__PURE__ */ Symbol.for("drizzle:ViewBaseConfig");

// node_modules/drizzle-orm/table.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var Schema = /* @__PURE__ */ Symbol.for("drizzle:Schema");
var Columns = /* @__PURE__ */ Symbol.for("drizzle:Columns");
var ExtraConfigColumns = /* @__PURE__ */ Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = /* @__PURE__ */ Symbol.for("drizzle:OriginalName");
var BaseName = /* @__PURE__ */ Symbol.for("drizzle:BaseName");
var IsAlias = /* @__PURE__ */ Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = /* @__PURE__ */ Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = /* @__PURE__ */ Symbol.for("drizzle:IsDrizzleTable");
var Table = class {
  static {
    __name(this, "Table");
  }
  static [entityKind] = "Table";
  /** @internal */
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  /**
   * @internal
   * Can be changed if the table is aliased.
   */
  [TableName];
  /**
   * @internal
   * Used to store the original name of the table, before any aliasing.
   */
  [OriginalName];
  /** @internal */
  [Schema];
  /** @internal */
  [Columns];
  /** @internal */
  [ExtraConfigColumns];
  /**
   *  @internal
   * Used to store the table name before the transformation via the `tableCreator` functions.
   */
  [BaseName];
  /** @internal */
  [IsAlias] = false;
  /** @internal */
  [IsDrizzleTable] = true;
  /** @internal */
  [ExtraConfigBuilder] = void 0;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
};
function getTableName(table) {
  return table[TableName];
}
__name(getTableName, "getTableName");
function getTableUniqueName(table) {
  return `${table[Schema] ?? "public"}.${table[TableName]}`;
}
__name(getTableUniqueName, "getTableUniqueName");

// node_modules/drizzle-orm/sql/sql.js
var FakePrimitiveParam = class {
  static {
    __name(this, "FakePrimitiveParam");
  }
  static [entityKind] = "FakePrimitiveParam";
};
function isSQLWrapper(value) {
  return value !== null && value !== void 0 && typeof value.getSQL === "function";
}
__name(isSQLWrapper, "isSQLWrapper");
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}
__name(mergeQueries, "mergeQueries");
var StringChunk = class {
  static {
    __name(this, "StringChunk");
  }
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
};
var SQL = class _SQL {
  static {
    __name(this, "SQL");
  }
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
  }
  static [entityKind] = "SQL";
  /** @internal */
  decoder = noopDecoder;
  shouldInlineParams = false;
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config2) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config2);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config2 = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config2;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === void 0) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config2);
      }
      if (is(chunk, _SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config2,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === void 0 || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === void 0 ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === void 0 || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, _SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config2);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config2), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, _SQL.Aliased) && chunk.fieldAlias !== void 0) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config2);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config2);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config2);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config2), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === void 0) {
      return this;
    }
    return new _SQL.Aliased(this, alias);
  }
  mapWith(decoder2) {
    this.decoder = typeof decoder2 === "function" ? { mapFromDriverValue: decoder2 } : decoder2;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  /**
   * This method is used to conditionally include a part of the query.
   *
   * @param condition - Condition to check
   * @returns itself if the condition is `true`, otherwise `undefined`
   */
  if(condition) {
    return condition ? this : void 0;
  }
};
var Name = class {
  static {
    __name(this, "Name");
  }
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
};
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
__name(isDriverValueEncoder, "isDriverValueEncoder");
var noopDecoder = {
  mapFromDriverValue: /* @__PURE__ */ __name((value) => value, "mapFromDriverValue")
};
var noopEncoder = {
  mapToDriverValue: /* @__PURE__ */ __name((value) => value, "mapToDriverValue")
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};
var Param = class {
  static {
    __name(this, "Param");
  }
  /**
   * @param value - Parameter value
   * @param encoder - Encoder to convert the value to a driver parameter
   */
  constructor(value, encoder3 = noopEncoder) {
    this.value = value;
    this.encoder = encoder3;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
};
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
__name(sql, "sql");
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  __name(empty, "empty");
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  __name(fromList, "fromList");
  sql2.fromList = fromList;
  function raw2(str) {
    return new SQL([new StringChunk(str)]);
  }
  __name(raw2, "raw");
  sql2.raw = raw2;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== void 0) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  __name(join, "join");
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  __name(identifier, "identifier");
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  __name(placeholder2, "placeholder2");
  sql2.placeholder = placeholder2;
  function param2(value, encoder3) {
    return new Param(value, encoder3);
  }
  __name(param2, "param2");
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {
  class Aliased {
    static {
      __name(this, "Aliased");
    }
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    /** @internal */
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    /** @internal */
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));
var Placeholder = class {
  static {
    __name(this, "Placeholder");
  }
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
};
function fillPlaceholders(params, values) {
  return params.map((p) => {
    if (is(p, Placeholder)) {
      if (!(p.name in values)) {
        throw new Error(`No value for placeholder "${p.name}" was provided`);
      }
      return values[p.name];
    }
    if (is(p, Param) && is(p.value, Placeholder)) {
      if (!(p.value.name in values)) {
        throw new Error(`No value for placeholder "${p.value.name}" was provided`);
      }
      return p.encoder.mapToDriverValue(values[p.value.name]);
    }
    return p;
  });
}
__name(fillPlaceholders, "fillPlaceholders");
var IsDrizzleView = /* @__PURE__ */ Symbol.for("drizzle:IsDrizzleView");
var View = class {
  static {
    __name(this, "View");
  }
  static [entityKind] = "View";
  /** @internal */
  [ViewBaseConfig];
  /** @internal */
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
};
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// node_modules/drizzle-orm/alias.js
var ColumnAliasProxyHandler = class {
  static {
    __name(this, "ColumnAliasProxyHandler");
  }
  constructor(table) {
    this.table = table;
  }
  static [entityKind] = "ColumnAliasProxyHandler";
  get(columnObj, prop) {
    if (prop === "table") {
      return this.table;
    }
    return columnObj[prop];
  }
};
var TableAliasProxyHandler = class {
  static {
    __name(this, "TableAliasProxyHandler");
  }
  constructor(alias, replaceOriginalName) {
    this.alias = alias;
    this.replaceOriginalName = replaceOriginalName;
  }
  static [entityKind] = "TableAliasProxyHandler";
  get(target, prop) {
    if (prop === Table.Symbol.IsAlias) {
      return true;
    }
    if (prop === Table.Symbol.Name) {
      return this.alias;
    }
    if (this.replaceOriginalName && prop === Table.Symbol.OriginalName) {
      return this.alias;
    }
    if (prop === ViewBaseConfig) {
      return {
        ...target[ViewBaseConfig],
        name: this.alias,
        isAlias: true
      };
    }
    if (prop === Table.Symbol.Columns) {
      const columns = target[Table.Symbol.Columns];
      if (!columns) {
        return columns;
      }
      const proxiedColumns = {};
      Object.keys(columns).map((key) => {
        proxiedColumns[key] = new Proxy(
          columns[key],
          new ColumnAliasProxyHandler(new Proxy(target, this))
        );
      });
      return proxiedColumns;
    }
    const value = target[prop];
    if (is(value, Column)) {
      return new Proxy(value, new ColumnAliasProxyHandler(new Proxy(target, this)));
    }
    return value;
  }
};
var RelationTableAliasProxyHandler = class {
  static {
    __name(this, "RelationTableAliasProxyHandler");
  }
  constructor(alias) {
    this.alias = alias;
  }
  static [entityKind] = "RelationTableAliasProxyHandler";
  get(target, prop) {
    if (prop === "sourceTable") {
      return aliasedTable(target.sourceTable, this.alias);
    }
    return target[prop];
  }
};
function aliasedTable(table, tableAlias) {
  return new Proxy(table, new TableAliasProxyHandler(tableAlias, false));
}
__name(aliasedTable, "aliasedTable");
function aliasedTableColumn(column, tableAlias) {
  return new Proxy(
    column,
    new ColumnAliasProxyHandler(new Proxy(column.table, new TableAliasProxyHandler(tableAlias, false)))
  );
}
__name(aliasedTableColumn, "aliasedTableColumn");
function mapColumnsInAliasedSQLToAlias(query, alias) {
  return new SQL.Aliased(mapColumnsInSQLToAlias(query.sql, alias), query.fieldAlias);
}
__name(mapColumnsInAliasedSQLToAlias, "mapColumnsInAliasedSQLToAlias");
function mapColumnsInSQLToAlias(query, alias) {
  return sql.join(query.queryChunks.map((c) => {
    if (is(c, Column)) {
      return aliasedTableColumn(c, alias);
    }
    if (is(c, SQL)) {
      return mapColumnsInSQLToAlias(c, alias);
    }
    if (is(c, SQL.Aliased)) {
      return mapColumnsInAliasedSQLToAlias(c, alias);
    }
    return c;
  }));
}
__name(mapColumnsInSQLToAlias, "mapColumnsInSQLToAlias");

// node_modules/drizzle-orm/sqlite-core/columns/blob.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/utils.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function mapResultRow(columns, row, joinsNotNullableMap) {
  const nullifyMap = {};
  const result = columns.reduce(
    (result2, { path, field }, columnIndex) => {
      let decoder2;
      if (is(field, Column)) {
        decoder2 = field;
      } else if (is(field, SQL)) {
        decoder2 = field.decoder;
      } else {
        decoder2 = field.sql.decoder;
      }
      let node = result2;
      for (const [pathChunkIndex, pathChunk] of path.entries()) {
        if (pathChunkIndex < path.length - 1) {
          if (!(pathChunk in node)) {
            node[pathChunk] = {};
          }
          node = node[pathChunk];
        } else {
          const rawValue = row[columnIndex];
          const value = node[pathChunk] = rawValue === null ? null : decoder2.mapFromDriverValue(rawValue);
          if (joinsNotNullableMap && is(field, Column) && path.length === 2) {
            const objectName = path[0];
            if (!(objectName in nullifyMap)) {
              nullifyMap[objectName] = value === null ? getTableName(field.table) : false;
            } else if (typeof nullifyMap[objectName] === "string" && nullifyMap[objectName] !== getTableName(field.table)) {
              nullifyMap[objectName] = false;
            }
          }
        }
      }
      return result2;
    },
    {}
  );
  if (joinsNotNullableMap && Object.keys(nullifyMap).length > 0) {
    for (const [objectName, tableName] of Object.entries(nullifyMap)) {
      if (typeof tableName === "string" && !joinsNotNullableMap[tableName]) {
        result[objectName] = null;
      }
    }
  }
  return result;
}
__name(mapResultRow, "mapResultRow");
function orderSelectedFields(fields, pathPrefix) {
  return Object.entries(fields).reduce((result, [name, field]) => {
    if (typeof name !== "string") {
      return result;
    }
    const newPath = pathPrefix ? [...pathPrefix, name] : [name];
    if (is(field, Column) || is(field, SQL) || is(field, SQL.Aliased)) {
      result.push({ path: newPath, field });
    } else if (is(field, Table)) {
      result.push(...orderSelectedFields(field[Table.Symbol.Columns], newPath));
    } else {
      result.push(...orderSelectedFields(field, newPath));
    }
    return result;
  }, []);
}
__name(orderSelectedFields, "orderSelectedFields");
function haveSameKeys(left, right) {
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  if (leftKeys.length !== rightKeys.length) {
    return false;
  }
  for (const [index2, key] of leftKeys.entries()) {
    if (key !== rightKeys[index2]) {
      return false;
    }
  }
  return true;
}
__name(haveSameKeys, "haveSameKeys");
function mapUpdateSet(table, values) {
  const entries = Object.entries(values).filter(([, value]) => value !== void 0).map(([key, value]) => {
    if (is(value, SQL) || is(value, Column)) {
      return [key, value];
    } else {
      return [key, new Param(value, table[Table.Symbol.Columns][key])];
    }
  });
  if (entries.length === 0) {
    throw new Error("No values to set");
  }
  return Object.fromEntries(entries);
}
__name(mapUpdateSet, "mapUpdateSet");
function applyMixins(baseClass, extendedClasses) {
  for (const extendedClass of extendedClasses) {
    for (const name of Object.getOwnPropertyNames(extendedClass.prototype)) {
      if (name === "constructor")
        continue;
      Object.defineProperty(
        baseClass.prototype,
        name,
        Object.getOwnPropertyDescriptor(extendedClass.prototype, name) || /* @__PURE__ */ Object.create(null)
      );
    }
  }
}
__name(applyMixins, "applyMixins");
function getTableColumns(table) {
  return table[Table.Symbol.Columns];
}
__name(getTableColumns, "getTableColumns");
function getTableLikeName(table) {
  return is(table, Subquery) ? table._.alias : is(table, View) ? table[ViewBaseConfig].name : is(table, SQL) ? void 0 : table[Table.Symbol.IsAlias] ? table[Table.Symbol.Name] : table[Table.Symbol.BaseName];
}
__name(getTableLikeName, "getTableLikeName");
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
__name(getColumnNameAndConfig, "getColumnNameAndConfig");

// node_modules/drizzle-orm/sqlite-core/columns/common.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/sqlite-core/foreign-keys.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var ForeignKeyBuilder2 = class {
  static {
    __name(this, "ForeignKeyBuilder");
  }
  static [entityKind] = "SQLiteForeignKeyBuilder";
  /** @internal */
  reference;
  /** @internal */
  _onUpdate;
  /** @internal */
  _onDelete;
  constructor(config2, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config2();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  /** @internal */
  build(table) {
    return new ForeignKey2(table, this);
  }
};
var ForeignKey2 = class {
  static {
    __name(this, "ForeignKey");
  }
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
};

// node_modules/drizzle-orm/sqlite-core/unique-constraint.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function uniqueKeyName2(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}
__name(uniqueKeyName2, "uniqueKeyName");
var UniqueConstraintBuilder2 = class {
  static {
    __name(this, "UniqueConstraintBuilder");
  }
  constructor(columns, name) {
    this.name = name;
    this.columns = columns;
  }
  static [entityKind] = "SQLiteUniqueConstraintBuilder";
  /** @internal */
  columns;
  /** @internal */
  build(table) {
    return new UniqueConstraint2(table, this.columns, this.name);
  }
};
var UniqueOnConstraintBuilder2 = class {
  static {
    __name(this, "UniqueOnConstraintBuilder");
  }
  static [entityKind] = "SQLiteUniqueOnConstraintBuilder";
  /** @internal */
  name;
  constructor(name) {
    this.name = name;
  }
  on(...columns) {
    return new UniqueConstraintBuilder2(columns, this.name);
  }
};
var UniqueConstraint2 = class {
  static {
    __name(this, "UniqueConstraint");
  }
  constructor(table, columns, name) {
    this.table = table;
    this.columns = columns;
    this.name = name ?? uniqueKeyName2(this.table, this.columns.map((column) => column.name));
  }
  static [entityKind] = "SQLiteUniqueConstraint";
  columns;
  name;
  getName() {
    return this.name;
  }
};

// node_modules/drizzle-orm/sqlite-core/columns/common.js
var SQLiteColumnBuilder = class extends ColumnBuilder {
  static {
    __name(this, "SQLiteColumnBuilder");
  }
  static [entityKind] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref2, actions = {}) {
    this.foreignKeyConfigs.push({ ref: ref2, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config2) {
    this.config.generated = {
      as,
      type: "always",
      mode: config2?.mode ?? "virtual"
    };
    return this;
  }
  /** @internal */
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref: ref2, actions }) => {
      return ((ref22, actions2) => {
        const builder = new ForeignKeyBuilder2(() => {
          const foreignColumn = ref22();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref2, actions);
    });
  }
};
var SQLiteColumn = class extends Column {
  static {
    __name(this, "SQLiteColumn");
  }
  constructor(table, config2) {
    if (!config2.uniqueName) {
      config2.uniqueName = uniqueKeyName2(table, [config2.name]);
    }
    super(table, config2);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
};

// node_modules/drizzle-orm/sqlite-core/columns/blob.js
var SQLiteBigIntBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteBigIntBuilder");
  }
  static [entityKind] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  /** @internal */
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
};
var SQLiteBigInt = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteBigInt");
  }
  static [entityKind] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return BigInt(value.toString());
    }
    if (value instanceof ArrayBuffer) {
      const decoder2 = new TextDecoder();
      return BigInt(decoder2.decode(value));
    }
    return BigInt(String.fromCodePoint(...value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
};
var SQLiteBlobJsonBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteBlobJsonBuilder");
  }
  static [entityKind] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  /** @internal */
  build(table) {
    return new SQLiteBlobJson(
      table,
      this.config
    );
  }
};
var SQLiteBlobJson = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteBlobJson");
  }
  static [entityKind] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return JSON.parse(value.toString());
    }
    if (value instanceof ArrayBuffer) {
      const decoder2 = new TextDecoder();
      return JSON.parse(decoder2.decode(value));
    }
    return JSON.parse(String.fromCodePoint(...value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
};
var SQLiteBlobBufferBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteBlobBufferBuilder");
  }
  static [entityKind] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  /** @internal */
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
};
var SQLiteBlobBuffer = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteBlobBuffer");
  }
  static [entityKind] = "SQLiteBlobBuffer";
  getSQLType() {
    return "blob";
  }
};
function blob(a, b) {
  const { name, config: config2 } = getColumnNameAndConfig(a, b);
  if (config2?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config2?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}
__name(blob, "blob");

// node_modules/drizzle-orm/sqlite-core/columns/custom.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteCustomColumnBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteCustomColumnBuilder");
  }
  static [entityKind] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  /** @internal */
  build(table) {
    return new SQLiteCustomColumn(
      table,
      this.config
    );
  }
};
var SQLiteCustomColumn = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteCustomColumn");
  }
  static [entityKind] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config2) {
    super(table, config2);
    this.sqlName = config2.customTypeParams.dataType(config2.fieldConfig);
    this.mapTo = config2.customTypeParams.toDriver;
    this.mapFrom = config2.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
};
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config: config2 } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(
      name,
      config2,
      customTypeParams
    );
  };
}
__name(customType, "customType");

// node_modules/drizzle-orm/sqlite-core/columns/integer.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteBaseIntegerBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteBaseIntegerBuilder");
  }
  static [entityKind] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config2) {
    if (config2?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
};
var SQLiteBaseInteger = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteBaseInteger");
  }
  static [entityKind] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
};
var SQLiteIntegerBuilder = class extends SQLiteBaseIntegerBuilder {
  static {
    __name(this, "SQLiteIntegerBuilder");
  }
  static [entityKind] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(
      table,
      this.config
    );
  }
};
var SQLiteInteger = class extends SQLiteBaseInteger {
  static {
    __name(this, "SQLiteInteger");
  }
  static [entityKind] = "SQLiteInteger";
};
var SQLiteTimestampBuilder = class extends SQLiteBaseIntegerBuilder {
  static {
    __name(this, "SQLiteTimestampBuilder");
  }
  static [entityKind] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  /**
   * @deprecated Use `default()` with your own expression instead.
   *
   * Adds `DEFAULT (cast((julianday('now') - 2440587.5)*86400000 as integer))` to the column, which is the current epoch timestamp in milliseconds.
   */
  defaultNow() {
    return this.default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(
      table,
      this.config
    );
  }
};
var SQLiteTimestamp = class extends SQLiteBaseInteger {
  static {
    __name(this, "SQLiteTimestamp");
  }
  static [entityKind] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1e3);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1e3);
    }
    return unix;
  }
};
var SQLiteBooleanBuilder = class extends SQLiteBaseIntegerBuilder {
  static {
    __name(this, "SQLiteBooleanBuilder");
  }
  static [entityKind] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(
      table,
      this.config
    );
  }
};
var SQLiteBoolean = class extends SQLiteBaseInteger {
  static {
    __name(this, "SQLiteBoolean");
  }
  static [entityKind] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
};
function integer(a, b) {
  const { name, config: config2 } = getColumnNameAndConfig(a, b);
  if (config2?.mode === "timestamp" || config2?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config2.mode);
  }
  if (config2?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config2.mode);
  }
  return new SQLiteIntegerBuilder(name);
}
__name(integer, "integer");

// node_modules/drizzle-orm/sqlite-core/columns/numeric.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteNumericBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteNumericBuilder");
  }
  static [entityKind] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  /** @internal */
  build(table) {
    return new SQLiteNumeric(
      table,
      this.config
    );
  }
};
var SQLiteNumeric = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteNumeric");
  }
  static [entityKind] = "SQLiteNumeric";
  getSQLType() {
    return "numeric";
  }
};
function numeric(name) {
  return new SQLiteNumericBuilder(name ?? "");
}
__name(numeric, "numeric");

// node_modules/drizzle-orm/sqlite-core/columns/real.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteRealBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteRealBuilder");
  }
  static [entityKind] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  /** @internal */
  build(table) {
    return new SQLiteReal(table, this.config);
  }
};
var SQLiteReal = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteReal");
  }
  static [entityKind] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
};
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}
__name(real, "real");

// node_modules/drizzle-orm/sqlite-core/columns/text.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteTextBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteTextBuilder");
  }
  static [entityKind] = "SQLiteTextBuilder";
  constructor(name, config2) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config2.enum;
    this.config.length = config2.length;
  }
  /** @internal */
  build(table) {
    return new SQLiteText(
      table,
      this.config
    );
  }
};
var SQLiteText = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteText");
  }
  static [entityKind] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config2) {
    super(table, config2);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
};
var SQLiteTextJsonBuilder = class extends SQLiteColumnBuilder {
  static {
    __name(this, "SQLiteTextJsonBuilder");
  }
  static [entityKind] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  /** @internal */
  build(table) {
    return new SQLiteTextJson(
      table,
      this.config
    );
  }
};
var SQLiteTextJson = class extends SQLiteColumn {
  static {
    __name(this, "SQLiteTextJson");
  }
  static [entityKind] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
};
function text(a, b = {}) {
  const { name, config: config2 } = getColumnNameAndConfig(a, b);
  if (config2.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config2);
}
__name(text, "text");

// node_modules/drizzle-orm/sqlite-core/db.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/selection-proxy.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SelectionProxyHandler = class _SelectionProxyHandler {
  static {
    __name(this, "SelectionProxyHandler");
  }
  static [entityKind] = "SelectionProxyHandler";
  config;
  constructor(config2) {
    this.config = { ...config2 };
  }
  get(subquery, prop) {
    if (prop === "_") {
      return {
        ...subquery["_"],
        selectedFields: new Proxy(
          subquery._.selectedFields,
          this
        )
      };
    }
    if (prop === ViewBaseConfig) {
      return {
        ...subquery[ViewBaseConfig],
        selectedFields: new Proxy(
          subquery[ViewBaseConfig].selectedFields,
          this
        )
      };
    }
    if (typeof prop === "symbol") {
      return subquery[prop];
    }
    const columns = is(subquery, Subquery) ? subquery._.selectedFields : is(subquery, View) ? subquery[ViewBaseConfig].selectedFields : subquery;
    const value = columns[prop];
    if (is(value, SQL.Aliased)) {
      if (this.config.sqlAliasedBehavior === "sql" && !value.isSelectionField) {
        return value.sql;
      }
      const newValue = value.clone();
      newValue.isSelectionField = true;
      return newValue;
    }
    if (is(value, SQL)) {
      if (this.config.sqlBehavior === "sql") {
        return value;
      }
      throw new Error(
        `You tried to reference "${prop}" field from a subquery, which is a raw SQL field, but it doesn't have an alias declared. Please add an alias to the field using ".as('alias')" method.`
      );
    }
    if (is(value, Column)) {
      if (this.config.alias) {
        return new Proxy(
          value,
          new ColumnAliasProxyHandler(
            new Proxy(
              value.table,
              new TableAliasProxyHandler(this.config.alias, this.config.replaceOriginalName ?? false)
            )
          )
        );
      }
      return value;
    }
    if (typeof value !== "object" || value === null) {
      return value;
    }
    return new Proxy(value, new _SelectionProxyHandler(this.config));
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/delete.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/query-promise.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var QueryPromise = class {
  static {
    __name(this, "QueryPromise");
  }
  static [entityKind] = "QueryPromise";
  [Symbol.toStringTag] = "QueryPromise";
  catch(onRejected) {
    return this.then(void 0, onRejected);
  }
  finally(onFinally) {
    return this.then(
      (value) => {
        onFinally?.();
        return value;
      },
      (reason) => {
        onFinally?.();
        throw reason;
      }
    );
  }
  then(onFulfilled, onRejected) {
    return this.execute().then(onFulfilled, onRejected);
  }
};

// node_modules/drizzle-orm/sqlite-core/table.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/sqlite-core/columns/all.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer,
    numeric,
    real,
    text
  };
}
__name(getSQLiteColumnBuilders, "getSQLiteColumnBuilders");

// node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys = /* @__PURE__ */ Symbol.for("drizzle:SQLiteInlineForeignKeys");
var SQLiteTable = class extends Table {
  static {
    __name(this, "SQLiteTable");
  }
  static [entityKind] = "SQLiteTable";
  /** @internal */
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys
  });
  /** @internal */
  [Table.Symbol.Columns];
  /** @internal */
  [InlineForeignKeys] = [];
  /** @internal */
  [Table.Symbol.ExtraConfigBuilder] = void 0;
};
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(
    Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
      const colBuilder = colBuilderBase;
      colBuilder.setName(name2);
      const column = colBuilder.build(rawTable);
      rawTable[InlineForeignKeys].push(...colBuilder.buildForeignKeys(column, rawTable));
      return [name2, column];
    })
  );
  const table = Object.assign(rawTable, builtColumns);
  table[Table.Symbol.Columns] = builtColumns;
  table[Table.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
__name(sqliteTableBase, "sqliteTableBase");
var sqliteTable = /* @__PURE__ */ __name((name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
}, "sqliteTable");

// node_modules/drizzle-orm/sqlite-core/query-builders/delete.js
var SQLiteDeleteBase = class extends QueryPromise {
  static {
    __name(this, "SQLiteDeleteBase");
  }
  constructor(table, session, dialect, withList) {
    super();
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.config = { table, withList };
  }
  static [entityKind] = "SQLiteDelete";
  /** @internal */
  config;
  /**
   * Adds a `where` clause to the query.
   *
   * Calling this method will delete only those rows that fulfill a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/delete}
   *
   * @param where the `where` clause.
   *
   * @example
   * You can use conditional operators and `sql function` to filter the rows to be deleted.
   *
   * ```ts
   * // Delete all cars with green color
   * db.delete(cars).where(eq(cars.color, 'green'));
   * // or
   * db.delete(cars).where(sql`${cars.color} = 'green'`)
   * ```
   *
   * You can logically combine conditional operators with `and()` and `or()` operators:
   *
   * ```ts
   * // Delete all BMW cars with a green color
   * db.delete(cars).where(and(eq(cars.color, 'green'), eq(cars.brand, 'BMW')));
   *
   * // Delete all cars with the green or blue color
   * db.delete(cars).where(or(eq(cars.color, 'green'), eq(cars.color, 'blue')));
   * ```
   */
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](
        new Proxy(
          this.config.table[Table.Symbol.Columns],
          new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })
        )
      );
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  /** @internal */
  getSQL() {
    return this.dialect.buildDeleteQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  /** @internal */
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](
      this.dialect.sqlToQuery(this.getSQL()),
      this.config.returning,
      this.config.returning ? "all" : "run",
      true
    );
  }
  prepare() {
    return this._prepare(false);
  }
  run = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().run(placeholderValues);
  }, "run");
  all = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().all(placeholderValues);
  }, "all");
  get = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().get(placeholderValues);
  }, "get");
  values = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().values(placeholderValues);
  }, "values");
  async execute(placeholderValues) {
    return this._prepare().execute(placeholderValues);
  }
  $dynamic() {
    return this;
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/insert.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/sqlite-core/query-builders/query-builder.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/sqlite-core/dialect.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/casing.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function toSnakeCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.map((word) => word.toLowerCase()).join("_");
}
__name(toSnakeCase, "toSnakeCase");
function toCamelCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.reduce((acc, word, i) => {
    const formattedWord = i === 0 ? word.toLowerCase() : `${word[0].toUpperCase()}${word.slice(1)}`;
    return acc + formattedWord;
  }, "");
}
__name(toCamelCase, "toCamelCase");
function noopCase(input) {
  return input;
}
__name(noopCase, "noopCase");
var CasingCache = class {
  static {
    __name(this, "CasingCache");
  }
  static [entityKind] = "CasingCache";
  /** @internal */
  cache = {};
  cachedTables = {};
  convert;
  constructor(casing) {
    this.convert = casing === "snake_case" ? toSnakeCase : casing === "camelCase" ? toCamelCase : noopCase;
  }
  getColumnCasing(column) {
    if (!column.keyAsName)
      return column.name;
    const schema = column.table[Table.Symbol.Schema] ?? "public";
    const tableName = column.table[Table.Symbol.OriginalName];
    const key = `${schema}.${tableName}.${column.name}`;
    if (!this.cache[key]) {
      this.cacheTable(column.table);
    }
    return this.cache[key];
  }
  cacheTable(table) {
    const schema = table[Table.Symbol.Schema] ?? "public";
    const tableName = table[Table.Symbol.OriginalName];
    const tableKey = `${schema}.${tableName}`;
    if (!this.cachedTables[tableKey]) {
      for (const column of Object.values(table[Table.Symbol.Columns])) {
        const columnKey = `${tableKey}.${column.name}`;
        this.cache[columnKey] = this.convert(column.name);
      }
      this.cachedTables[tableKey] = true;
    }
  }
  clearCache() {
    this.cache = {};
    this.cachedTables = {};
  }
};

// node_modules/drizzle-orm/errors.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var DrizzleError = class extends Error {
  static {
    __name(this, "DrizzleError");
  }
  static [entityKind] = "DrizzleError";
  constructor({ message, cause }) {
    super(message);
    this.name = "DrizzleError";
    this.cause = cause;
  }
};
var TransactionRollbackError = class extends DrizzleError {
  static {
    __name(this, "TransactionRollbackError");
  }
  static [entityKind] = "TransactionRollbackError";
  constructor() {
    super({ message: "Rollback" });
  }
};

// node_modules/drizzle-orm/relations.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/pg-core/primary-keys.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/pg-core/table.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var InlineForeignKeys2 = /* @__PURE__ */ Symbol.for("drizzle:PgInlineForeignKeys");
var EnableRLS = /* @__PURE__ */ Symbol.for("drizzle:EnableRLS");
var PgTable = class extends Table {
  static {
    __name(this, "PgTable");
  }
  static [entityKind] = "PgTable";
  /** @internal */
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys: InlineForeignKeys2,
    EnableRLS
  });
  /**@internal */
  [InlineForeignKeys2] = [];
  /** @internal */
  [EnableRLS] = false;
  /** @internal */
  [Table.Symbol.ExtraConfigBuilder] = void 0;
};

// node_modules/drizzle-orm/pg-core/primary-keys.js
var PrimaryKeyBuilder = class {
  static {
    __name(this, "PrimaryKeyBuilder");
  }
  static [entityKind] = "PgPrimaryKeyBuilder";
  /** @internal */
  columns;
  /** @internal */
  name;
  constructor(columns, name) {
    this.columns = columns;
    this.name = name;
  }
  /** @internal */
  build(table) {
    return new PrimaryKey(table, this.columns, this.name);
  }
};
var PrimaryKey = class {
  static {
    __name(this, "PrimaryKey");
  }
  constructor(table, columns, name) {
    this.table = table;
    this.columns = columns;
    this.name = name;
  }
  static [entityKind] = "PgPrimaryKey";
  columns;
  name;
  getName() {
    return this.name ?? `${this.table[PgTable.Symbol.Name]}_${this.columns.map((column) => column.name).join("_")}_pk`;
  }
};

// node_modules/drizzle-orm/sql/expressions/conditions.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
__name(bindIfParam, "bindIfParam");
var eq = /* @__PURE__ */ __name((left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
}, "eq");
var ne = /* @__PURE__ */ __name((left, right) => {
  return sql`${left} <> ${bindIfParam(right, left)}`;
}, "ne");
function and(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter(
    (c) => c !== void 0
  );
  if (conditions.length === 0) {
    return void 0;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" and ")),
    new StringChunk(")")
  ]);
}
__name(and, "and");
function or(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter(
    (c) => c !== void 0
  );
  if (conditions.length === 0) {
    return void 0;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" or ")),
    new StringChunk(")")
  ]);
}
__name(or, "or");
function not(condition) {
  return sql`not ${condition}`;
}
__name(not, "not");
var gt = /* @__PURE__ */ __name((left, right) => {
  return sql`${left} > ${bindIfParam(right, left)}`;
}, "gt");
var gte = /* @__PURE__ */ __name((left, right) => {
  return sql`${left} >= ${bindIfParam(right, left)}`;
}, "gte");
var lt = /* @__PURE__ */ __name((left, right) => {
  return sql`${left} < ${bindIfParam(right, left)}`;
}, "lt");
var lte = /* @__PURE__ */ __name((left, right) => {
  return sql`${left} <= ${bindIfParam(right, left)}`;
}, "lte");
function inArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`false`;
    }
    return sql`${column} in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} in ${bindIfParam(values, column)}`;
}
__name(inArray, "inArray");
function notInArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`true`;
    }
    return sql`${column} not in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} not in ${bindIfParam(values, column)}`;
}
__name(notInArray, "notInArray");
function isNull(value) {
  return sql`${value} is null`;
}
__name(isNull, "isNull");
function isNotNull(value) {
  return sql`${value} is not null`;
}
__name(isNotNull, "isNotNull");
function exists(subquery) {
  return sql`exists ${subquery}`;
}
__name(exists, "exists");
function notExists(subquery) {
  return sql`not exists ${subquery}`;
}
__name(notExists, "notExists");
function between(column, min, max) {
  return sql`${column} between ${bindIfParam(min, column)} and ${bindIfParam(
    max,
    column
  )}`;
}
__name(between, "between");
function notBetween(column, min, max) {
  return sql`${column} not between ${bindIfParam(
    min,
    column
  )} and ${bindIfParam(max, column)}`;
}
__name(notBetween, "notBetween");
function like(column, value) {
  return sql`${column} like ${value}`;
}
__name(like, "like");
function notLike(column, value) {
  return sql`${column} not like ${value}`;
}
__name(notLike, "notLike");
function ilike(column, value) {
  return sql`${column} ilike ${value}`;
}
__name(ilike, "ilike");
function notIlike(column, value) {
  return sql`${column} not ilike ${value}`;
}
__name(notIlike, "notIlike");

// node_modules/drizzle-orm/sql/expressions/select.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function asc(column) {
  return sql`${column} asc`;
}
__name(asc, "asc");
function desc(column) {
  return sql`${column} desc`;
}
__name(desc, "desc");

// node_modules/drizzle-orm/relations.js
var Relation = class {
  static {
    __name(this, "Relation");
  }
  constructor(sourceTable, referencedTable, relationName) {
    this.sourceTable = sourceTable;
    this.referencedTable = referencedTable;
    this.relationName = relationName;
    this.referencedTableName = referencedTable[Table.Symbol.Name];
  }
  static [entityKind] = "Relation";
  referencedTableName;
  fieldName;
};
var Relations = class {
  static {
    __name(this, "Relations");
  }
  constructor(table, config2) {
    this.table = table;
    this.config = config2;
  }
  static [entityKind] = "Relations";
};
var One = class _One extends Relation {
  static {
    __name(this, "One");
  }
  constructor(sourceTable, referencedTable, config2, isNullable) {
    super(sourceTable, referencedTable, config2?.relationName);
    this.config = config2;
    this.isNullable = isNullable;
  }
  static [entityKind] = "One";
  withFieldName(fieldName) {
    const relation = new _One(
      this.sourceTable,
      this.referencedTable,
      this.config,
      this.isNullable
    );
    relation.fieldName = fieldName;
    return relation;
  }
};
var Many = class _Many extends Relation {
  static {
    __name(this, "Many");
  }
  constructor(sourceTable, referencedTable, config2) {
    super(sourceTable, referencedTable, config2?.relationName);
    this.config = config2;
  }
  static [entityKind] = "Many";
  withFieldName(fieldName) {
    const relation = new _Many(
      this.sourceTable,
      this.referencedTable,
      this.config
    );
    relation.fieldName = fieldName;
    return relation;
  }
};
function getOperators() {
  return {
    and,
    between,
    eq,
    exists,
    gt,
    gte,
    ilike,
    inArray,
    isNull,
    isNotNull,
    like,
    lt,
    lte,
    ne,
    not,
    notBetween,
    notExists,
    notLike,
    notIlike,
    notInArray,
    or,
    sql
  };
}
__name(getOperators, "getOperators");
function getOrderByOperators() {
  return {
    sql,
    asc,
    desc
  };
}
__name(getOrderByOperators, "getOrderByOperators");
function extractTablesRelationalConfig(schema, configHelpers) {
  if (Object.keys(schema).length === 1 && "default" in schema && !is(schema["default"], Table)) {
    schema = schema["default"];
  }
  const tableNamesMap = {};
  const relationsBuffer = {};
  const tablesConfig = {};
  for (const [key, value] of Object.entries(schema)) {
    if (is(value, Table)) {
      const dbName = getTableUniqueName(value);
      const bufferedRelations = relationsBuffer[dbName];
      tableNamesMap[dbName] = key;
      tablesConfig[key] = {
        tsName: key,
        dbName: value[Table.Symbol.Name],
        schema: value[Table.Symbol.Schema],
        columns: value[Table.Symbol.Columns],
        relations: bufferedRelations?.relations ?? {},
        primaryKey: bufferedRelations?.primaryKey ?? []
      };
      for (const column of Object.values(
        value[Table.Symbol.Columns]
      )) {
        if (column.primary) {
          tablesConfig[key].primaryKey.push(column);
        }
      }
      const extraConfig = value[Table.Symbol.ExtraConfigBuilder]?.(value[Table.Symbol.ExtraConfigColumns]);
      if (extraConfig) {
        for (const configEntry of Object.values(extraConfig)) {
          if (is(configEntry, PrimaryKeyBuilder)) {
            tablesConfig[key].primaryKey.push(...configEntry.columns);
          }
        }
      }
    } else if (is(value, Relations)) {
      const dbName = getTableUniqueName(value.table);
      const tableName = tableNamesMap[dbName];
      const relations2 = value.config(
        configHelpers(value.table)
      );
      let primaryKey2;
      for (const [relationName, relation] of Object.entries(relations2)) {
        if (tableName) {
          const tableConfig = tablesConfig[tableName];
          tableConfig.relations[relationName] = relation;
          if (primaryKey2) {
            tableConfig.primaryKey.push(...primaryKey2);
          }
        } else {
          if (!(dbName in relationsBuffer)) {
            relationsBuffer[dbName] = {
              relations: {},
              primaryKey: primaryKey2
            };
          }
          relationsBuffer[dbName].relations[relationName] = relation;
        }
      }
    }
  }
  return { tables: tablesConfig, tableNamesMap };
}
__name(extractTablesRelationalConfig, "extractTablesRelationalConfig");
function createOne(sourceTable) {
  return /* @__PURE__ */ __name(function one(table, config2) {
    return new One(
      sourceTable,
      table,
      config2,
      config2?.fields.reduce((res, f) => res && f.notNull, true) ?? false
    );
  }, "one");
}
__name(createOne, "createOne");
function createMany(sourceTable) {
  return /* @__PURE__ */ __name(function many(referencedTable, config2) {
    return new Many(sourceTable, referencedTable, config2);
  }, "many");
}
__name(createMany, "createMany");
function normalizeRelation(schema, tableNamesMap, relation) {
  if (is(relation, One) && relation.config) {
    return {
      fields: relation.config.fields,
      references: relation.config.references
    };
  }
  const referencedTableTsName = tableNamesMap[getTableUniqueName(relation.referencedTable)];
  if (!referencedTableTsName) {
    throw new Error(
      `Table "${relation.referencedTable[Table.Symbol.Name]}" not found in schema`
    );
  }
  const referencedTableConfig = schema[referencedTableTsName];
  if (!referencedTableConfig) {
    throw new Error(`Table "${referencedTableTsName}" not found in schema`);
  }
  const sourceTable = relation.sourceTable;
  const sourceTableTsName = tableNamesMap[getTableUniqueName(sourceTable)];
  if (!sourceTableTsName) {
    throw new Error(
      `Table "${sourceTable[Table.Symbol.Name]}" not found in schema`
    );
  }
  const reverseRelations = [];
  for (const referencedTableRelation of Object.values(
    referencedTableConfig.relations
  )) {
    if (relation.relationName && relation !== referencedTableRelation && referencedTableRelation.relationName === relation.relationName || !relation.relationName && referencedTableRelation.referencedTable === relation.sourceTable) {
      reverseRelations.push(referencedTableRelation);
    }
  }
  if (reverseRelations.length > 1) {
    throw relation.relationName ? new Error(
      `There are multiple relations with name "${relation.relationName}" in table "${referencedTableTsName}"`
    ) : new Error(
      `There are multiple relations between "${referencedTableTsName}" and "${relation.sourceTable[Table.Symbol.Name]}". Please specify relation name`
    );
  }
  if (reverseRelations[0] && is(reverseRelations[0], One) && reverseRelations[0].config) {
    return {
      fields: reverseRelations[0].config.references,
      references: reverseRelations[0].config.fields
    };
  }
  throw new Error(
    `There is not enough information to infer relation "${sourceTableTsName}.${relation.fieldName}"`
  );
}
__name(normalizeRelation, "normalizeRelation");
function createTableRelationsHelpers(sourceTable) {
  return {
    one: createOne(sourceTable),
    many: createMany(sourceTable)
  };
}
__name(createTableRelationsHelpers, "createTableRelationsHelpers");
function mapRelationalRow(tablesConfig, tableConfig, row, buildQueryResultSelection, mapColumnValue = (value) => value) {
  const result = {};
  for (const [
    selectionItemIndex,
    selectionItem
  ] of buildQueryResultSelection.entries()) {
    if (selectionItem.isJson) {
      const relation = tableConfig.relations[selectionItem.tsKey];
      const rawSubRows = row[selectionItemIndex];
      const subRows = typeof rawSubRows === "string" ? JSON.parse(rawSubRows) : rawSubRows;
      result[selectionItem.tsKey] = is(relation, One) ? subRows && mapRelationalRow(
        tablesConfig,
        tablesConfig[selectionItem.relationTableTsKey],
        subRows,
        selectionItem.selection,
        mapColumnValue
      ) : subRows.map(
        (subRow) => mapRelationalRow(
          tablesConfig,
          tablesConfig[selectionItem.relationTableTsKey],
          subRow,
          selectionItem.selection,
          mapColumnValue
        )
      );
    } else {
      const value = mapColumnValue(row[selectionItemIndex]);
      const field = selectionItem.field;
      let decoder2;
      if (is(field, Column)) {
        decoder2 = field;
      } else if (is(field, SQL)) {
        decoder2 = field.decoder;
      } else {
        decoder2 = field.sql.decoder;
      }
      result[selectionItem.tsKey] = value === null ? null : decoder2.mapFromDriverValue(value);
    }
  }
  return result;
}
__name(mapRelationalRow, "mapRelationalRow");

// node_modules/drizzle-orm/sqlite-core/view-base.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteViewBase = class extends View {
  static {
    __name(this, "SQLiteViewBase");
  }
  static [entityKind] = "SQLiteViewBase";
};

// node_modules/drizzle-orm/sqlite-core/dialect.js
var SQLiteDialect = class {
  static {
    __name(this, "SQLiteDialect");
  }
  static [entityKind] = "SQLiteDialect";
  /** @internal */
  casing;
  constructor(config2) {
    this.casing = new CasingCache(config2?.casing);
  }
  escapeName(name) {
    return `"${name}"`;
  }
  escapeParam(_num) {
    return "?";
  }
  escapeString(str) {
    return `'${str.replace(/'/g, "''")}'`;
  }
  buildWithCTE(queries) {
    if (!queries?.length)
      return void 0;
    const withSqlChunks = [sql`with `];
    for (const [i, w] of queries.entries()) {
      withSqlChunks.push(sql`${sql.identifier(w._.alias)} as (${w._.sql})`);
      if (i < queries.length - 1) {
        withSqlChunks.push(sql`, `);
      }
    }
    withSqlChunks.push(sql` `);
    return sql.join(withSqlChunks);
  }
  buildDeleteQuery({ table, where, returning, withList, limit, orderBy }) {
    const withSql = this.buildWithCTE(withList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : void 0;
    const whereSql = where ? sql` where ${where}` : void 0;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}delete from ${table}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  buildUpdateSet(table, set) {
    const tableColumns = table[Table.Symbol.Columns];
    const columnNames = Object.keys(tableColumns).filter(
      (colName) => set[colName] !== void 0 || tableColumns[colName]?.onUpdateFn !== void 0
    );
    const setSize = columnNames.length;
    return sql.join(columnNames.flatMap((colName, i) => {
      const col = tableColumns[colName];
      const value = set[colName] ?? sql.param(col.onUpdateFn(), col);
      const res = sql`${sql.identifier(this.casing.getColumnCasing(col))} = ${value}`;
      if (i < setSize - 1) {
        return [res, sql.raw(", ")];
      }
      return [res];
    }));
  }
  buildUpdateQuery({ table, set, where, returning, withList, joins, from, limit, orderBy }) {
    const withSql = this.buildWithCTE(withList);
    const setSql = this.buildUpdateSet(table, set);
    const fromSql = from && sql.join([sql.raw(" from "), this.buildFromTable(from)]);
    const joinsSql = this.buildJoins(joins);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : void 0;
    const whereSql = where ? sql` where ${where}` : void 0;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}update ${table} set ${setSql}${fromSql}${joinsSql}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  /**
   * Builds selection SQL with provided fields/expressions
   *
   * Examples:
   *
   * `select <selection> from`
   *
   * `insert ... returning <selection>`
   *
   * If `isSingleTable` is true, then columns won't be prefixed with table name
   */
  buildSelection(fields, { isSingleTable = false } = {}) {
    const columnsLen = fields.length;
    const chunks = fields.flatMap(({ field }, i) => {
      const chunk = [];
      if (is(field, SQL.Aliased) && field.isSelectionField) {
        chunk.push(sql.identifier(field.fieldAlias));
      } else if (is(field, SQL.Aliased) || is(field, SQL)) {
        const query = is(field, SQL.Aliased) ? field.sql : field;
        if (isSingleTable) {
          chunk.push(
            new SQL(
              query.queryChunks.map((c) => {
                if (is(c, Column)) {
                  return sql.identifier(this.casing.getColumnCasing(c));
                }
                return c;
              })
            )
          );
        } else {
          chunk.push(query);
        }
        if (is(field, SQL.Aliased)) {
          chunk.push(sql` as ${sql.identifier(field.fieldAlias)}`);
        }
      } else if (is(field, Column)) {
        const tableName = field.table[Table.Symbol.Name];
        if (isSingleTable) {
          chunk.push(sql.identifier(this.casing.getColumnCasing(field)));
        } else {
          chunk.push(sql`${sql.identifier(tableName)}.${sql.identifier(this.casing.getColumnCasing(field))}`);
        }
      }
      if (i < columnsLen - 1) {
        chunk.push(sql`, `);
      }
      return chunk;
    });
    return sql.join(chunks);
  }
  buildJoins(joins) {
    if (!joins || joins.length === 0) {
      return void 0;
    }
    const joinsArray = [];
    if (joins) {
      for (const [index2, joinMeta] of joins.entries()) {
        if (index2 === 0) {
          joinsArray.push(sql` `);
        }
        const table = joinMeta.table;
        if (is(table, SQLiteTable)) {
          const tableName = table[SQLiteTable.Symbol.Name];
          const tableSchema = table[SQLiteTable.Symbol.Schema];
          const origTableName = table[SQLiteTable.Symbol.OriginalName];
          const alias = tableName === origTableName ? void 0 : joinMeta.alias;
          joinsArray.push(
            sql`${sql.raw(joinMeta.joinType)} join ${tableSchema ? sql`${sql.identifier(tableSchema)}.` : void 0}${sql.identifier(origTableName)}${alias && sql` ${sql.identifier(alias)}`} on ${joinMeta.on}`
          );
        } else {
          joinsArray.push(
            sql`${sql.raw(joinMeta.joinType)} join ${table} on ${joinMeta.on}`
          );
        }
        if (index2 < joins.length - 1) {
          joinsArray.push(sql` `);
        }
      }
    }
    return sql.join(joinsArray);
  }
  buildLimit(limit) {
    return typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : void 0;
  }
  buildOrderBy(orderBy) {
    const orderByList = [];
    if (orderBy) {
      for (const [index2, orderByValue] of orderBy.entries()) {
        orderByList.push(orderByValue);
        if (index2 < orderBy.length - 1) {
          orderByList.push(sql`, `);
        }
      }
    }
    return orderByList.length > 0 ? sql` order by ${sql.join(orderByList)}` : void 0;
  }
  buildFromTable(table) {
    if (is(table, Table) && table[Table.Symbol.OriginalName] !== table[Table.Symbol.Name]) {
      return sql`${sql.identifier(table[Table.Symbol.OriginalName])} ${sql.identifier(table[Table.Symbol.Name])}`;
    }
    return table;
  }
  buildSelectQuery({
    withList,
    fields,
    fieldsFlat,
    where,
    having,
    table,
    joins,
    orderBy,
    groupBy,
    limit,
    offset,
    distinct,
    setOperators
  }) {
    const fieldsList = fieldsFlat ?? orderSelectedFields(fields);
    for (const f of fieldsList) {
      if (is(f.field, Column) && getTableName(f.field.table) !== (is(table, Subquery) ? table._.alias : is(table, SQLiteViewBase) ? table[ViewBaseConfig].name : is(table, SQL) ? void 0 : getTableName(table)) && !((table2) => joins?.some(
        ({ alias }) => alias === (table2[Table.Symbol.IsAlias] ? getTableName(table2) : table2[Table.Symbol.BaseName])
      ))(f.field.table)) {
        const tableName = getTableName(f.field.table);
        throw new Error(
          `Your "${f.path.join("->")}" field references a column "${tableName}"."${f.field.name}", but the table "${tableName}" is not part of the query! Did you forget to join it?`
        );
      }
    }
    const isSingleTable = !joins || joins.length === 0;
    const withSql = this.buildWithCTE(withList);
    const distinctSql = distinct ? sql` distinct` : void 0;
    const selection = this.buildSelection(fieldsList, { isSingleTable });
    const tableSql = this.buildFromTable(table);
    const joinsSql = this.buildJoins(joins);
    const whereSql = where ? sql` where ${where}` : void 0;
    const havingSql = having ? sql` having ${having}` : void 0;
    const groupByList = [];
    if (groupBy) {
      for (const [index2, groupByValue] of groupBy.entries()) {
        groupByList.push(groupByValue);
        if (index2 < groupBy.length - 1) {
          groupByList.push(sql`, `);
        }
      }
    }
    const groupBySql = groupByList.length > 0 ? sql` group by ${sql.join(groupByList)}` : void 0;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    const offsetSql = offset ? sql` offset ${offset}` : void 0;
    const finalQuery = sql`${withSql}select${distinctSql} ${selection} from ${tableSql}${joinsSql}${whereSql}${groupBySql}${havingSql}${orderBySql}${limitSql}${offsetSql}`;
    if (setOperators.length > 0) {
      return this.buildSetOperations(finalQuery, setOperators);
    }
    return finalQuery;
  }
  buildSetOperations(leftSelect, setOperators) {
    const [setOperator, ...rest] = setOperators;
    if (!setOperator) {
      throw new Error("Cannot pass undefined values to any set operator");
    }
    if (rest.length === 0) {
      return this.buildSetOperationQuery({ leftSelect, setOperator });
    }
    return this.buildSetOperations(
      this.buildSetOperationQuery({ leftSelect, setOperator }),
      rest
    );
  }
  buildSetOperationQuery({
    leftSelect,
    setOperator: { type, isAll, rightSelect, limit, orderBy, offset }
  }) {
    const leftChunk = sql`${leftSelect.getSQL()} `;
    const rightChunk = sql`${rightSelect.getSQL()}`;
    let orderBySql;
    if (orderBy && orderBy.length > 0) {
      const orderByValues = [];
      for (const singleOrderBy of orderBy) {
        if (is(singleOrderBy, SQLiteColumn)) {
          orderByValues.push(sql.identifier(singleOrderBy.name));
        } else if (is(singleOrderBy, SQL)) {
          for (let i = 0; i < singleOrderBy.queryChunks.length; i++) {
            const chunk = singleOrderBy.queryChunks[i];
            if (is(chunk, SQLiteColumn)) {
              singleOrderBy.queryChunks[i] = sql.identifier(this.casing.getColumnCasing(chunk));
            }
          }
          orderByValues.push(sql`${singleOrderBy}`);
        } else {
          orderByValues.push(sql`${singleOrderBy}`);
        }
      }
      orderBySql = sql` order by ${sql.join(orderByValues, sql`, `)}`;
    }
    const limitSql = typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : void 0;
    const operatorChunk = sql.raw(`${type} ${isAll ? "all " : ""}`);
    const offsetSql = offset ? sql` offset ${offset}` : void 0;
    return sql`${leftChunk}${operatorChunk}${rightChunk}${orderBySql}${limitSql}${offsetSql}`;
  }
  buildInsertQuery({ table, values: valuesOrSelect, onConflict, returning, withList, select }) {
    const valuesSqlList = [];
    const columns = table[Table.Symbol.Columns];
    const colEntries = Object.entries(columns).filter(
      ([_, col]) => !col.shouldDisableInsert()
    );
    const insertOrder = colEntries.map(([, column]) => sql.identifier(this.casing.getColumnCasing(column)));
    if (select) {
      const select2 = valuesOrSelect;
      if (is(select2, SQL)) {
        valuesSqlList.push(select2);
      } else {
        valuesSqlList.push(select2.getSQL());
      }
    } else {
      const values = valuesOrSelect;
      valuesSqlList.push(sql.raw("values "));
      for (const [valueIndex, value] of values.entries()) {
        const valueList = [];
        for (const [fieldName, col] of colEntries) {
          const colValue = value[fieldName];
          if (colValue === void 0 || is(colValue, Param) && colValue.value === void 0) {
            let defaultValue;
            if (col.default !== null && col.default !== void 0) {
              defaultValue = is(col.default, SQL) ? col.default : sql.param(col.default, col);
            } else if (col.defaultFn !== void 0) {
              const defaultFnResult = col.defaultFn();
              defaultValue = is(defaultFnResult, SQL) ? defaultFnResult : sql.param(defaultFnResult, col);
            } else if (!col.default && col.onUpdateFn !== void 0) {
              const onUpdateFnResult = col.onUpdateFn();
              defaultValue = is(onUpdateFnResult, SQL) ? onUpdateFnResult : sql.param(onUpdateFnResult, col);
            } else {
              defaultValue = sql`null`;
            }
            valueList.push(defaultValue);
          } else {
            valueList.push(colValue);
          }
        }
        valuesSqlList.push(valueList);
        if (valueIndex < values.length - 1) {
          valuesSqlList.push(sql`, `);
        }
      }
    }
    const withSql = this.buildWithCTE(withList);
    const valuesSql = sql.join(valuesSqlList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : void 0;
    const onConflictSql = onConflict?.length ? sql.join(onConflict) : void 0;
    return sql`${withSql}insert into ${table} ${insertOrder} ${valuesSql}${onConflictSql}${returningSql}`;
  }
  sqlToQuery(sql2, invokeSource) {
    return sql2.toQuery({
      casing: this.casing,
      escapeName: this.escapeName,
      escapeParam: this.escapeParam,
      escapeString: this.escapeString,
      invokeSource
    });
  }
  buildRelationalQuery({
    fullSchema,
    schema,
    tableNamesMap,
    table,
    tableConfig,
    queryConfig: config2,
    tableAlias,
    nestedQueryRelation,
    joinOn
  }) {
    let selection = [];
    let limit, offset, orderBy = [], where;
    const joins = [];
    if (config2 === true) {
      const selectionEntries = Object.entries(tableConfig.columns);
      selection = selectionEntries.map(([key, value]) => ({
        dbKey: value.name,
        tsKey: key,
        field: aliasedTableColumn(value, tableAlias),
        relationTableTsKey: void 0,
        isJson: false,
        selection: []
      }));
    } else {
      const aliasedColumns = Object.fromEntries(
        Object.entries(tableConfig.columns).map(([key, value]) => [key, aliasedTableColumn(value, tableAlias)])
      );
      if (config2.where) {
        const whereSql = typeof config2.where === "function" ? config2.where(aliasedColumns, getOperators()) : config2.where;
        where = whereSql && mapColumnsInSQLToAlias(whereSql, tableAlias);
      }
      const fieldsSelection = [];
      let selectedColumns = [];
      if (config2.columns) {
        let isIncludeMode = false;
        for (const [field, value] of Object.entries(config2.columns)) {
          if (value === void 0) {
            continue;
          }
          if (field in tableConfig.columns) {
            if (!isIncludeMode && value === true) {
              isIncludeMode = true;
            }
            selectedColumns.push(field);
          }
        }
        if (selectedColumns.length > 0) {
          selectedColumns = isIncludeMode ? selectedColumns.filter((c) => config2.columns?.[c] === true) : Object.keys(tableConfig.columns).filter((key) => !selectedColumns.includes(key));
        }
      } else {
        selectedColumns = Object.keys(tableConfig.columns);
      }
      for (const field of selectedColumns) {
        const column = tableConfig.columns[field];
        fieldsSelection.push({ tsKey: field, value: column });
      }
      let selectedRelations = [];
      if (config2.with) {
        selectedRelations = Object.entries(config2.with).filter((entry) => !!entry[1]).map(([tsKey, queryConfig]) => ({ tsKey, queryConfig, relation: tableConfig.relations[tsKey] }));
      }
      let extras;
      if (config2.extras) {
        extras = typeof config2.extras === "function" ? config2.extras(aliasedColumns, { sql }) : config2.extras;
        for (const [tsKey, value] of Object.entries(extras)) {
          fieldsSelection.push({
            tsKey,
            value: mapColumnsInAliasedSQLToAlias(value, tableAlias)
          });
        }
      }
      for (const { tsKey, value } of fieldsSelection) {
        selection.push({
          dbKey: is(value, SQL.Aliased) ? value.fieldAlias : tableConfig.columns[tsKey].name,
          tsKey,
          field: is(value, Column) ? aliasedTableColumn(value, tableAlias) : value,
          relationTableTsKey: void 0,
          isJson: false,
          selection: []
        });
      }
      let orderByOrig = typeof config2.orderBy === "function" ? config2.orderBy(aliasedColumns, getOrderByOperators()) : config2.orderBy ?? [];
      if (!Array.isArray(orderByOrig)) {
        orderByOrig = [orderByOrig];
      }
      orderBy = orderByOrig.map((orderByValue) => {
        if (is(orderByValue, Column)) {
          return aliasedTableColumn(orderByValue, tableAlias);
        }
        return mapColumnsInSQLToAlias(orderByValue, tableAlias);
      });
      limit = config2.limit;
      offset = config2.offset;
      for (const {
        tsKey: selectedRelationTsKey,
        queryConfig: selectedRelationConfigValue,
        relation
      } of selectedRelations) {
        const normalizedRelation = normalizeRelation(schema, tableNamesMap, relation);
        const relationTableName = getTableUniqueName(relation.referencedTable);
        const relationTableTsName = tableNamesMap[relationTableName];
        const relationTableAlias = `${tableAlias}_${selectedRelationTsKey}`;
        const joinOn2 = and(
          ...normalizedRelation.fields.map(
            (field2, i) => eq(
              aliasedTableColumn(normalizedRelation.references[i], relationTableAlias),
              aliasedTableColumn(field2, tableAlias)
            )
          )
        );
        const builtRelation = this.buildRelationalQuery({
          fullSchema,
          schema,
          tableNamesMap,
          table: fullSchema[relationTableTsName],
          tableConfig: schema[relationTableTsName],
          queryConfig: is(relation, One) ? selectedRelationConfigValue === true ? { limit: 1 } : { ...selectedRelationConfigValue, limit: 1 } : selectedRelationConfigValue,
          tableAlias: relationTableAlias,
          joinOn: joinOn2,
          nestedQueryRelation: relation
        });
        const field = sql`(${builtRelation.sql})`.as(selectedRelationTsKey);
        selection.push({
          dbKey: selectedRelationTsKey,
          tsKey: selectedRelationTsKey,
          field,
          relationTableTsKey: relationTableTsName,
          isJson: true,
          selection: builtRelation.selection
        });
      }
    }
    if (selection.length === 0) {
      throw new DrizzleError({
        message: `No fields selected for table "${tableConfig.tsName}" ("${tableAlias}"). You need to have at least one item in "columns", "with" or "extras". If you need to select all columns, omit the "columns" key or set it to undefined.`
      });
    }
    let result;
    where = and(joinOn, where);
    if (nestedQueryRelation) {
      let field = sql`json_array(${sql.join(
        selection.map(
          ({ field: field2 }) => is(field2, SQLiteColumn) ? sql.identifier(this.casing.getColumnCasing(field2)) : is(field2, SQL.Aliased) ? field2.sql : field2
        ),
        sql`, `
      )})`;
      if (is(nestedQueryRelation, Many)) {
        field = sql`coalesce(json_group_array(${field}), json_array())`;
      }
      const nestedSelection = [{
        dbKey: "data",
        tsKey: "data",
        field: field.as("data"),
        isJson: true,
        relationTableTsKey: tableConfig.tsName,
        selection
      }];
      const needsSubquery = limit !== void 0 || offset !== void 0 || orderBy.length > 0;
      if (needsSubquery) {
        result = this.buildSelectQuery({
          table: aliasedTable(table, tableAlias),
          fields: {},
          fieldsFlat: [
            {
              path: [],
              field: sql.raw("*")
            }
          ],
          where,
          limit,
          offset,
          orderBy,
          setOperators: []
        });
        where = void 0;
        limit = void 0;
        offset = void 0;
        orderBy = void 0;
      } else {
        result = aliasedTable(table, tableAlias);
      }
      result = this.buildSelectQuery({
        table: is(result, SQLiteTable) ? result : new Subquery(result, {}, tableAlias),
        fields: {},
        fieldsFlat: nestedSelection.map(({ field: field2 }) => ({
          path: [],
          field: is(field2, Column) ? aliasedTableColumn(field2, tableAlias) : field2
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    } else {
      result = this.buildSelectQuery({
        table: aliasedTable(table, tableAlias),
        fields: {},
        fieldsFlat: selection.map(({ field }) => ({
          path: [],
          field: is(field, Column) ? aliasedTableColumn(field, tableAlias) : field
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    }
    return {
      tableTsKey: tableConfig.tsName,
      sql: result,
      selection
    };
  }
};
var SQLiteSyncDialect = class extends SQLiteDialect {
  static {
    __name(this, "SQLiteSyncDialect");
  }
  static [entityKind] = "SQLiteSyncDialect";
  migrate(migrations, session, config2) {
    const migrationsTable = config2 === void 0 ? "__drizzle_migrations" : typeof config2 === "string" ? "__drizzle_migrations" : config2.migrationsTable ?? "__drizzle_migrations";
    const migrationTableCreate = sql`
			CREATE TABLE IF NOT EXISTS ${sql.identifier(migrationsTable)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
    session.run(migrationTableCreate);
    const dbMigrations = session.values(
      sql`SELECT id, hash, created_at FROM ${sql.identifier(migrationsTable)} ORDER BY created_at DESC LIMIT 1`
    );
    const lastDbMigration = dbMigrations[0] ?? void 0;
    session.run(sql`BEGIN`);
    try {
      for (const migration of migrations) {
        if (!lastDbMigration || Number(lastDbMigration[2]) < migration.folderMillis) {
          for (const stmt of migration.sql) {
            session.run(sql.raw(stmt));
          }
          session.run(
            sql`INSERT INTO ${sql.identifier(migrationsTable)} ("hash", "created_at") VALUES(${migration.hash}, ${migration.folderMillis})`
          );
        }
      }
      session.run(sql`COMMIT`);
    } catch (e) {
      session.run(sql`ROLLBACK`);
      throw e;
    }
  }
};
var SQLiteAsyncDialect = class extends SQLiteDialect {
  static {
    __name(this, "SQLiteAsyncDialect");
  }
  static [entityKind] = "SQLiteAsyncDialect";
  async migrate(migrations, session, config2) {
    const migrationsTable = config2 === void 0 ? "__drizzle_migrations" : typeof config2 === "string" ? "__drizzle_migrations" : config2.migrationsTable ?? "__drizzle_migrations";
    const migrationTableCreate = sql`
			CREATE TABLE IF NOT EXISTS ${sql.identifier(migrationsTable)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
    await session.run(migrationTableCreate);
    const dbMigrations = await session.values(
      sql`SELECT id, hash, created_at FROM ${sql.identifier(migrationsTable)} ORDER BY created_at DESC LIMIT 1`
    );
    const lastDbMigration = dbMigrations[0] ?? void 0;
    await session.transaction(async (tx) => {
      for (const migration of migrations) {
        if (!lastDbMigration || Number(lastDbMigration[2]) < migration.folderMillis) {
          for (const stmt of migration.sql) {
            await tx.run(sql.raw(stmt));
          }
          await tx.run(
            sql`INSERT INTO ${sql.identifier(migrationsTable)} ("hash", "created_at") VALUES(${migration.hash}, ${migration.folderMillis})`
          );
        }
      }
    });
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/select.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/query-builders/query-builder.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var TypedQueryBuilder = class {
  static {
    __name(this, "TypedQueryBuilder");
  }
  static [entityKind] = "TypedQueryBuilder";
  /** @internal */
  getSelectedFields() {
    return this._.selectedFields;
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/select.js
var SQLiteSelectBuilder = class {
  static {
    __name(this, "SQLiteSelectBuilder");
  }
  static [entityKind] = "SQLiteSelectBuilder";
  fields;
  session;
  dialect;
  withList;
  distinct;
  constructor(config2) {
    this.fields = config2.fields;
    this.session = config2.session;
    this.dialect = config2.dialect;
    this.withList = config2.withList;
    this.distinct = config2.distinct;
  }
  from(source) {
    const isPartialSelect = !!this.fields;
    let fields;
    if (this.fields) {
      fields = this.fields;
    } else if (is(source, Subquery)) {
      fields = Object.fromEntries(
        Object.keys(source._.selectedFields).map((key) => [key, source[key]])
      );
    } else if (is(source, SQLiteViewBase)) {
      fields = source[ViewBaseConfig].selectedFields;
    } else if (is(source, SQL)) {
      fields = {};
    } else {
      fields = getTableColumns(source);
    }
    return new SQLiteSelectBase({
      table: source,
      fields,
      isPartialSelect,
      session: this.session,
      dialect: this.dialect,
      withList: this.withList,
      distinct: this.distinct
    });
  }
};
var SQLiteSelectQueryBuilderBase = class extends TypedQueryBuilder {
  static {
    __name(this, "SQLiteSelectQueryBuilderBase");
  }
  static [entityKind] = "SQLiteSelectQueryBuilder";
  _;
  /** @internal */
  config;
  joinsNotNullableMap;
  tableName;
  isPartialSelect;
  session;
  dialect;
  constructor({ table, fields, isPartialSelect, session, dialect, withList, distinct }) {
    super();
    this.config = {
      withList,
      table,
      fields: { ...fields },
      distinct,
      setOperators: []
    };
    this.isPartialSelect = isPartialSelect;
    this.session = session;
    this.dialect = dialect;
    this._ = {
      selectedFields: fields
    };
    this.tableName = getTableLikeName(table);
    this.joinsNotNullableMap = typeof this.tableName === "string" ? { [this.tableName]: true } : {};
  }
  createJoin(joinType) {
    return (table, on2) => {
      const baseTableName = this.tableName;
      const tableName = getTableLikeName(table);
      if (typeof tableName === "string" && this.config.joins?.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (!this.isPartialSelect) {
        if (Object.keys(this.joinsNotNullableMap).length === 1 && typeof baseTableName === "string") {
          this.config.fields = {
            [baseTableName]: this.config.fields
          };
        }
        if (typeof tableName === "string" && !is(table, SQL)) {
          const selection = is(table, Subquery) ? table._.selectedFields : is(table, View) ? table[ViewBaseConfig].selectedFields : table[Table.Symbol.Columns];
          this.config.fields[tableName] = selection;
        }
      }
      if (typeof on2 === "function") {
        on2 = on2(
          new Proxy(
            this.config.fields,
            new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })
          )
        );
      }
      if (!this.config.joins) {
        this.config.joins = [];
      }
      this.config.joins.push({ on: on2, table, joinType, alias: tableName });
      if (typeof tableName === "string") {
        switch (joinType) {
          case "left": {
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
          case "right": {
            this.joinsNotNullableMap = Object.fromEntries(
              Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false])
            );
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "inner": {
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "full": {
            this.joinsNotNullableMap = Object.fromEntries(
              Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false])
            );
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
        }
      }
      return this;
    };
  }
  /**
   * Executes a `left join` operation by adding another table to the current query.
   *
   * Calling this method associates each row of the table with the corresponding row from the joined table, if a match is found. If no matching row exists, it sets all columns of the joined table to null.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#left-join}
   *
   * @param table the table to join.
   * @param on the `on` clause.
   *
   * @example
   *
   * ```ts
   * // Select all users and their pets
   * const usersWithPets: { user: User; pets: Pet | null }[] = await db.select()
   *   .from(users)
   *   .leftJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number; petId: number | null }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .leftJoin(pets, eq(users.id, pets.ownerId))
   * ```
   */
  leftJoin = this.createJoin("left");
  /**
   * Executes a `right join` operation by adding another table to the current query.
   *
   * Calling this method associates each row of the joined table with the corresponding row from the main table, if a match is found. If no matching row exists, it sets all columns of the main table to null.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#right-join}
   *
   * @param table the table to join.
   * @param on the `on` clause.
   *
   * @example
   *
   * ```ts
   * // Select all users and their pets
   * const usersWithPets: { user: User | null; pets: Pet }[] = await db.select()
   *   .from(users)
   *   .rightJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number | null; petId: number }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .rightJoin(pets, eq(users.id, pets.ownerId))
   * ```
   */
  rightJoin = this.createJoin("right");
  /**
   * Executes an `inner join` operation, creating a new table by combining rows from two tables that have matching values.
   *
   * Calling this method retrieves rows that have corresponding entries in both joined tables. Rows without matching entries in either table are excluded, resulting in a table that includes only matching pairs.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#inner-join}
   *
   * @param table the table to join.
   * @param on the `on` clause.
   *
   * @example
   *
   * ```ts
   * // Select all users and their pets
   * const usersWithPets: { user: User; pets: Pet }[] = await db.select()
   *   .from(users)
   *   .innerJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number; petId: number }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .innerJoin(pets, eq(users.id, pets.ownerId))
   * ```
   */
  innerJoin = this.createJoin("inner");
  /**
   * Executes a `full join` operation by combining rows from two tables into a new table.
   *
   * Calling this method retrieves all rows from both main and joined tables, merging rows with matching values and filling in `null` for non-matching columns.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#full-join}
   *
   * @param table the table to join.
   * @param on the `on` clause.
   *
   * @example
   *
   * ```ts
   * // Select all users and their pets
   * const usersWithPets: { user: User | null; pets: Pet | null }[] = await db.select()
   *   .from(users)
   *   .fullJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number | null; petId: number | null }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .fullJoin(pets, eq(users.id, pets.ownerId))
   * ```
   */
  fullJoin = this.createJoin("full");
  createSetOperator(type, isAll) {
    return (rightSelection) => {
      const rightSelect = typeof rightSelection === "function" ? rightSelection(getSQLiteSetOperators()) : rightSelection;
      if (!haveSameKeys(this.getSelectedFields(), rightSelect.getSelectedFields())) {
        throw new Error(
          "Set operator error (union / intersect / except): selected fields are not the same or are in a different order"
        );
      }
      this.config.setOperators.push({ type, isAll, rightSelect });
      return this;
    };
  }
  /**
   * Adds `union` set operator to the query.
   *
   * Calling this method will combine the result sets of the `select` statements and remove any duplicate rows that appear across them.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#union}
   *
   * @example
   *
   * ```ts
   * // Select all unique names from customers and users tables
   * await db.select({ name: users.name })
   *   .from(users)
   *   .union(
   *     db.select({ name: customers.name }).from(customers)
   *   );
   * // or
   * import { union } from 'drizzle-orm/sqlite-core'
   *
   * await union(
   *   db.select({ name: users.name }).from(users),
   *   db.select({ name: customers.name }).from(customers)
   * );
   * ```
   */
  union = this.createSetOperator("union", false);
  /**
   * Adds `union all` set operator to the query.
   *
   * Calling this method will combine the result-set of the `select` statements and keep all duplicate rows that appear across them.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#union-all}
   *
   * @example
   *
   * ```ts
   * // Select all transaction ids from both online and in-store sales
   * await db.select({ transaction: onlineSales.transactionId })
   *   .from(onlineSales)
   *   .unionAll(
   *     db.select({ transaction: inStoreSales.transactionId }).from(inStoreSales)
   *   );
   * // or
   * import { unionAll } from 'drizzle-orm/sqlite-core'
   *
   * await unionAll(
   *   db.select({ transaction: onlineSales.transactionId }).from(onlineSales),
   *   db.select({ transaction: inStoreSales.transactionId }).from(inStoreSales)
   * );
   * ```
   */
  unionAll = this.createSetOperator("union", true);
  /**
   * Adds `intersect` set operator to the query.
   *
   * Calling this method will retain only the rows that are present in both result sets and eliminate duplicates.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#intersect}
   *
   * @example
   *
   * ```ts
   * // Select course names that are offered in both departments A and B
   * await db.select({ courseName: depA.courseName })
   *   .from(depA)
   *   .intersect(
   *     db.select({ courseName: depB.courseName }).from(depB)
   *   );
   * // or
   * import { intersect } from 'drizzle-orm/sqlite-core'
   *
   * await intersect(
   *   db.select({ courseName: depA.courseName }).from(depA),
   *   db.select({ courseName: depB.courseName }).from(depB)
   * );
   * ```
   */
  intersect = this.createSetOperator("intersect", false);
  /**
   * Adds `except` set operator to the query.
   *
   * Calling this method will retrieve all unique rows from the left query, except for the rows that are present in the result set of the right query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#except}
   *
   * @example
   *
   * ```ts
   * // Select all courses offered in department A but not in department B
   * await db.select({ courseName: depA.courseName })
   *   .from(depA)
   *   .except(
   *     db.select({ courseName: depB.courseName }).from(depB)
   *   );
   * // or
   * import { except } from 'drizzle-orm/sqlite-core'
   *
   * await except(
   *   db.select({ courseName: depA.courseName }).from(depA),
   *   db.select({ courseName: depB.courseName }).from(depB)
   * );
   * ```
   */
  except = this.createSetOperator("except", false);
  /** @internal */
  addSetOperators(setOperators) {
    this.config.setOperators.push(...setOperators);
    return this;
  }
  /**
   * Adds a `where` clause to the query.
   *
   * Calling this method will select only those rows that fulfill a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#filtering}
   *
   * @param where the `where` clause.
   *
   * @example
   * You can use conditional operators and `sql function` to filter the rows to be selected.
   *
   * ```ts
   * // Select all cars with green color
   * await db.select().from(cars).where(eq(cars.color, 'green'));
   * // or
   * await db.select().from(cars).where(sql`${cars.color} = 'green'`)
   * ```
   *
   * You can logically combine conditional operators with `and()` and `or()` operators:
   *
   * ```ts
   * // Select all BMW cars with a green color
   * await db.select().from(cars).where(and(eq(cars.color, 'green'), eq(cars.brand, 'BMW')));
   *
   * // Select all cars with the green or blue color
   * await db.select().from(cars).where(or(eq(cars.color, 'green'), eq(cars.color, 'blue')));
   * ```
   */
  where(where) {
    if (typeof where === "function") {
      where = where(
        new Proxy(
          this.config.fields,
          new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })
        )
      );
    }
    this.config.where = where;
    return this;
  }
  /**
   * Adds a `having` clause to the query.
   *
   * Calling this method will select only those rows that fulfill a specified condition. It is typically used with aggregate functions to filter the aggregated data based on a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#aggregations}
   *
   * @param having the `having` clause.
   *
   * @example
   *
   * ```ts
   * // Select all brands with more than one car
   * await db.select({
   * 	brand: cars.brand,
   * 	count: sql<number>`cast(count(${cars.id}) as int)`,
   * })
   *   .from(cars)
   *   .groupBy(cars.brand)
   *   .having(({ count }) => gt(count, 1));
   * ```
   */
  having(having) {
    if (typeof having === "function") {
      having = having(
        new Proxy(
          this.config.fields,
          new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })
        )
      );
    }
    this.config.having = having;
    return this;
  }
  groupBy(...columns) {
    if (typeof columns[0] === "function") {
      const groupBy = columns[0](
        new Proxy(
          this.config.fields,
          new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })
        )
      );
      this.config.groupBy = Array.isArray(groupBy) ? groupBy : [groupBy];
    } else {
      this.config.groupBy = columns;
    }
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](
        new Proxy(
          this.config.fields,
          new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })
        )
      );
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    } else {
      const orderByArray = columns;
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    }
    return this;
  }
  /**
   * Adds a `limit` clause to the query.
   *
   * Calling this method will set the maximum number of rows that will be returned by this query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#limit--offset}
   *
   * @param limit the `limit` clause.
   *
   * @example
   *
   * ```ts
   * // Get the first 10 people from this query.
   * await db.select().from(people).limit(10);
   * ```
   */
  limit(limit) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).limit = limit;
    } else {
      this.config.limit = limit;
    }
    return this;
  }
  /**
   * Adds an `offset` clause to the query.
   *
   * Calling this method will skip a number of rows when returning results from this query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#limit--offset}
   *
   * @param offset the `offset` clause.
   *
   * @example
   *
   * ```ts
   * // Get the 10th-20th people from this query.
   * await db.select().from(people).offset(10).limit(10);
   * ```
   */
  offset(offset) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).offset = offset;
    } else {
      this.config.offset = offset;
    }
    return this;
  }
  /** @internal */
  getSQL() {
    return this.dialect.buildSelectQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  as(alias) {
    return new Proxy(
      new Subquery(this.getSQL(), this.config.fields, alias),
      new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" })
    );
  }
  /** @internal */
  getSelectedFields() {
    return new Proxy(
      this.config.fields,
      new SelectionProxyHandler({ alias: this.tableName, sqlAliasedBehavior: "alias", sqlBehavior: "error" })
    );
  }
  $dynamic() {
    return this;
  }
};
var SQLiteSelectBase = class extends SQLiteSelectQueryBuilderBase {
  static {
    __name(this, "SQLiteSelectBase");
  }
  static [entityKind] = "SQLiteSelect";
  /** @internal */
  _prepare(isOneTimeQuery = true) {
    if (!this.session) {
      throw new Error("Cannot execute a query on a query builder. Please use a database instance instead.");
    }
    const fieldsList = orderSelectedFields(this.config.fields);
    const query = this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](
      this.dialect.sqlToQuery(this.getSQL()),
      fieldsList,
      "all",
      true
    );
    query.joinsNotNullableMap = this.joinsNotNullableMap;
    return query;
  }
  prepare() {
    return this._prepare(false);
  }
  run = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().run(placeholderValues);
  }, "run");
  all = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().all(placeholderValues);
  }, "all");
  get = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().get(placeholderValues);
  }, "get");
  values = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().values(placeholderValues);
  }, "values");
  async execute() {
    return this.all();
  }
};
applyMixins(SQLiteSelectBase, [QueryPromise]);
function createSetOperator(type, isAll) {
  return (leftSelect, rightSelect, ...restSelects) => {
    const setOperators = [rightSelect, ...restSelects].map((select) => ({
      type,
      isAll,
      rightSelect: select
    }));
    for (const setOperator of setOperators) {
      if (!haveSameKeys(leftSelect.getSelectedFields(), setOperator.rightSelect.getSelectedFields())) {
        throw new Error(
          "Set operator error (union / intersect / except): selected fields are not the same or are in a different order"
        );
      }
    }
    return leftSelect.addSetOperators(setOperators);
  };
}
__name(createSetOperator, "createSetOperator");
var getSQLiteSetOperators = /* @__PURE__ */ __name(() => ({
  union,
  unionAll,
  intersect,
  except
}), "getSQLiteSetOperators");
var union = createSetOperator("union", false);
var unionAll = createSetOperator("union", true);
var intersect = createSetOperator("intersect", false);
var except = createSetOperator("except", false);

// node_modules/drizzle-orm/sqlite-core/query-builders/query-builder.js
var QueryBuilder = class {
  static {
    __name(this, "QueryBuilder");
  }
  static [entityKind] = "SQLiteQueryBuilder";
  dialect;
  dialectConfig;
  constructor(dialect) {
    this.dialect = is(dialect, SQLiteDialect) ? dialect : void 0;
    this.dialectConfig = is(dialect, SQLiteDialect) ? void 0 : dialect;
  }
  $with = /* @__PURE__ */ __name((alias, selection) => {
    const queryBuilder = this;
    const as = /* @__PURE__ */ __name((qb) => {
      if (typeof qb === "function") {
        qb = qb(queryBuilder);
      }
      return new Proxy(
        new WithSubquery(
          qb.getSQL(),
          selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}),
          alias,
          true
        ),
        new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" })
      );
    }, "as");
    return { as };
  }, "$with");
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? void 0,
        session: void 0,
        dialect: self.getDialect(),
        withList: queries
      });
    }
    __name(select, "select");
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? void 0,
        session: void 0,
        dialect: self.getDialect(),
        withList: queries,
        distinct: true
      });
    }
    __name(selectDistinct, "selectDistinct");
    return { select, selectDistinct };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? void 0, session: void 0, dialect: this.getDialect() });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? void 0,
      session: void 0,
      dialect: this.getDialect(),
      distinct: true
    });
  }
  // Lazy load dialect to avoid circular dependency
  getDialect() {
    if (!this.dialect) {
      this.dialect = new SQLiteSyncDialect(this.dialectConfig);
    }
    return this.dialect;
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/insert.js
var SQLiteInsertBuilder = class {
  static {
    __name(this, "SQLiteInsertBuilder");
  }
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteInsertBuilder";
  values(values) {
    values = Array.isArray(values) ? values : [values];
    if (values.length === 0) {
      throw new Error("values() must be called with at least one value");
    }
    const mappedValues = values.map((entry) => {
      const result = {};
      const cols = this.table[Table.Symbol.Columns];
      for (const colKey of Object.keys(entry)) {
        const colValue = entry[colKey];
        result[colKey] = is(colValue, SQL) ? colValue : new Param(colValue, cols[colKey]);
      }
      return result;
    });
    return new SQLiteInsertBase(this.table, mappedValues, this.session, this.dialect, this.withList);
  }
  select(selectQuery) {
    const select = typeof selectQuery === "function" ? selectQuery(new QueryBuilder()) : selectQuery;
    if (!is(select, SQL) && !haveSameKeys(this.table[Columns], select._.selectedFields)) {
      throw new Error(
        "Insert select error: selected fields are not the same or are in a different order compared to the table definition"
      );
    }
    return new SQLiteInsertBase(this.table, select, this.session, this.dialect, this.withList, true);
  }
};
var SQLiteInsertBase = class extends QueryPromise {
  static {
    __name(this, "SQLiteInsertBase");
  }
  constructor(table, values, session, dialect, withList, select) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { table, values, withList, select };
  }
  static [entityKind] = "SQLiteInsert";
  /** @internal */
  config;
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  /**
   * Adds an `on conflict do nothing` clause to the query.
   *
   * Calling this method simply avoids inserting a row as its alternative action.
   *
   * See docs: {@link https://orm.drizzle.team/docs/insert#on-conflict-do-nothing}
   *
   * @param config The `target` and `where` clauses.
   *
   * @example
   * ```ts
   * // Insert one row and cancel the insert if there's a conflict
   * await db.insert(cars)
   *   .values({ id: 1, brand: 'BMW' })
   *   .onConflictDoNothing();
   *
   * // Explicitly specify conflict target
   * await db.insert(cars)
   *   .values({ id: 1, brand: 'BMW' })
   *   .onConflictDoNothing({ target: cars.id });
   * ```
   */
  onConflictDoNothing(config2 = {}) {
    if (!this.config.onConflict)
      this.config.onConflict = [];
    if (config2.target === void 0) {
      this.config.onConflict.push(sql` on conflict do nothing`);
    } else {
      const targetSql = Array.isArray(config2.target) ? sql`${config2.target}` : sql`${[config2.target]}`;
      const whereSql = config2.where ? sql` where ${config2.where}` : sql``;
      this.config.onConflict.push(sql` on conflict ${targetSql} do nothing${whereSql}`);
    }
    return this;
  }
  /**
   * Adds an `on conflict do update` clause to the query.
   *
   * Calling this method will update the existing row that conflicts with the row proposed for insertion as its alternative action.
   *
   * See docs: {@link https://orm.drizzle.team/docs/insert#upserts-and-conflicts}
   *
   * @param config The `target`, `set` and `where` clauses.
   *
   * @example
   * ```ts
   * // Update the row if there's a conflict
   * await db.insert(cars)
   *   .values({ id: 1, brand: 'BMW' })
   *   .onConflictDoUpdate({
   *     target: cars.id,
   *     set: { brand: 'Porsche' }
   *   });
   *
   * // Upsert with 'where' clause
   * await db.insert(cars)
   *   .values({ id: 1, brand: 'BMW' })
   *   .onConflictDoUpdate({
   *     target: cars.id,
   *     set: { brand: 'newBMW' },
   *     where: sql`${cars.createdAt} > '2023-01-01'::date`,
   *   });
   * ```
   */
  onConflictDoUpdate(config2) {
    if (config2.where && (config2.targetWhere || config2.setWhere)) {
      throw new Error(
        'You cannot use both "where" and "targetWhere"/"setWhere" at the same time - "where" is deprecated, use "targetWhere" or "setWhere" instead.'
      );
    }
    if (!this.config.onConflict)
      this.config.onConflict = [];
    const whereSql = config2.where ? sql` where ${config2.where}` : void 0;
    const targetWhereSql = config2.targetWhere ? sql` where ${config2.targetWhere}` : void 0;
    const setWhereSql = config2.setWhere ? sql` where ${config2.setWhere}` : void 0;
    const targetSql = Array.isArray(config2.target) ? sql`${config2.target}` : sql`${[config2.target]}`;
    const setSql = this.dialect.buildUpdateSet(this.config.table, mapUpdateSet(this.config.table, config2.set));
    this.config.onConflict.push(
      sql` on conflict ${targetSql}${targetWhereSql} do update set ${setSql}${whereSql}${setWhereSql}`
    );
    return this;
  }
  /** @internal */
  getSQL() {
    return this.dialect.buildInsertQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  /** @internal */
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](
      this.dialect.sqlToQuery(this.getSQL()),
      this.config.returning,
      this.config.returning ? "all" : "run",
      true
    );
  }
  prepare() {
    return this._prepare(false);
  }
  run = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().run(placeholderValues);
  }, "run");
  all = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().all(placeholderValues);
  }, "all");
  get = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().get(placeholderValues);
  }, "get");
  values = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().values(placeholderValues);
  }, "values");
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/update.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteUpdateBuilder = class {
  static {
    __name(this, "SQLiteUpdateBuilder");
  }
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteUpdateBuilder";
  set(values) {
    return new SQLiteUpdateBase(
      this.table,
      mapUpdateSet(this.table, values),
      this.session,
      this.dialect,
      this.withList
    );
  }
};
var SQLiteUpdateBase = class extends QueryPromise {
  static {
    __name(this, "SQLiteUpdateBase");
  }
  constructor(table, set, session, dialect, withList) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { set, table, withList, joins: [] };
  }
  static [entityKind] = "SQLiteUpdate";
  /** @internal */
  config;
  from(source) {
    this.config.from = source;
    return this;
  }
  createJoin(joinType) {
    return (table, on2) => {
      const tableName = getTableLikeName(table);
      if (typeof tableName === "string" && this.config.joins.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (typeof on2 === "function") {
        const from = this.config.from ? is(table, SQLiteTable) ? table[Table.Symbol.Columns] : is(table, Subquery) ? table._.selectedFields : is(table, SQLiteViewBase) ? table[ViewBaseConfig].selectedFields : void 0 : void 0;
        on2 = on2(
          new Proxy(
            this.config.table[Table.Symbol.Columns],
            new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })
          ),
          from && new Proxy(
            from,
            new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })
          )
        );
      }
      this.config.joins.push({ on: on2, table, joinType, alias: tableName });
      return this;
    };
  }
  leftJoin = this.createJoin("left");
  rightJoin = this.createJoin("right");
  innerJoin = this.createJoin("inner");
  fullJoin = this.createJoin("full");
  /**
   * Adds a 'where' clause to the query.
   *
   * Calling this method will update only those rows that fulfill a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/update}
   *
   * @param where the 'where' clause.
   *
   * @example
   * You can use conditional operators and `sql function` to filter the rows to be updated.
   *
   * ```ts
   * // Update all cars with green color
   * db.update(cars).set({ color: 'red' })
   *   .where(eq(cars.color, 'green'));
   * // or
   * db.update(cars).set({ color: 'red' })
   *   .where(sql`${cars.color} = 'green'`)
   * ```
   *
   * You can logically combine conditional operators with `and()` and `or()` operators:
   *
   * ```ts
   * // Update all BMW cars with a green color
   * db.update(cars).set({ color: 'red' })
   *   .where(and(eq(cars.color, 'green'), eq(cars.brand, 'BMW')));
   *
   * // Update all cars with the green or blue color
   * db.update(cars).set({ color: 'red' })
   *   .where(or(eq(cars.color, 'green'), eq(cars.color, 'blue')));
   * ```
   */
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](
        new Proxy(
          this.config.table[Table.Symbol.Columns],
          new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })
        )
      );
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  /** @internal */
  getSQL() {
    return this.dialect.buildUpdateQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  /** @internal */
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](
      this.dialect.sqlToQuery(this.getSQL()),
      this.config.returning,
      this.config.returning ? "all" : "run",
      true
    );
  }
  prepare() {
    return this._prepare(false);
  }
  run = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().run(placeholderValues);
  }, "run");
  all = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().all(placeholderValues);
  }, "all");
  get = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().get(placeholderValues);
  }, "get");
  values = /* @__PURE__ */ __name((placeholderValues) => {
    return this._prepare().values(placeholderValues);
  }, "values");
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/count.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteCountBuilder = class _SQLiteCountBuilder extends SQL {
  static {
    __name(this, "SQLiteCountBuilder");
  }
  constructor(params) {
    super(_SQLiteCountBuilder.buildEmbeddedCount(params.source, params.filters).queryChunks);
    this.params = params;
    this.session = params.session;
    this.sql = _SQLiteCountBuilder.buildCount(
      params.source,
      params.filters
    );
  }
  sql;
  static [entityKind] = "SQLiteCountBuilderAsync";
  [Symbol.toStringTag] = "SQLiteCountBuilderAsync";
  session;
  static buildEmbeddedCount(source, filters) {
    return sql`(select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters})`;
  }
  static buildCount(source, filters) {
    return sql`select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters}`;
  }
  then(onfulfilled, onrejected) {
    return Promise.resolve(this.session.count(this.sql)).then(
      onfulfilled,
      onrejected
    );
  }
  catch(onRejected) {
    return this.then(void 0, onRejected);
  }
  finally(onFinally) {
    return this.then(
      (value) => {
        onFinally?.();
        return value;
      },
      (reason) => {
        onFinally?.();
        throw reason;
      }
    );
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/query.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var RelationalQueryBuilder = class {
  static {
    __name(this, "RelationalQueryBuilder");
  }
  constructor(mode, fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session) {
    this.mode = mode;
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
  }
  static [entityKind] = "SQLiteAsyncRelationalQueryBuilder";
  findMany(config2) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(
      this.fullSchema,
      this.schema,
      this.tableNamesMap,
      this.table,
      this.tableConfig,
      this.dialect,
      this.session,
      config2 ? config2 : {},
      "many"
    ) : new SQLiteRelationalQuery(
      this.fullSchema,
      this.schema,
      this.tableNamesMap,
      this.table,
      this.tableConfig,
      this.dialect,
      this.session,
      config2 ? config2 : {},
      "many"
    );
  }
  findFirst(config2) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(
      this.fullSchema,
      this.schema,
      this.tableNamesMap,
      this.table,
      this.tableConfig,
      this.dialect,
      this.session,
      config2 ? { ...config2, limit: 1 } : { limit: 1 },
      "first"
    ) : new SQLiteRelationalQuery(
      this.fullSchema,
      this.schema,
      this.tableNamesMap,
      this.table,
      this.tableConfig,
      this.dialect,
      this.session,
      config2 ? { ...config2, limit: 1 } : { limit: 1 },
      "first"
    );
  }
};
var SQLiteRelationalQuery = class extends QueryPromise {
  static {
    __name(this, "SQLiteRelationalQuery");
  }
  constructor(fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session, config2, mode) {
    super();
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
    this.config = config2;
    this.mode = mode;
  }
  static [entityKind] = "SQLiteAsyncRelationalQuery";
  /** @internal */
  mode;
  /** @internal */
  getSQL() {
    return this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    }).sql;
  }
  /** @internal */
  _prepare(isOneTimeQuery = false) {
    const { query, builtQuery } = this._toSQL();
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](
      builtQuery,
      void 0,
      this.mode === "first" ? "get" : "all",
      true,
      (rawRows, mapColumnValue) => {
        const rows = rawRows.map(
          (row) => mapRelationalRow(this.schema, this.tableConfig, row, query.selection, mapColumnValue)
        );
        if (this.mode === "first") {
          return rows[0];
        }
        return rows;
      }
    );
  }
  prepare() {
    return this._prepare(false);
  }
  _toSQL() {
    const query = this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    });
    const builtQuery = this.dialect.sqlToQuery(query.sql);
    return { query, builtQuery };
  }
  toSQL() {
    return this._toSQL().builtQuery;
  }
  /** @internal */
  executeRaw() {
    if (this.mode === "first") {
      return this._prepare(false).get();
    }
    return this._prepare(false).all();
  }
  async execute() {
    return this.executeRaw();
  }
};
var SQLiteSyncRelationalQuery = class extends SQLiteRelationalQuery {
  static {
    __name(this, "SQLiteSyncRelationalQuery");
  }
  static [entityKind] = "SQLiteSyncRelationalQuery";
  sync() {
    return this.executeRaw();
  }
};

// node_modules/drizzle-orm/sqlite-core/query-builders/raw.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteRaw = class extends QueryPromise {
  static {
    __name(this, "SQLiteRaw");
  }
  constructor(execute, getSQL, action, dialect, mapBatchResult) {
    super();
    this.execute = execute;
    this.getSQL = getSQL;
    this.dialect = dialect;
    this.mapBatchResult = mapBatchResult;
    this.config = { action };
  }
  static [entityKind] = "SQLiteRaw";
  /** @internal */
  config;
  getQuery() {
    return { ...this.dialect.sqlToQuery(this.getSQL()), method: this.config.action };
  }
  mapResult(result, isFromBatch) {
    return isFromBatch ? this.mapBatchResult(result) : result;
  }
  _prepare() {
    return this;
  }
  /** @internal */
  isResponseInArrayMode() {
    return false;
  }
};

// node_modules/drizzle-orm/sqlite-core/db.js
var BaseSQLiteDatabase = class {
  static {
    __name(this, "BaseSQLiteDatabase");
  }
  constructor(resultKind, dialect, session, schema) {
    this.resultKind = resultKind;
    this.dialect = dialect;
    this.session = session;
    this._ = schema ? {
      schema: schema.schema,
      fullSchema: schema.fullSchema,
      tableNamesMap: schema.tableNamesMap
    } : {
      schema: void 0,
      fullSchema: {},
      tableNamesMap: {}
    };
    this.query = {};
    const query = this.query;
    if (this._.schema) {
      for (const [tableName, columns] of Object.entries(this._.schema)) {
        query[tableName] = new RelationalQueryBuilder(
          resultKind,
          schema.fullSchema,
          this._.schema,
          this._.tableNamesMap,
          schema.fullSchema[tableName],
          columns,
          dialect,
          session
        );
      }
    }
  }
  static [entityKind] = "BaseSQLiteDatabase";
  query;
  /**
   * Creates a subquery that defines a temporary named result set as a CTE.
   *
   * It is useful for breaking down complex queries into simpler parts and for reusing the result set in subsequent parts of the query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#with-clause}
   *
   * @param alias The alias for the subquery.
   *
   * Failure to provide an alias will result in a DrizzleTypeError, preventing the subquery from being referenced in other queries.
   *
   * @example
   *
   * ```ts
   * // Create a subquery with alias 'sq' and use it in the select query
   * const sq = db.$with('sq').as(db.select().from(users).where(eq(users.id, 42)));
   *
   * const result = await db.with(sq).select().from(sq);
   * ```
   *
   * To select arbitrary SQL values as fields in a CTE and reference them in other CTEs or in the main query, you need to add aliases to them:
   *
   * ```ts
   * // Select an arbitrary SQL value as a field in a CTE and reference it in the main query
   * const sq = db.$with('sq').as(db.select({
   *   name: sql<string>`upper(${users.name})`.as('name'),
   * })
   * .from(users));
   *
   * const result = await db.with(sq).select({ name: sq.name }).from(sq);
   * ```
   */
  $with = /* @__PURE__ */ __name((alias, selection) => {
    const self = this;
    const as = /* @__PURE__ */ __name((qb) => {
      if (typeof qb === "function") {
        qb = qb(new QueryBuilder(self.dialect));
      }
      return new Proxy(
        new WithSubquery(
          qb.getSQL(),
          selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}),
          alias,
          true
        ),
        new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" })
      );
    }, "as");
    return { as };
  }, "$with");
  $count(source, filters) {
    return new SQLiteCountBuilder({ source, filters, session: this.session });
  }
  /**
   * Incorporates a previously defined CTE (using `$with`) into the main query.
   *
   * This method allows the main query to reference a temporary named result set.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#with-clause}
   *
   * @param queries The CTEs to incorporate into the main query.
   *
   * @example
   *
   * ```ts
   * // Define a subquery 'sq' as a CTE using $with
   * const sq = db.$with('sq').as(db.select().from(users).where(eq(users.id, 42)));
   *
   * // Incorporate the CTE 'sq' into the main query and select from it
   * const result = await db.with(sq).select().from(sq);
   * ```
   */
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? void 0,
        session: self.session,
        dialect: self.dialect,
        withList: queries
      });
    }
    __name(select, "select");
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? void 0,
        session: self.session,
        dialect: self.dialect,
        withList: queries,
        distinct: true
      });
    }
    __name(selectDistinct, "selectDistinct");
    function update(table) {
      return new SQLiteUpdateBuilder(table, self.session, self.dialect, queries);
    }
    __name(update, "update");
    function insert(into) {
      return new SQLiteInsertBuilder(into, self.session, self.dialect, queries);
    }
    __name(insert, "insert");
    function delete_(from) {
      return new SQLiteDeleteBase(from, self.session, self.dialect, queries);
    }
    __name(delete_, "delete_");
    return { select, selectDistinct, update, insert, delete: delete_ };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? void 0, session: this.session, dialect: this.dialect });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? void 0,
      session: this.session,
      dialect: this.dialect,
      distinct: true
    });
  }
  /**
   * Creates an update query.
   *
   * Calling this method without `.where()` clause will update all rows in a table. The `.where()` clause specifies which rows should be updated.
   *
   * Use `.set()` method to specify which values to update.
   *
   * See docs: {@link https://orm.drizzle.team/docs/update}
   *
   * @param table The table to update.
   *
   * @example
   *
   * ```ts
   * // Update all rows in the 'cars' table
   * await db.update(cars).set({ color: 'red' });
   *
   * // Update rows with filters and conditions
   * await db.update(cars).set({ color: 'red' }).where(eq(cars.brand, 'BMW'));
   *
   * // Update with returning clause
   * const updatedCar: Car[] = await db.update(cars)
   *   .set({ color: 'red' })
   *   .where(eq(cars.id, 1))
   *   .returning();
   * ```
   */
  update(table) {
    return new SQLiteUpdateBuilder(table, this.session, this.dialect);
  }
  /**
   * Creates an insert query.
   *
   * Calling this method will create new rows in a table. Use `.values()` method to specify which values to insert.
   *
   * See docs: {@link https://orm.drizzle.team/docs/insert}
   *
   * @param table The table to insert into.
   *
   * @example
   *
   * ```ts
   * // Insert one row
   * await db.insert(cars).values({ brand: 'BMW' });
   *
   * // Insert multiple rows
   * await db.insert(cars).values([{ brand: 'BMW' }, { brand: 'Porsche' }]);
   *
   * // Insert with returning clause
   * const insertedCar: Car[] = await db.insert(cars)
   *   .values({ brand: 'BMW' })
   *   .returning();
   * ```
   */
  insert(into) {
    return new SQLiteInsertBuilder(into, this.session, this.dialect);
  }
  /**
   * Creates a delete query.
   *
   * Calling this method without `.where()` clause will delete all rows in a table. The `.where()` clause specifies which rows should be deleted.
   *
   * See docs: {@link https://orm.drizzle.team/docs/delete}
   *
   * @param table The table to delete from.
   *
   * @example
   *
   * ```ts
   * // Delete all rows in the 'cars' table
   * await db.delete(cars);
   *
   * // Delete rows with filters and conditions
   * await db.delete(cars).where(eq(cars.color, 'green'));
   *
   * // Delete with returning clause
   * const deletedCar: Car[] = await db.delete(cars)
   *   .where(eq(cars.id, 1))
   *   .returning();
   * ```
   */
  delete(from) {
    return new SQLiteDeleteBase(from, this.session, this.dialect);
  }
  run(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(
        async () => this.session.run(sequel),
        () => sequel,
        "run",
        this.dialect,
        this.session.extractRawRunValueFromBatchResult.bind(this.session)
      );
    }
    return this.session.run(sequel);
  }
  all(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(
        async () => this.session.all(sequel),
        () => sequel,
        "all",
        this.dialect,
        this.session.extractRawAllValueFromBatchResult.bind(this.session)
      );
    }
    return this.session.all(sequel);
  }
  get(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(
        async () => this.session.get(sequel),
        () => sequel,
        "get",
        this.dialect,
        this.session.extractRawGetValueFromBatchResult.bind(this.session)
      );
    }
    return this.session.get(sequel);
  }
  values(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(
        async () => this.session.values(sequel),
        () => sequel,
        "values",
        this.dialect,
        this.session.extractRawValuesValueFromBatchResult.bind(this.session)
      );
    }
    return this.session.values(sequel);
  }
  transaction(transaction, config2) {
    return this.session.transaction(transaction, config2);
  }
};

// node_modules/drizzle-orm/sqlite-core/indexes.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var IndexBuilderOn = class {
  static {
    __name(this, "IndexBuilderOn");
  }
  constructor(name, unique) {
    this.name = name;
    this.unique = unique;
  }
  static [entityKind] = "SQLiteIndexBuilderOn";
  on(...columns) {
    return new IndexBuilder(this.name, columns, this.unique);
  }
};
var IndexBuilder = class {
  static {
    __name(this, "IndexBuilder");
  }
  static [entityKind] = "SQLiteIndexBuilder";
  /** @internal */
  config;
  constructor(name, columns, unique) {
    this.config = {
      name,
      columns,
      unique,
      where: void 0
    };
  }
  /**
   * Condition for partial index.
   */
  where(condition) {
    this.config.where = condition;
    return this;
  }
  /** @internal */
  build(table) {
    return new Index(this.config, table);
  }
};
var Index = class {
  static {
    __name(this, "Index");
  }
  static [entityKind] = "SQLiteIndex";
  config;
  constructor(config2, table) {
    this.config = { ...config2, table };
  }
};
function index(name) {
  return new IndexBuilderOn(name, false);
}
__name(index, "index");
function uniqueIndex(name) {
  return new IndexBuilderOn(name, true);
}
__name(uniqueIndex, "uniqueIndex");

// node_modules/drizzle-orm/sqlite-core/primary-keys.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function primaryKey(...config2) {
  if (config2[0].columns) {
    return new PrimaryKeyBuilder2(config2[0].columns, config2[0].name);
  }
  return new PrimaryKeyBuilder2(config2);
}
__name(primaryKey, "primaryKey");
var PrimaryKeyBuilder2 = class {
  static {
    __name(this, "PrimaryKeyBuilder");
  }
  static [entityKind] = "SQLitePrimaryKeyBuilder";
  /** @internal */
  columns;
  /** @internal */
  name;
  constructor(columns, name) {
    this.columns = columns;
    this.name = name;
  }
  /** @internal */
  build(table) {
    return new PrimaryKey2(table, this.columns, this.name);
  }
};
var PrimaryKey2 = class {
  static {
    __name(this, "PrimaryKey");
  }
  constructor(table, columns, name) {
    this.table = table;
    this.columns = columns;
    this.name = name;
  }
  static [entityKind] = "SQLitePrimaryKey";
  columns;
  name;
  getName() {
    return this.name ?? `${this.table[SQLiteTable.Symbol.Name]}_${this.columns.map((column) => column.name).join("_")}_pk`;
  }
};

// node_modules/drizzle-orm/sqlite-core/session.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var ExecuteResultSync = class extends QueryPromise {
  static {
    __name(this, "ExecuteResultSync");
  }
  constructor(resultCb) {
    super();
    this.resultCb = resultCb;
  }
  static [entityKind] = "ExecuteResultSync";
  async execute() {
    return this.resultCb();
  }
  sync() {
    return this.resultCb();
  }
};
var SQLitePreparedQuery = class {
  static {
    __name(this, "SQLitePreparedQuery");
  }
  constructor(mode, executeMethod, query) {
    this.mode = mode;
    this.executeMethod = executeMethod;
    this.query = query;
  }
  static [entityKind] = "PreparedQuery";
  /** @internal */
  joinsNotNullableMap;
  getQuery() {
    return this.query;
  }
  mapRunResult(result, _isFromBatch) {
    return result;
  }
  mapAllResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  mapGetResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  execute(placeholderValues) {
    if (this.mode === "async") {
      return this[this.executeMethod](placeholderValues);
    }
    return new ExecuteResultSync(() => this[this.executeMethod](placeholderValues));
  }
  mapResult(response, isFromBatch) {
    switch (this.executeMethod) {
      case "run": {
        return this.mapRunResult(response, isFromBatch);
      }
      case "all": {
        return this.mapAllResult(response, isFromBatch);
      }
      case "get": {
        return this.mapGetResult(response, isFromBatch);
      }
    }
  }
};
var SQLiteSession = class {
  static {
    __name(this, "SQLiteSession");
  }
  constructor(dialect) {
    this.dialect = dialect;
  }
  static [entityKind] = "SQLiteSession";
  prepareOneTimeQuery(query, fields, executeMethod, isResponseInArrayMode) {
    return this.prepareQuery(query, fields, executeMethod, isResponseInArrayMode);
  }
  run(query) {
    const staticQuery = this.dialect.sqlToQuery(query);
    try {
      return this.prepareOneTimeQuery(staticQuery, void 0, "run", false).run();
    } catch (err) {
      throw new DrizzleError({ cause: err, message: `Failed to run the query '${staticQuery.sql}'` });
    }
  }
  /** @internal */
  extractRawRunValueFromBatchResult(result) {
    return result;
  }
  all(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), void 0, "run", false).all();
  }
  /** @internal */
  extractRawAllValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  get(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), void 0, "run", false).get();
  }
  /** @internal */
  extractRawGetValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  values(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), void 0, "run", false).values();
  }
  async count(sql2) {
    const result = await this.values(sql2);
    return result[0][0];
  }
  /** @internal */
  extractRawValuesValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
};
var SQLiteTransaction = class extends BaseSQLiteDatabase {
  static {
    __name(this, "SQLiteTransaction");
  }
  constructor(resultType, dialect, session, schema, nestedIndex = 0) {
    super(resultType, dialect, session, schema);
    this.schema = schema;
    this.nestedIndex = nestedIndex;
  }
  static [entityKind] = "SQLiteTransaction";
  rollback() {
    throw new TransactionRollbackError();
  }
};

// node_modules/drizzle-orm/logger.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var ConsoleLogWriter = class {
  static {
    __name(this, "ConsoleLogWriter");
  }
  static [entityKind] = "ConsoleLogWriter";
  write(message) {
    console.log(message);
  }
};
var DefaultLogger = class {
  static {
    __name(this, "DefaultLogger");
  }
  static [entityKind] = "DefaultLogger";
  writer;
  constructor(config2) {
    this.writer = config2?.writer ?? new ConsoleLogWriter();
  }
  logQuery(query, params) {
    const stringifiedParams = params.map((p) => {
      try {
        return JSON.stringify(p);
      } catch {
        return String(p);
      }
    });
    const paramsStr = stringifiedParams.length ? ` -- params: [${stringifiedParams.join(", ")}]` : "";
    this.writer.write(`Query: ${query}${paramsStr}`);
  }
};
var NoopLogger = class {
  static {
    __name(this, "NoopLogger");
  }
  static [entityKind] = "NoopLogger";
  logQuery() {
  }
};

// src/db/schema.ts
var tenants = sqliteTable("tenants", {
  id: text("id").primaryKey(),
  nombre: text("nombre").notNull(),
  dominio: text("dominio"),
  email_admin: text("email_admin").notNull(),
  realtimekit_app_id: text("realtimekit_app_id"),
  realtimekit_app_secret_enc: text("realtimekit_app_secret_enc"),
  plan: text("plan").default("basic"),
  videollamada_modo: text("videollamada_modo").default("meeting"),
  activo: integer("activo").default(1),
  created_at: text("created_at").default(sql`(datetime('now'))`)
});
var usuarios = sqliteTable("usuarios", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull().references(() => tenants.id),
  nombre: text("nombre").notNull(),
  correo: text("correo").notNull(),
  telefono: text("telefono"),
  password_hash: text("password_hash").notNull(),
  rol: text("rol", { enum: ["platform_admin", "staff", "admin", "moderador", "asistente", "auditor"] }).default("asistente"),
  coeficiente: real("coeficiente").default(1),
  empresa: text("empresa"),
  clave_acceso: text("clave_acceso"),
  activo: integer("activo").default(1),
  primer_login: integer("primer_login").default(0),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  uniqueIndex("idx_usuario_correo_tenant").on(table.tenant_id, table.correo),
  index("idx_usuarios_tenant").on(table.tenant_id),
  // Login y magic-login buscan solo por correo (sin tenant_id)
  index("idx_usuarios_correo").on(table.correo)
]);
var inmuebles = sqliteTable("inmuebles", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  usuario_id: text("usuario_id").notNull().references(() => usuarios.id),
  inmueble: text("inmueble").notNull(),
  coeficiente: real("coeficiente").notNull().default(0),
  orden: integer("orden").default(0),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  index("idx_inmuebles_usuario").on(table.tenant_id, table.usuario_id)
]);
var importaciones = sqliteTable("importaciones", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id"),
  archivo_nombre: text("archivo_nombre").notNull(),
  total_filas: integer("total_filas").default(0),
  insertados: integer("insertados").default(0),
  actualizados: integer("actualizados").default(0),
  omitidos: integer("omitidos").default(0),
  errores: integer("errores").default(0),
  errores_detalle: text("errores_detalle"),
  // JSON array
  usuario_id: text("usuario_id").notNull(),
  created_at: text("created_at").default(sql`(datetime('now'))`)
});
var asambleas = sqliteTable("asambleas", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull().references(() => tenants.id),
  nombre: text("nombre").notNull(),
  descripcion: text("descripcion"),
  estado: text("estado", { enum: ["borrador", "activa", "cerrada"] }).default("borrador"),
  usa_coeficientes: integer("usa_coeficientes").default(0),
  quorum_minimo_porcentaje: real("quorum_minimo_porcentaje").default(0),
  // Modalidad de video por asamblea ('meeting' | 'webinar'); NULL = heredar del tenant
  videollamada_modo: text("videollamada_modo"),
  realtimekit_meeting_id: text("realtimekit_meeting_id"),
  realtimekit_meeting_url: text("realtimekit_meeting_url"),
  fecha_programada: text("fecha_programada"),
  activada_at: text("activada_at"),
  cerrada_at: text("cerrada_at"),
  recordatorio_1dia: integer("recordatorio_1dia").default(0),
  recordatorio_1hora: integer("recordatorio_1hora").default(0),
  invitacion_asunto: text("invitacion_asunto"),
  invitacion_html: text("invitacion_html"),
  invitacion_config: text("invitacion_config"),
  metricas_sesion: text("metricas_sesion"),
  // JSON snapshot de costos/performance al cerrar
  created_at: text("created_at").default(sql`(datetime('now'))`)
});
var poderes = sqliteTable("poderes", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull(),
  representante_id: text("representante_id").notNull().references(() => usuarios.id),
  representado_id: text("representado_id").notNull().references(() => usuarios.id),
  revocado_at: text("revocado_at"),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  uniqueIndex("idx_poder_unico").on(table.asamblea_id, table.representado_id),
  // Agregado de poderes del votante en POST /responder y quórum
  index("idx_poderes_representante").on(table.asamblea_id, table.representante_id, table.tenant_id)
]);
var votaciones = sqliteTable("votaciones", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull().references(() => asambleas.id),
  titulo: text("titulo").notNull(),
  descripcion: text("descripcion"),
  estado: text("estado", { enum: ["borrador", "activa", "cerrada"] }).default("borrador"),
  visibilidad_resultados: text("visibilidad_resultados", { enum: ["publico", "privado"] }).default("privado"),
  mostrar_quien_voto: integer("mostrar_quien_voto").default(0),
  mostrar_respuesta_individual: integer("mostrar_respuesta_individual").default(0),
  mostrar_en_pagina_votaciones: integer("mostrar_en_pagina_votaciones").default(0),
  mostrar_tabla_datos: integer("mostrar_tabla_datos").default(0),
  mostrar_no_votaron: integer("mostrar_no_votaron").default(0),
  mostrar_han_votado: integer("mostrar_han_votado").default(0),
  mostrar_respuesta_usuario: integer("mostrar_respuesta_usuario").default(0),
  resultados_publicados: integer("resultados_publicados").default(0),
  resultados_visibles_sala: integer("resultados_visibles_sala").default(0),
  resultados_snapshot: text("resultados_snapshot"),
  quorum_cierre: text("quorum_cierre"),
  orden: integer("orden").default(0),
  activada_at: text("activada_at"),
  cerrada_at: text("cerrada_at"),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  index("idx_votaciones_asamblea").on(table.tenant_id, table.asamblea_id)
]);
var preguntas = sqliteTable("preguntas", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  votacion_id: text("votacion_id").notNull().references(() => votaciones.id),
  texto: text("texto").notNull(),
  tipo: text("tipo", { enum: ["SINGLE_CHOICE", "MULTI_CHOICE"] }).notNull(),
  min_respuestas: integer("min_respuestas").default(1),
  max_respuestas: integer("max_respuestas").default(1),
  tiempo_segundos: integer("tiempo_segundos").default(60),
  orden: integer("orden").default(0)
}, (table) => [
  index("idx_preguntas_votacion").on(table.votacion_id)
]);
var opciones = sqliteTable("opciones", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  pregunta_id: text("pregunta_id").notNull().references(() => preguntas.id),
  texto: text("texto").notNull(),
  orden: integer("orden").default(0)
}, (table) => [
  index("idx_opciones_pregunta").on(table.pregunta_id)
]);
var respuestas = sqliteTable("respuestas", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  pregunta_id: text("pregunta_id").notNull().references(() => preguntas.id),
  usuario_id: text("usuario_id").notNull().references(() => usuarios.id),
  opcion_id: text("opcion_id").notNull().references(() => opciones.id),
  coeficiente_aplicado: real("coeficiente_aplicado").notNull(),
  ip_address: text("ip_address"),
  user_agent: text("user_agent"),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  uniqueIndex("idx_respuesta_unica").on(table.pregunta_id, table.usuario_id, table.opcion_id),
  index("idx_respuestas_pregunta").on(table.tenant_id, table.pregunta_id),
  index("idx_respuestas_usuario").on(table.tenant_id, table.usuario_id)
]);
var votosPregunta = sqliteTable("votos_pregunta", {
  pregunta_id: text("pregunta_id").notNull().references(() => preguntas.id, { onDelete: "cascade" }),
  usuario_id: text("usuario_id").notNull().references(() => usuarios.id),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  // PK compuesta: un voto por usuario y pregunta (cierra la carrera entre
  // requests simultáneos con opciones disjuntas, que el UNIQUE por opción no cubre)
  primaryKey({ columns: [table.pregunta_id, table.usuario_id] })
]);
var sesiones_asamblea = sqliteTable("sesiones_asamblea", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull(),
  usuario_id: text("usuario_id").notNull(),
  conectado_at: text("conectado_at").default(sql`(datetime('now'))`),
  desconectado_at: text("desconectado_at"),
  last_seen_at: text("last_seen_at").default(sql`(datetime('now'))`),
  realtimekit_participant_id: text("realtimekit_participant_id")
}, (table) => [
  index("idx_sesiones_asamblea").on(table.tenant_id, table.asamblea_id),
  index("idx_sesiones_asamblea_usuario").on(table.asamblea_id, table.usuario_id),
  // Una sola sesión activa por usuario y asamblea (dedupe idempotente)
  uniqueIndex("idx_sesion_activa_unica").on(table.asamblea_id, table.usuario_id).where(sql`${table.desconectado_at} IS NULL`)
]);
var sorteos = sqliteTable("sorteos", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull(),
  descripcion: text("descripcion"),
  participantes: text("participantes").notNull(),
  // JSON array
  ganadores: text("ganadores").notNull(),
  // JSON array
  created_at: text("created_at").default(sql`(datetime('now'))`)
});
var audit_log = sqliteTable("audit_log", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id"),
  usuario_id: text("usuario_id"),
  accion: text("accion").notNull(),
  detalle: text("detalle"),
  // JSON
  ip_address: text("ip_address"),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  index("idx_audit_tenant").on(table.tenant_id, table.asamblea_id)
]);
var exportaciones = sqliteTable("exportaciones", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull(),
  tipo: text("tipo").notNull(),
  r2_key: text("r2_key").notNull(),
  signed_url: text("signed_url"),
  expira_at: text("expira_at"),
  created_at: text("created_at").default(sql`(datetime('now'))`)
});
var plantillas_email = sqliteTable("plantillas_email", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  nombre: text("nombre").notNull(),
  asunto: text("asunto").notNull(),
  cuerpo_html: text("cuerpo_html").notNull(),
  created_at: text("created_at").default(sql`(datetime('now'))`)
});
var plataforma_config = sqliteTable("plataforma_config", {
  llave: text("llave").primaryKey(),
  valor: text("valor").notNull(),
  updated_at: text("updated_at").default(sql`(datetime('now'))`)
});
var invitaciones = sqliteTable("invitaciones", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull().references(() => asambleas.id),
  envio_id: text("envio_id"),
  usuario_id: text("usuario_id").notNull().references(() => usuarios.id),
  correo: text("correo").notNull(),
  resend_id: text("resend_id"),
  estado: text("estado", { enum: ["encolado", "enviado", "entregado", "abierto", "rebotado", "error"] }).default("encolado"),
  created_at: text("created_at").default(sql`(datetime('now'))`),
  updated_at: text("updated_at").default(sql`(datetime('now'))`)
}, (table) => [
  index("idx_invitaciones_asamblea").on(table.tenant_id, table.asamblea_id),
  index("idx_invitaciones_envio").on(table.tenant_id, table.asamblea_id, table.envio_id),
  index("idx_invitaciones_resend").on(table.resend_id)
]);
var envios_correo = sqliteTable("envios_correo", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull().references(() => asambleas.id),
  estado: text("estado", { enum: ["programado", "en_cola", "enviando", "completado", "fallido", "cancelado"] }).default("en_cola"),
  programado_para: text("programado_para"),
  // ISO; NULL = inmediato
  destinatario_ids: text("destinatario_ids"),
  // JSON array (custom) o NULL = todos los activos
  plantilla_html: text("plantilla_html").notNull(),
  // snapshot al crear (el envío puede dispararse días después)
  asunto: text("asunto").notNull(),
  // snapshot
  total_destinatarios: integer("total_destinatarios").default(0),
  procesados: integer("procesados").default(0),
  errores: integer("errores").default(0),
  iniciado_at: text("iniciado_at"),
  completado_at: text("completado_at"),
  creado_por: text("creado_por"),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  index("idx_envios_asamblea").on(table.tenant_id, table.asamblea_id),
  index("idx_envios_estado").on(table.estado, table.programado_para)
]);
var preguntas_asamblea = sqliteTable("preguntas_asamblea", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull(),
  usuario_id: text("usuario_id").notNull(),
  nombre: text("nombre").notNull(),
  texto: text("texto").notNull(),
  estado: text("estado", { enum: ["pendiente", "aprobada", "rechazada", "respondida"] }).default("pendiente"),
  prioridad: integer("prioridad").default(0),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  index("idx_preguntas_asamblea").on(table.tenant_id, table.asamblea_id)
]);
var chat_mensajes = sqliteTable("chat_mensajes", {
  id: text("id").primaryKey(),
  tenant_id: text("tenant_id").notNull(),
  asamblea_id: text("asamblea_id").notNull(),
  canal: text("canal", { enum: ["general", "moderado", "privado"] }).notNull(),
  usuario_id: text("usuario_id").notNull(),
  nombre: text("nombre").notNull(),
  texto: text("texto").notNull(),
  to_usuario_id: text("to_usuario_id"),
  estado: text("estado").default("aprobado"),
  created_at: text("created_at").default(sql`(datetime('now'))`)
}, (table) => [
  index("idx_chat_mensajes_asamblea").on(table.tenant_id, table.asamblea_id)
]);

// src/db/index.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/d1/driver.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/drizzle-orm/d1/session.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SQLiteD1Session = class extends SQLiteSession {
  static {
    __name(this, "SQLiteD1Session");
  }
  constructor(client, dialect, schema, options = {}) {
    super(dialect);
    this.client = client;
    this.schema = schema;
    this.options = options;
    this.logger = options.logger ?? new NoopLogger();
  }
  static [entityKind] = "SQLiteD1Session";
  logger;
  prepareQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper) {
    const stmt = this.client.prepare(query.sql);
    return new D1PreparedQuery(
      stmt,
      query,
      this.logger,
      fields,
      executeMethod,
      isResponseInArrayMode,
      customResultMapper
    );
  }
  async batch(queries) {
    const preparedQueries = [];
    const builtQueries = [];
    for (const query of queries) {
      const preparedQuery = query._prepare();
      const builtQuery = preparedQuery.getQuery();
      preparedQueries.push(preparedQuery);
      if (builtQuery.params.length > 0) {
        builtQueries.push(preparedQuery.stmt.bind(...builtQuery.params));
      } else {
        const builtQuery2 = preparedQuery.getQuery();
        builtQueries.push(
          this.client.prepare(builtQuery2.sql).bind(...builtQuery2.params)
        );
      }
    }
    const batchResults = await this.client.batch(builtQueries);
    return batchResults.map((result, i) => preparedQueries[i].mapResult(result, true));
  }
  extractRawAllValueFromBatchResult(result) {
    return result.results;
  }
  extractRawGetValueFromBatchResult(result) {
    return result.results[0];
  }
  extractRawValuesValueFromBatchResult(result) {
    return d1ToRawMapping(result.results);
  }
  async transaction(transaction, config2) {
    const tx = new D1Transaction("async", this.dialect, this, this.schema);
    await this.run(sql.raw(`begin${config2?.behavior ? " " + config2.behavior : ""}`));
    try {
      const result = await transaction(tx);
      await this.run(sql`commit`);
      return result;
    } catch (err) {
      await this.run(sql`rollback`);
      throw err;
    }
  }
};
var D1Transaction = class _D1Transaction extends SQLiteTransaction {
  static {
    __name(this, "D1Transaction");
  }
  static [entityKind] = "D1Transaction";
  async transaction(transaction) {
    const savepointName = `sp${this.nestedIndex}`;
    const tx = new _D1Transaction("async", this.dialect, this.session, this.schema, this.nestedIndex + 1);
    await this.session.run(sql.raw(`savepoint ${savepointName}`));
    try {
      const result = await transaction(tx);
      await this.session.run(sql.raw(`release savepoint ${savepointName}`));
      return result;
    } catch (err) {
      await this.session.run(sql.raw(`rollback to savepoint ${savepointName}`));
      throw err;
    }
  }
};
function d1ToRawMapping(results) {
  const rows = [];
  for (const row of results) {
    const entry = Object.keys(row).map((k) => row[k]);
    rows.push(entry);
  }
  return rows;
}
__name(d1ToRawMapping, "d1ToRawMapping");
var D1PreparedQuery = class extends SQLitePreparedQuery {
  static {
    __name(this, "D1PreparedQuery");
  }
  constructor(stmt, query, logger, fields, executeMethod, _isResponseInArrayMode, customResultMapper) {
    super("async", executeMethod, query);
    this.logger = logger;
    this._isResponseInArrayMode = _isResponseInArrayMode;
    this.customResultMapper = customResultMapper;
    this.fields = fields;
    this.stmt = stmt;
  }
  static [entityKind] = "D1PreparedQuery";
  /** @internal */
  customResultMapper;
  /** @internal */
  fields;
  /** @internal */
  stmt;
  run(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    return this.stmt.bind(...params).run();
  }
  async all(placeholderValues) {
    const { fields, query, logger, stmt, customResultMapper } = this;
    if (!fields && !customResultMapper) {
      const params = fillPlaceholders(query.params, placeholderValues ?? {});
      logger.logQuery(query.sql, params);
      return stmt.bind(...params).all().then(({ results }) => this.mapAllResult(results));
    }
    const rows = await this.values(placeholderValues);
    return this.mapAllResult(rows);
  }
  mapAllResult(rows, isFromBatch) {
    if (isFromBatch) {
      rows = d1ToRawMapping(rows.results);
    }
    if (!this.fields && !this.customResultMapper) {
      return rows;
    }
    if (this.customResultMapper) {
      return this.customResultMapper(rows);
    }
    return rows.map((row) => mapResultRow(this.fields, row, this.joinsNotNullableMap));
  }
  async get(placeholderValues) {
    const { fields, joinsNotNullableMap, query, logger, stmt, customResultMapper } = this;
    if (!fields && !customResultMapper) {
      const params = fillPlaceholders(query.params, placeholderValues ?? {});
      logger.logQuery(query.sql, params);
      return stmt.bind(...params).all().then(({ results }) => results[0]);
    }
    const rows = await this.values(placeholderValues);
    if (!rows[0]) {
      return void 0;
    }
    if (customResultMapper) {
      return customResultMapper(rows);
    }
    return mapResultRow(fields, rows[0], joinsNotNullableMap);
  }
  mapGetResult(result, isFromBatch) {
    if (isFromBatch) {
      result = d1ToRawMapping(result.results)[0];
    }
    if (!this.fields && !this.customResultMapper) {
      return result;
    }
    if (this.customResultMapper) {
      return this.customResultMapper([result]);
    }
    return mapResultRow(this.fields, result, this.joinsNotNullableMap);
  }
  values(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    return this.stmt.bind(...params).raw();
  }
  /** @internal */
  isResponseInArrayMode() {
    return this._isResponseInArrayMode;
  }
};

// node_modules/drizzle-orm/d1/driver.js
var DrizzleD1Database = class extends BaseSQLiteDatabase {
  static {
    __name(this, "DrizzleD1Database");
  }
  static [entityKind] = "D1Database";
  async batch(batch) {
    return this.session.batch(batch);
  }
};
function drizzle(client, config2 = {}) {
  const dialect = new SQLiteAsyncDialect({ casing: config2.casing });
  let logger;
  if (config2.logger === true) {
    logger = new DefaultLogger();
  } else if (config2.logger !== false) {
    logger = config2.logger;
  }
  let schema;
  if (config2.schema) {
    const tablesConfig = extractTablesRelationalConfig(
      config2.schema,
      createTableRelationsHelpers
    );
    schema = {
      fullSchema: config2.schema,
      schema: tablesConfig.tables,
      tableNamesMap: tablesConfig.tableNamesMap
    };
  }
  const session = new SQLiteD1Session(client, dialect, schema, { logger });
  const db = new DrizzleD1Database("async", dialect, session, schema);
  db.$client = client;
  return db;
}
__name(drizzle, "drizzle");

// src/db/index.ts
function createDb(d1) {
  return drizzle(d1, { schema: schema_exports });
}
__name(createDb, "createDb");

// src/lib/email-provider.ts
var PERMANENT_ERROR_CODES = /* @__PURE__ */ new Set([
  "E_VALIDATION_ERROR",
  "E_FIELD_MISSING",
  "E_SENDER_NOT_VERIFIED",
  "E_SENDER_DOMAIN_NOT_AVAILABLE",
  "E_RECIPIENT_SUPPRESSED",
  "E_RECIPIENT_NOT_ALLOWED",
  "E_CONTENT_TOO_LARGE",
  "E_TOO_MANY_RECIPIENTS"
]);
function parseFrom(from, fallbackEmail, fallbackName = "Vezzino") {
  if (!from) return { email: fallbackEmail, name: fallbackName };
  const match2 = from.match(/^(.*?)\s*<(.+)>$/);
  if (match2) {
    return { email: match2[2].trim(), name: match2[1].trim() || fallbackName };
  }
  if (from.includes("@")) return { email: from.trim(), name: fallbackName };
  return { email: fallbackEmail, name: fallbackName };
}
__name(parseFrom, "parseFrom");
function htmlToText(html) {
  return html.replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n\n").replace(/<\/div>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/\n{3,}/g, "\n\n").trim();
}
__name(htmlToText, "htmlToText");
function base64ToUint8(b64) {
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return arr;
}
__name(base64ToUint8, "base64ToUint8");
async function sendViaCloudflare(emailBinding, msg, defaultFromEmail) {
  const fromParsed = parseFrom(msg.from, defaultFromEmail);
  try {
    const response = await emailBinding.send({
      to: msg.to,
      from: { email: fromParsed.email, name: fromParsed.name },
      subject: msg.subject,
      html: msg.html,
      text: htmlToText(msg.html),
      attachments: msg.attachments?.map((a) => ({
        content: base64ToUint8(a.content_base64),
        filename: a.filename,
        type: a.type,
        disposition: "attachment"
      }))
    });
    return { ok: true, messageId: response.messageId, provider: "cloudflare" };
  } catch (error) {
    const code = error?.code || "UNKNOWN";
    const message = error?.message || String(error);
    const permanent = PERMANENT_ERROR_CODES.has(code);
    return { ok: false, permanent, provider: "cloudflare", errorCode: code, errorMessage: message };
  }
}
__name(sendViaCloudflare, "sendViaCloudflare");
async function sendViaResend(msg, apiKey, defaultFromEmail) {
  const fromStr = msg.from || `Vezzino <${defaultFromEmail}>`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromStr,
        to: [msg.to],
        subject: msg.subject,
        html: msg.html,
        ...msg.attachments?.length ? {
          attachments: msg.attachments.map((a) => ({ filename: a.filename, content: a.content_base64 }))
        } : {}
      })
    });
    if (!response.ok) {
      const err = await response.text();
      const permanent = response.status >= 400 && response.status < 500 && response.status !== 429;
      return { ok: false, permanent, provider: "resend", errorCode: `HTTP_${response.status}`, errorMessage: err };
    }
    const resJson = await response.json();
    return { ok: true, messageId: resJson.id, provider: "resend" };
  } catch (error) {
    return { ok: false, permanent: false, provider: "resend", errorCode: "FETCH_ERROR", errorMessage: error.message };
  }
}
__name(sendViaResend, "sendViaResend");
async function sendEmail(env2, configMap, msg) {
  const proveedor = configMap.proveedor_correo || "resend";
  const apiKey = configMap.resend_api_key || env2.RESEND_API_KEY;
  const defaultFromEmail = configMap.correo_remitente || "onboarding@resend.dev";
  if (proveedor === "cloudflare") {
    if (env2.EMAIL) {
      const result = await sendViaCloudflare(env2.EMAIL, msg, defaultFromEmail);
      if (result.ok || result.permanent) {
        return result;
      }
      if (apiKey) {
        console.warn(`[Email Provider] Fallback cloudflare\u2192resend for ${msg.to}: ${result.errorCode}`);
        await logFallback(env2, msg, result.errorCode || "TRANSIENT");
        return sendViaResend(msg, apiKey, defaultFromEmail);
      }
      return result;
    }
    if (apiKey) {
      console.warn(`[Email Provider] EMAIL binding not available, falling back to Resend for ${msg.to}`);
      await logFallback(env2, msg, "BINDING_UNAVAILABLE");
      return sendViaResend(msg, apiKey, defaultFromEmail);
    }
    return { ok: false, permanent: false, provider: "none", errorCode: "NO_PROVIDER", errorMessage: "No EMAIL binding and no RESEND_API_KEY" };
  }
  if (!apiKey) {
    console.log("[Email Provider] No RESEND_API_KEY configured, skipping:", msg.to, msg.subject);
    return { ok: false, permanent: true, provider: "none", errorCode: "NO_API_KEY", errorMessage: "No Resend API key" };
  }
  return sendViaResend(msg, apiKey, defaultFromEmail);
}
__name(sendEmail, "sendEmail");
async function logFallback(env2, msg, reason) {
  try {
    const db = createDb(env2.DB);
    await db.insert(audit_log).values({
      id: generateId(),
      tenant_id: msg.tenant_id || "",
      accion: "email_fallback_resend",
      detalle: JSON.stringify({ to: msg.to, subject: msg.subject, reason })
    }).run();
  } catch (e) {
    console.error("[Email Provider] Failed to log fallback:", e);
  }
}
__name(logFallback, "logFallback");

// src/lib/constants.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var SESION_ORFANA_TIMEOUT = "-4 hours";
var ASAMBLEA_AUTO_CIERRE_TIMEOUT = "-7 days";
var QUORUM_PRESENCE_MS = 30 * 60 * 1e3;
var D1_INVITACION_CHUNK = 15;
var D1_IN_CHUNK = 90;
var ENVIO_PASE_USUARIOS = 60;
var ENVIO_PASE_ITERACIONES_MAX = 3;

// src/lib/d1-retry.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var TRANSIENT_PATTERN = /overload|temporar|busy|too many|rate\b|try again|unavailable/i;
var QUOTA_PATTERN = /limit|quota|daily|monthly/i;
function isD1TransientError(err) {
  const cause = err?.cause || {};
  const msg = `${String(err?.message || "")} ${String(cause?.message || "")}`;
  const status = Number(err?.status || cause?.status || 0);
  if (status === 503 || status === 530) return true;
  const code = err?.code || cause?.code || "";
  if (code === 5300) return false;
  if (code === 5e3 || code === 5006 || code === 5002) return true;
  if (QUOTA_PATTERN.test(msg)) return false;
  return TRANSIENT_PATTERN.test(msg);
}
__name(isD1TransientError, "isD1TransientError");
async function withRetry(fn, opts = {}) {
  const { maxRetries = 3, baseDelayMs = 100 } = opts;
  let attempt = 0;
  for (; ; ) {
    try {
      return await fn();
    } catch (err) {
      attempt++;
      if (attempt > maxRetries || !isD1TransientError(err)) throw err;
      const delay = baseDelayMs * Math.pow(2, attempt - 1) + Math.random() * 20;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}
__name(withRetry, "withRetry");

// src/lib/envios-correo.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
init_password();
init_jwt();
var ENVIO_HEARTBEAT_MS = 9e4;
async function calcularDestinatarios(db, tenantId, asambleaId, destinatarioIdsRaw) {
  let users = [];
  const selectFields = {
    id: usuarios.id,
    nombre: usuarios.nombre,
    correo: usuarios.correo,
    rol: usuarios.rol,
    coeficiente: usuarios.coeficiente
  };
  let ids = [];
  if (destinatarioIdsRaw) {
    try {
      ids = JSON.parse(destinatarioIdsRaw);
    } catch {
      ids = [];
    }
  }
  if (!destinatarioIdsRaw || ids.length === 0) {
    users = await db.select(selectFields).from(usuarios).where(and(
      eq(usuarios.tenant_id, tenantId),
      eq(usuarios.activo, 1),
      sql`${usuarios.rol} NOT IN ('admin', 'platform_admin')`
    )).all();
  } else {
    for (let i = 0; i < ids.length; i += D1_IN_CHUNK) {
      const chunk = ids.slice(i, i + D1_IN_CHUNK);
      const rows = await db.select(selectFields).from(usuarios).where(and(
        eq(usuarios.tenant_id, tenantId),
        eq(usuarios.activo, 1),
        sql`${usuarios.rol} != 'platform_admin'`,
        inArray(usuarios.id, chunk)
      )).all();
      users.push(...rows);
    }
  }
  const poderesDelegados = await db.select({ representado_id: poderes.representado_id }).from(poderes).where(and(eq(poderes.asamblea_id, asambleaId), sql`${poderes.revocado_at} IS NULL`)).all();
  const representadosIds = new Set(poderesDelegados.map((p) => p.representado_id));
  return users.filter((u) => !representadosIds.has(u.id));
}
__name(calcularDestinatarios, "calcularDestinatarios");
async function procesarEnvioCorreoPase(db, env2, envioId, opts) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  let envio = await db.select().from(envios_correo).where(eq(envios_correo.id, envioId)).get();
  if (!envio) return { quedan: 0, completado: false };
  if (envio.estado === "completado") return { quedan: 0, completado: true };
  if (envio.estado === "cancelado" || envio.estado === "fallido") return { quedan: 0, completado: false };
  if (envio.estado === "en_cola" || envio.estado === "programado") {
    const res = await db.update(envios_correo).set({ estado: "enviando", iniciado_at: sql`COALESCE(${envios_correo.iniciado_at}, ${now})` }).where(and(eq(envios_correo.id, envioId), inArray(envios_correo.estado, ["en_cola", "programado"]))).run();
    if (res?.meta?.changes === 0) {
      envio = await db.select().from(envios_correo).where(eq(envios_correo.id, envioId)).get();
      if (!envio) return { quedan: 0, completado: false };
      if (envio.estado === "enviando") {
        return { quedan: Math.max(0, (envio.total_destinatarios || 0) - (envio.procesados || 0)), completado: false };
      }
    }
  } else if (envio.estado === "enviando" && !opts?.propio) {
    const iniciado = envio.iniciado_at ? new Date(envio.iniciado_at).getTime() : 0;
    if (Date.now() - iniciado < ENVIO_HEARTBEAT_MS) {
      return { quedan: Math.max(0, (envio.total_destinatarios || 0) - (envio.procesados || 0)), completado: false };
    }
  }
  envio = await db.select().from(envios_correo).where(eq(envios_correo.id, envioId)).get();
  if (!envio) return { quedan: 0, completado: false };
  if ((envio.total_destinatarios || 0) === 0) {
    const dest = await calcularDestinatarios(db, envio.tenant_id, envio.asamblea_id, envio.destinatario_ids);
    const total2 = dest.length;
    if (total2 === 0) {
      await db.update(envios_correo).set({
        estado: "completado",
        total_destinatarios: 0,
        procesados: 0,
        completado_at: now
      }).where(eq(envios_correo.id, envioId)).run();
      await registrarAuditEnvio(db, envio, "completado", 0, 0, 0);
      return { quedan: 0, completado: true };
    }
    await db.update(envios_correo).set({ destinatario_ids: JSON.stringify(dest.map((u) => u.id)), total_destinatarios: total2 }).where(eq(envios_correo.id, envioId)).run();
    envio = { ...envio, destinatario_ids: JSON.stringify(dest.map((u) => u.id)), total_destinatarios: total2 };
  }
  const total = envio.total_destinatarios || 0;
  const yaProcesados = envio.procesados || 0;
  if (yaProcesados >= total) {
    await db.update(envios_correo).set({ estado: "completado", completado_at: now }).where(eq(envios_correo.id, envioId)).run();
    await registrarAuditEnvio(db, envio, "completado", yaProcesados, envio.errores || 0, total);
    return { quedan: 0, completado: true };
  }
  let ids = [];
  try {
    ids = envio.destinatario_ids ? JSON.parse(envio.destinatario_ids) : [];
  } catch {
    ids = [];
  }
  const pendientes = ids.slice(yaProcesados, yaProcesados + ENVIO_PASE_USUARIOS);
  if (pendientes.length === 0) {
    await db.update(envios_correo).set({ estado: "completado", completado_at: now }).where(eq(envios_correo.id, envioId)).run();
    await registrarAuditEnvio(db, envio, "completado", yaProcesados, envio.errores || 0, total);
    return { quedan: 0, completado: true };
  }
  const asamblea = await db.select({
    id: asambleas.id,
    nombre: asambleas.nombre,
    fecha_programada: asambleas.fecha_programada
  }).from(asambleas).where(eq(asambleas.id, envio.asamblea_id)).get();
  const asambleaUrl = `${env2.APP_URL}/asambleas/${envio.asamblea_id}/sala`;
  const asambleaFecha = asamblea?.fecha_programada ? new Date(asamblea.fecha_programada).toLocaleString("es-CO", { timeZone: "America/Bogota" }) : "Fecha por definir";
  const calStartDate = asamblea?.fecha_programada ? new Date(asamblea.fecha_programada) : /* @__PURE__ */ new Date();
  const toICSDate = /* @__PURE__ */ __name((d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z", "toICSDate");
  const startDateICS = toICSDate(calStartDate);
  const endDateICS = toICSDate(new Date(calStartDate.getTime() + 2 * 60 * 60 * 1e3));
  const eventTitle = encodeURIComponent(`Asamblea: ${asamblea?.nombre || ""}`);
  const eventDetails = encodeURIComponent("Ingresa a nuestra asamblea virtual a la hora indicada usando Vezzino.");
  const calendarGoogleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&dates=${startDateICS}/${endDateICS}&details=${eventDetails}`;
  const calendarIcsUrl = `${env2.APP_URL}/api/asambleas/${envio.asamblea_id}/calendar.ics`;
  const users = [];
  for (let i = 0; i < pendientes.length; i += D1_IN_CHUNK) {
    const chunk = pendientes.slice(i, i + D1_IN_CHUNK);
    const rows = await db.select({
      id: usuarios.id,
      nombre: usuarios.nombre,
      correo: usuarios.correo,
      rol: usuarios.rol,
      coeficiente: usuarios.coeficiente
    }).from(usuarios).where(and(eq(usuarios.tenant_id, envio.tenant_id), inArray(usuarios.id, chunk))).all();
    users.push(...rows);
  }
  const passwordUpdates = [];
  const invitacionInserts = [];
  const messages = [];
  let ok = 0;
  let errs = 0;
  for (const u of users) {
    try {
      const tempPass = generateId(6).toUpperCase();
      const passHash = await hashPassword(tempPass);
      passwordUpdates.push({ userId: u.id, passHash, tempPass });
      const magicToken = await signJwt({
        sub: u.id,
        tid: envio.tenant_id,
        rol: u.rol || "asistente",
        correo: u.correo,
        nombre: u.nombre,
        coeficiente: u.coeficiente || 1,
        jti: generateId(),
        is_magic_link: true,
        asamblea_id: envio.asamblea_id
      }, env2.JWT_SECRET, 7 * 24 * 60 * 60);
      const magicLinkUrl = `${env2.APP_URL}/ingreso-rapido?token=${magicToken}`;
      const mergedHtml = envio.plantilla_html.replace(/\{\{nombre\}\}/g, u.nombre).replace(/\{\{correo\}\}/g, u.correo).replace(/\{\{password\}\}/g, tempPass).replace(/\{\{asamblea_nombre\}\}/g, asamblea?.nombre || "").replace(/\{\{asamblea_fecha\}\}/g, asambleaFecha).replace(/\{\{asamblea_url\}\}/g, asambleaUrl).replace(/\{\{magic_link\}\}/g, magicLinkUrl).replace(/\{\{calendar_google_url\}\}/g, calendarGoogleUrl).replace(/\{\{calendar_ics_url\}\}/g, calendarIcsUrl);
      const mergedAsunto = envio.asunto.replace(/\{\{asamblea_nombre\}\}/g, asamblea?.nombre || "");
      const invitacionId = generateId();
      invitacionInserts.push({
        id: invitacionId,
        envio_id: envioId,
        tenant_id: envio.tenant_id,
        asamblea_id: envio.asamblea_id,
        usuario_id: u.id,
        correo: u.correo,
        estado: "encolado"
      });
      messages.push({ body: { to: u.correo, toName: u.nombre, subject: mergedAsunto, html: mergedHtml, tenant_id: envio.tenant_id, invitacion_id: invitacionId } });
      ok++;
    } catch {
      errs++;
    }
  }
  for (let i = 0; i < passwordUpdates.length; i += 50) {
    const stmts = passwordUpdates.slice(i, i + 50).map(
      (it) => env2.DB.prepare("UPDATE usuarios SET password_hash = ?, clave_acceso = ? WHERE id = ?").bind(it.passHash, it.tempPass, it.userId)
    );
    await env2.DB.batch(stmts);
  }
  for (let i = 0; i < invitacionInserts.length; i += D1_INVITACION_CHUNK) {
    await db.insert(invitaciones).values(invitacionInserts.slice(i, i + D1_INVITACION_CHUNK)).run();
  }
  for (let i = 0; i < messages.length; i += 20) {
    await env2.EMAIL_QUEUE.sendBatch(messages.slice(i, i + 20));
  }
  const nuevoProcesados = yaProcesados + ok;
  const nuevoErrores = (envio.errores || 0) + errs;
  const done = nuevoProcesados >= total;
  await db.update(envios_correo).set({
    procesados: nuevoProcesados,
    errores: nuevoErrores,
    iniciado_at: (/* @__PURE__ */ new Date()).toISOString(),
    ...done ? { estado: "completado", completado_at: (/* @__PURE__ */ new Date()).toISOString() } : {}
  }).where(eq(envios_correo.id, envioId)).run();
  if (done) {
    await registrarAuditEnvio(db, envio, "completado", nuevoProcesados, nuevoErrores, total);
  }
  return { quedan: Math.max(0, total - nuevoProcesados), completado: done };
}
__name(procesarEnvioCorreoPase, "procesarEnvioCorreoPase");
async function registrarAuditEnvio(db, envio, estado, procesados, errores, total) {
  try {
    await db.insert(audit_log).values({
      id: generateId(),
      tenant_id: envio.tenant_id,
      asamblea_id: envio.asamblea_id,
      usuario_id: envio.creado_por || "",
      accion: "envio_correo_finalizado",
      detalle: JSON.stringify({ envio_id: envio.id, total, procesados, errores, estado })
    }).run();
  } catch {
  }
}
__name(registrarAuditEnvio, "registrarAuditEnvio");
async function procesarEnviosCorreoVencidos(db, env2, limiteUsuarios) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const heartbeatVencido = new Date(Date.now() - ENVIO_HEARTBEAT_MS).toISOString();
  const pendientes = await db.select().from(envios_correo).where(and(
    sql`(${envios_correo.estado} IN ('en_cola', 'programado')
                 OR (${envios_correo.estado} = 'enviando' AND (${envios_correo.iniciado_at} IS NULL OR ${envios_correo.iniciado_at} < ${heartbeatVencido})))`,
    sql`(${envios_correo.programado_para} IS NULL OR ${envios_correo.programado_para} <= ${now})`
  )).orderBy(envios_correo.programado_para).all();
  let procesados = 0;
  for (const envio of pendientes) {
    if (procesados >= limiteUsuarios) break;
    let quedan = 1;
    let guard = 0;
    while (quedan > 0 && procesados < limiteUsuarios && guard < 20) {
      const r = await procesarEnvioCorreoPase(db, env2, envio.id, { propio: true });
      quedan = r.quedan;
      procesados += ENVIO_PASE_USUARIOS;
      guard++;
      if (r.completado) break;
    }
  }
  return procesados;
}
__name(procesarEnviosCorreoVencidos, "procesarEnviosCorreoVencidos");

// src/routes/auth.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_password();
init_jwt();
init_crypto();

// src/lib/rate-limit.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
async function checkRateLimit(kv, prefix, scope, limit, windowSeconds) {
  if (!kv) return { allowed: true, retryAfterSeconds: 0 };
  const nowSec = Math.floor(Date.now() / 1e3);
  const windowKey = Math.floor(nowSec / windowSeconds);
  const key = `rl:${prefix}:${scope}:${windowKey}`;
  const raw2 = await kv.get(key);
  const count = raw2 ? parseInt(raw2, 10) : 0;
  if (count >= limit) {
    const retryIn = (windowKey + 1) * windowSeconds - nowSec;
    return { allowed: false, retryAfterSeconds: Math.max(1, retryIn) };
  }
  await kv.put(key, String(count + 1), { expirationTtl: windowSeconds + 1 });
  return { allowed: true, retryAfterSeconds: 0 };
}
__name(checkRateLimit, "checkRateLimit");
async function enforceRateLimit(c, prefix, scope, limit, windowSeconds) {
  if (c.env.APP_ENV !== "production") return true;
  const r = await checkRateLimit(c.env.SESSIONS, prefix, scope, limit, windowSeconds);
  if (!r.allowed) {
    c.header("Retry-After", String(r.retryAfterSeconds));
    return c.json({ error: "Demasiados intentos. Intente nuevamente en unos segundos." }, 429);
  }
  return true;
}
__name(enforceRateLimit, "enforceRateLimit");

// src/middleware/auth.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_jwt();
var authMiddleware = /* @__PURE__ */ __name(async (c, next) => {
  const authHeader = c.req.header("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return c.json({ error: "Token de autenticaci\xF3n requerido" }, 401);
  }
  const token = authHeader.slice(7);
  const payload = await verifyJwt(token, c.env.JWT_SECRET);
  if (!payload) {
    return c.json({ error: "Token inv\xE1lido o expirado" }, 401);
  }
  const sessionKey = `${payload.tid}:session:${payload.jti}`;
  const session = await c.env.SESSIONS.get(sessionKey);
  if (!session) {
    return c.json({ error: "Sesi\xF3n expirada o revocada" }, 401);
  }
  try {
    const parsed = JSON.parse(session);
    if (parsed.revoked === "replaced") {
      return c.json({ error: "Su cuenta inici\xF3 sesi\xF3n en otro dispositivo", code: "SESION_REEMPLAZADA" }, 401);
    }
  } catch {
  }
  c.set("user", {
    id: payload.sub,
    tenant_id: payload.tid,
    correo: payload.correo,
    nombre: payload.nombre,
    rol: payload.rol,
    coeficiente: payload.coeficiente,
    session_id: payload.jti,
    is_impersonated: payload.is_impersonated,
    original_user_id: payload.original_user_id
  });
  c.set("tenant_id", payload.tid);
  c.set("db", createDb(c.env.DB));
  await next();
}, "authMiddleware");

// src/routes/auth.ts
var auth = new Hono2();
auth.post("/login", async (c) => {
  const { correo, password } = await c.req.json();
  if (!correo || !password) {
    return c.json({ error: "Email y contrase\xF1a son requeridos" }, 400);
  }
  const rl = await enforceRateLimit(c, "login", correo.toLowerCase().trim(), 5, 60);
  if (rl !== true) return rl;
  const db = createDb(c.env.DB);
  const user = await db.select().from(usuarios).where(and(eq(usuarios.correo, correo.toLowerCase().trim()), eq(usuarios.activo, 1))).get();
  if (!user) {
    return c.json({ error: "Credenciales inv\xE1lidas" }, 401);
  }
  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) {
    return c.json({ error: "Credenciales inv\xE1lidas" }, 401);
  }
  const [activePower, userInmuebles] = await Promise.all([
    db.select({ id: poderes.id }).from(poderes).where(and(
      eq(poderes.representado_id, user.id),
      sql`${poderes.revocado_at} IS NULL`
    )).get(),
    db.select({ inmueble: inmuebles.inmueble }).from(inmuebles).where(and(eq(inmuebles.usuario_id, user.id), eq(inmuebles.tenant_id, user.tenant_id))).all()
  ]);
  if (activePower) {
    return c.json({ error: "Su poder ha sido delegado a otro asistente. No puede ingresar mientras tenga un poder activo delegado. Contacte al administrador para revocar el poder." }, 403);
  }
  const sessionId = generateId();
  const expirySeconds = parseInt(c.env.JWT_EXPIRY_SECONDS) || 28800;
  const token = await signJwt(
    {
      sub: user.id,
      tid: user.tenant_id,
      rol: user.rol || "asistente",
      correo: user.correo,
      nombre: user.nombre,
      coeficiente: user.coeficiente || 1,
      jti: sessionId
    },
    c.env.JWT_SECRET,
    expirySeconds
  );
  const ua = c.req.header("User-Agent") || "";
  const ip = c.req.header("CF-Connecting-IP") || c.req.header("X-Forwarded-For") || "";
  const sessionKey = `${user.tenant_id}:session:${sessionId}`;
  const userSessionKey = `${user.tenant_id}:usersession:${user.id}`;
  let sesionPrevia = null;
  await Promise.all([
    c.env.SESSIONS.put(sessionKey, JSON.stringify({
      user_id: user.id,
      tenant_id: user.tenant_id,
      rol: user.rol,
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    }), { expirationTtl: expirySeconds }),
    (async () => {
      const prevSessionRaw = await c.env.SESSIONS.get(userSessionKey);
      if (prevSessionRaw) {
        try {
          const prev = JSON.parse(prevSessionRaw);
          const prevLive = prev.jti ? await c.env.SESSIONS.get(`${user.tenant_id}:session:${prev.jti}`) : null;
          if (prevLive) {
            sesionPrevia = { created_at: prev.created_at, device: prev.ua?.substring(0, 50) };
            if (user.rol === "asistente") {
              const oldKey = `${user.tenant_id}:session:${prev.jti}`;
              await c.env.SESSIONS.put(oldKey, JSON.stringify({ revoked: "replaced" }), { expirationTtl: 3600 });
            }
          }
        } catch {
        }
      }
      await c.env.SESSIONS.put(userSessionKey, JSON.stringify({ jti: sessionId, created_at: (/* @__PURE__ */ new Date()).toISOString(), ua }), { expirationTtl: expirySeconds });
    })(),
    (async () => {
      try {
        await db.insert(audit_log).values({
          id: generateId(),
          tenant_id: user.tenant_id,
          usuario_id: user.id,
          accion: "login",
          detalle: JSON.stringify({ ua: ua.substring(0, 100) }),
          ip_address: ip
        }).run();
      } catch {
      }
    })()
  ]);
  return c.json({
    token,
    user: {
      id: user.id,
      nombre: user.nombre,
      correo: user.correo,
      rol: user.rol,
      tenant_id: user.tenant_id,
      coeficiente: user.coeficiente,
      primer_login: user.primer_login,
      inmuebles: userInmuebles.map((i) => i.inmueble)
    }
  });
});
auth.post("/magic-login", async (c) => {
  const { token } = await c.req.json();
  if (!token) {
    return c.json({ error: "Token no proporcionado" }, 400);
  }
  const payload = await verifyJwt(token, c.env.JWT_SECRET);
  if (!payload || !payload.is_magic_link) {
    return c.json({ error: "Token inv\xE1lido o expirado" }, 401);
  }
  const rl = await enforceRateLimit(c, "magiclogin", payload.sub, 10, 60);
  if (rl !== true) return rl;
  const db = createDb(c.env.DB);
  const user = await db.select().from(usuarios).where(and(eq(usuarios.id, payload.sub), eq(usuarios.activo, 1))).get();
  if (!user) {
    return c.json({ error: "Usuario no encontrado o inactivo" }, 401);
  }
  const [activePower, asambleaRow, userInmuebles] = await Promise.all([
    db.select({ id: poderes.id }).from(poderes).where(and(
      eq(poderes.representado_id, user.id),
      sql`${poderes.revocado_at} IS NULL`
    )).get(),
    payload.asamblea_id ? db.select({ id: asambleas.id, estado: asambleas.estado }).from(asambleas).where(and(eq(asambleas.id, payload.asamblea_id), eq(asambleas.tenant_id, user.tenant_id))).get() : db.select({ id: asambleas.id }).from(asambleas).where(and(eq(asambleas.tenant_id, user.tenant_id), eq(asambleas.estado, "activa"))).get(),
    db.select({ inmueble: inmuebles.inmueble }).from(inmuebles).where(and(eq(inmuebles.usuario_id, user.id), eq(inmuebles.tenant_id, user.tenant_id))).all()
  ]);
  if (activePower) {
    return c.json({ error: "Su poder ha sido delegado a otro asistente. No puede ingresar mientras tenga un poder activo delegado." }, 403);
  }
  let asambleaId = payload.asamblea_id;
  if (payload.asamblea_id) {
    const estado = asambleaRow?.estado;
    if (!asambleaRow || estado === "cerrada") {
      return c.json({ error: "La asamblea ya fue cerrada o no est\xE1 disponible." }, 403);
    }
  } else {
    asambleaId = asambleaRow?.id || void 0;
  }
  const sessionId = generateId();
  const expirySeconds = parseInt(c.env.JWT_EXPIRY_SECONDS) || 28800;
  const newJwt = await signJwt(
    {
      sub: user.id,
      tid: user.tenant_id,
      rol: user.rol || "asistente",
      correo: user.correo,
      nombre: user.nombre,
      coeficiente: user.coeficiente || 1,
      jti: sessionId
    },
    c.env.JWT_SECRET,
    expirySeconds
  );
  const sessionKey = `${user.tenant_id}:session:${sessionId}`;
  const userSessionKeyMagic = `${user.tenant_id}:usersession:${user.id}`;
  const uaMagic = c.req.header("User-Agent") || "";
  let sesionPreviaMagic = null;
  await Promise.all([
    c.env.SESSIONS.put(sessionKey, JSON.stringify({
      user_id: user.id,
      tenant_id: user.tenant_id,
      rol: user.rol,
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    }), { expirationTtl: expirySeconds }),
    (async () => {
      const prevSessionRawMagic = await c.env.SESSIONS.get(userSessionKeyMagic);
      if (prevSessionRawMagic) {
        try {
          const prev = JSON.parse(prevSessionRawMagic);
          const prevLive = prev.jti ? await c.env.SESSIONS.get(`${user.tenant_id}:session:${prev.jti}`) : null;
          if (prevLive) {
            sesionPreviaMagic = { created_at: prev.created_at, device: prev.ua?.substring(0, 50) };
            if (user.rol === "asistente") {
              await c.env.SESSIONS.put(
                `${user.tenant_id}:session:${prev.jti}`,
                JSON.stringify({ revoked: "replaced" }),
                { expirationTtl: 3600 }
              );
            }
          }
        } catch {
        }
      }
      await c.env.SESSIONS.put(userSessionKeyMagic, JSON.stringify({ jti: sessionId, created_at: (/* @__PURE__ */ new Date()).toISOString(), ua: uaMagic }), { expirationTtl: expirySeconds });
    })()
  ]);
  const ipMagic = c.req.header("CF-Connecting-IP") || c.req.header("X-Forwarded-For") || "";
  c.executionCtx.waitUntil(
    db.insert(audit_log).values({
      id: generateId(),
      tenant_id: user.tenant_id,
      usuario_id: user.id,
      accion: "magic_login",
      detalle: JSON.stringify({ ua: uaMagic.substring(0, 100), magic_jti: payload.jti }),
      ip_address: ipMagic
    }).run().catch(() => {
    })
  );
  return c.json({
    token: newJwt,
    asamblea_id: asambleaId ?? null,
    sesion_previa: sesionPreviaMagic,
    user: {
      id: user.id,
      nombre: user.nombre,
      correo: user.correo,
      rol: user.rol,
      tenant_id: user.tenant_id,
      coeficiente: user.coeficiente,
      primer_login: user.primer_login,
      inmuebles: userInmuebles.map((i) => i.inmueble)
    }
  });
});
auth.post("/logout", authMiddleware, async (c) => {
  const user = c.get("user");
  const sessionKey = `${user.tenant_id}:session:${user.session_id}`;
  const userSessionKey = `${user.tenant_id}:usersession:${user.id}`;
  const userSessionRaw = await c.env.SESSIONS.get(userSessionKey);
  if (userSessionRaw) {
    try {
      const us = JSON.parse(userSessionRaw);
      if (us.jti === user.session_id) {
        await c.env.SESSIONS.delete(userSessionKey);
      }
    } catch (e) {
      console.error("usersession corrupto en logout", e);
    }
  }
  await c.env.SESSIONS.delete(sessionKey);
  return c.json({ message: "Sesi\xF3n cerrada" });
});
auth.get("/me", authMiddleware, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const fullUser = await db.select().from(usuarios).where(eq(usuarios.id, user.id)).get();
  if (!fullUser) {
    return c.json({ error: "Usuario no encontrado" }, 404);
  }
  const userInmuebles = await db.select({ inmueble: inmuebles.inmueble }).from(inmuebles).where(and(eq(inmuebles.usuario_id, fullUser.id), eq(inmuebles.tenant_id, fullUser.tenant_id))).all();
  return c.json({
    id: fullUser.id,
    nombre: fullUser.nombre,
    correo: fullUser.correo,
    telefono: fullUser.telefono,
    rol: user.is_impersonated ? user.rol : fullUser.rol,
    tenant_id: fullUser.tenant_id,
    coeficiente: fullUser.coeficiente,
    empresa: fullUser.empresa,
    primer_login: fullUser.primer_login,
    is_impersonated: user.is_impersonated,
    original_user_id: user.original_user_id,
    inmuebles: userInmuebles.map((i) => i.inmueble)
  });
});
auth.post("/refresh", authMiddleware, async (c) => {
  const user = c.get("user");
  const expirySeconds = parseInt(c.env.JWT_EXPIRY_SECONDS) || 28800;
  const oldKey = `${user.tenant_id}:session:${user.session_id}`;
  await c.env.SESSIONS.delete(oldKey);
  const newSessionId = generateId();
  const token = await signJwt(
    {
      sub: user.id,
      tid: user.tenant_id,
      rol: user.rol,
      correo: user.correo,
      nombre: user.nombre,
      coeficiente: user.coeficiente,
      jti: newSessionId,
      is_impersonated: user.is_impersonated,
      original_user_id: user.original_user_id
    },
    c.env.JWT_SECRET,
    expirySeconds
  );
  const newKey = `${user.tenant_id}:session:${newSessionId}`;
  await c.env.SESSIONS.put(newKey, JSON.stringify({
    user_id: user.id,
    tenant_id: user.tenant_id,
    rol: user.rol,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  }), { expirationTtl: expirySeconds });
  return c.json({ token });
});
auth.post("/change-password", authMiddleware, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const { password_actual, password_nueva } = await c.req.json();
  if (!password_actual || !password_nueva) {
    return c.json({ error: "Contrase\xF1a actual y nueva son requeridas" }, 400);
  }
  if (password_nueva.length < 6) {
    return c.json({ error: "La nueva contrase\xF1a debe tener al menos 6 caracteres" }, 400);
  }
  const fullUser = await db.select().from(usuarios).where(eq(usuarios.id, user.id)).get();
  if (!fullUser) {
    return c.json({ error: "Usuario no encontrado" }, 404);
  }
  const valid = await verifyPassword(password_actual, fullUser.password_hash);
  if (!valid) {
    return c.json({ error: "Contrase\xF1a actual incorrecta" }, 401);
  }
  const newHash = await hashPassword(password_nueva);
  await db.update(usuarios).set({ password_hash: newHash, primer_login: 1 }).where(eq(usuarios.id, user.id)).run();
  return c.json({ message: "Contrase\xF1a actualizada exitosamente" });
});
auth.post("/restore-session", authMiddleware, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  if (!user.is_impersonated || !user.original_user_id) {
    return c.json({ error: "No hay ninguna sesi\xF3n original para restaurar" }, 400);
  }
  const { original_user_id } = user;
  const adminUser = await db.select().from(usuarios).where(eq(usuarios.id, original_user_id)).get();
  if (!adminUser || adminUser.rol !== "platform_admin") {
    return c.json({ error: "Usuario original no v\xE1lido" }, 403);
  }
  const oldKey = `${user.tenant_id}:session:${user.session_id}`;
  await c.env.SESSIONS.delete(oldKey);
  const sessionId = generateId();
  const expirySeconds = parseInt(c.env.JWT_EXPIRY_SECONDS) || 28800;
  const token = await signJwt(
    {
      sub: adminUser.id,
      tid: adminUser.tenant_id,
      rol: adminUser.rol,
      correo: adminUser.correo,
      nombre: adminUser.nombre,
      coeficiente: adminUser.coeficiente || 1,
      jti: sessionId
    },
    c.env.JWT_SECRET,
    expirySeconds
  );
  const sessionKey = `${adminUser.tenant_id}:session:${sessionId}`;
  await c.env.SESSIONS.put(sessionKey, JSON.stringify({
    user_id: adminUser.id,
    tenant_id: adminUser.tenant_id,
    rol: adminUser.rol,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  }), { expirationTtl: expirySeconds });
  return c.json({ token, message: "Sesi\xF3n restaurada exitosamente" });
});
var auth_default = auth;

// src/routes/tenants.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
init_password();

// src/middleware/rbac.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
function requireRole(...allowedRoles) {
  return async (c, next) => {
    const user = c.get("user");
    if (!user) {
      return c.json({ error: "No autenticado" }, 401);
    }
    if (user.rol === "platform_admin" || allowedRoles.includes(user.rol)) {
      await next();
      return;
    }
    return c.json({
      error: "No tiene permisos para esta acci\xF3n",
      required: allowedRoles,
      current: user.rol
    }, 403);
  };
}
__name(requireRole, "requireRole");
var requirePlatformAdmin = requireRole("platform_admin");
var requireSuperAdmin = requireRole("staff");
var requireAdmin = requireRole("staff", "admin");
var requireModerator = requireRole("staff", "admin", "moderador");
var requireAuditor = requireRole("staff", "admin", "auditor");

// src/routes/tenants.ts
var tenantRoutes = new Hono2();
tenantRoutes.post("/", async (c) => {
  const db = createDb(c.env.DB);
  const body = await c.req.json();
  if (!body.nombre || !body.email_admin || !body.password) {
    return c.json({ error: "nombre, email_admin y password son requeridos" }, 400);
  }
  if (body.password.length < 6) {
    return c.json({ error: "La contrase\xF1a debe tener al menos 6 caracteres" }, 400);
  }
  const existing = await db.select().from(usuarios).where(eq(usuarios.correo, body.email_admin.toLowerCase().trim())).get();
  if (existing) {
    return c.json({ error: "Ya existe un usuario con ese email" }, 409);
  }
  const tenantId = generateId();
  const userId = generateId();
  const passwordHash = await hashPassword(body.password);
  await db.insert(tenants).values({
    id: tenantId,
    nombre: body.nombre,
    dominio: body.dominio || null,
    email_admin: body.email_admin.toLowerCase().trim(),
    plan: body.plan || "basic"
  }).run();
  await db.insert(usuarios).values({
    id: userId,
    tenant_id: tenantId,
    nombre: body.nombre,
    correo: body.email_admin.toLowerCase().trim(),
    password_hash: passwordHash,
    rol: "staff",
    primer_login: 1
  }).run();
  return c.json({
    tenant: { id: tenantId, nombre: body.nombre },
    admin: { id: userId, correo: body.email_admin },
    message: "Organizaci\xF3n registrada exitosamente"
  }, 201);
});
tenantRoutes.get("/me", authMiddleware, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const tenant = await db.select().from(tenants).where(eq(tenants.id, user.tenant_id)).get();
  if (!tenant) {
    return c.json({ error: "Tenant no encontrado" }, 404);
  }
  return c.json({
    id: tenant.id,
    nombre: tenant.nombre,
    dominio: tenant.dominio,
    email_admin: tenant.email_admin,
    plan: tenant.plan,
    videollamada_modo: tenant.videollamada_modo,
    activo: tenant.activo,
    created_at: tenant.created_at
  });
});
tenantRoutes.patch("/me", authMiddleware, requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  const updates = {};
  if (body.nombre) updates.nombre = body.nombre;
  if (body.dominio !== void 0) updates.dominio = body.dominio;
  if (body.videollamada_modo) {
    if (!["meeting", "webinar"].includes(body.videollamada_modo)) {
      return c.json({ error: 'videollamada_modo debe ser "meeting" o "webinar"' }, 400);
    }
    updates.videollamada_modo = body.videollamada_modo;
  }
  if (Object.keys(updates).length === 0) {
    return c.json({ error: "No hay campos para actualizar" }, 400);
  }
  await db.update(tenants).set(updates).where(eq(tenants.id, user.tenant_id)).run();
  return c.json({ message: "Organizaci\xF3n actualizada" });
});
var tenants_default = tenantRoutes;

// src/routes/usuarios.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_jwt();
init_crypto();
init_password();
var userRoutes = new Hono2();
userRoutes.use("/*", authMiddleware);
async function listarUsuariosConDetalle(db, tenantId, opts) {
  const { page, limit, search = "", rol = "" } = opts;
  const offset = (page - 1) * limit;
  const rawSearch = (search || "").trim();
  const esc = /* @__PURE__ */ __name((s) => s.replace(/[%_\\]/g, (m) => "\\" + m), "esc");
  const tokens = rawSearch ? rawSearch.split(/\s+/).filter(Boolean).slice(0, 8) : [];
  const searchCond = rawSearch ? sql`(
            (${usuarios.nombre} LIKE ${"%" + esc(rawSearch) + "%"} ESCAPE '\\'
             OR ${usuarios.correo} LIKE ${"%" + esc(rawSearch) + "%"} ESCAPE '\\'
             OR ${usuarios.empresa} LIKE ${"%" + esc(rawSearch) + "%"} ESCAPE '\\')
            ${tokens.length ? sql` OR ${sql.join(tokens.map((t) => sql`EXISTS (
                      SELECT 1 FROM ${inmuebles} i
                      WHERE i.tenant_id = ${usuarios.tenant_id}
                        AND i.usuario_id = ${usuarios.id}
                        AND i.inmueble LIKE ${"%" + esc(t) + "%"} ESCAPE '\\')`), sql` AND `)}` : sql``}
        )` : void 0;
  const conditions = [
    eq(usuarios.tenant_id, tenantId),
    eq(usuarios.activo, 1),
    ...rol ? [eq(usuarios.rol, rol)] : [],
    ...searchCond ? [searchCond] : []
  ];
  const results = await db.select({
    id: usuarios.id,
    nombre: usuarios.nombre,
    correo: usuarios.correo,
    telefono: usuarios.telefono,
    rol: usuarios.rol,
    coeficiente: usuarios.coeficiente,
    empresa: usuarios.empresa,
    activo: usuarios.activo,
    created_at: usuarios.created_at
  }).from(usuarios).where(and(...conditions)).limit(limit).offset(offset).all();
  const countResult = await db.select({ count: sql`count(*)` }).from(usuarios).where(and(...conditions)).get();
  const quorumResult = await db.select({ sum: sql`sum(coeficiente)` }).from(usuarios).where(and(eq(usuarios.tenant_id, tenantId), eq(usuarios.activo, 1), eq(usuarios.rol, "asistente"))).get();
  const porRolResult = await db.select({ rol: usuarios.rol, count: sql`count(*)` }).from(usuarios).where(and(eq(usuarios.tenant_id, tenantId), eq(usuarios.activo, 1))).groupBy(usuarios.rol).all();
  const nowGlobal = /* @__PURE__ */ new Date();
  const presenceWindowAgoGlobal = new Date(nowGlobal.getTime() - QUORUM_PRESENCE_MS).toISOString();
  const connectedResult = await db.select({ count: sql`count(distinct ${sesiones_asamblea.usuario_id})` }).from(sesiones_asamblea).innerJoin(usuarios, eq(sesiones_asamblea.usuario_id, usuarios.id)).where(and(
    eq(sesiones_asamblea.tenant_id, tenantId),
    sql`${sesiones_asamblea.desconectado_at} IS NULL`,
    sql`${sesiones_asamblea.last_seen_at} >= ${presenceWindowAgoGlobal}`,
    eq(usuarios.rol, "asistente")
  )).get();
  const activeSessions = await db.select({ usuario_id: sesiones_asamblea.usuario_id }).from(sesiones_asamblea).where(and(
    eq(sesiones_asamblea.tenant_id, tenantId),
    sql`${sesiones_asamblea.desconectado_at} IS NULL`,
    sql`${sesiones_asamblea.last_seen_at} >= ${presenceWindowAgoGlobal}`
  )).all();
  const activeUserIds = new Set(activeSessions.map((s) => s.usuario_id));
  const allInmuebles = await db.select({ usuario_id: inmuebles.usuario_id, inmueble: inmuebles.inmueble }).from(inmuebles).where(eq(inmuebles.tenant_id, tenantId)).all();
  const inmueblesByUser = /* @__PURE__ */ new Map();
  for (const inm of allInmuebles) {
    const list = inmueblesByUser.get(inm.usuario_id) || [];
    list.push(inm.inmueble);
    inmueblesByUser.set(inm.usuario_id, list);
  }
  const allPoderes = await db.select({
    representante_id: poderes.representante_id,
    representado_id: poderes.representado_id
  }).from(poderes).where(and(eq(poderes.tenant_id, tenantId), sql`${poderes.revocado_at} IS NULL`)).all();
  const allUsersForCoef = await db.select({ id: usuarios.id, coeficiente: usuarios.coeficiente }).from(usuarios).where(and(eq(usuarios.tenant_id, tenantId), eq(usuarios.activo, 1))).all();
  const userCoefMap = /* @__PURE__ */ new Map();
  for (const u of allUsersForCoef) userCoefMap.set(u.id, u.coeficiente || 0);
  const delegatedCoefByUser = /* @__PURE__ */ new Map();
  for (const p of allPoderes) {
    const current = delegatedCoefByUser.get(p.representante_id) || 0;
    delegatedCoefByUser.set(p.representante_id, current + (userCoefMap.get(p.representado_id) || 0));
  }
  const delegatedUserIds = new Set(allPoderes.map((p) => p.representado_id));
  const enhancedResults = results.map((u) => {
    const delegated = delegatedCoefByUser.get(u.id) || 0;
    const inmueblesList = inmueblesByUser.get(u.id);
    return {
      ...u,
      conectado: activeUserIds.has(u.id),
      inmuebles_list: inmueblesList ? inmueblesList.join(", ") : null,
      coeficiente_delegado: delegated,
      coeficiente_acumulado: (u.coeficiente || 0) + delegated,
      poder_delegado: delegatedUserIds.has(u.id)
    };
  });
  let connectedQuorum = 0;
  for (const uid of activeUserIds) {
    const baseCoef = userCoefMap.get(uid) || 0;
    const delegated = delegatedCoefByUser.get(uid) || 0;
    connectedQuorum += baseCoef + delegated;
  }
  return {
    data: enhancedResults,
    pagination: { page, limit, total: countResult?.count || 0, pages: Math.ceil((countResult?.count || 0) / limit) },
    stats: {
      totalQuorum: quorumResult?.sum || 0,
      connectedQuorum,
      connectedCount: connectedResult?.count || 0,
      totalUsers: countResult?.count || 0,
      // Padrón de asistentes (rol='asistente'): alinea las tarjetas con el quórum
      // (el DO y el censo solo cuentan asistentes). totalUsers sigue siendo global.
      totalAsistentes: porRolResult.find((r) => r.rol === "asistente")?.count ?? 0,
      porRol: Object.fromEntries(porRolResult.map((r) => [r.rol, r.count]))
    }
  };
}
__name(listarUsuariosConDetalle, "listarUsuariosConDetalle");
userRoutes.get("/", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const page = parseInt(c.req.query("page") || "1");
  const limit = Math.min(parseInt(c.req.query("limit") || "50"), 2e3);
  const offset = (page - 1) * limit;
  const search = c.req.query("search") || "";
  const rolFilter = c.req.query("rol") || "";
  const asambleaId = c.req.query("asamblea_id");
  if (asambleaId) {
    try {
      const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${asambleaId}`);
      const doStub = c.env.ASSEMBLY_DO.get(doId);
      const statusRes = await doStub.fetch(new Request("https://internal/status?roster=1"));
      if (statusRes.ok) {
        const statusData = await statusRes.json();
        const actualConnectedUsers = new Set(statusData.users.map((u) => u.userId));
        const ghostSessions = await db.select().from(sesiones_asamblea).where(and(
          eq(sesiones_asamblea.tenant_id, user.tenant_id),
          eq(sesiones_asamblea.asamblea_id, asambleaId),
          sql`${sesiones_asamblea.desconectado_at} IS NULL`
        )).all();
        const now = /* @__PURE__ */ new Date();
        const presenceWindowAgo = new Date(now.getTime() - QUORUM_PRESENCE_MS).toISOString();
        for (const session of ghostSessions) {
          const isTrulyAbsent = !actualConnectedUsers.has(session.usuario_id);
          const isHeartbeatExpired = session.last_seen_at && session.last_seen_at < presenceWindowAgo;
          if (isTrulyAbsent && isHeartbeatExpired) {
            await db.update(sesiones_asamblea).set({ desconectado_at: now.toISOString() }).where(eq(sesiones_asamblea.id, session.id)).run();
          }
        }
      }
    } catch (e) {
      console.error("Error syncing with DO:", e);
    }
  }
  const result = await listarUsuariosConDetalle(db, user.tenant_id, { page, limit, search, rol: rolFilter });
  return c.json(result);
});
userRoutes.post("/", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  if (!body.nombre || !body.correo || !body.password) {
    return c.json({ error: "nombre, correo y password son requeridos" }, 400);
  }
  const existing = await db.select().from(usuarios).where(and(
    eq(usuarios.tenant_id, user.tenant_id),
    eq(usuarios.correo, body.correo.toLowerCase().trim())
  )).get();
  if (existing) {
    return c.json({ error: "Ya existe un usuario con ese correo en esta organizaci\xF3n" }, 409);
  }
  const userId = generateId();
  const passwordHash = await hashPassword(body.password);
  await db.insert(usuarios).values({
    id: userId,
    tenant_id: user.tenant_id,
    nombre: body.nombre,
    correo: body.correo.toLowerCase().trim(),
    telefono: body.telefono || null,
    password_hash: passwordHash,
    rol: body.rol || "asistente",
    coeficiente: body.coeficiente ?? 1,
    empresa: body.empresa || null
  }).run();
  return c.json({ id: userId, message: "Usuario creado" }, 201);
});
userRoutes.patch("/:uid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const uid = c.req.param("uid");
  const body = await c.req.json();
  const target = await db.select().from(usuarios).where(and(eq(usuarios.id, uid), eq(usuarios.tenant_id, user.tenant_id))).get();
  if (!target) {
    return c.json({ error: "Usuario no encontrado" }, 404);
  }
  if (body.correo && body.correo.toLowerCase().trim() !== target.correo.toLowerCase()) {
    const existing = await db.select().from(usuarios).where(and(
      eq(usuarios.tenant_id, user.tenant_id),
      eq(usuarios.correo, body.correo.toLowerCase().trim())
    )).get();
    if (existing) {
      return c.json({ error: "Ya existe un usuario con ese correo en esta organizaci\xF3n" }, 409);
    }
  }
  const updates = {};
  if (body.nombre !== void 0) updates.nombre = body.nombre;
  if (body.correo !== void 0) updates.correo = body.correo.toLowerCase().trim();
  if (body.telefono !== void 0) updates.telefono = body.telefono;
  if (body.rol !== void 0) updates.rol = body.rol;
  if (body.coeficiente !== void 0) updates.coeficiente = body.coeficiente;
  if (body.empresa !== void 0) updates.empresa = body.empresa;
  if (body.clave_acceso !== void 0) updates.clave_acceso = body.clave_acceso;
  if (body.activo !== void 0) updates.activo = body.activo;
  if (body.clave_acceso && body.clave_acceso.trim() !== "") {
    updates.password_hash = await hashPassword(body.clave_acceso.trim());
  }
  if (Object.keys(updates).length === 0) {
    return c.json({ error: "No hay campos para actualizar" }, 400);
  }
  await db.update(usuarios).set(updates).where(and(eq(usuarios.id, uid), eq(usuarios.tenant_id, user.tenant_id))).run();
  return c.json({ message: "Usuario actualizado" });
});
userRoutes.delete("/:uid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const uid = c.req.param("uid");
  if (uid === user.id) {
    return c.json({ error: "No puede eliminar su propia cuenta" }, 400);
  }
  const target = await db.select().from(usuarios).where(and(eq(usuarios.id, uid), eq(usuarios.tenant_id, user.tenant_id))).get();
  if (!target) {
    return c.json({ error: "Usuario no encontrado" }, 404);
  }
  await db.update(usuarios).set({ activo: 0 }).where(and(eq(usuarios.id, uid), eq(usuarios.tenant_id, user.tenant_id))).run();
  return c.json({ message: "Usuario desactivado" });
});
userRoutes.get("/:uid/inmuebles", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const uid = c.req.param("uid");
  const props = await db.select().from(inmuebles).where(and(
    eq(inmuebles.tenant_id, user.tenant_id),
    eq(inmuebles.usuario_id, uid)
  )).all();
  return c.json({ data: props });
});
userRoutes.post("/:uid/inmuebles", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const uid = c.req.param("uid");
  const body = await c.req.json();
  if (!body.inmueble || body.coeficiente === void 0) {
    return c.json({ error: "inmueble y coeficiente son requeridos" }, 400);
  }
  const target = await db.select().from(usuarios).where(and(eq(usuarios.id, uid), eq(usuarios.tenant_id, user.tenant_id))).get();
  if (!target) {
    return c.json({ error: "Usuario no encontrado" }, 404);
  }
  const propId = generateId();
  await db.insert(inmuebles).values({
    id: propId,
    tenant_id: user.tenant_id,
    usuario_id: uid,
    inmueble: body.inmueble,
    coeficiente: body.coeficiente
  }).run();
  const allProps = await db.select().from(inmuebles).where(and(eq(inmuebles.tenant_id, user.tenant_id), eq(inmuebles.usuario_id, uid))).all();
  const totalCoef = allProps.reduce((sum, p) => sum + (p.coeficiente || 0), 0);
  await db.update(usuarios).set({ coeficiente: totalCoef }).where(eq(usuarios.id, uid)).run();
  return c.json({ id: propId, message: "Inmueble agregado", coeficiente_total: totalCoef }, 201);
});
userRoutes.delete("/:uid/inmuebles/:iid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const uid = c.req.param("uid");
  const iid = c.req.param("iid");
  const prop = await db.select().from(inmuebles).where(and(
    eq(inmuebles.id, iid),
    eq(inmuebles.tenant_id, user.tenant_id),
    eq(inmuebles.usuario_id, uid)
  )).get();
  if (!prop) {
    return c.json({ error: "Inmueble no encontrado" }, 404);
  }
  await db.delete(inmuebles).where(eq(inmuebles.id, iid)).run();
  const remaining = await db.select().from(inmuebles).where(and(eq(inmuebles.tenant_id, user.tenant_id), eq(inmuebles.usuario_id, uid))).all();
  const totalCoef = remaining.reduce((sum, p) => sum + (p.coeficiente || 0), 0);
  await db.update(usuarios).set({ coeficiente: totalCoef || 1 }).where(eq(usuarios.id, uid)).run();
  return c.json({ message: "Inmueble eliminado", coeficiente_total: totalCoef || 1 });
});
userRoutes.post("/regenerar-claves", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const targetUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(and(
    eq(usuarios.tenant_id, user.tenant_id),
    eq(usuarios.activo, 1),
    eq(usuarios.rol, "asistente")
  )).all();
  if (targetUsers.length === 0) {
    return c.json({ error: "No hay usuarios asistentes activos" }, 400);
  }
  let updated = 0;
  for (const u of targetUsers) {
    const tempPass = generateTempPassword();
    const passHash = await hashPassword(tempPass);
    await db.update(usuarios).set({ password_hash: passHash, clave_acceso: tempPass }).where(eq(usuarios.id, u.id)).run();
    updated++;
  }
  return c.json({
    message: `${updated} contrase\xF1as regeneradas exitosamente`,
    actualizados: updated
  });
});
userRoutes.get("/exportar", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.query("asamblea_id");
  const allUsers = await db.select().from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
  const allInmuebles = await db.select({
    usuario_id: inmuebles.usuario_id,
    inmueble: inmuebles.inmueble
  }).from(inmuebles).where(eq(inmuebles.tenant_id, user.tenant_id)).all();
  const inmueblesByUser = /* @__PURE__ */ new Map();
  for (const inm of allInmuebles) {
    const list = inmueblesByUser.get(inm.usuario_id) || [];
    list.push(inm.inmueble);
    inmueblesByUser.set(inm.usuario_id, list);
  }
  const headers = ["Nombre", "Correo", "Telefono", "Rol", "Coeficiente", "Unidad/Lote", "Clave de Acceso", "Enlace de Acceso Rapido"];
  const rows = [];
  for (const u of allUsers) {
    const magicToken = await signJwt(
      {
        sub: u.id,
        tid: user.tenant_id,
        rol: u.rol || "asistente",
        correo: u.correo,
        nombre: u.nombre,
        coeficiente: u.coeficiente || 1,
        jti: generateId(),
        is_magic_link: true,
        asamblea_id: asambleaId || void 0
      },
      c.env.JWT_SECRET,
      7 * 24 * 60 * 60
      // 7 days validity
    );
    const magicLinkUrl = `${c.env.APP_URL}/ingreso-rapido?token=${magicToken}`;
    rows.push([
      u.nombre,
      u.correo,
      u.telefono || "",
      u.rol,
      (u.coeficiente || 0).toFixed(6),
      (inmueblesByUser.get(u.id) || []).join(", "),
      u.clave_acceso || "",
      magicLinkUrl
    ]);
  }
  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(","))
  ].join("\n");
  c.header("Content-Type", "text/csv; charset=utf-8");
  c.header("Content-Disposition", 'attachment; filename="propietarios_export.csv"');
  return c.body("\uFEFF" + csvContent);
});
var usuarios_default = userRoutes;

// src/routes/importacion.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
init_password();

// src/lib/csv-parser.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var REQUIRED_COLUMNS = ["nombre", "inmueble", "coeficiente", "correo"];
var OPTIONAL_COLUMNS = ["telefono", "rol"];
var VALID_ROLES = ["asistente", "staff", "moderador", "admin", "auditor"];
function detectDelimiter(firstLine) {
  const commas = (firstLine.match(/,/g) || []).length;
  const semicolons = (firstLine.match(/;/g) || []).length;
  return semicolons > commas ? ";" : ",";
}
__name(detectDelimiter, "detectDelimiter");
function parseLine(line, delimiter) {
  const fields = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  fields.push(current.trim());
  return fields;
}
__name(parseLine, "parseLine");
function parseCSV(text2, maxRows = 5e3) {
  const lines = text2.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").filter((l) => l.trim());
  if (lines.length < 2) {
    return { rows: [], errors: [{ fila: 0, campo: "", valor: "", error: "El archivo est\xE1 vac\xEDo o no tiene datos" }], delimiter: "," };
  }
  const delimiter = detectDelimiter(lines[0]);
  const headerLine = lines[0].toLowerCase().replace(/\s+/g, "");
  const headers = parseLine(headerLine, delimiter).map(
    (h) => h.replace(/['"]/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  );
  for (const col of REQUIRED_COLUMNS) {
    if (!headers.includes(col)) {
      return {
        rows: [],
        errors: [{ fila: 1, campo: col, valor: "", error: `Columna requerida '${col}' no encontrada. Columnas encontradas: ${headers.join(", ")}` }],
        delimiter
      };
    }
  }
  const colIndex = {};
  for (const col of [...REQUIRED_COLUMNS, ...OPTIONAL_COLUMNS]) {
    const idx = headers.indexOf(col);
    if (idx !== -1) colIndex[col] = idx;
  }
  const rows = [];
  const errors = [];
  const dataLines = lines.slice(1, maxRows + 1);
  for (let i = 0; i < dataLines.length; i++) {
    const lineNum = i + 2;
    const fields = parseLine(dataLines[i], delimiter);
    const nombre = fields[colIndex["nombre"]] || "";
    const inmueble = fields[colIndex["inmueble"]] || "";
    const coefStr = fields[colIndex["coeficiente"]] || "";
    const correo = fields[colIndex["correo"]] || "";
    const telefono = colIndex["telefono"] !== void 0 ? fields[colIndex["telefono"]] || "" : "";
    const rolRaw = colIndex["rol"] !== void 0 ? fields[colIndex["rol"]] || "" : "";
    const rol = rolRaw.trim().toLowerCase() || "asistente";
    let hasError = false;
    if (!nombre.trim()) {
      errors.push({ fila: lineNum, campo: "nombre", valor: nombre, error: "Nombre no puede estar vac\xEDo" });
      hasError = true;
    } else if (nombre.length > 200) {
      errors.push({ fila: lineNum, campo: "nombre", valor: nombre.slice(0, 50) + "...", error: "Nombre excede 200 caracteres" });
      hasError = true;
    }
    if (!inmueble.trim()) {
      errors.push({ fila: lineNum, campo: "inmueble", valor: inmueble, error: "Inmueble no puede estar vac\xEDo" });
      hasError = true;
    } else if (inmueble.length > 100) {
      errors.push({ fila: lineNum, campo: "inmueble", valor: inmueble.slice(0, 50) + "...", error: "Inmueble excede 100 caracteres" });
      hasError = true;
    }
    if (!VALID_ROLES.includes(rol)) {
      errors.push({ fila: lineNum, campo: "rol", valor: rol, error: `Rol inv\xE1lido. Roles permitidos: ${VALID_ROLES.join(", ")}` });
      hasError = true;
    }
    let coeficiente = 0;
    const cleanCoef = coefStr.replace("%", "").replace(",", ".").trim();
    coeficiente = parseFloat(cleanCoef);
    if (isNaN(coeficiente)) {
      errors.push({ fila: lineNum, campo: "coeficiente", valor: coefStr, error: "Coeficiente debe ser un n\xFAmero v\xE1lido" });
      hasError = true;
    } else {
      coeficiente = coeficiente / 100;
    }
    if (rol === "asistente") {
      if (coeficiente <= 0) {
        errors.push({ fila: lineNum, campo: "coeficiente", valor: coefStr, error: "Coeficiente debe ser mayor que 0 para asistentes" });
        hasError = true;
      }
    } else {
      coeficiente = 0;
    }
    if (!correo.trim() || !EMAIL_REGEX.test(correo.trim())) {
      errors.push({ fila: lineNum, campo: "correo", valor: correo, error: "Formato de email inv\xE1lido" });
      hasError = true;
    }
    if (telefono && telefono.length > 30) {
      errors.push({ fila: lineNum, campo: "telefono", valor: telefono.slice(0, 30) + "...", error: "Tel\xE9fono excede 30 caracteres" });
      hasError = true;
    }
    if (!hasError) {
      rows.push({
        nombre: nombre.trim(),
        inmueble: inmueble.trim(),
        coeficiente,
        correo: correo.trim().toLowerCase(),
        telefono: telefono.trim(),
        rol
      });
    }
  }
  return { rows, errors, delimiter };
}
__name(parseCSV, "parseCSV");
function consolidateOwners(rows) {
  const map = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const existing = map.get(row.correo);
    if (existing) {
      existing.coeficiente_total += row.coeficiente;
      existing.inmuebles.push({ inmueble: row.inmueble, coeficiente: row.coeficiente });
      if (!existing.telefono && row.telefono) existing.telefono = row.telefono;
    } else {
      map.set(row.correo, {
        nombre: row.nombre,
        correo: row.correo,
        telefono: row.telefono,
        coeficiente_total: row.coeficiente,
        rol: row.rol,
        inmuebles: [{ inmueble: row.inmueble, coeficiente: row.coeficiente }]
      });
    }
  }
  return Array.from(map.values());
}
__name(consolidateOwners, "consolidateOwners");
function generateTemplate() {
  return `Nombre,Inmueble,Coeficiente,Correo,Telefono,Rol
Mar\xEDa L\xF3pez G\xF3mez,Apto 301,2.5,maria.lopez@email.com,+57 300 123 4567,asistente
Carlos Ruiz P\xE9rez,Apto 302,2.5,carlos.ruiz@email.com,+57 311 987 6543,asistente
Empresa XYZ S.A.S.,Local 101,4.5,admin@empresaxyz.com,,asistente
Juan Garc\xEDa Torres,Apto 101,1.85,juan.garcia@email.com,+57 320 456 7890,asistente
Pedro Admin,,0,pedro@email.com,,staff`;
}
__name(generateTemplate, "generateTemplate");

// src/routes/importacion.ts
var importRoutes = new Hono2();
importRoutes.use("/*", authMiddleware);
importRoutes.get("/plantilla", async (c) => {
  const csv = generateTemplate();
  c.header("Content-Type", "text/csv; charset=utf-8");
  c.header("Content-Disposition", 'attachment; filename="plantilla_propietarios.csv"');
  return c.body("\uFEFF" + csv);
});
importRoutes.post("/preview", requireAdmin, async (c) => {
  const formData = await c.req.formData();
  const file = formData.get("archivo");
  const full = formData.get("full") === "true";
  if (!file) {
    return c.json({ error: "Archivo CSV requerido" }, 400);
  }
  const maxRows = parseInt(c.env.CSV_MAX_ROWS) || 5e3;
  const text2 = await file.text();
  const { rows, errors, delimiter } = parseCSV(text2, maxRows);
  const owners = consolidateOwners(rows);
  const asistentesOwners = owners.filter((o) => o.rol === "asistente");
  const sumaCoeficientes = asistentesOwners.reduce((sum, o) => sum + o.coeficiente_total, 0);
  if (asistentesOwners.length > 0 && Math.abs(sumaCoeficientes - 1) > 1e-4) {
    errors.push({
      fila: 0,
      campo: "coeficiente_total",
      valor: (sumaCoeficientes * 100).toFixed(4) + "%",
      error: "La suma total de coeficientes de los asistentes en el archivo debe ser exactamente 100%"
    });
  }
  if (full) {
    return c.json({
      archivo: file.name,
      total_filas: rows.length + errors.length,
      filas_validas: rows.length,
      errores_validacion: errors.length,
      propietarios_unicos: owners.length,
      suma_coeficientes: parseFloat(sumaCoeficientes.toFixed(6)),
      owners: owners.map((o) => ({
        nombre: o.nombre,
        correo: o.correo,
        telefono: o.telefono,
        coeficiente_total: o.coeficiente_total,
        rol: o.rol,
        inmuebles: o.inmuebles
      })),
      errores: errors
    });
  }
  return c.json({
    archivo: file.name,
    delimitador_detectado: delimiter,
    total_filas: rows.length + errors.length,
    filas_validas: rows.length,
    errores_validacion: errors.length,
    propietarios_unicos: owners.length,
    suma_coeficientes: parseFloat(sumaCoeficientes.toFixed(6)),
    preview: owners.slice(0, 10).map((o) => ({
      nombre: o.nombre,
      correo: o.correo,
      telefono: o.telefono,
      coeficiente_total: o.coeficiente_total,
      inmuebles: o.inmuebles
    })),
    errores: errors.slice(0, 20)
  });
});
importRoutes.post("/ejecutar", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const formData = await c.req.formData();
  const file = formData.get("archivo");
  const actualizarSiExiste = formData.get("actualizar_si_existe") === "true";
  if (!file) {
    return c.json({ error: "Archivo CSV requerido" }, 400);
  }
  const maxRows = parseInt(c.env.CSV_MAX_ROWS) || 5e3;
  const text2 = await file.text();
  const { rows, errors } = parseCSV(text2, maxRows);
  const owners = consolidateOwners(rows);
  const asistentesOwners = owners.filter((o) => o.rol === "asistente");
  const sumaCoeficientes = asistentesOwners.reduce((sum, o) => sum + o.coeficiente_total, 0);
  if (asistentesOwners.length > 0 && Math.abs(sumaCoeficientes - 1) > 1e-4) {
    return c.json({ error: `La suma total de coeficientes de los asistentes debe ser exactamente 100%. Actual: ${(sumaCoeficientes * 100).toFixed(4)}%` }, 400);
  }
  let insertados = 0;
  let actualizados = 0;
  let omitidos = 0;
  const credenciales = [];
  for (const owner of owners) {
    const existing = await db.select().from(usuarios).where(and(
      eq(usuarios.tenant_id, user.tenant_id),
      eq(usuarios.correo, owner.correo)
    )).get();
    if (existing) {
      if (actualizarSiExiste) {
        await db.update(usuarios).set({
          coeficiente: owner.coeficiente_total,
          telefono: owner.telefono || existing.telefono,
          nombre: owner.nombre,
          rol: owner.rol,
          clave_acceso: owner.clave_acceso || existing.clave_acceso
          // Keep existing if not provided
        }).where(eq(usuarios.id, existing.id)).run();
        await db.delete(inmuebles).where(and(
          eq(inmuebles.tenant_id, user.tenant_id),
          eq(inmuebles.usuario_id, existing.id)
        )).run();
        for (let i = 0; i < owner.inmuebles.length; i++) {
          const prop = owner.inmuebles[i];
          await db.insert(inmuebles).values({
            id: generateId(),
            tenant_id: user.tenant_id,
            usuario_id: existing.id,
            inmueble: prop.inmueble,
            coeficiente: prop.coeficiente,
            orden: i
          }).run();
        }
        actualizados++;
      } else {
        omitidos++;
      }
      continue;
    }
    const tempPassword = generateTempPassword();
    const passwordHash = await hashPassword(tempPassword);
    const userId = generateId();
    await db.insert(usuarios).values({
      id: userId,
      tenant_id: user.tenant_id,
      nombre: owner.nombre,
      correo: owner.correo,
      telefono: owner.telefono || null,
      password_hash: passwordHash,
      clave_acceso: tempPassword,
      rol: owner.rol,
      coeficiente: owner.coeficiente_total,
      primer_login: 0
    }).run();
    for (let i = 0; i < owner.inmuebles.length; i++) {
      const prop = owner.inmuebles[i];
      await db.insert(inmuebles).values({
        id: generateId(),
        tenant_id: user.tenant_id,
        usuario_id: userId,
        inmueble: prop.inmueble,
        coeficiente: prop.coeficiente,
        orden: i
      }).run();
    }
    credenciales.push({
      correo: owner.correo,
      password: tempPassword,
      nombre: owner.nombre
    });
    insertados++;
  }
  const importId = generateId();
  await db.insert(importaciones).values({
    id: importId,
    tenant_id: user.tenant_id,
    archivo_nombre: file.name,
    total_filas: rows.length + errors.length,
    insertados,
    actualizados,
    omitidos,
    errores: errors.length,
    errores_detalle: errors.length > 0 ? JSON.stringify(errors) : null,
    usuario_id: user.id
  }).run();
  const allUsers = await db.select({ coef: usuarios.coeficiente }).from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
  const sumaTotal = allUsers.reduce((sum, u) => sum + (u.coef || 0), 0);
  return c.json({
    import_id: importId,
    total: rows.length + errors.length,
    insertados,
    actualizados,
    omitidos_duplicados: omitidos,
    errores_validacion: errors.length,
    errores_detalle: errors.slice(0, 50),
    suma_coeficientes_total: parseFloat(sumaTotal.toFixed(6)),
    advertencia_coeficientes: Math.abs(sumaTotal - 1) > 1e-3 ? `La suma de coeficientes es ${(sumaTotal * 100).toFixed(4)}% (se esperaba ~100%)` : null,
    credenciales_generadas: credenciales.length,
    credenciales
  }, 201);
});
importRoutes.post("/ejecutar-lote", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  if (!body.owners || !Array.isArray(body.owners) || body.owners.length === 0) {
    return c.json({ error: "Se requiere un array de owners" }, 400);
  }
  if (body.owners.length > 100) {
    return c.json({ error: "M\xE1ximo 100 usuarios por lote" }, 400);
  }
  let insertados = 0;
  let actualizados = 0;
  let omitidos = 0;
  const credenciales = [];
  for (const owner of body.owners) {
    const existing = await db.select().from(usuarios).where(and(
      eq(usuarios.tenant_id, user.tenant_id),
      eq(usuarios.correo, owner.correo)
    )).get();
    if (existing) {
      if (body.actualizar_si_existe) {
        await db.update(usuarios).set({
          coeficiente: owner.coeficiente_total,
          telefono: owner.telefono || existing.telefono,
          nombre: owner.nombre,
          rol: owner.rol
        }).where(eq(usuarios.id, existing.id)).run();
        await db.delete(inmuebles).where(and(
          eq(inmuebles.tenant_id, user.tenant_id),
          eq(inmuebles.usuario_id, existing.id)
        )).run();
        for (let i = 0; i < owner.inmuebles.length; i++) {
          const prop = owner.inmuebles[i];
          await db.insert(inmuebles).values({
            id: generateId(),
            tenant_id: user.tenant_id,
            usuario_id: existing.id,
            inmueble: prop.inmueble,
            coeficiente: prop.coeficiente,
            orden: i
          }).run();
        }
        actualizados++;
      } else {
        omitidos++;
      }
      continue;
    }
    const tempPassword = generateTempPassword();
    const passwordHash = await hashPassword(tempPassword);
    const userId = generateId();
    await db.insert(usuarios).values({
      id: userId,
      tenant_id: user.tenant_id,
      nombre: owner.nombre,
      correo: owner.correo,
      telefono: owner.telefono || null,
      password_hash: passwordHash,
      clave_acceso: tempPassword,
      rol: owner.rol,
      coeficiente: owner.coeficiente_total,
      primer_login: 0
    }).run();
    for (let i = 0; i < owner.inmuebles.length; i++) {
      const prop = owner.inmuebles[i];
      await db.insert(inmuebles).values({
        id: generateId(),
        tenant_id: user.tenant_id,
        usuario_id: userId,
        inmueble: prop.inmueble,
        coeficiente: prop.coeficiente,
        orden: i
      }).run();
    }
    credenciales.push({
      correo: owner.correo,
      password: tempPassword,
      nombre: owner.nombre
    });
    insertados++;
  }
  return c.json({
    insertados,
    actualizados,
    omitidos,
    credenciales,
    chunk_index: body.chunk_index
  });
});
importRoutes.post("/finalizar-lote", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  await db.insert(importaciones).values({
    id: body.import_id,
    tenant_id: user.tenant_id,
    archivo_nombre: body.archivo_nombre,
    total_filas: body.total_filas,
    insertados: body.insertados,
    actualizados: body.actualizados,
    omitidos: body.omitidos,
    errores: body.errores,
    errores_detalle: body.errores_detalle ? JSON.stringify(body.errores_detalle) : null,
    usuario_id: user.id
  }).run();
  const allUsers = await db.select({ coef: usuarios.coeficiente }).from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
  const sumaTotal = allUsers.reduce((sum, u) => sum + (u.coef || 0), 0);
  return c.json({
    import_id: body.import_id,
    total: body.total_filas,
    insertados: body.insertados,
    actualizados: body.actualizados,
    omitidos_duplicados: body.omitidos,
    errores_validacion: body.errores,
    errores_detalle: body.errores_detalle || [],
    suma_coeficientes_total: parseFloat(sumaTotal.toFixed(6)),
    advertencia_coeficientes: Math.abs(sumaTotal - 1) > 1e-3 ? `La suma de coeficientes es ${(sumaTotal * 100).toFixed(4)}% (se esperaba ~100%)` : null,
    credenciales_generadas: body.insertados
  }, 201);
});
importRoutes.get("/historial", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const history = await db.select().from(importaciones).where(eq(importaciones.tenant_id, user.tenant_id)).orderBy(desc(importaciones.created_at)).all();
  return c.json({ data: history });
});
importRoutes.get("/:id/reporte", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const importId = c.req.param("id");
  const record = await db.select().from(importaciones).where(and(
    eq(importaciones.id, importId),
    eq(importaciones.tenant_id, user.tenant_id)
  )).get();
  if (!record) {
    return c.json({ error: "Importaci\xF3n no encontrada" }, 404);
  }
  return c.json({
    ...record,
    errores_detalle: record.errores_detalle ? JSON.parse(record.errores_detalle) : []
  });
});
var importacion_default = importRoutes;

// src/routes/asambleas.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();

// src/lib/sesiones.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
async function registrarSesionAsamblea(db, env2, opts) {
  const existing = await db.select({ id: sesiones_asamblea.id }).from(sesiones_asamblea).where(and(
    eq(sesiones_asamblea.tenant_id, opts.tenantId),
    eq(sesiones_asamblea.asamblea_id, opts.asambleaId),
    eq(sesiones_asamblea.usuario_id, opts.userId),
    sql`${sesiones_asamblea.desconectado_at} IS NULL`
  )).get();
  if (existing) {
    await db.update(sesiones_asamblea).set({ last_seen_at: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(sesiones_asamblea.id, existing.id)).run();
    await notifyParticipantJoined(env2, opts);
    return { session_id: existing.id, ya_existia: true };
  }
  const sessionId = generateId();
  try {
    await db.insert(sesiones_asamblea).values({
      id: sessionId,
      tenant_id: opts.tenantId,
      asamblea_id: opts.asambleaId,
      usuario_id: opts.userId,
      realtimekit_participant_id: opts.realtimekitParticipantId || null,
      last_seen_at: (/* @__PURE__ */ new Date()).toISOString()
    }).run();
  } catch {
    await notifyParticipantJoined(env2, opts);
    return { ya_existia: true };
  }
  await notifyParticipantJoined(env2, opts);
  return { session_id: sessionId, ya_existia: false };
}
__name(registrarSesionAsamblea, "registrarSesionAsamblea");
async function notifyParticipantJoined(env2, opts) {
  try {
    const doId = env2.ASSEMBLY_DO.idFromName(`assembly:${opts.tenantId}:${opts.asambleaId}`);
    const doStub = env2.ASSEMBLY_DO.get(doId);
    await doStub.fetch(new Request("https://internal/participant-joined", {
      method: "POST",
      body: JSON.stringify({
        userId: opts.userId,
        participantId: opts.realtimekitParticipantId || "",
        nombre: opts.nombre || "Participante",
        coeficiente: opts.coeficiente || 0,
        rol: opts.rol || "asistente"
      })
    }));
  } catch {
  }
}
__name(notifyParticipantJoined, "notifyParticipantJoined");

// src/routes/asambleas.ts
var asambleaRoutes = new Hono2();
var MODOS_VIDEO = ["meeting", "webinar"];
async function crearMeetingRealtimeKit(env2, tenant, asamblea) {
  if (!env2.CLOUDFLARE_ACCOUNT_ID || !env2.CLOUDFLARE_API_TOKEN || !env2.REALTIMEKIT_APP_ID) return null;
  try {
    const aiEnabled = env2.TRANSCRIPTION_ENABLED !== "false";
    const apiRes = await fetch(`${env2.REALTIMEKIT_API_URL}/${env2.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${env2.REALTIMEKIT_APP_ID}/meetings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${env2.CLOUDFLARE_API_TOKEN}`
      },
      body: JSON.stringify({
        title: asamblea.nombre,
        // Post-meeting transcription + AI summary (Spanish).
        // Requires transcription_enabled: true on participant presets (configured in RealtimeKit).
        transcribe_on_end: aiEnabled,
        summarize_on_end: aiEnabled,
        ai_config: { transcription: { language: "es" } }
      })
    });
    const resJson = await apiRes.json();
    if (!apiRes.ok || !resJson.success) {
      console.error("Cloudflare RealtimeKit API Error:", JSON.stringify({
        status: apiRes.status,
        statusText: apiRes.statusText,
        errors: resJson.errors,
        messages: resJson.messages
      }));
      return null;
    }
    if (resJson.data) {
      const meetingId = resJson.data.name || resJson.data.id;
      return { meetingId, meetingUrl: `${env2.APP_URL}/asambleas/${asamblea.id}/sala` };
    }
    return null;
  } catch (err) {
    console.error("Failed to create RealtimeKit meeting", err);
    return null;
  }
}
__name(crearMeetingRealtimeKit, "crearMeetingRealtimeKit");
async function terminarMeetingRealtimeKit(env2, meetingId) {
  if (!env2.CLOUDFLARE_ACCOUNT_ID || !env2.CLOUDFLARE_API_TOKEN || !env2.REALTIMEKIT_APP_ID) return;
  const baseUrl = `${env2.REALTIMEKIT_API_URL}/${env2.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${env2.REALTIMEKIT_APP_ID}/meetings/${meetingId}`;
  const headers = { "Content-Type": "application/json", "Authorization": `Bearer ${env2.CLOUDFLARE_API_TOKEN}` };
  try {
    await fetch(`${baseUrl}/active-session/kick-all`, { method: "POST", headers, body: JSON.stringify({}) });
  } catch {
  }
  try {
    await fetch(baseUrl, { method: "PATCH", headers, body: JSON.stringify({ status: "INACTIVE" }) });
  } catch {
  }
}
__name(terminarMeetingRealtimeKit, "terminarMeetingRealtimeKit");
async function cerrarAsambleaCompleta(db, env2, asamblea, opts) {
  if (asamblea.realtimekit_meeting_id) {
    try {
      const active = await getActiveRecording(env2, asamblea.realtimekit_meeting_id);
      if (active && ["INVOKED", "RECORDING", "PAUSED"].includes(active.status)) {
        await fetch(
          `${env2.REALTIMEKIT_API_URL}/${env2.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${env2.REALTIMEKIT_APP_ID}/recordings/${active.id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${env2.CLOUDFLARE_API_TOKEN}` },
            body: JSON.stringify({ action: "stop" })
          }
        );
      }
    } catch {
    }
    try {
      await terminarMeetingRealtimeKit(env2, asamblea.realtimekit_meeting_id);
    } catch {
    }
  }
  let doMetrics = null;
  try {
    const doId = env2.ASSEMBLY_DO.idFromName(`assembly:${asamblea.tenant_id}:${asamblea.id}`);
    const doStub = env2.ASSEMBLY_DO.get(doId);
    await doStub.fetch(new Request("https://internal/broadcast-cierre", { method: "POST", body: JSON.stringify({}) }));
    const metRes = await doStub.fetch(new Request("https://internal/session-metrics"));
    if (metRes.ok) doMetrics = await metRes.json();
  } catch {
  }
  try {
    await db.update(sesiones_asamblea).set({ desconectado_at: sql`${sesiones_asamblea.last_seen_at}` }).where(and(
      eq(sesiones_asamblea.asamblea_id, asamblea.id),
      sql`${sesiones_asamblea.desconectado_at} IS NULL`
    )).run();
  } catch {
  }
  let metricasSesion = null;
  try {
    const pmRes = await db.select({
      pm: sql`ROUND(SUM(CASE WHEN ${sesiones_asamblea.desconectado_at} IS NOT NULL
                THEN MAX(unixepoch(${sesiones_asamblea.desconectado_at}) - unixepoch(${sesiones_asamblea.conectado_at}), 0)
                ELSE 0 END) / 60.0, 2)`
    }).from(sesiones_asamblea).where(eq(sesiones_asamblea.asamblea_id, asamblea.id)).get();
    const participantMinutes = pmRes?.pm || 0;
    const durMin = asamblea.activada_at ? (Date.now() - new Date(asamblea.activada_at).getTime()) / 6e4 : 0;
    const modoVideo = asamblea.videollamada_modo || "meeting";
    const presenterMinutes = Math.min(5, doMetrics?.peak_connections || 1) * durMin;
    const viewerMinutes = Math.max(0, participantMinutes - presenterMinutes);
    const costoParticipantMin = modoVideo === "webinar" ? presenterMinutes * 2e-3 + viewerMinutes * 5e-4 : participantMinutes * 2e-3;
    const bitrateAvg = modoVideo === "webinar" ? 1.7 : 3;
    const egressGb = viewerMinutes * 60 * bitrateAvg / 8 / 1024;
    const costoEgress = Math.max(0, egressGb - 33) * 0.05;
    metricasSesion = JSON.stringify({
      duracion_minutos: parseFloat(durMin.toFixed(1)),
      participant_minutes: parseFloat(participantMinutes.toFixed(1)),
      peak_connections: doMetrics?.peak_connections || 0,
      total_chat_messages: doMetrics?.total_chat_messages || 0,
      total_votaciones: doMetrics?.total_votaciones || 0,
      total_preguntas: doMetrics?.total_preguntas || 0,
      egress_gb_estimado: parseFloat(egressGb.toFixed(3)),
      costo_participant_min_usd: parseFloat(costoParticipantMin.toFixed(4)),
      costo_egress_usd: parseFloat(costoEgress.toFixed(4)),
      costo_total_estimado_usd: parseFloat((costoParticipantMin + costoEgress).toFixed(4)),
      video_mode: modoVideo,
      preset_viewer: modoVideo === "webinar" ? "webinar_viewer (audio)" : "group_call_participant"
    });
  } catch {
  }
  await db.update(asambleas).set({
    estado: "cerrada",
    cerrada_at: (/* @__PURE__ */ new Date()).toISOString(),
    metricas_sesion: metricasSesion
  }).where(eq(asambleas.id, asamblea.id)).run();
  try {
    await env2.SESSIONS.delete(`asamblea:${asamblea.id}:meta`);
  } catch {
  }
  const activePoderes = await db.select({ id: poderes.id }).from(poderes).where(and(
    eq(poderes.asamblea_id, asamblea.id),
    eq(poderes.tenant_id, asamblea.tenant_id),
    sql`${poderes.revocado_at} IS NULL`
  )).all();
  if (activePoderes.length > 0) {
    await db.update(poderes).set({
      revocado_at: (/* @__PURE__ */ new Date()).toISOString()
    }).where(and(
      eq(poderes.asamblea_id, asamblea.id),
      eq(poderes.tenant_id, asamblea.tenant_id),
      sql`${poderes.revocado_at} IS NULL`
    )).run();
  }
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: asamblea.tenant_id,
    asamblea_id: asamblea.id,
    usuario_id: opts.usuarioId || null,
    accion: "asamblea_cerrada",
    detalle: JSON.stringify({ poderes_revocados: activePoderes.length, origen: opts.origen })
  }).run();
  return { poderes_revocados: activePoderes.length };
}
__name(cerrarAsambleaCompleta, "cerrarAsambleaCompleta");
async function buildCensoSnapshot(db, tenantId, asamblea) {
  const allUsers = await db.select({
    id: usuarios.id,
    coeficiente: usuarios.coeficiente,
    rol: usuarios.rol
  }).from(usuarios).where(and(eq(usuarios.tenant_id, tenantId), eq(usuarios.activo, 1))).all();
  const asistentes = allUsers.filter((u) => u.rol === "asistente");
  const coefById = new Map(allUsers.map((u) => [u.id, u.coeficiente || 0]));
  const activePowers = await db.select().from(poderes).where(and(
    eq(poderes.tenant_id, tenantId),
    eq(poderes.asamblea_id, asamblea.id),
    sql`${poderes.revocado_at} IS NULL`
  )).all();
  const poderesMap = {};
  for (const p of activePowers) {
    poderesMap[p.representado_id] = {
      representante_id: p.representante_id,
      coeficiente: coefById.get(p.representado_id) || 0
    };
  }
  return {
    total_coeficientes: asistentes.reduce((s, u) => s + (u.coeficiente || 0), 0),
    total_asistentes: asistentes.length,
    quorum_minimo: asamblea.quorum_minimo_porcentaje || 0,
    poderes: poderesMap
  };
}
__name(buildCensoSnapshot, "buildCensoSnapshot");
asambleaRoutes.get("/:id/calendar.ics", async (c) => {
  const db = createDb(c.env.DB);
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(eq(asambleas.id, id)).get();
  if (!asamblea) return c.json({ error: "Not found" }, 404);
  const calStartDate = asamblea.fecha_programada ? new Date(asamblea.fecha_programada) : /* @__PURE__ */ new Date();
  const calEndDate = new Date(calStartDate.getTime() + 2 * 60 * 60 * 1e3);
  const toICSDate = /* @__PURE__ */ __name((d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z", "toICSDate");
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Vezzino//ES
CALSCALE:GREGORIAN
BEGIN:VEVENT
SUMMARY:Asamblea: ${asamblea.nombre}
DTSTART:${toICSDate(calStartDate)}
DTEND:${toICSDate(calEndDate)}
DESCRIPTION:Ingresa a la asamblea en Vezzino.
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;
  return c.text(icsContent, 200, {
    "Content-Type": "text/calendar",
    "Content-Disposition": `attachment; filename="asamblea-${id}.ics"`
  });
});
asambleaRoutes.use("/*", authMiddleware);
asambleaRoutes.get("/", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const list = await db.select().from(asambleas).where(eq(asambleas.tenant_id, user.tenant_id)).orderBy(desc(asambleas.created_at)).all();
  return c.json({ data: list });
});
asambleaRoutes.post("/", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  if (!body.nombre) {
    return c.json({ error: "nombre es requerido" }, 400);
  }
  if (body.videollamada_modo != null && !MODOS_VIDEO.includes(body.videollamada_modo)) {
    return c.json({ error: 'videollamada_modo debe ser "meeting" o "webinar"' }, 400);
  }
  const id = generateId();
  await db.insert(asambleas).values({
    id,
    tenant_id: user.tenant_id,
    nombre: body.nombre,
    descripcion: body.descripcion || null,
    usa_coeficientes: body.usa_coeficientes ? 1 : 0,
    quorum_minimo_porcentaje: body.quorum_minimo_porcentaje ?? 0,
    fecha_programada: body.fecha_programada || null,
    videollamada_modo: body.videollamada_modo || null
  }).run();
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    asamblea_id: id,
    usuario_id: user.id,
    accion: "asamblea_creada",
    detalle: JSON.stringify({ nombre: body.nombre })
  }).run();
  return c.json({ id, message: "Asamblea creada" }, 201);
});
asambleaRoutes.get("/:id", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  return c.json(asamblea);
});
asambleaRoutes.patch("/:id", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const body = await c.req.json();
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (asamblea.estado === "cerrada") return c.json({ error: "Asamblea cerrada, no se puede editar" }, 400);
  const updates = {};
  if (body.nombre !== void 0) updates.nombre = body.nombre;
  if (body.descripcion !== void 0) updates.descripcion = body.descripcion;
  if (body.usa_coeficientes !== void 0) updates.usa_coeficientes = body.usa_coeficientes ? 1 : 0;
  if (body.quorum_minimo_porcentaje !== void 0) updates.quorum_minimo_porcentaje = body.quorum_minimo_porcentaje;
  if (body.videollamada_modo !== void 0) {
    if (body.videollamada_modo !== null && !MODOS_VIDEO.includes(body.videollamada_modo)) {
      return c.json({ error: 'videollamada_modo debe ser "meeting" o "webinar"' }, 400);
    }
    updates.videollamada_modo = body.videollamada_modo;
  }
  if (body.fecha_programada !== void 0) updates.fecha_programada = body.fecha_programada;
  if (body.recordatorio_1dia !== void 0) updates.recordatorio_1dia = body.recordatorio_1dia ? 1 : 0;
  if (body.recordatorio_1hora !== void 0) updates.recordatorio_1hora = body.recordatorio_1hora ? 1 : 0;
  if (body.invitacion_asunto !== void 0) updates.invitacion_asunto = body.invitacion_asunto;
  if (body.invitacion_html !== void 0) updates.invitacion_html = body.invitacion_html;
  if (body.invitacion_config !== void 0) updates.invitacion_config = body.invitacion_config;
  if (Object.keys(updates).length === 0) return c.json({ error: "No hay campos para actualizar" }, 400);
  await db.update(asambleas).set(updates).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).run();
  return c.json({ message: "Asamblea actualizada" });
});
asambleaRoutes.post("/:id/activar", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (asamblea.estado !== "borrador") return c.json({ error: "Solo se puede activar desde estado borrador" }, 400);
  await db.update(asambleas).set({
    estado: "activa",
    activada_at: (/* @__PURE__ */ new Date()).toISOString()
  }).where(eq(asambleas.id, id)).run();
  try {
    await c.env.SESSIONS.delete(`asamblea:${id}:meta`);
  } catch {
  }
  const censo = await buildCensoSnapshot(db, user.tenant_id, asamblea);
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  await doStub.fetch(new Request("https://internal/init", {
    method: "POST",
    body: JSON.stringify({
      asamblea_id: id,
      tenant_id: user.tenant_id,
      meeting_id: null,
      censo
    })
  }));
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    asamblea_id: id,
    usuario_id: user.id,
    accion: "asamblea_activada"
  }).run();
  return c.json({ message: "Asamblea activada", meeting_url: `${c.env.APP_URL}/asambleas/${id}/sala` });
});
asambleaRoutes.post("/:id/cerrar", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (asamblea.estado !== "activa") return c.json({ error: "Solo se puede cerrar una asamblea activa" }, 400);
  const result = await cerrarAsambleaCompleta(db, c.env, asamblea, { usuarioId: user.id, origen: "manual" });
  return c.json({ message: "Asamblea cerrada", poderes_revocados: result.poderes_revocados });
});
asambleaRoutes.get("/:id/quorum", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await withRetry(() => db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get());
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (asamblea.estado === "activa") {
    try {
      const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${id}`);
      const doStub = c.env.ASSEMBLY_DO.get(doId);
      const statusRes = await doStub.fetch(new Request("https://internal/status?roster=1"));
      if (statusRes.ok) {
        const status = await statusRes.json();
        if (status.initialized && status.quorum) {
          const conectados_detalle2 = (status.users || []).map((u) => ({
            nombre: u.nombre || u.userId,
            coeficiente: u.coeficiente || 0,
            rol: u.rol || "asistente"
          }));
          return c.json({ ...status.quorum, conectados_detalle: conectados_detalle2 });
        }
      }
    } catch {
    }
  }
  const allUsers = await db.select({
    id: usuarios.id,
    nombre: usuarios.nombre,
    coeficiente: usuarios.coeficiente,
    rol: usuarios.rol
  }).from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
  const activeSessions = await db.select().from(sesiones_asamblea).where(and(
    eq(sesiones_asamblea.tenant_id, user.tenant_id),
    eq(sesiones_asamblea.asamblea_id, id)
  )).all();
  const now = /* @__PURE__ */ new Date();
  const presenceWindowAgo = new Date(now.getTime() - QUORUM_PRESENCE_MS).toISOString();
  const connectedIds = new Set(
    activeSessions.filter(
      (s) => !s.desconectado_at && (s.last_seen_at ? s.last_seen_at >= presenceWindowAgo : true)
    ).map((s) => s.usuario_id)
  );
  const activePowers = await db.select().from(poderes).where(and(
    eq(poderes.tenant_id, user.tenant_id),
    eq(poderes.asamblea_id, id)
  )).all();
  const nonRevokedPowers = activePowers.filter((p) => !p.revocado_at);
  const asistentes = allUsers.filter((u) => u.rol === "asistente");
  const totalCoef = asistentes.reduce((s, u) => s + (u.coeficiente || 0), 0);
  let presentCoef = 0;
  let connectedAsistentesCount = 0;
  for (const asis of asistentes) {
    if (connectedIds.has(asis.id)) {
      presentCoef += asis.coeficiente || 0;
      connectedAsistentesCount++;
    } else {
      const power = nonRevokedPowers.find((p) => p.representado_id === asis.id);
      if (power && connectedIds.has(power.representante_id)) {
        presentCoef += asis.coeficiente || 0;
        connectedAsistentesCount++;
      }
    }
  }
  const conectados_detalle = asistentes.filter((u) => connectedIds.has(u.id)).map((u) => ({ nombre: u.nombre, coeficiente: u.coeficiente || 0, rol: u.rol }));
  return c.json({
    total_usuarios: asistentes.length,
    conectados: connectedAsistentesCount,
    pct_usuarios: asistentes.length > 0 ? connectedAsistentesCount / asistentes.length * 100 : 0,
    total_coeficientes: totalCoef,
    coeficientes_presentes: presentCoef,
    pct_coeficientes: totalCoef > 0 ? presentCoef / totalCoef * 100 : 0,
    quorum_minimo: asamblea.quorum_minimo_porcentaje || 0,
    quorum_alcanzado: totalCoef > 0 ? presentCoef / totalCoef * 100 >= (asamblea.quorum_minimo_porcentaje || 0) : false,
    conectados_detalle
  });
});
asambleaRoutes.post("/:id/mostrar-quorum-sala", requireModerator, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  let quorumData = null;
  try {
    const statusRes = await doStub.fetch(new Request("https://internal/status"));
    if (statusRes.ok) {
      const status = await statusRes.json();
      if (status.quorum) {
        quorumData = {
          ...status.quorum,
          interaccion: { busqueda: "", filtroRol: "todos", filtroEstado: "todos", pagina: 1, scrollTop: 0 }
        };
      }
    }
  } catch {
  }
  if (!quorumData) return c.json({ error: "No se pudo obtener datos de qu\xF3rum" }, 500);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({ type: "quorum_mostrar", data: quorumData })
  }));
  return c.json({ message: "Qu\xF3rum mostrado en sala" });
});
asambleaRoutes.get("/:id/quorum/lista", requireModerator, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const cacheKey = `quorum:lista:${id}`;
  const cached = await c.env.SESSIONS.get(cacheKey);
  if (cached) return c.json(JSON.parse(cached));
  const snapshot = await listarUsuariosConDetalle(db, user.tenant_id, { page: 1, limit: 2e3, search: "", rol: "" });
  const usuariosSnapshot = snapshot.data.map((u) => ({
    id: u.id,
    nombre: u.nombre,
    correo: u.correo,
    rol: u.rol,
    coeficiente: u.coeficiente,
    inmuebles_list: u.inmuebles_list || "",
    conectado: u.conectado,
    coeficiente_delegado: u.coeficiente_delegado || 0,
    poder_delegado: u.poder_delegado || false
  }));
  const body = { usuarios: usuariosSnapshot, stats: snapshot.stats };
  await c.env.SESSIONS.put(cacheKey, JSON.stringify(body), { expirationTtl: 60 });
  return c.json(body);
});
asambleaRoutes.post("/:id/ocultar-quorum-sala", requireModerator, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({ type: "quorum_ocultar", data: {} })
  }));
  return c.json({ message: "Qu\xF3rum ocultado de sala" });
});
asambleaRoutes.post("/:id/sala/token", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const result = await db.select({
    asamblea: asambleas,
    tenant: tenants
  }).from(asambleas).innerJoin(tenants, eq(asambleas.tenant_id, tenants.id)).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!result) return c.json({ error: "Asamblea no encontrada" }, 404);
  const { asamblea, tenant } = result;
  if (asamblea.estado !== "activa") return c.json({ error: "La asamblea no est\xE1 activa" }, 400);
  const rl = await enforceRateLimit(c, "sala-token", user.id, 5, 60);
  if (rl !== true) return rl;
  if (!c.env.CLOUDFLARE_ACCOUNT_ID || !c.env.CLOUDFLARE_API_TOKEN || !c.env.REALTIMEKIT_APP_ID) {
    return c.json({ error: "RealtimeKit no est\xE1 configurado en el servidor" }, 500);
  }
  const isHost = ["admin", "platform_admin", "staff", "moderador", "auditor"].includes(user.rol);
  let meetingId = asamblea.realtimekit_meeting_id;
  if (!meetingId) {
    if (!isHost) {
      return c.json({ error: "El administrador a\xFAn no ha iniciado la sala de video", code: "SALA_NO_INICIADA" }, 425);
    }
    const created = await crearMeetingRealtimeKit(c.env, tenant, asamblea);
    if (!created) return c.json({ error: "No se pudo crear la sala de video" }, 502);
    const updRes = await db.update(asambleas).set({ realtimekit_meeting_id: created.meetingId, realtimekit_meeting_url: created.meetingUrl }).where(and(eq(asambleas.id, id), sql`${asambleas.realtimekit_meeting_id} IS NULL`)).run();
    if (updRes?.meta?.changes === 0) {
      const fresh = await db.select({ mid: asambleas.realtimekit_meeting_id }).from(asambleas).where(eq(asambleas.id, id)).get();
      meetingId = fresh?.mid || created.meetingId;
    } else {
      meetingId = created.meetingId;
    }
    try {
      const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${id}`);
      const doStub = c.env.ASSEMBLY_DO.get(doId);
      await doStub.fetch(new Request("https://internal/init", {
        method: "POST",
        body: JSON.stringify({ asamblea_id: id, tenant_id: user.tenant_id, meeting_id: meetingId })
      }));
    } catch {
    }
    await db.insert(audit_log).values({
      id: generateId(),
      tenant_id: user.tenant_id,
      asamblea_id: id,
      usuario_id: user.id,
      accion: "sala_video_iniciada",
      detalle: JSON.stringify({ meeting_id: meetingId })
    }).run();
  }
  try {
    const modoVideo = asamblea.videollamada_modo || tenant.videollamada_modo || "meeting";
    const isWebinar = modoVideo === "webinar";
    let presetName = "";
    if (isWebinar) {
      presetName = isHost ? "webinar_presenter" : "webinar_viewer";
    } else {
      presetName = isHost ? "group_call_host" : "group_call_participant";
    }
    const bodyPayload = {
      name: user.nombre,
      custom_participant_id: user.id.toString(),
      custom_participant_data: { vezzino_user_id: user.id.toString() },
      preset_name: presetName
    };
    const res = await fetch(`${c.env.REALTIMEKIT_API_URL}/${c.env.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${c.env.REALTIMEKIT_APP_ID}/meetings/${meetingId}/participants`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${c.env.CLOUDFLARE_API_TOKEN}`
      },
      body: JSON.stringify(bodyPayload)
    });
    const resJson = await res.json();
    if (!res.ok || !resJson.success) {
      console.error("RealtimeKit Token Error:", JSON.stringify({
        status: res.status,
        statusText: res.statusText,
        errors: resJson.errors,
        messages: resJson.messages
      }));
      return c.json({ error: "Error del proveedor de videollamadas", details: resJson.errors }, 502);
    }
    if (resJson.data) {
      const token = resJson.data.authToken || resJson.data.token || resJson.data.auth_token;
      return c.json({ token, participant: resJson.data });
    } else {
      return c.json({ error: "Respuesta inesperada del proveedor" }, 502);
    }
  } catch (e) {
    return c.json({ error: e.message }, 500);
  }
});
asambleaRoutes.post("/:id/auditor-token", requireAdmin, async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");
  const token = generateId(32);
  await c.env.AUDITOR_TOKENS.put(
    `auditor:${token}`,
    JSON.stringify({ asamblea_id: id, tenant_id: user.tenant_id, created_by: user.id }),
    { expirationTtl: 86400 }
    // 24h
  );
  return c.json({
    token,
    url: `${c.env.APP_URL}/auditor/${token}`,
    expira_en: "24 horas"
  });
});
asambleaRoutes.post("/:id/registrar-sesion", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (asamblea.estado !== "activa") return c.json({ error: "La asamblea no est\xE1 activa" }, 400);
  const rl = await enforceRateLimit(c, "registrar-sesion", user.id, 3, 60);
  if (rl !== true) return rl;
  const res = await registrarSesionAsamblea(db, c.env, {
    tenantId: user.tenant_id,
    asambleaId: id,
    userId: user.id,
    nombre: user.nombre,
    coeficiente: user.coeficiente,
    rol: user.rol
  });
  if (res.ya_existia) {
    return c.json({ message: "Sesi\xF3n ya registrada", session_id: res.session_id });
  }
  return c.json({ message: "Sesi\xF3n registrada", session_id: res.session_id }, 201);
});
asambleaRoutes.post("/:id/latido", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const rl = await enforceRateLimit(c, "latido", user.id, 2, 60);
  if (rl !== true) return rl;
  await db.update(sesiones_asamblea).set({ last_seen_at: (/* @__PURE__ */ new Date()).toISOString() }).where(and(
    eq(sesiones_asamblea.tenant_id, user.tenant_id),
    eq(sesiones_asamblea.asamblea_id, id),
    eq(sesiones_asamblea.usuario_id, user.id),
    sql`${sesiones_asamblea.desconectado_at} IS NULL`
  )).run();
  try {
    const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${id}`);
    const doStub = c.env.ASSEMBLY_DO.get(doId);
    await doStub.fetch(new Request("https://internal/latido", {
      method: "POST",
      body: JSON.stringify({ userId: user.id })
    }));
  } catch {
  }
  return c.json({ ok: true });
});
asambleaRoutes.post("/:id/cerrar-sesion", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const activeSessions = await db.select().from(sesiones_asamblea).where(and(
    eq(sesiones_asamblea.tenant_id, user.tenant_id),
    eq(sesiones_asamblea.asamblea_id, id),
    eq(sesiones_asamblea.usuario_id, user.id),
    sql`${sesiones_asamblea.desconectado_at} IS NULL`
  )).all();
  const now = (/* @__PURE__ */ new Date()).toISOString();
  for (const session of activeSessions) {
    await db.update(sesiones_asamblea).set({ desconectado_at: now }).where(eq(sesiones_asamblea.id, session.id)).run();
  }
  try {
    const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
    if (asamblea) {
      const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${id}`);
      const doStub = c.env.ASSEMBLY_DO.get(doId);
      await doStub.fetch(new Request("https://internal/participant-left", {
        method: "POST",
        body: JSON.stringify({ participantId: user.id, meetingId: asamblea.realtimekit_meeting_id })
      }));
    }
  } catch {
  }
  return c.json({ message: "Sesi\xF3n cerrada", closed: activeSessions.length });
});
asambleaRoutes.post("/:id/test-invitacion", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const body = await c.req.json();
  if (!body.email || !body.plantilla_html || !body.asunto) {
    return c.json({ error: "Faltan par\xE1metros" }, 400);
  }
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  const asambleaUrl = `${c.env.APP_URL}/asambleas/${asamblea.id}/sala`;
  const asambleaFecha = asamblea.fecha_programada ? new Date(asamblea.fecha_programada).toLocaleString("es-CO", { timeZone: "America/Bogota" }) : "Fecha por definir";
  const mergedHtml = body.plantilla_html.replace(/\{\{nombre\}\}/g, "Participante de Prueba").replace(/\{\{correo\}\}/g, body.email).replace(/\{\{password\}\}/g, "TEMP_PASS_123").replace(/\{\{asamblea_nombre\}\}/g, asamblea.nombre).replace(/\{\{asamblea_fecha\}\}/g, asambleaFecha).replace(/\{\{asamblea_url\}\}/g, asambleaUrl);
  const mergedAsunto = body.asunto.replace(/\{\{asamblea_nombre\}\}/g, asamblea.nombre);
  const message = {
    body: {
      to: body.email,
      toName: "Administrador (Prueba)",
      subject: `[PRUEBA] ${mergedAsunto}`,
      html: mergedHtml,
      tenant_id: user.tenant_id
    }
  };
  await c.env.EMAIL_QUEUE.send(message.body);
  return c.json({ message: "Invitaci\xF3n de prueba encolada" });
});
asambleaRoutes.post("/:id/enviar-invitaciones", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const body = await c.req.json();
  if (!body.plantilla_html || !body.asunto) {
    return c.json({ error: "plantilla_html y asunto requeridos" }, 400);
  }
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  let programadoPara = null;
  if (body.programado_para) {
    const d = new Date(body.programado_para);
    if (isNaN(d.getTime())) return c.json({ error: "programado_para inv\xE1lido" }, 400);
    programadoPara = d.toISOString();
  }
  const envioId = generateId();
  await db.insert(envios_correo).values({
    id: envioId,
    tenant_id: user.tenant_id,
    asamblea_id: id,
    estado: programadoPara ? "programado" : "en_cola",
    programado_para: programadoPara,
    destinatario_ids: body.destinatario_ids && body.destinatario_ids.length > 0 ? JSON.stringify(body.destinatario_ids) : null,
    plantilla_html: body.plantilla_html,
    asunto: body.asunto,
    creado_por: user.id
  }).run();
  if (!programadoPara) {
    const ejecutarPases = /* @__PURE__ */ __name(async () => {
      try {
        for (let i = 0; i < ENVIO_PASE_ITERACIONES_MAX; i++) {
          const r = await procesarEnvioCorreoPase(db, c.env, envioId, { propio: true });
          if (r.completado || r.quedan === 0) break;
        }
      } catch (err) {
        console.error("[Env\xEDo] Error procesando env\xEDo inmediato:", err);
      }
    }, "ejecutarPases");
    c.executionCtx.waitUntil(ejecutarPases());
    return c.json({ envio_id: envioId, programado: false, message: "Env\xEDo iniciado" });
  }
  return c.json({ envio_id: envioId, programado: true, programado_para: programadoPara, message: "Env\xEDo programado" });
});
asambleaRoutes.get("/:id/envios/:envioId", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const envioId = c.req.param("envioId");
  const envio = await db.select().from(envios_correo).where(and(eq(envios_correo.id, envioId), eq(envios_correo.tenant_id, user.tenant_id))).get();
  if (!envio) return c.json({ error: "Env\xEDo no encontrado" }, 404);
  return c.json({
    id: envio.id,
    estado: envio.estado,
    total_destinatarios: envio.total_destinatarios,
    procesados: envio.procesados,
    errores: envio.errores,
    iniciado_at: envio.iniciado_at,
    completado_at: envio.completado_at,
    programado_para: envio.programado_para,
    created_at: envio.created_at
  });
});
asambleaRoutes.get("/:id/envios", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const list = await db.select().from(envios_correo).where(and(eq(envios_correo.tenant_id, user.tenant_id), eq(envios_correo.asamblea_id, id))).orderBy(desc(envios_correo.created_at)).limit(50).all();
  return c.json({ data: list });
});
asambleaRoutes.delete("/:id/envios/:envioId", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const envioId = c.req.param("envioId");
  const envio = await db.select().from(envios_correo).where(and(eq(envios_correo.id, envioId), eq(envios_correo.tenant_id, user.tenant_id))).get();
  if (!envio) return c.json({ error: "Env\xEDo no encontrado" }, 404);
  if (envio.estado !== "programado" && envio.estado !== "en_cola") {
    return c.json({ error: "Solo se pueden cancelar env\xEDos programados o en cola" }, 400);
  }
  await db.update(envios_correo).set({ estado: "cancelado" }).where(eq(envios_correo.id, envioId)).run();
  return c.json({ message: "Env\xEDo cancelado" });
});
var asambleas_default = asambleaRoutes;
var grabacionCache = /* @__PURE__ */ new Map();
var GRABACION_CACHE_TTL = 1e4;
async function getActiveRecording(env2, meetingId) {
  const cached = grabacionCache.get(meetingId);
  if (cached && Date.now() - cached.ts < GRABACION_CACHE_TTL) return cached.data;
  try {
    const res = await fetch(
      `${env2.REALTIMEKIT_API_URL}/${env2.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${env2.REALTIMEKIT_APP_ID}/recordings/active-recording/${meetingId}`,
      { headers: { "Authorization": `Bearer ${env2.CLOUDFLARE_API_TOKEN}` } }
    );
    if (!res.ok) {
      grabacionCache.set(meetingId, { data: null, ts: Date.now() });
      return null;
    }
    const json = await res.json();
    const data = json.data;
    if (!data) return null;
    if (Array.isArray(data)) {
      const result = data[0] || null;
      grabacionCache.set(meetingId, { data: result, ts: Date.now() });
      return result;
    }
    grabacionCache.set(meetingId, { data, ts: Date.now() });
    return data;
  } catch {
    grabacionCache.set(meetingId, { data: null, ts: Date.now() });
    return null;
  }
}
__name(getActiveRecording, "getActiveRecording");
asambleaRoutes.post("/:id/grabacion/iniciar", requireModerator, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (asamblea.estado !== "activa") return c.json({ error: "La asamblea no est\xE1 activa" }, 400);
  if (!asamblea.realtimekit_meeting_id) return c.json({ error: "La asamblea no tiene sala de videollamada" }, 400);
  if (!c.env.RECORDING_APP_URL || !c.env.RECORDING_SERVICE_TOKEN) {
    return c.json({ error: "La grabaci\xF3n personalizada no est\xE1 configurada en el servidor" }, 500);
  }
  const existing = await getActiveRecording(c.env, asamblea.realtimekit_meeting_id);
  if (existing && ["INVOKED", "RECORDING", "PAUSED"].includes(existing.status)) {
    return c.json({ message: "Ya hay una grabaci\xF3n en curso", recording_id: existing.id, status: existing.status, grabando: true });
  }
  const recordingUrl = `${c.env.RECORDING_APP_URL}?asambleaId=${id}&token=${c.env.RECORDING_SERVICE_TOKEN}`;
  try {
    const recRes = await fetch(
      `${c.env.REALTIMEKIT_API_URL}/${c.env.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${c.env.REALTIMEKIT_APP_ID}/recordings`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${c.env.CLOUDFLARE_API_TOKEN}`
        },
        body: JSON.stringify({
          meeting_id: asamblea.realtimekit_meeting_id,
          url: recordingUrl,
          video_config: { codec: "H264", width: 1920, height: 1080 },
          max_seconds: 86400
        })
      }
    );
    const recJson = await recRes.json();
    if (!recRes.ok || !recJson.success) {
      if (recRes.status === 409) {
        const activeNow = await getActiveRecording(c.env, asamblea.realtimekit_meeting_id);
        return c.json({
          message: "Ya hay una grabaci\xF3n en curso",
          recording_id: activeNow?.id || null,
          status: activeNow?.status || "RECORDING",
          grabando: true
        });
      }
      const errDetail = JSON.stringify({ status: recRes.status, body: recJson });
      console.error("Recording API error:", errDetail);
      await db.insert(audit_log).values({
        id: generateId(),
        tenant_id: user.tenant_id,
        asamblea_id: id,
        usuario_id: user.id,
        accion: "grabacion_error",
        detalle: errDetail
      }).run();
      return c.json({ error: "No se pudo iniciar la grabaci\xF3n", details: recJson.errors }, 502);
    }
    const recordingId = recJson.data?.id;
    await db.insert(audit_log).values({
      id: generateId(),
      tenant_id: user.tenant_id,
      asamblea_id: id,
      usuario_id: user.id,
      accion: "grabacion_iniciada",
      detalle: JSON.stringify({ recording_id: recordingId, status: recJson.data?.status })
    }).run();
    return c.json({ message: "Grabaci\xF3n iniciada", recording_id: recordingId, status: recJson.data?.status, grabando: true });
  } catch (err) {
    console.error("Failed to start recording:", err);
    return c.json({ error: err.message || "Error al iniciar grabaci\xF3n" }, 500);
  }
});
asambleaRoutes.post("/:id/grabacion/detener", requireModerator, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (!asamblea.realtimekit_meeting_id) return c.json({ error: "La asamblea no tiene sala de videollamada" }, 400);
  const active = await getActiveRecording(c.env, asamblea.realtimekit_meeting_id);
  if (!active) return c.json({ message: "No hay grabaci\xF3n activa", grabando: false });
  try {
    const stopRes = await fetch(
      `${c.env.REALTIMEKIT_API_URL}/${c.env.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${c.env.REALTIMEKIT_APP_ID}/recordings/${active.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${c.env.CLOUDFLARE_API_TOKEN}`
        },
        body: JSON.stringify({ action: "stop" })
      }
    );
    const stopJson = await stopRes.json();
    if (!stopRes.ok || !stopJson.success) {
      console.error("Stop recording error:", stopRes.status, JSON.stringify(stopJson.errors));
      return c.json({ error: "No se pudo detener la grabaci\xF3n", details: stopJson.errors }, 502);
    }
    await db.insert(audit_log).values({
      id: generateId(),
      tenant_id: user.tenant_id,
      asamblea_id: id,
      usuario_id: user.id,
      accion: "grabacion_detenida",
      detalle: JSON.stringify({ recording_id: active.id })
    }).run();
    return c.json({ message: "Grabaci\xF3n detenida", recording_id: active.id, grabando: false });
  } catch (err) {
    return c.json({ error: err.message || "Error al detener grabaci\xF3n" }, 500);
  }
});
asambleaRoutes.get("/:id/grabacion/estado", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (!asamblea.realtimekit_meeting_id) return c.json({ grabando: false });
  const active = await getActiveRecording(c.env, asamblea.realtimekit_meeting_id);
  const grabando = !!(active && ["INVOKED", "RECORDING", "PAUSED"].includes(active.status));
  return c.json({
    grabando,
    recording_id: active?.id || null,
    status: active?.status || null,
    started_time: active?.started_time || null
  });
});
asambleaRoutes.get("/:id/chat-export", requireModerator, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const id = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, id), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  if (!asamblea.realtimekit_meeting_id) return c.json({ error: "La asamblea no tiene sala de videollamada" }, 400);
  const baseUrl = `${c.env.REALTIMEKIT_API_URL}/${c.env.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${c.env.REALTIMEKIT_APP_ID}`;
  const headers = { "Authorization": `Bearer ${c.env.CLOUDFLARE_API_TOKEN}` };
  try {
    const sessionsRes = await fetch(
      `${baseUrl}/sessions?associated_id=${asamblea.realtimekit_meeting_id}`,
      { headers }
    );
    const sessionsJson = await sessionsRes.json();
    if (!sessionsRes.ok || !sessionsJson.success) {
      return c.json({ error: "No se pudieron obtener las sesiones de la reuni\xF3n", details: sessionsJson.errors }, 502);
    }
    const sessions = sessionsJson.data?.sessions || [];
    if (sessions.length === 0) {
      return c.json({ data: { sessions: [], recordings: [] }, message: "No hay sesiones registradas para esta asamblea" });
    }
    const probeUrl = /* @__PURE__ */ __name(async (url) => {
      try {
        const res = await fetch(url, { headers: { "Range": "bytes=0-0" } });
        if (!res.ok && res.status !== 206) return { exists: false, size: null };
        const cr3 = res.headers.get("content-range");
        if (cr3 && cr3.includes("/")) {
          const total = parseInt(cr3.split("/")[1], 10);
          return { exists: true, size: isNaN(total) ? null : total };
        }
        const cl = res.headers.get("content-length");
        return { exists: true, size: cl ? parseInt(cl, 10) : null };
      } catch {
        return { exists: false, size: null };
      }
    }, "probeUrl");
    const sessionData = await Promise.all(sessions.map(async (s) => {
      const result = {
        session_id: s.id,
        started_at: s.started_at || s.created_at,
        status: s.status,
        chat_download_url: null,
        chat_expires_at: null,
        chat_size: null,
        transcript_download_url: null,
        transcript_expires_at: null,
        transcript_size: null
      };
      try {
        const chatRes = await fetch(`${baseUrl}/sessions/${s.id}/chat`, { headers });
        const chatJson = await chatRes.json();
        if (chatRes.ok && chatJson.success && chatJson.data?.chat_download_url) {
          const probe = await probeUrl(chatJson.data.chat_download_url);
          if (probe.exists && (probe.size === null || probe.size > 0)) {
            result.chat_download_url = chatJson.data.chat_download_url;
            result.chat_expires_at = chatJson.data.chat_download_url_expiry;
            result.chat_size = probe.size;
          }
        }
      } catch {
      }
      try {
        const transRes = await fetch(`${baseUrl}/sessions/${s.id}/transcript?format=CSV`, { headers });
        const transJson = await transRes.json();
        if (transRes.ok && transJson.success && transJson.data?.transcript_download_url) {
          const probe = await probeUrl(transJson.data.transcript_download_url);
          if (probe.exists && (probe.size === null || probe.size > 0)) {
            result.transcript_download_url = transJson.data.transcript_download_url;
            result.transcript_expires_at = transJson.data.transcript_download_url_expiry;
            result.transcript_size = probe.size;
          }
        }
      } catch {
      }
      return result;
    }));
    let recordings = [];
    try {
      const recRes = await fetch(
        `${baseUrl}/recordings?meeting_id=${asamblea.realtimekit_meeting_id}`,
        { headers }
      );
      const recJson = await recRes.json();
      if (recRes.ok && recJson.success) {
        const rawRecs = Array.isArray(recJson.data) ? recJson.data : recJson.data?.recordings || [];
        recordings = rawRecs.map((r) => ({
          recording_id: r.id,
          status: r.status,
          started_time: r.started_time,
          stopped_time: r.stopped_time,
          duration_seconds: r.recording_duration || null,
          file_size: r.file_size || null,
          video_download_url: r.download_url || null,
          video_download_url_expiry: r.download_url_expiry || null,
          audio_download_url: r.audio_download_url || null
        }));
      }
    } catch {
    }
    let chat_d1 = [];
    try {
      chat_d1 = await db.select().from(chat_mensajes).where(and(eq(chat_mensajes.tenant_id, user.tenant_id), eq(chat_mensajes.asamblea_id, id))).orderBy(chat_mensajes.created_at).all();
    } catch {
    }
    await db.insert(audit_log).values({
      id: generateId(),
      tenant_id: user.tenant_id,
      asamblea_id: id,
      usuario_id: user.id,
      accion: "sesion_exportada",
      detalle: JSON.stringify({ sesiones: sessionData.length, grabaciones: recordings.length })
    }).run();
    return c.json({ data: { sessions: sessionData, recordings, chat_d1 } });
  } catch (err) {
    return c.json({ error: err.message || "Error al exportar datos de la sesi\xF3n" }, 500);
  }
});
var recordingRoutes = new Hono2();
recordingRoutes.get("/state/:id", async (c) => {
  const token = c.req.header("X-Recording-Token") || c.req.query("token");
  if (!token || token !== c.env.RECORDING_SERVICE_TOKEN) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const db = createDb(c.env.DB);
  const asambleaId = c.req.param("id");
  const votacionActiva = await db.select().from(votaciones).where(and(
    eq(votaciones.asamblea_id, asambleaId),
    eq(votaciones.estado, "activa")
  )).get();
  let activa = null;
  if (votacionActiva) {
    const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, votacionActiva.id)).orderBy(preguntas.orden).all();
    const pregWithOpts = await Promise.all(preg.map(async (p) => {
      const opts = await db.select().from(opciones).where(eq(opciones.pregunta_id, p.id)).orderBy(opciones.orden).all();
      const allResp = await db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, votacionActiva.tenant_id))).all();
      const totalVotantes = new Set(allResp.map((r) => r.usuario_id)).size;
      const allUsers = await db.select({ id: usuarios.id, coeficiente: usuarios.coeficiente, rol: usuarios.rol }).from(usuarios).where(and(eq(usuarios.tenant_id, votacionActiva.tenant_id), eq(usuarios.activo, 1))).all();
      const totalCoefAsamblea = allUsers.filter((u) => u.rol === "asistente").reduce((s, u) => s + (u.coeficiente || 0), 0);
      const totalEsperado = allUsers.filter((u) => u.rol === "asistente").length;
      const uniqueVoters = /* @__PURE__ */ new Set();
      let coefAcum = 0;
      for (const r of allResp) {
        if (!uniqueVoters.has(r.usuario_id)) {
          uniqueVoters.add(r.usuario_id);
          coefAcum += r.coeficiente_aplicado || 0;
        }
      }
      const coefPct = totalCoefAsamblea > 0 ? parseFloat((coefAcum / totalCoefAsamblea * 100).toFixed(2)) : 0;
      const optsWithResults = opts.map((opt) => {
        const votosOpt = allResp.filter((r) => r.opcion_id === opt.id);
        const sumaCoef = votosOpt.reduce((s, r) => s + r.coeficiente_aplicado, 0);
        return {
          ...opt,
          conteo: votosOpt.length,
          suma_coeficientes: parseFloat(sumaCoef.toFixed(6)),
          pct_respuestas: totalCoefAsamblea > 0 ? parseFloat((sumaCoef / totalCoefAsamblea * 100).toFixed(2)) : 0
        };
      });
      return { ...p, opciones: optsWithResults, total_votantes: totalVotantes, total_esperado: totalEsperado, coeficiente_acumulado_pct: coefPct };
    }));
    activa = { ...votacionActiva, preguntas: pregWithOpts };
  }
  const publicadasRaw = await db.select().from(votaciones).where(and(
    eq(votaciones.asamblea_id, asambleaId),
    eq(votaciones.estado, "cerrada"),
    eq(votaciones.resultados_visibles_sala, 1)
  )).orderBy(desc(votaciones.cerrada_at)).all();
  const publicadas = publicadasRaw.map((v) => {
    if (v.resultados_snapshot) {
      try {
        const snap = JSON.parse(v.resultados_snapshot);
        const quorumCierre = v.quorum_cierre ? JSON.parse(v.quorum_cierre) : null;
        const cleanPreguntas = snap.preguntas.map((p) => ({
          ...p,
          votantes: [],
          no_votaron: [],
          respuestas_individuales: []
        }));
        return { ...v, preguntas: cleanPreguntas, quorum_cierre: quorumCierre, resultados_snapshot: void 0 };
      } catch {
      }
    }
    return { ...v, resultados_snapshot: void 0 };
  });
  return c.json({ data: { activa, publicadas } });
});

// src/routes/poderes.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
var poderesRoutes = new Hono2();
async function notifyPoderUpdated(db, env2, tenantId, asambleaId, representadoId, representanteId, revocado) {
  if (!asambleaId) return;
  try {
    const asamblea = await db.select({ estado: asambleas.estado }).from(asambleas).where(and(eq(asambleas.id, asambleaId), eq(asambleas.tenant_id, tenantId))).get();
    if (!asamblea || asamblea.estado !== "activa") return;
    const representado = await db.select({ coeficiente: usuarios.coeficiente }).from(usuarios).where(eq(usuarios.id, representadoId)).get();
    const doId = env2.ASSEMBLY_DO.idFromName(`assembly:${tenantId}:${asambleaId}`);
    const doStub = env2.ASSEMBLY_DO.get(doId);
    await doStub.fetch(new Request("https://internal/poder-updated", {
      method: "POST",
      body: JSON.stringify({
        representado_id: representadoId,
        representante_id: representanteId,
        coeficiente: representado?.coeficiente || 0,
        revocado
      })
    }));
  } catch {
  }
}
__name(notifyPoderUpdated, "notifyPoderUpdated");
poderesRoutes.use("/*", authMiddleware);
poderesRoutes.get("/", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  if (!asambleaId) return c.json({ error: "id requerido" }, 400);
  const list = await db.select({
    id: poderes.id,
    representante_id: poderes.representante_id,
    representado_id: poderes.representado_id,
    revocado_at: poderes.revocado_at,
    created_at: poderes.created_at
  }).from(poderes).where(and(
    eq(poderes.tenant_id, user.tenant_id),
    eq(poderes.asamblea_id, asambleaId)
  )).all();
  const userIds = /* @__PURE__ */ new Set([...list.map((p) => p.representante_id), ...list.map((p) => p.representado_id)]);
  const usersMap = /* @__PURE__ */ new Map();
  for (const uid of userIds) {
    const u = await db.select({ nombre: usuarios.nombre, correo: usuarios.correo, coeficiente: usuarios.coeficiente }).from(usuarios).where(eq(usuarios.id, uid)).get();
    if (u) usersMap.set(uid, u);
  }
  const enriched = list.map((p) => ({
    ...p,
    representante: usersMap.get(p.representante_id) || null,
    representado: usersMap.get(p.representado_id) || null
  }));
  return c.json({ data: enriched });
});
poderesRoutes.post("/", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  if (!asambleaId) return c.json({ error: "id requerido" }, 400);
  const body = await c.req.json();
  if (!body.representado_id) {
    return c.json({ error: "representado_id es requerido" }, 400);
  }
  let representanteId = body.representante_id;
  if (body.representante_externo) {
    const { nombre, correo } = body.representante_externo;
    if (!nombre || !correo) {
      return c.json({ error: "nombre y correo son requeridos para representante externo" }, 400);
    }
    const existing2 = await db.select().from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.correo, correo.toLowerCase().trim()))).get();
    if (existing2) {
      representanteId = existing2.id;
    } else {
      const newId = generateId();
      const randomPwd = generateId().slice(0, 10);
      const { hashPassword: hashPassword2 } = await Promise.resolve().then(() => (init_password(), password_exports));
      const pwdHash = await hashPassword2(randomPwd);
      await db.insert(usuarios).values({
        id: newId,
        tenant_id: user.tenant_id,
        nombre,
        correo: correo.toLowerCase().trim(),
        password_hash: pwdHash,
        rol: "asistente",
        coeficiente: 0
      }).run();
      representanteId = newId;
      await db.insert(audit_log).values({
        id: generateId(),
        tenant_id: user.tenant_id,
        asamblea_id: asambleaId,
        usuario_id: user.id,
        accion: "usuario_externo_creado",
        detalle: JSON.stringify({ nombre, correo, nuevo_id: newId })
      }).run();
    }
  }
  if (!representanteId) {
    return c.json({ error: "representante_id o representante_externo es requerido" }, 400);
  }
  if (representanteId === body.representado_id) {
    return c.json({ error: "Un usuario no puede delegarse poder a s\xED mismo" }, 400);
  }
  for (const uid of [representanteId, body.representado_id]) {
    const u = await db.select().from(usuarios).where(and(eq(usuarios.id, uid), eq(usuarios.tenant_id, user.tenant_id))).get();
    if (!u) return c.json({ error: `Usuario ${uid} no encontrado en este tenant` }, 404);
    if (u.rol !== "asistente") return c.json({ error: "Solo se pueden delegar poderes a usuarios con rol de asistente" }, 400);
  }
  const existing = await db.select().from(poderes).where(and(
    eq(poderes.asamblea_id, asambleaId),
    eq(poderes.representado_id, body.representado_id)
  )).get();
  if (existing) {
    if (!existing.revocado_at) {
      return c.json({ error: "Este usuario ya deleg\xF3 su poder en esta asamblea" }, 409);
    } else {
      await db.update(poderes).set({
        representante_id: representanteId,
        revocado_at: null,
        created_at: sql`(datetime('now'))`
      }).where(eq(poderes.id, existing.id)).run();
      await db.insert(audit_log).values({
        id: generateId(),
        tenant_id: user.tenant_id,
        asamblea_id: asambleaId,
        usuario_id: user.id,
        accion: "poder_delegado",
        detalle: JSON.stringify({ representante: representanteId, representado: body.representado_id, re_delegado: true })
      }).run();
      await notifyPoderUpdated(db, c.env, user.tenant_id, asambleaId, body.representado_id, representanteId, false);
      return c.json({ id: existing.id, message: "Poder re-delegado exitosamente" }, 200);
    }
  }
  const id = generateId();
  await db.insert(poderes).values({
    id,
    tenant_id: user.tenant_id,
    asamblea_id: asambleaId,
    representante_id: representanteId,
    representado_id: body.representado_id
  }).run();
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    asamblea_id: asambleaId,
    usuario_id: user.id,
    accion: "poder_delegado",
    detalle: JSON.stringify({ representante: representanteId, representado: body.representado_id })
  }).run();
  await notifyPoderUpdated(db, c.env, user.tenant_id, asambleaId, body.representado_id, representanteId, false);
  return c.json({ id, message: "Poder delegado exitosamente" }, 201);
});
poderesRoutes.delete("/:pid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  if (!asambleaId) return c.json({ error: "id requerido" }, 400);
  const poderId = c.req.param("pid");
  const poder = await db.select().from(poderes).where(and(
    eq(poderes.id, poderId),
    eq(poderes.tenant_id, user.tenant_id),
    eq(poderes.asamblea_id, asambleaId)
  )).get();
  if (!poder) return c.json({ error: "Poder no encontrado" }, 404);
  if (poder.revocado_at) return c.json({ error: "Poder ya est\xE1 revocado" }, 400);
  const votes = await db.select().from(respuestas).where(and(
    eq(respuestas.tenant_id, user.tenant_id),
    eq(respuestas.usuario_id, poder.representante_id)
  )).all();
  await db.update(poderes).set({
    revocado_at: (/* @__PURE__ */ new Date()).toISOString()
  }).where(eq(poderes.id, poderId)).run();
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    asamblea_id: asambleaId,
    usuario_id: user.id,
    accion: "poder_revocado",
    detalle: JSON.stringify({ poder_id: poderId })
  }).run();
  await notifyPoderUpdated(db, c.env, user.tenant_id, asambleaId, poder.representado_id, poder.representante_id, true);
  return c.json({ message: "Poder revocado" });
});
var poderes_default = poderesRoutes;

// src/routes/votaciones.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
var votacionRoutes = new Hono2();
votacionRoutes.use("/*", authMiddleware);
votacionRoutes.get("/asambleas/:id/votaciones", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const list = await db.select().from(votaciones).where(and(eq(votaciones.tenant_id, user.tenant_id), eq(votaciones.asamblea_id, asambleaId))).orderBy(votaciones.orden).all();
  const votacionIds = list.map((v) => v.id);
  const allPreguntas = [];
  for (let i = 0; i < votacionIds.length; i += D1_IN_CHUNK) {
    const chunkIds = votacionIds.slice(i, i + D1_IN_CHUNK);
    if (chunkIds.length === 0) break;
    allPreguntas.push(...await db.select().from(preguntas).where(inArray(preguntas.votacion_id, chunkIds)).orderBy(preguntas.orden).all());
  }
  const preguntaIds = allPreguntas.map((p) => p.id);
  const allOpciones = [];
  for (let i = 0; i < preguntaIds.length; i += D1_IN_CHUNK) {
    const chunkIds = preguntaIds.slice(i, i + D1_IN_CHUNK);
    if (chunkIds.length === 0) break;
    allOpciones.push(...await db.select().from(opciones).where(inArray(opciones.pregunta_id, chunkIds)).orderBy(opciones.orden).all());
  }
  const enriched = list.map((v) => {
    const preguntasDeVotacion = allPreguntas.filter((p) => p.votacion_id === v.id);
    return {
      ...v,
      preguntas: preguntasDeVotacion.map((p) => ({
        ...p,
        opciones: allOpciones.filter((o) => o.pregunta_id === p.id)
      }))
    };
  });
  return c.json({ data: enriched });
});
async function computeSnapshot(db, tenantId, votacion) {
  const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, votacion.id)).orderBy(preguntas.orden).all();
  const allUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo, coeficiente: usuarios.coeficiente, rol: usuarios.rol }).from(usuarios).where(and(eq(usuarios.tenant_id, tenantId), eq(usuarios.activo, 1))).all();
  const asistentes = allUsers.filter((u) => u.rol === "asistente");
  const totalCoefAsamblea = asistentes.reduce((sum, u) => sum + (u.coeficiente || 0), 0);
  const totalEsperado = asistentes.length;
  const snapshotPreguntas = await Promise.all(preg.map(async (p) => {
    const [opts, allResp] = await Promise.all([
      db.select().from(opciones).where(eq(opciones.pregunta_id, p.id)).orderBy(opciones.orden).all(),
      db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, tenantId))).all()
    ]);
    const totalVotantes = new Set(allResp.map((r) => r.usuario_id)).size;
    const voterIds = new Set(allResp.map((r) => r.usuario_id));
    const uniqueVotersResp = [];
    const seenUsers = /* @__PURE__ */ new Set();
    for (const r of allResp) {
      if (!seenUsers.has(r.usuario_id)) {
        seenUsers.add(r.usuario_id);
        uniqueVotersResp.push(r);
      }
    }
    const coeficienteAcumuladoSum = uniqueVotersResp.reduce((sum, r) => sum + (r.coeficiente_aplicado || 0), 0);
    const coeficienteAcumuladoPct = totalCoefAsamblea > 0 ? parseFloat((coeficienteAcumuladoSum / totalCoefAsamblea * 100).toFixed(2)) : 0;
    const optsWithResults = opts.map((opt) => {
      const votosOpcion = allResp.filter((r) => r.opcion_id === opt.id);
      const sumaCoef = votosOpcion.reduce((sum, r) => sum + r.coeficiente_aplicado, 0);
      const totalCoefResp = allResp.reduce((sum, r) => sum + r.coeficiente_aplicado, 0);
      return {
        ...opt,
        conteo: votosOpcion.length,
        suma_coeficientes: parseFloat(sumaCoef.toFixed(6)),
        pct_respuestas: totalCoefAsamblea > 0 ? parseFloat((sumaCoef / totalCoefAsamblea * 100).toFixed(2)) : 0,
        pct_coeficiente: totalCoefResp > 0 ? parseFloat((sumaCoef / totalCoefResp * 100).toFixed(2)) : 0,
        viviendas_votaron: votosOpcion.length
      };
    });
    const votantes = allUsers.filter((u) => voterIds.has(u.id)).map((u) => ({
      id: u.id,
      nombre: u.nombre,
      correo: u.correo,
      coeficiente: u.coeficiente
    }));
    const noVotaron = allUsers.filter((u) => !voterIds.has(u.id) && u.rol === "asistente").map((u) => ({
      id: u.id,
      nombre: u.nombre,
      correo: u.correo,
      coeficiente: u.coeficiente
    }));
    const respuestasIndividuales = await Promise.all(
      Array.from(voterIds).map(async (uid) => {
        const userResp = allResp.filter((r) => r.usuario_id === uid);
        const userData = allUsers.find((u) => u.id === uid);
        const optTextos = userResp.map((r) => {
          const o = opts.find((opt) => opt.id === r.opcion_id);
          return o?.texto || "";
        });
        return {
          usuario_id: uid,
          nombre: userData?.nombre || "",
          correo: userData?.correo || "",
          coeficiente_aplicado: userResp[0]?.coeficiente_aplicado || 0,
          hora_voto: userResp[0]?.created_at || "",
          respuestas: optTextos
        };
      })
    );
    return {
      id: p.id,
      texto: p.texto,
      tipo: p.tipo,
      opciones: optsWithResults,
      total_votantes: totalVotantes,
      total_esperado: totalEsperado,
      coeficiente_acumulado_pct: coeficienteAcumuladoPct,
      total_no_votaron: noVotaron.length,
      votantes,
      no_votaron: noVotaron,
      respuestas_individuales: respuestasIndividuales
    };
  }));
  return {
    version: 1,
    calculado_at: (/* @__PURE__ */ new Date()).toISOString(),
    total_coef_asamblea: snapshotPreguntas[0] ? void 0 : 0,
    preguntas: snapshotPreguntas
  };
}
__name(computeSnapshot, "computeSnapshot");
async function buildVotacionConResultados(db, user, votacion, includeResults = false) {
  if (!votacion) return null;
  const isAdmin = ["staff", "admin", "auditor"].includes(user.rol);
  if (includeResults && votacion.estado === "cerrada" && votacion.resultados_snapshot) {
    try {
      const snapshot = JSON.parse(votacion.resultados_snapshot);
      const quorumCierre = votacion.quorum_cierre ? JSON.parse(votacion.quorum_cierre) : null;
      const canSeeVoters2 = isAdmin || !!votacion.mostrar_han_votado;
      const canSeeNonVoters2 = isAdmin || !!votacion.mostrar_no_votaron;
      const canSeeIndividualResponses2 = isAdmin || !!votacion.mostrar_han_votado && !!votacion.mostrar_respuesta_usuario;
      const filteredPreguntas = snapshot.preguntas.map((p) => ({
        ...p,
        ya_voto: p.votantes?.some((v) => v.id === user.id) || false,
        votantes: canSeeVoters2 ? p.votantes || [] : [],
        no_votaron: canSeeNonVoters2 ? p.no_votaron || [] : [],
        respuestas_individuales: canSeeIndividualResponses2 ? p.respuestas_individuales || [] : []
      }));
      return { ...votacion, preguntas: filteredPreguntas, quorum_cierre: quorumCierre };
    } catch {
    }
  }
  const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, votacion.id)).orderBy(preguntas.orden).all();
  const pregIds = preg.map((p) => p.id);
  const wantsResults = includeResults && (votacion.estado === "activa" || votacion.estado === "cerrada");
  const allOpts = [];
  const allRespRows = [];
  for (let i = 0; i < pregIds.length; i += D1_IN_CHUNK) {
    const chunkIds = pregIds.slice(i, i + D1_IN_CHUNK);
    allOpts.push(...await db.select().from(opciones).where(inArray(opciones.pregunta_id, chunkIds)).orderBy(opciones.orden).all());
    if (wantsResults) {
      allRespRows.push(...await db.select().from(respuestas).where(and(inArray(respuestas.pregunta_id, chunkIds), eq(respuestas.tenant_id, user.tenant_id))).all());
    }
  }
  const canSeeVoters = isAdmin || !!votacion.mostrar_han_votado;
  const canSeeNonVoters = isAdmin || !!votacion.mostrar_no_votaron;
  const canSeeIndividualResponses = isAdmin || !!votacion.mostrar_han_votado && !!votacion.mostrar_respuesta_usuario;
  const necesitaListas = canSeeVoters || canSeeNonVoters || canSeeIndividualResponses;
  const allUsers = wantsResults && necesitaListas ? await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo, coeficiente: usuarios.coeficiente, rol: usuarios.rol }).from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all() : [];
  let totalCoefAsamblea = 0;
  let totalEsperado = 0;
  if (wantsResults) {
    if (necesitaListas) {
      totalCoefAsamblea = allUsers.filter((u) => u.rol === "asistente").reduce((sum, u) => sum + (u.coeficiente || 0), 0);
      totalEsperado = allUsers.filter((u) => u.rol === "asistente").length;
    } else {
      const agg = await db.select({
        n: sql`COUNT(*)`,
        suma: sql`COALESCE(SUM(${usuarios.coeficiente}), 0)`
      }).from(usuarios).where(and(
        eq(usuarios.tenant_id, user.tenant_id),
        eq(usuarios.activo, 1),
        eq(usuarios.rol, "asistente")
      )).get();
      totalCoefAsamblea = Number(agg?.suma || 0);
      totalEsperado = Number(agg?.n || 0);
    }
  }
  const pregWithOpts = preg.map((p) => {
    const opts = allOpts.filter((o) => o.pregunta_id === p.id);
    if (wantsResults) {
      const allResp = allRespRows.filter((r) => r.pregunta_id === p.id);
      const totalVotantes = new Set(allResp.map((r) => r.usuario_id)).size;
      const voterIds = new Set(allResp.map((r) => r.usuario_id));
      const uniqueVotersResp = [];
      const seenUsers = /* @__PURE__ */ new Set();
      for (const r of allResp) {
        if (!seenUsers.has(r.usuario_id)) {
          seenUsers.add(r.usuario_id);
          uniqueVotersResp.push(r);
        }
      }
      const coeficienteAcumuladoSum = uniqueVotersResp.reduce((sum, r) => sum + (r.coeficiente_aplicado || 0), 0);
      const coeficienteAcumuladoPct = totalCoefAsamblea > 0 ? parseFloat((coeficienteAcumuladoSum / totalCoefAsamblea * 100).toFixed(2)) : 0;
      const optsWithResults = opts.map((opt) => {
        const votosOpcion = allResp.filter((r) => r.opcion_id === opt.id);
        const sumaCoef = votosOpcion.reduce((sum, r) => sum + r.coeficiente_aplicado, 0);
        const totalCoefResp = allResp.reduce((sum, r) => sum + r.coeficiente_aplicado, 0);
        return {
          ...opt,
          conteo: votosOpcion.length,
          suma_coeficientes: parseFloat(sumaCoef.toFixed(6)),
          pct_respuestas: totalCoefAsamblea > 0 ? parseFloat((sumaCoef / totalCoefAsamblea * 100).toFixed(2)) : 0,
          pct_coeficiente: totalCoefResp > 0 ? parseFloat((sumaCoef / totalCoefResp * 100).toFixed(2)) : 0,
          viviendas_votaron: votosOpcion.length
        };
      });
      const votantes = canSeeVoters ? allUsers.filter((u) => voterIds.has(u.id)).map((u) => ({
        id: u.id,
        nombre: u.nombre,
        correo: u.correo,
        coeficiente: u.coeficiente
      })) : [];
      const noVotaron = canSeeNonVoters ? allUsers.filter((u) => !voterIds.has(u.id)).map((u) => ({
        id: u.id,
        nombre: u.nombre,
        correo: u.correo,
        coeficiente: u.coeficiente
      })) : [];
      const respuestasIndividuales = canSeeIndividualResponses ? Array.from(voterIds).map((uid) => {
        const userResp = allResp.filter((r) => r.usuario_id === uid);
        const userData = allUsers.find((u) => u.id === uid);
        const optTextos = userResp.map((r) => {
          const o = opts.find((opt) => opt.id === r.opcion_id);
          return o?.texto || "";
        });
        return {
          usuario_id: uid,
          nombre: userData?.nombre || "",
          correo: userData?.correo || "",
          coeficiente_aplicado: userResp[0]?.coeficiente_aplicado || 0,
          hora_voto: userResp[0]?.created_at || "",
          respuestas: optTextos
        };
      }) : [];
      return {
        ...p,
        opciones: optsWithResults,
        ya_voto: voterIds.has(user.id),
        total_votantes: totalVotantes,
        total_esperado: totalEsperado,
        coeficiente_acumulado_pct: coeficienteAcumuladoPct,
        total_no_votaron: noVotaron.length,
        votantes,
        no_votaron: noVotaron,
        respuestas_individuales: respuestasIndividuales
      };
    }
    return { ...p, opciones: opts };
  });
  if (votacion.estado === "cerrada" && !votacion.resultados_snapshot && isAdmin) {
    try {
      const snapshot = await computeSnapshot(db, user.tenant_id, votacion);
      await db.update(votaciones).set({
        resultados_snapshot: JSON.stringify(snapshot)
      }).where(eq(votaciones.id, votacion.id)).run();
    } catch {
    }
  }
  return { ...votacion, preguntas: pregWithOpts, quorum_cierre: votacion.quorum_cierre ? JSON.parse(votacion.quorum_cierre) : null };
}
__name(buildVotacionConResultados, "buildVotacionConResultados");
async function invalidarVotacionActivaCache(c, vid) {
  try {
    const user = c.get("user");
    const db = c.get("db");
    const v = await db.select({ asamblea_id: votaciones.asamblea_id }).from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
    if (v) await c.env.SESSIONS.delete(`votacion-activa:${user.tenant_id}:${v.asamblea_id}`);
  } catch {
  }
}
__name(invalidarVotacionActivaCache, "invalidarVotacionActivaCache");
votacionRoutes.get("/asambleas/:id/votacion-activa", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const cacheKey = `votacion-activa:${user.tenant_id}:${asambleaId}`;
  const esStaff = ["staff", "admin", "auditor", "platform_admin"].includes(user.rol);
  const votacionActivaRaw = await db.select().from(votaciones).where(and(
    eq(votaciones.tenant_id, user.tenant_id),
    eq(votaciones.asamblea_id, asambleaId),
    eq(votaciones.estado, "activa")
  )).get();
  const necesitaListas = esStaff || !!votacionActivaRaw?.mostrar_han_votado || !!votacionActivaRaw?.mostrar_no_votaron || !!votacionActivaRaw?.mostrar_han_votado && !!votacionActivaRaw?.mostrar_respuesta_usuario;
  const calcular = /* @__PURE__ */ __name(async () => {
    const activa = await buildVotacionConResultados(db, user, votacionActivaRaw, true);
    const publicadasRaw = await db.select().from(votaciones).where(and(
      eq(votaciones.tenant_id, user.tenant_id),
      eq(votaciones.asamblea_id, asambleaId),
      eq(votaciones.estado, "cerrada"),
      eq(votaciones.resultados_visibles_sala, 1)
    )).orderBy(desc(votaciones.cerrada_at)).all();
    const publicadas = await Promise.all(
      publicadasRaw.map((v) => buildVotacionConResultados(db, user, v, true))
    );
    return { activa, publicadas };
  }, "calcular");
  if (!necesitaListas) {
    const cached = await c.env.SESSIONS.get(cacheKey);
    if (cached) {
      try {
        const data2 = JSON.parse(cached);
        const todasPreguntas = [
          ...data2.activa?.preguntas ?? [],
          ...(data2.publicadas ?? []).flatMap((x) => x.preguntas ?? [])
        ];
        for (const p of todasPreguntas) {
          const v = await db.select({ id: votosPregunta.pregunta_id }).from(votosPregunta).where(and(eq(votosPregunta.pregunta_id, p.id), eq(votosPregunta.usuario_id, user.id))).get();
          p.ya_voto = !!v;
        }
        return c.json({ data: data2 });
      } catch {
      }
    }
    const data = await calcular();
    try {
      for (const p of [
        ...data.activa?.preguntas ?? [],
        ...(data.publicadas ?? []).flatMap((x) => x.preguntas ?? [])
      ]) p.ya_voto = false;
      await c.env.SESSIONS.put(cacheKey, JSON.stringify(data), { expirationTtl: 60 });
    } catch {
    }
    return c.json({ data });
  }
  return c.json({ data: await calcular() });
});
votacionRoutes.post("/asambleas/:id/votaciones", requireModerator, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const body = await c.req.json();
  if (!body.titulo || !body.preguntas?.length) {
    return c.json({ error: "titulo y al menos una pregunta son requeridos" }, 400);
  }
  const votacionId = generateId();
  await db.insert(votaciones).values({
    id: votacionId,
    tenant_id: user.tenant_id,
    asamblea_id: asambleaId,
    titulo: body.titulo,
    descripcion: body.descripcion || null,
    visibilidad_resultados: body.visibilidad_resultados || "privado",
    mostrar_quien_voto: body.mostrar_quien_voto ? 1 : 0,
    mostrar_respuesta_individual: body.mostrar_respuesta_individual ? 1 : 0,
    orden: body.orden || 0,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  }).run();
  for (let qi = 0; qi < body.preguntas.length; qi++) {
    const q = body.preguntas[qi];
    const preguntaId = generateId();
    await db.insert(preguntas).values({
      id: preguntaId,
      tenant_id: user.tenant_id,
      votacion_id: votacionId,
      texto: q.texto,
      tipo: q.tipo,
      min_respuestas: q.min_respuestas || 1,
      max_respuestas: q.max_respuestas || (q.tipo === "MULTI_CHOICE" ? q.opciones.length : 1),
      tiempo_segundos: q.tiempo_segundos || 60,
      orden: qi
    }).run();
    for (let oi = 0; oi < q.opciones.length; oi++) {
      await db.insert(opciones).values({
        id: generateId(),
        tenant_id: user.tenant_id,
        pregunta_id: preguntaId,
        texto: q.opciones[oi].texto,
        orden: oi
      }).run();
    }
  }
  return c.json({ id: votacionId, message: "Votaci\xF3n creada" }, 201);
});
votacionRoutes.get("/votaciones/:vid", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, vid)).orderBy(preguntas.orden).all();
  const preguntaIds = preg.map((p) => p.id);
  const allOpts = [];
  for (let i = 0; i < preguntaIds.length; i += D1_IN_CHUNK) {
    const chunkIds = preguntaIds.slice(i, i + D1_IN_CHUNK);
    if (chunkIds.length === 0) break;
    allOpts.push(...await db.select().from(opciones).where(inArray(opciones.pregunta_id, chunkIds)).orderBy(opciones.orden).all());
  }
  const pregWithOpts = preg.map((p) => ({
    ...p,
    opciones: allOpts.filter((o) => o.pregunta_id === p.id)
  }));
  return c.json({ ...votacion, preguntas: pregWithOpts });
});
votacionRoutes.get("/votaciones/:vid/resultados", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  const isAdmin = ["staff", "admin", "auditor"].includes(user.rol);
  const includeResults = isAdmin || votacion.estado === "cerrada" && votacion.visibilidad_resultados !== "privado";
  const votacionConResultados = await buildVotacionConResultados(db, user, votacion, includeResults);
  return c.json({ data: votacionConResultados });
});
votacionRoutes.patch("/votaciones/:vid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const body = await c.req.json();
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  if (votacion.estado !== "borrador" && body.preguntas) {
    return c.json({ error: "No se puede modificar la estructura de una votaci\xF3n activa o cerrada" }, 400);
  }
  const updates = {};
  if (body.titulo !== void 0) updates.titulo = body.titulo;
  if (body.descripcion !== void 0) updates.descripcion = body.descripcion;
  if (body.visibilidad_resultados !== void 0) updates.visibilidad_resultados = body.visibilidad_resultados;
  if (body.mostrar_quien_voto !== void 0) updates.mostrar_quien_voto = body.mostrar_quien_voto ? 1 : 0;
  if (body.mostrar_respuesta_individual !== void 0) updates.mostrar_respuesta_individual = body.mostrar_respuesta_individual ? 1 : 0;
  if (body.mostrar_en_pagina_votaciones !== void 0) updates.mostrar_en_pagina_votaciones = body.mostrar_en_pagina_votaciones ? 1 : 0;
  if (body.mostrar_tabla_datos !== void 0) updates.mostrar_tabla_datos = body.mostrar_tabla_datos ? 1 : 0;
  if (body.mostrar_no_votaron !== void 0) updates.mostrar_no_votaron = body.mostrar_no_votaron ? 1 : 0;
  if (body.mostrar_han_votado !== void 0) updates.mostrar_han_votado = body.mostrar_han_votado ? 1 : 0;
  if (body.mostrar_respuesta_usuario !== void 0) updates.mostrar_respuesta_usuario = body.mostrar_respuesta_usuario ? 1 : 0;
  if (body.resultados_publicados !== void 0) updates.resultados_publicados = body.resultados_publicados ? 1 : 0;
  if (body.orden !== void 0) updates.orden = body.orden;
  if (body.preguntas && Array.isArray(body.preguntas) && votacion.estado === "borrador") {
    try {
      if (body.preguntas.length > 0 && body.preguntas[0].texto && !body.titulo) {
        updates.titulo = body.preguntas[0].texto;
      }
      const oldPreguntas = await db.select({ id: preguntas.id }).from(preguntas).where(eq(preguntas.votacion_id, vid)).all();
      for (const p of oldPreguntas) {
        await db.delete(respuestas).where(eq(respuestas.pregunta_id, p.id)).run();
        await db.delete(votosPregunta).where(eq(votosPregunta.pregunta_id, p.id)).run();
        await db.delete(opciones).where(eq(opciones.pregunta_id, p.id)).run();
        await db.delete(preguntas).where(eq(preguntas.id, p.id)).run();
      }
      for (let qi = 0; qi < body.preguntas.length; qi++) {
        const q = body.preguntas[qi];
        const preguntaId = generateId();
        await db.insert(preguntas).values({
          id: preguntaId,
          tenant_id: user.tenant_id,
          votacion_id: vid,
          texto: q.texto,
          tipo: q.tipo,
          min_respuestas: q.min_respuestas || 1,
          max_respuestas: q.max_respuestas || (q.tipo === "MULTI_CHOICE" ? q.opciones.length : 1),
          tiempo_segundos: q.tiempo_segundos || 60,
          orden: qi
        }).run();
        for (let oi = 0; oi < q.opciones.length; oi++) {
          await db.insert(opciones).values({
            id: generateId(),
            tenant_id: user.tenant_id,
            pregunta_id: preguntaId,
            texto: q.opciones[oi].texto,
            orden: oi
          }).run();
        }
      }
    } catch (err) {
      return c.json({ error: "Error al actualizar estructura: " + err.message }, 500);
    }
  }
  if (Object.keys(updates).length > 0) {
    await db.update(votaciones).set(updates).where(eq(votaciones.id, vid)).run();
  }
  return c.json({ message: "Votaci\xF3n actualizada" });
});
votacionRoutes.post("/votaciones/:vid/activar", requireModerator, async (c) => {
  await invalidarVotacionActivaCache(c, c.req.param("vid"));
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  if (votacion.estado !== "borrador") return c.json({ error: "Solo se puede activar desde borrador" }, 400);
  await db.update(votaciones).set({
    estado: "activa",
    activada_at: (/* @__PURE__ */ new Date()).toISOString()
  }).where(eq(votaciones.id, vid)).run();
  const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, vid)).orderBy(preguntas.orden).all();
  const allOpts = [];
  for (let i = 0; i < preg.length; i += D1_IN_CHUNK) {
    const chunkIds = preg.slice(i, i + D1_IN_CHUNK).map((p) => p.id);
    allOpts.push(...await db.select().from(opciones).where(inArray(opciones.pregunta_id, chunkIds)).orderBy(opciones.orden).all());
  }
  const pregWithOpts = preg.map((p) => ({ ...p, opciones: allOpts.filter((o) => o.pregunta_id === p.id) }));
  try {
    await c.env.SESSIONS.put(`votacion-activa:${user.tenant_id}:${votacion.asamblea_id}`, JSON.stringify({
      activa: { ...votacion, estado: "activa", preguntas: pregWithOpts },
      publicadas: []
    }), { expirationTtl: 60 });
  } catch {
  }
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({
      type: "votacion_activada",
      data: { votacion_id: vid, titulo: votacion.titulo, preguntas: pregWithOpts }
    })
  }));
  return c.json({ message: "Votaci\xF3n activada" });
});
votacionRoutes.post("/votaciones/:vid/desactivar", requireModerator, async (c) => {
  await invalidarVotacionActivaCache(c, c.req.param("vid"));
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  if (votacion.estado !== "activa") return c.json({ error: "Solo se puede desactivar una votaci\xF3n activa" }, 400);
  await db.update(votaciones).set({
    estado: "borrador",
    activada_at: null
  }).where(eq(votaciones.id, vid)).run();
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  const pregIdsDesactivar = (await db.select({ id: preguntas.id }).from(preguntas).where(eq(preguntas.votacion_id, vid)).all()).map((p) => p.id);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({
      type: "votacion_desactivada",
      data: { votacion_id: vid, pregunta_ids: pregIdsDesactivar }
    })
  }));
  return c.json({ message: "Votaci\xF3n desactivada" });
});
votacionRoutes.post("/votaciones/:vid/cerrar", requireModerator, async (c) => {
  await invalidarVotacionActivaCache(c, c.req.param("vid"));
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  if (votacion.estado !== "activa") return c.json({ error: "Solo se puede cerrar una votaci\xF3n activa" }, 400);
  const cerradaAt = (/* @__PURE__ */ new Date()).toISOString();
  const snapshot = await computeSnapshot(db, user.tenant_id, votacion);
  let quorumCierre = null;
  try {
    const doId2 = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
    const doStub2 = c.env.ASSEMBLY_DO.get(doId2);
    const statusRes = await doStub2.fetch(new Request("https://internal/status?roster=1"));
    if (statusRes.ok) {
      const statusData = await statusRes.json();
      if (statusData.initialized && statusData.quorum) {
        const q = statusData.quorum;
        quorumCierre = {
          pct_coeficientes: parseFloat((q.pct_coeficientes || 0).toFixed(2)),
          conectados: q.conectados,
          coef_presente: q.coeficientes_presentes,
          total_coef: q.total_coeficientes
        };
      } else {
        const connected2 = statusData.users || [];
        const totalCoefPresente = connected2.reduce((sum, u) => sum + (u.coeficiente || 0), 0);
        const allUsers = await db.select({ coeficiente: usuarios.coeficiente, rol: usuarios.rol }).from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
        const totalCoef = allUsers.filter((u) => u.rol === "asistente").reduce((s, u) => s + (u.coeficiente || 0), 0);
        const pctCoeficientes = totalCoef > 0 ? parseFloat((totalCoefPresente / totalCoef * 100).toFixed(2)) : 0;
        quorumCierre = {
          pct_coeficientes: pctCoeficientes,
          conectados: connected2.length,
          coef_presente: totalCoefPresente,
          total_coef: totalCoef
        };
      }
    }
  } catch {
    try {
      const sessions = await db.select().from(sesiones_asamblea).where(and(
        eq(sesiones_asamblea.tenant_id, user.tenant_id),
        eq(sesiones_asamblea.asamblea_id, votacion.asamblea_id),
        sql`${sesiones_asamblea.desconectado_at} IS NULL`
      )).all();
      quorumCierre = { conectados: sessions.length, pct_coeficientes: null, coef_presente: null, total_coef: null };
    } catch {
    }
  }
  await db.update(votaciones).set({
    estado: "cerrada",
    cerrada_at: cerradaAt,
    resultados_snapshot: JSON.stringify(snapshot),
    quorum_cierre: quorumCierre ? JSON.stringify(quorumCierre) : null
  }).where(eq(votaciones.id, vid)).run();
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  const pregIdsCerrar = (await db.select({ id: preguntas.id }).from(preguntas).where(eq(preguntas.votacion_id, vid)).all()).map((p) => p.id);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({
      type: "votacion_cerrada",
      data: { votacion_id: vid, pregunta_ids: pregIdsCerrar }
    })
  }));
  return c.json({ message: "Votaci\xF3n cerrada" });
});
votacionRoutes.post("/votaciones/:vid/publicar-resultados", requireModerator, async (c) => {
  await invalidarVotacionActivaCache(c, c.req.param("vid"));
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const body = await c.req.json();
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  if (votacion.estado !== "cerrada") return c.json({ error: "Solo se pueden publicar resultados de votaciones cerradas" }, 400);
  await db.update(votaciones).set({
    resultados_publicados: 1,
    visibilidad_resultados: "publico",
    mostrar_tabla_datos: body.mostrar_tabla_datos ? 1 : 0,
    mostrar_no_votaron: body.mostrar_no_votaron ? 1 : 0,
    mostrar_han_votado: body.mostrar_han_votado ? 1 : 0,
    mostrar_respuesta_usuario: body.mostrar_respuesta_usuario ? 1 : 0
  }).where(eq(votaciones.id, vid)).run();
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({
      type: "resultados_publicados",
      data: { votacion_id: vid }
    })
  }));
  return c.json({ message: "Resultados publicados" });
});
votacionRoutes.post("/votaciones/:vid/mostrar-resultados-sala", requireModerator, async (c) => {
  await invalidarVotacionActivaCache(c, c.req.param("vid"));
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  await db.update(votaciones).set({ resultados_visibles_sala: 1 }).where(eq(votaciones.id, vid)).run();
  const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, vid)).orderBy(preguntas.orden).all();
  const resultadosData = await Promise.all(preg.map(async (p) => {
    const opts = await db.select().from(opciones).where(eq(opciones.pregunta_id, p.id)).orderBy(opciones.orden).all();
    const allResp = await db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, user.tenant_id))).all();
    const allUsers = await db.select({ id: usuarios.id, rol: usuarios.rol, coeficiente: usuarios.coeficiente }).from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
    const totalCoefAsamblea = allUsers.filter((u) => u.rol === "asistente").reduce((sum, u) => sum + (u.coeficiente || 0), 0);
    const totalVotantes = new Set(allResp.map((r) => r.usuario_id)).size;
    const optsWithResults = opts.map((opt) => {
      const votosOpcion = allResp.filter((r) => r.opcion_id === opt.id);
      const sumaCoef = votosOpcion.reduce((sum, r) => sum + r.coeficiente_aplicado, 0);
      return {
        ...opt,
        conteo: votosOpcion.length,
        suma_coeficientes: parseFloat(sumaCoef.toFixed(6)),
        pct_respuestas: totalCoefAsamblea > 0 ? parseFloat((sumaCoef / totalCoefAsamblea * 100).toFixed(2)) : 0
      };
    });
    return { ...p, opciones: optsWithResults, total_votantes: totalVotantes };
  }));
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({
      type: "resultados_mostrar",
      data: {
        votacion_id: vid,
        titulo: votacion.titulo,
        preguntas: resultadosData,
        cerrada_at: votacion.cerrada_at
      }
    })
  }));
  return c.json({ message: "Resultados mostrados en sala" });
});
votacionRoutes.post("/votaciones/:vid/ocultar-resultados-sala", requireModerator, async (c) => {
  await invalidarVotacionActivaCache(c, c.req.param("vid"));
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  await db.update(votaciones).set({ resultados_visibles_sala: 0 }).where(eq(votaciones.id, vid)).run();
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({
      type: "resultados_ocultar",
      data: { votacion_id: vid }
    })
  }));
  return c.json({ message: "Resultados ocultados de sala" });
});
votacionRoutes.delete("/votaciones/:vid/respuestas", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const preg = await db.select({ id: preguntas.id }).from(preguntas).where(eq(preguntas.votacion_id, vid)).all();
  for (const p of preg) {
    await db.delete(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, user.tenant_id))).run();
    await db.delete(votosPregunta).where(eq(votosPregunta.pregunta_id, p.id)).run();
  }
  await db.update(votaciones).set({ estado: "activa", cerrada_at: null }).where(eq(votaciones.id, vid)).run();
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    usuario_id: user.id,
    accion: "respuestas_borradas",
    detalle: JSON.stringify({ votacion_id: vid, tipo: "todas" })
  }).run();
  return c.json({ message: "Todas las respuestas han sido borradas" });
});
votacionRoutes.delete("/votaciones/:vid/respuestas/:uid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const uid = c.req.param("uid");
  const preg = await db.select({ id: preguntas.id }).from(preguntas).where(eq(preguntas.votacion_id, vid)).all();
  for (const p of preg) {
    await db.delete(respuestas).where(and(
      eq(respuestas.pregunta_id, p.id),
      eq(respuestas.usuario_id, uid),
      eq(respuestas.tenant_id, user.tenant_id)
    )).run();
    await db.delete(votosPregunta).where(and(eq(votosPregunta.pregunta_id, p.id), eq(votosPregunta.usuario_id, uid))).run();
  }
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    usuario_id: user.id,
    accion: "respuestas_borradas",
    detalle: JSON.stringify({ votacion_id: vid, usuario_borrado: uid })
  }).run();
  return c.json({ message: "Respuestas del usuario borradas" });
});
votacionRoutes.delete("/preguntas/:pid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const pid2 = c.req.param("pid");
  const pregunta = await db.select().from(preguntas).where(and(eq(preguntas.id, pid2), eq(preguntas.tenant_id, user.tenant_id))).get();
  if (!pregunta) return c.json({ error: "Pregunta no encontrada" }, 404);
  const votacion = await db.select().from(votaciones).where(eq(votaciones.id, pregunta.votacion_id)).get();
  if (!votacion || votacion.estado !== "borrador") {
    return c.json({ error: "Solo se pueden eliminar preguntas de votaciones en borrador" }, 400);
  }
  await db.delete(respuestas).where(eq(respuestas.pregunta_id, pid2)).run();
  await db.delete(votosPregunta).where(eq(votosPregunta.pregunta_id, pid2)).run();
  await db.delete(opciones).where(eq(opciones.pregunta_id, pid2)).run();
  await db.delete(preguntas).where(eq(preguntas.id, pid2)).run();
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    usuario_id: user.id,
    accion: "pregunta_eliminada",
    detalle: JSON.stringify({ pregunta_id: pid2, votacion_id: votacion.id, texto: pregunta.texto })
  }).run();
  return c.json({ message: "Pregunta eliminada" });
});
votacionRoutes.delete("/votaciones/:vid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const vid = c.req.param("vid");
  const votacion = await db.select().from(votaciones).where(and(eq(votaciones.id, vid), eq(votaciones.tenant_id, user.tenant_id))).get();
  if (!votacion) return c.json({ error: "Votaci\xF3n no encontrada" }, 404);
  if (votacion.estado === "activa") {
    return c.json({ error: "No se puede eliminar una votaci\xF3n activa. Debe cerrarla primero." }, 400);
  }
  const pregs = await db.select({ id: preguntas.id }).from(preguntas).where(eq(preguntas.votacion_id, vid)).all();
  for (const p of pregs) {
    await db.delete(respuestas).where(eq(respuestas.pregunta_id, p.id)).run();
    await db.delete(votosPregunta).where(eq(votosPregunta.pregunta_id, p.id)).run();
    await db.delete(opciones).where(eq(opciones.pregunta_id, p.id)).run();
  }
  await db.delete(preguntas).where(eq(preguntas.votacion_id, vid)).run();
  await db.delete(votaciones).where(eq(votaciones.id, vid)).run();
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    usuario_id: user.id,
    accion: "votacion_eliminada",
    detalle: JSON.stringify({ votacion_id: vid, titulo: votacion.titulo })
  }).run();
  return c.json({ message: "Votaci\xF3n eliminada" });
});
votacionRoutes.post("/preguntas/:pid/responder", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const pid2 = c.req.param("pid");
  const body = await c.req.json();
  if (!body.opcion_ids?.length) {
    return c.json({ error: "Debe seleccionar al menos una opci\xF3n" }, 400);
  }
  const joined = await db.select({
    pregunta: preguntas,
    votacion: votaciones,
    asamblea: asambleas
  }).from(preguntas).innerJoin(votaciones, eq(preguntas.votacion_id, votaciones.id)).innerJoin(asambleas, eq(votaciones.asamblea_id, asambleas.id)).where(and(eq(preguntas.id, pid2), eq(preguntas.tenant_id, user.tenant_id))).get();
  if (!joined) return c.json({ error: "Pregunta no encontrada" }, 404);
  const { pregunta, votacion, asamblea } = joined;
  if (votacion.estado !== "activa") {
    return c.json({ error: "La votaci\xF3n no est\xE1 activa" }, 400);
  }
  if (pregunta.tipo === "SINGLE_CHOICE" && body.opcion_ids.length !== 1) {
    return c.json({ error: "Debe seleccionar exactamente una opci\xF3n" }, 400);
  }
  if (pregunta.tipo === "MULTI_CHOICE") {
    if (body.opcion_ids.length < (pregunta.min_respuestas || 1)) {
      return c.json({ error: `Debe seleccionar al menos ${pregunta.min_respuestas} opciones` }, 400);
    }
    if (body.opcion_ids.length > (pregunta.max_respuestas || body.opcion_ids.length)) {
      return c.json({ error: `M\xE1ximo ${pregunta.max_respuestas} opciones` }, 400);
    }
  }
  const [existingVote, validOpts, poderAgg] = await Promise.all([
    db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, pid2), eq(respuestas.usuario_id, user.id))).get(),
    db.select({ id: opciones.id }).from(opciones).where(eq(opciones.pregunta_id, pid2)).all(),
    asamblea.usa_coeficientes ? db.select({ peso: sql`COALESCE(SUM(${usuarios.coeficiente}), 0)` }).from(poderes).innerJoin(usuarios, eq(poderes.representado_id, usuarios.id)).where(and(
      eq(poderes.asamblea_id, votacion.asamblea_id),
      eq(poderes.representante_id, user.id),
      eq(poderes.tenant_id, user.tenant_id),
      sql`${poderes.revocado_at} IS NULL`
    )).get() : Promise.resolve({ peso: 0 })
  ]);
  if (existingVote) {
    return c.json({ error: "Ya ha votado en esta pregunta" }, 409);
  }
  const validIds = new Set(validOpts.map((o) => o.id));
  for (const oid of body.opcion_ids) {
    if (!validIds.has(oid)) {
      return c.json({ error: `Opci\xF3n ${oid} no pertenece a esta pregunta` }, 400);
    }
  }
  const opcionIdsUnicos = [...new Set(body.opcion_ids)];
  if (opcionIdsUnicos.length !== body.opcion_ids.length) {
    return c.json({ error: "No puede seleccionar la misma opci\xF3n m\xE1s de una vez" }, 400);
  }
  const pesoTotal = (user.coeficiente || 0) + (poderAgg?.peso || 0);
  const ip = c.req.header("CF-Connecting-IP") || c.req.header("X-Forwarded-For") || "";
  const ua = c.req.header("User-Agent") || "";
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const prepararBatch = /* @__PURE__ */ __name(() => {
    const batch = [];
    for (const opcionId of opcionIdsUnicos) {
      batch.push(db.insert(respuestas).values({
        id: generateId(),
        tenant_id: user.tenant_id,
        pregunta_id: pid2,
        usuario_id: user.id,
        opcion_id: opcionId,
        coeficiente_aplicado: pesoTotal,
        ip_address: ip,
        user_agent: ua,
        created_at: now
      }));
    }
    batch.push(db.insert(audit_log).values({
      id: generateId(),
      tenant_id: user.tenant_id,
      asamblea_id: votacion.asamblea_id,
      usuario_id: user.id,
      accion: "voto_emitido",
      detalle: JSON.stringify({ pregunta_id: pid2, opciones: opcionIdsUnicos, peso: pesoTotal }),
      ip_address: ip
    }));
    return batch;
  }, "prepararBatch");
  try {
    await withRetry(async () => {
      const guard = await db.insert(votosPregunta).values({
        pregunta_id: pid2,
        usuario_id: user.id,
        created_at: now
      }).onConflictDoNothing().run();
      if (guard.meta?.changes === 0) {
        throw { _conflict: true };
      }
      try {
        await db.batch(prepararBatch());
      } catch (err) {
        await db.delete(votosPregunta).where(and(eq(votosPregunta.pregunta_id, pid2), eq(votosPregunta.usuario_id, user.id))).run().catch(() => {
        });
        throw err;
      }
    });
  } catch (err) {
    if (err?._conflict) {
      return c.json({ error: "Ya ha votado en esta pregunta" }, 409);
    }
    const msg = String(err?.message || "");
    if (/UNIQUE|constraint/i.test(msg)) {
      return c.json({ error: "Ya ha votado en esta pregunta" }, 409);
    }
    const status = isD1TransientError(err) ? 503 : 500;
    return c.json({ error: status === 503 ? "El servidor est\xE1 temporalmente saturado. Intente de nuevo en unos segundos." : "Error al registrar el voto. Intente nuevamente." }, status);
  }
  try {
    const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${votacion.asamblea_id}`);
    const doStub = c.env.ASSEMBLY_DO.get(doId);
    c.executionCtx.waitUntil(doStub.fetch(new Request("https://internal/broadcast-vote", {
      method: "POST",
      body: JSON.stringify({
        visibility: votacion.visibilidad_resultados,
        voto: {
          pregunta_id: pid2,
          usuario_id: user.id,
          opcion_ids: opcionIdsUnicos,
          coeficiente_aplicado: pesoTotal
        }
      })
    })));
  } catch {
  }
  return c.json({ message: "Voto registrado", coeficiente_aplicado: pesoTotal });
});
votacionRoutes.get("/asambleas/:id/mis-votaciones", async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const vots = await db.select().from(votaciones).where(and(eq(votaciones.asamblea_id, asambleaId), eq(votaciones.tenant_id, user.tenant_id))).orderBy(votaciones.orden).all();
  const misVotos = await Promise.all(vots.map(async (v) => {
    const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, v.id)).orderBy(preguntas.orden).all();
    const pregConResp = await Promise.all(preg.map(async (p) => {
      const misResp = await db.select({
        opcion_id: respuestas.opcion_id,
        coeficiente_aplicado: respuestas.coeficiente_aplicado,
        created_at: respuestas.created_at
      }).from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.usuario_id, user.id))).all();
      const optsSeleccionadas = await Promise.all(misResp.map(async (r) => {
        const opt = await db.select({ texto: opciones.texto }).from(opciones).where(eq(opciones.id, r.opcion_id)).get();
        return { ...r, opcion_texto: opt?.texto || "" };
      }));
      return { pregunta: p.texto, tipo: p.tipo, respuestas: optsSeleccionadas };
    }));
    return { votacion: v.titulo, estado: v.estado, preguntas: pregConResp };
  }));
  return c.json({ data: misVotos });
});
var votaciones_default = votacionRoutes;

// src/routes/webhooks.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
var webhookRoutes = new Hono2();
var rtkPublicKeyCache = null;
function pemToDer(pem) {
  const base64 = pem.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}
__name(pemToDer, "pemToDer");
async function importRtkKey(pem) {
  return crypto.subtle.importKey("spki", pemToDer(pem), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
}
__name(importRtkKey, "importRtkKey");
async function getRtkPublicKey() {
  try {
    if (rtkPublicKeyCache && Date.now() - rtkPublicKeyCache.ts < 36e5) {
      return await importRtkKey(rtkPublicKeyCache.pem);
    }
    const res = await fetch("https://api.realtime.cloudflare.com/.well-known/webhooks.json");
    if (!res.ok) return null;
    const data = await res.json();
    const pem = data?.publicKey || data?.public_key || data?.keys?.[0]?.publicKey || null;
    if (!pem) return null;
    rtkPublicKeyCache = { pem, ts: Date.now() };
    return await importRtkKey(pem);
  } catch {
    return null;
  }
}
__name(getRtkPublicKey, "getRtkPublicKey");
async function verifyRtkSignature(body, signature) {
  if (!signature) return false;
  try {
    const key = await getRtkPublicKey();
    if (!key) return false;
    const sigBytes = Uint8Array.from(atob(signature), (ch) => ch.charCodeAt(0));
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, sigBytes, new TextEncoder().encode(body));
  } catch {
    return false;
  }
}
__name(verifyRtkSignature, "verifyRtkSignature");
webhookRoutes.post("/realtimekit", async (c) => {
  const db = createDb(c.env.DB);
  const rawBody = await c.req.text();
  const signature = c.req.header("rtk-signature") || c.req.header("x-rtk-signature") || "";
  const valid = await verifyRtkSignature(rawBody, signature);
  if (!valid) {
    return c.json({ error: "Invalid webhook signature" }, 401);
  }
  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return c.json({ error: "Invalid JSON body" }, 400);
  }
  const eventType = event.event || event.type;
  switch (eventType) {
    case "meeting.participantJoined":
    case "participant.joined": {
      const meetingId = event.meeting_id || event.data?.meeting_id;
      const participantId = event.participant_id || event.data?.participant_id;
      const customData = event.custom_data || event.data?.custom_participant_data || {};
      const asamblea = await db.select().from(asambleas).where(eq(asambleas.realtimekit_meeting_id, meetingId)).get();
      if (!asamblea) break;
      const customParticipantId = event.custom_participant_id || event.data?.custom_participant_id || customData.custom_participant_id;
      const userId = customParticipantId || customData.vezzino_user_id || participantId;
      let nombre = "Participante";
      let coeficiente = 0;
      let rol = "asistente";
      try {
        const usr = await db.select({ nombre: usuarios.nombre, coeficiente: usuarios.coeficiente, rol: usuarios.rol }).from(usuarios).where(eq(usuarios.id, userId)).get();
        if (usr) {
          nombre = usr.nombre;
          coeficiente = usr.coeficiente || 0;
          rol = usr.rol || "asistente";
        }
      } catch {
      }
      await registrarSesionAsamblea(db, c.env, {
        tenantId: asamblea.tenant_id,
        asambleaId: asamblea.id,
        userId,
        nombre,
        coeficiente,
        rol,
        realtimekitParticipantId: participantId
      });
      break;
    }
    case "meeting.participantLeft":
    case "participant.left": {
      const meetingId = event.meeting_id || event.data?.meeting_id;
      const participantId = event.participant_id || event.data?.participant_id;
      const customData = event.custom_data || event.data?.custom_participant_data || {};
      const customParticipantId = event.custom_participant_id || event.data?.custom_participant_id || customData.custom_participant_id;
      const userId = customParticipantId || customData.vezzino_user_id || participantId;
      const asamblea = await db.select().from(asambleas).where(eq(asambleas.realtimekit_meeting_id, meetingId)).get();
      if (!asamblea) break;
      const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${asamblea.tenant_id}:${asamblea.id}`);
      const doStub = c.env.ASSEMBLY_DO.get(doId);
      await doStub.fetch(new Request("https://internal/participant-left", {
        method: "POST",
        body: JSON.stringify({ userId, participantId, meetingId })
      }));
      break;
    }
    case "meeting.ended": {
      const meetingId = event.meeting_id || event.data?.meeting_id;
      const asamblea = await db.select().from(asambleas).where(eq(asambleas.realtimekit_meeting_id, meetingId)).get();
      if (asamblea && asamblea.estado === "activa") {
        await db.update(asambleas).set({
          estado: "cerrada",
          cerrada_at: (/* @__PURE__ */ new Date()).toISOString()
        }).where(eq(asambleas.id, asamblea.id)).run();
      }
      if (asamblea) {
        try {
          const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${asamblea.tenant_id}:${asamblea.id}`);
          const doStub = c.env.ASSEMBLY_DO.get(doId);
          await doStub.fetch(new Request("https://internal/broadcast-cierre", { method: "POST" }));
        } catch (e) {
          console.error("broadcast-cierre tras meeting.ended fall\xF3:", e);
        }
      }
      break;
    }
    case "recording.statusUpdate": {
      const status = event.data?.status || event.status;
      const recordingId = event.data?.recording_id || event.data?.id || event.recording_id;
      const meetingId = event.meeting_id || event.data?.meeting_id;
      if (!meetingId) break;
      const asamblea = await db.select().from(asambleas).where(eq(asambleas.realtimekit_meeting_id, meetingId)).get();
      if (!asamblea) break;
      await db.insert(audit_log).values({
        id: generateId(),
        tenant_id: asamblea.tenant_id,
        asamblea_id: asamblea.id,
        usuario_id: "system",
        accion: "grabacion_status",
        detalle: JSON.stringify({ status, recording_id: recordingId })
      }).run();
      if (status === "ERRORED") {
        console.error(`[Recording] Recording ${recordingId} ERRORED for asamblea ${asamblea.id}`);
      }
      break;
    }
  }
  return c.json({ received: true });
});
webhookRoutes.post("/resend", async (c) => {
  const db = createDb(c.env.DB);
  let body;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Invalid JSON" }, 400);
  }
  const type = body.type;
  const emailId = body.data?.email_id;
  if (!emailId || !type) return c.json({ received: false }, 400);
  let nuevoEstado = "";
  switch (type) {
    case "email.delivered":
      nuevoEstado = "entregado";
      break;
    case "email.opened":
      nuevoEstado = "abierto";
      break;
    case "email.bounced":
      nuevoEstado = "rebotado";
      break;
    case "email.complained":
    case "email.delivery_delayed":
      nuevoEstado = "error";
      break;
  }
  if (nuevoEstado) {
    const invitacion = await db.select({ estado: invitaciones.estado }).from(invitaciones).where(eq(invitaciones.resend_id, emailId)).get();
    if (invitacion) {
      const priorities = {
        "encolado": 0,
        "enviado": 1,
        "entregado": 2,
        "abierto": 3,
        "rebotado": 4,
        "error": 4
      };
      const currentPriority = priorities[invitacion.estado || "encolado"] || 0;
      const newPriority = priorities[nuevoEstado] || 0;
      if (newPriority >= currentPriority) {
        await db.update(invitaciones).set({ estado: nuevoEstado, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(invitaciones.resend_id, emailId)).run();
      }
    }
  }
  return c.json({ received: true });
});
var webhooks_default = webhookRoutes;

// src/routes/reportes.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();

// src/lib/fechas.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var ZONA_LOCAL = "America/Bogota";
function parseFechaUTC(ts) {
  if (!ts) return null;
  let s = ts.trim();
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/.test(s)) s = s.replace(" ", "T") + "Z";
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}
__name(parseFechaUTC, "parseFechaUTC");
function formatFechaColombia(ts) {
  const d = parseFechaUTC(ts);
  if (!d) return ts || "";
  return d.toLocaleString("es-CO", { timeZone: ZONA_LOCAL });
}
__name(formatFechaColombia, "formatFechaColombia");

// src/routes/reportes.ts
var reportRoutes = new Hono2();
reportRoutes.use("/*", authMiddleware);
async function buildResultadosReport(db, tenantId, asambleaId) {
  const vots = await db.select().from(votaciones).where(and(eq(votaciones.asamblea_id, asambleaId), eq(votaciones.tenant_id, tenantId))).orderBy(votaciones.orden).all();
  const activeUsers = await db.select({ rol: usuarios.rol, coeficiente: usuarios.coeficiente }).from(usuarios).where(and(eq(usuarios.tenant_id, tenantId), eq(usuarios.activo, 1))).all();
  const asistentesActivos = activeUsers.filter((u) => u.rol === "asistente");
  const totalCoefAsamblea = asistentesActivos.reduce((s, u) => s + (u.coeficiente || 0), 0);
  const totalEsperado = asistentesActivos.length;
  return Promise.all(vots.map(async (v) => {
    if (v.estado === "cerrada" && v.resultados_snapshot) {
      try {
        const snapshot = JSON.parse(v.resultados_snapshot);
        const quorumCierre = v.quorum_cierre ? JSON.parse(v.quorum_cierre) : null;
        const pregResults2 = snapshot.preguntas.map((p) => ({
          pregunta: p.texto,
          tipo: p.tipo,
          total_votantes: p.total_votantes,
          total_esperado: p.total_esperado,
          coeficiente_acumulado_pct: p.coeficiente_acumulado_pct,
          opciones: p.opciones.map((o) => ({
            opcion: o.texto,
            conteo: o.conteo,
            suma_coef: o.suma_coeficientes,
            suma_coeficientes: o.suma_coeficientes,
            pct_respuestas: o.pct_respuestas,
            pct_coeficiente: o.pct_coeficiente ?? 0,
            porcentaje_votos: p.total_votantes > 0 ? (o.conteo / p.total_votantes * 100).toFixed(2) + "%" : "0%"
          }))
        }));
        return {
          votacion: v.titulo,
          estado: v.estado,
          cerrada_at: v.cerrada_at,
          quorum_cierre: quorumCierre,
          preguntas: pregResults2
        };
      } catch {
      }
    }
    const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, v.id)).orderBy(preguntas.orden).all();
    const pregResults = await Promise.all(preg.map(async (p) => {
      const opts = await db.select().from(opciones).where(eq(opciones.pregunta_id, p.id)).orderBy(opciones.orden).all();
      const allResp = await db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, tenantId))).all();
      const totalVotantes = new Set(allResp.map((r) => r.usuario_id)).size;
      const seenVoters = /* @__PURE__ */ new Set();
      let coefAcumulado = 0;
      for (const r of allResp) {
        if (!seenVoters.has(r.usuario_id)) {
          seenVoters.add(r.usuario_id);
          coefAcumulado += r.coeficiente_aplicado || 0;
        }
      }
      const totalCoefResp = allResp.reduce((s, r) => s + (r.coeficiente_aplicado || 0), 0);
      const optsResults = opts.map((opt) => {
        const votosOpt = allResp.filter((r) => r.opcion_id === opt.id);
        const sumaCoef = votosOpt.reduce((s, r) => s + r.coeficiente_aplicado, 0);
        return {
          opcion: opt.texto,
          conteo: votosOpt.length,
          suma_coef: sumaCoef,
          suma_coeficientes: parseFloat(sumaCoef.toFixed(6)),
          pct_respuestas: totalCoefAsamblea > 0 ? parseFloat((sumaCoef / totalCoefAsamblea * 100).toFixed(2)) : 0,
          pct_coeficiente: totalCoefResp > 0 ? parseFloat((sumaCoef / totalCoefResp * 100).toFixed(2)) : 0,
          porcentaje_votos: totalVotantes > 0 ? (votosOpt.length / totalVotantes * 100).toFixed(2) + "%" : "0%"
        };
      });
      return {
        pregunta: p.texto,
        tipo: p.tipo,
        total_votantes: totalVotantes,
        total_esperado: totalEsperado,
        coeficiente_acumulado_pct: totalCoefAsamblea > 0 ? parseFloat((coefAcumulado / totalCoefAsamblea * 100).toFixed(2)) : 0,
        opciones: optsResults
      };
    }));
    return { votacion: v.titulo, estado: v.estado, cerrada_at: v.cerrada_at, preguntas: pregResults };
  }));
}
__name(buildResultadosReport, "buildResultadosReport");
async function buildInvitacionesStats(db, tenantId, asambleaId) {
  const invLogs = await db.select().from(invitaciones).where(and(eq(invitaciones.tenant_id, tenantId), eq(invitaciones.asamblea_id, asambleaId))).orderBy(desc(invitaciones.created_at)).all();
  const allUsers = await db.select({
    id: usuarios.id,
    nombre: usuarios.nombre,
    correo: usuarios.correo
  }).from(usuarios).where(eq(usuarios.tenant_id, tenantId)).all();
  const stats = {
    total: invLogs.length,
    encolado: 0,
    enviado: 0,
    entregado: 0,
    abierto: 0,
    rebotado: 0,
    error: 0
  };
  const userMap = new Map(allUsers.map((u) => [u.id, u]));
  const detalle = invLogs.map((inv) => {
    if (inv.estado) {
      stats[inv.estado] = (stats[inv.estado] || 0) + 1;
    }
    const u = userMap.get(inv.usuario_id);
    return {
      id: inv.id,
      correo: inv.correo,
      usuario_nombre: u?.nombre || "Desconocido",
      estado: inv.estado,
      envio_id: inv.envio_id || null,
      // fecha_envio: momento de generación/encolado del correo (≈ día de envío real).
      // Aditivo — NO cambiar `stats` ni `envios` (los consume el Resumen-PDF).
      fecha_envio: inv.created_at,
      created_at: inv.created_at,
      updated_at: inv.updated_at
    };
  });
  const enviadosTotales = stats.enviado + stats.entregado + stats.abierto + stats.rebotado + stats.error;
  const entregadosPct = enviadosTotales > 0 ? ((stats.entregado + stats.abierto) / enviadosTotales * 100).toFixed(1) : "0.0";
  const abiertosPct = stats.entregado + stats.abierto > 0 ? (stats.abierto / (stats.entregado + stats.abierto) * 100).toFixed(1) : "0.0";
  const fallidosPct = enviadosTotales > 0 ? ((stats.rebotado + stats.error) / enviadosTotales * 100).toFixed(1) : "0.0";
  const enviosRows = await db.select().from(envios_correo).where(and(eq(envios_correo.tenant_id, tenantId), eq(envios_correo.asamblea_id, asambleaId))).orderBy(desc(envios_correo.created_at)).all();
  const porEnvio = /* @__PURE__ */ new Map();
  for (const inv of invLogs) {
    if (!inv.envio_id) continue;
    const acc = porEnvio.get(inv.envio_id) || { encolado: 0, enviado: 0, entregado: 0, abierto: 0, rebotado: 0, error: 0 };
    if (inv.estado && inv.estado in acc) acc[inv.estado]++;
    porEnvio.set(inv.envio_id, acc);
  }
  const envios = enviosRows.map((env2) => ({
    id: env2.id,
    estado: env2.estado,
    total_destinatarios: env2.total_destinatarios,
    procesados: env2.procesados,
    errores: env2.errores,
    programado_para: env2.programado_para,
    iniciado_at: env2.iniciado_at,
    completado_at: env2.completado_at,
    created_at: env2.created_at,
    por_estado: porEnvio.get(env2.id) || { encolado: 0, enviado: 0, entregado: 0, abierto: 0, rebotado: 0, error: 0 }
  }));
  return {
    stats: {
      ...stats,
      entregadosPct,
      abiertosPct,
      fallidosPct
    },
    detalle,
    envios
  };
}
__name(buildInvitacionesStats, "buildInvitacionesStats");
function parseTs(ts) {
  if (!ts) return null;
  const iso = ts.includes("T") ? ts : ts.replace(" ", "T") + "Z";
  const d = new Date(iso);
  return isNaN(d.getTime()) ? null : d;
}
__name(parseTs, "parseTs");
function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  const CHUNK = 4096;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    const slice = bytes.subarray(i, i + CHUNK);
    for (let j = 0; j < slice.length; j++) {
      bin += String.fromCharCode(slice[j]);
    }
  }
  return btoa(bin);
}
__name(toBase64, "toBase64");
var escapeHtml = /* @__PURE__ */ __name((s) => (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), "escapeHtml");
function rtkBase(env2) {
  return {
    baseUrl: `${env2.REALTIMEKIT_API_URL}/${env2.CLOUDFLARE_ACCOUNT_ID}/realtime/kit/${env2.REALTIMEKIT_APP_ID}`,
    headers: { "Authorization": `Bearer ${env2.CLOUDFLARE_API_TOKEN}` }
  };
}
__name(rtkBase, "rtkBase");
async function fetchGrabacionInfo(env2, meetingId) {
  try {
    const { baseUrl, headers } = rtkBase(env2);
    const res = await fetch(`${baseUrl}/recordings?meeting_id=${meetingId}`, { headers });
    const json = await res.json();
    if (!res.ok || !json.success) return null;
    const raw2 = Array.isArray(json.data) ? json.data : json.data?.recordings || [];
    const done = raw2.filter((r) => r.status === "UPLOADED");
    if (done.length === 0) return null;
    const duracion = done.reduce((s, r) => s + (r.recording_duration || 0), 0);
    const inicios = done.map((r) => r.started_time).filter(Boolean).sort();
    const fines = done.map((r) => r.stopped_time).filter(Boolean).sort();
    return {
      total_grabaciones: done.length,
      duracion_total_segundos: Math.round(duracion),
      primera_inicio: inicios[0] || null,
      ultima_fin: fines[fines.length - 1] || null
    };
  } catch {
    return null;
  }
}
__name(fetchGrabacionInfo, "fetchGrabacionInfo");
async function fetchArchivosSesion(env2, asamblea) {
  if (!asamblea?.realtimekit_meeting_id) return [];
  try {
    const { baseUrl, headers } = rtkBase(env2);
    const sessionsRes = await fetch(`${baseUrl}/sessions?associated_id=${asamblea.realtimekit_meeting_id}`, { headers });
    const sessionsJson = await sessionsRes.json();
    if (!sessionsRes.ok || !sessionsJson.success) return [];
    const sessions = sessionsJson.data?.sessions || [];
    const archivos = [];
    let n = 0;
    for (const s of sessions) {
      n++;
      try {
        const chatRes = await fetch(`${baseUrl}/sessions/${s.id}/chat`, { headers });
        const chatJson = await chatRes.json();
        if (chatRes.ok && chatJson.success && chatJson.data?.chat_download_url) {
          const file = await fetch(chatJson.data.chat_download_url);
          if (file.ok) {
            const text2 = await file.text();
            if (text2.trim()) archivos.push({ nombre: `chat_sesion_${n}.csv`, contenido: text2 });
          }
        }
      } catch {
      }
      try {
        const transRes = await fetch(`${baseUrl}/sessions/${s.id}/transcript?format=CSV`, { headers });
        const transJson = await transRes.json();
        if (transRes.ok && transJson.success && transJson.data?.transcript_download_url) {
          const file = await fetch(transJson.data.transcript_download_url);
          if (file.ok) {
            const text2 = await file.text();
            if (text2.trim()) archivos.push({ nombre: `transcripcion_sesion_${n}.csv`, contenido: text2 });
          }
        }
      } catch {
      }
    }
    return archivos;
  } catch {
    return [];
  }
}
__name(fetchArchivosSesion, "fetchArchivosSesion");
reportRoutes.get("/asambleas/:id/reportes/resultados", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const report2 = await buildResultadosReport(db, user.tenant_id, asambleaId);
  return c.json({ asamblea_id: asambleaId, report: report2 });
});
reportRoutes.get("/asambleas/:id/reportes/quorum", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const sessions = await db.select().from(sesiones_asamblea).where(and(
    eq(sesiones_asamblea.tenant_id, user.tenant_id),
    eq(sesiones_asamblea.asamblea_id, asambleaId)
  )).all();
  const asambleaPoderes = await db.select({
    representante_id: poderes.representante_id,
    representado_id: poderes.representado_id
  }).from(poderes).where(and(
    eq(poderes.tenant_id, user.tenant_id),
    eq(poderes.asamblea_id, asambleaId),
    sql`${poderes.revocado_at} IS NULL`
  )).all();
  const allUsers = await db.select().from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
  const asistentesActivos = allUsers.filter((u) => u.rol === "asistente");
  const userCoefMap = /* @__PURE__ */ new Map();
  for (const u of allUsers) {
    userCoefMap.set(u.id, u.coeficiente || 0);
  }
  const delegatedCoefMap = /* @__PURE__ */ new Map();
  for (const p of asambleaPoderes) {
    const current = delegatedCoefMap.get(p.representante_id) || 0;
    delegatedCoefMap.set(p.representante_id, current + (userCoefMap.get(p.representado_id) || 0));
  }
  const userIds = [...new Set(sessions.map((s) => s.usuario_id))];
  const usersDataRaw = await Promise.all(userIds.map(async (uid) => {
    const u = await db.select({
      nombre: usuarios.nombre,
      correo: usuarios.correo,
      coeficiente: usuarios.coeficiente,
      rol: usuarios.rol
    }).from(usuarios).where(eq(usuarios.id, uid)).get();
    const sessionData = sessions.filter((s) => s.usuario_id === uid);
    const firstConn = sessionData.sort((a, b) => (a.conectado_at || "").localeCompare(b.conectado_at || ""))[0];
    const lastDisconn = sessionData.filter((s) => s.desconectado_at).sort((a, b) => (b.desconectado_at || "").localeCompare(a.desconectado_at || ""))[0];
    const baseCoef = u?.coeficiente || 0;
    const delegatedCoef = delegatedCoefMap.get(uid) || 0;
    return {
      ...u,
      coeficiente: baseCoef,
      coeficiente_delegado: delegatedCoef,
      coeficiente_acumulado: baseCoef + delegatedCoef,
      conectado_at: firstConn?.conectado_at,
      desconectado_at: lastDisconn?.desconectado_at
    };
  }));
  const usersData = usersDataRaw.filter((u) => u?.rol === "asistente");
  const totalCoef = asistentesActivos.reduce((s, u) => s + (u.coeficiente || 0), 0);
  const presentCoef = usersData.reduce((s, u) => s + (u?.coeficiente_acumulado || 0), 0);
  return c.json({
    total_usuarios: asistentesActivos.length,
    asistentes: usersData.length,
    pct_asistencia: asistentesActivos.length > 0 ? (usersData.length / asistentesActivos.length * 100).toFixed(2) + "%" : "0%",
    total_coef: totalCoef,
    coef_presente: presentCoef,
    pct_coef: totalCoef > 0 ? (presentCoef / totalCoef * 100).toFixed(2) + "%" : "0%",
    detalle: usersData
  });
});
reportRoutes.get("/asambleas/:id/reportes/invitaciones/stats", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const result = await buildInvitacionesStats(db, user.tenant_id, asambleaId);
  return c.json(result);
});
reportRoutes.get("/asambleas/:id/reportes/resumen", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, asambleaId), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  const tenant = await db.select({ nombre: tenants.nombre, email_admin: tenants.email_admin }).from(tenants).where(eq(tenants.id, user.tenant_id)).get();
  const allUsers = await db.select().from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
  const sessions = await db.select().from(sesiones_asamblea).where(and(
    eq(sesiones_asamblea.tenant_id, user.tenant_id),
    eq(sesiones_asamblea.asamblea_id, asambleaId)
  )).all();
  const asambleaPoderes = await db.select().from(poderes).where(and(eq(poderes.tenant_id, user.tenant_id), eq(poderes.asamblea_id, asambleaId))).all();
  const nonRevoked = asambleaPoderes.filter((p) => !p.revocado_at);
  const userCoefMap = new Map(allUsers.map((u) => [u.id, u.coeficiente || 0]));
  const delegatedCoefMap = /* @__PURE__ */ new Map();
  for (const p of nonRevoked) {
    const current2 = delegatedCoefMap.get(p.representante_id) || 0;
    delegatedCoefMap.set(p.representante_id, current2 + (userCoefMap.get(p.representado_id) || 0));
  }
  const totalCoef = allUsers.reduce((s, u) => s + (u.coeficiente || 0), 0);
  const userIds = [...new Set(sessions.map((s) => s.usuario_id))];
  const asistentes = userIds.length;
  const presentCoef = userIds.reduce((s, uid) => s + (userCoefMap.get(uid) || 0) + (delegatedCoefMap.get(uid) || 0), 0);
  const firstConnMap = /* @__PURE__ */ new Map();
  let totalAttendanceMs = 0;
  const events = [];
  let lastEventMs = 0;
  for (const s of sessions) {
    const conn = parseTs(s.conectado_at);
    if (!conn) continue;
    const disc = parseTs(s.desconectado_at) || parseTs(asamblea.cerrada_at) || /* @__PURE__ */ new Date();
    const prev = firstConnMap.get(s.usuario_id);
    if (!prev || conn < prev) firstConnMap.set(s.usuario_id, conn);
    if (disc > conn) totalAttendanceMs += disc.getTime() - conn.getTime();
    events.push({ t: conn.getTime(), delta: 1 });
    events.push({ t: disc.getTime(), delta: -1 });
    lastEventMs = Math.max(lastEventMs, disc.getTime());
  }
  events.sort((a, b) => a.t - b.t || a.delta - b.delta);
  let current = 0, maxSimultaneos = 0;
  for (const e of events) {
    current += e.delta;
    if (current > maxSimultaneos) maxSimultaneos = current;
  }
  const quorumMin = asamblea.quorum_minimo_porcentaje || 0;
  let quorumAlcanzadoAt = null;
  let quorumPctAlMomento = 0;
  if (totalCoef > 0) {
    const ordered = [...firstConnMap.entries()].sort((a, b) => a[1].getTime() - b[1].getTime());
    let acc = 0;
    for (const [uid, conn] of ordered) {
      acc += (userCoefMap.get(uid) || 0) + (delegatedCoefMap.get(uid) || 0);
      const pct = acc / totalCoef * 100;
      if (quorumMin > 0 && pct >= quorumMin) {
        quorumAlcanzadoAt = conn.toISOString();
        quorumPctAlMomento = pct;
        break;
      }
    }
  }
  const serieAsistencia = [];
  const startMs = parseTs(asamblea.activada_at)?.getTime() ?? (events.length ? events[0].t : 0);
  const endMs = parseTs(asamblea.cerrada_at)?.getTime() ?? lastEventMs;
  if (startMs && endMs > startMs && sessions.length > 0) {
    const BUCKET = 5 * 60 * 1e3;
    for (let t = startMs; t <= endMs; t += BUCKET) {
      let conectados = 0;
      for (const s of sessions) {
        const conn = parseTs(s.conectado_at)?.getTime();
        if (conn === void 0) continue;
        const disc = (parseTs(s.desconectado_at) || parseTs(asamblea.cerrada_at) || /* @__PURE__ */ new Date()).getTime();
        if (conn <= t && disc >= t) conectados++;
      }
      serieAsistencia.push({ t: new Date(t).toISOString(), conectados });
    }
  }
  const actMs = parseTs(asamblea.activada_at)?.getTime();
  const cieMs = parseTs(asamblea.cerrada_at)?.getTime();
  const enCurso = asamblea.estado === "activa";
  let duracionSegundos = null;
  let finSesion = asamblea.cerrada_at || null;
  let finSesionFuente = null;
  if (actMs && cieMs && cieMs > actMs) {
    duracionSegundos = Math.round((cieMs - actMs) / 1e3);
    finSesionFuente = "cierre";
  } else if (enCurso && actMs) {
    duracionSegundos = Math.max(0, Math.round((Date.now() - actMs) / 1e3));
    finSesionFuente = "en_curso";
  } else if (asamblea.estado === "cerrada" && actMs) {
    const lastDisc = sessions.reduce((m, s) => Math.max(m, parseTs(s.desconectado_at)?.getTime() || 0), 0);
    if (lastDisc > actMs) {
      duracionSegundos = Math.round((lastDisc - actMs) / 1e3);
      finSesion = new Date(lastDisc).toISOString();
      finSesionFuente = "ultima_desconexion";
    }
  }
  const grabacion = asamblea.realtimekit_meeting_id ? await fetchGrabacionInfo(c.env, asamblea.realtimekit_meeting_id) : null;
  const resultados = await buildResultadosReport(db, user.tenant_id, asambleaId);
  const votacionesResumen = resultados.map((v) => ({
    ...v,
    preguntas: v.preguntas.map((p) => {
      const votaron = p.total_votantes || 0;
      const noVotaron = Math.max(asistentes - votaron, 0);
      const base = votaron + noVotaron;
      return {
        ...p,
        votaron,
        no_votaron: noVotaron,
        pct_participacion: base > 0 ? votaron / base * 100 : 0
      };
    })
  }));
  const invitacionesData = await buildInvitacionesStats(db, user.tenant_id, asambleaId);
  return c.json({
    asamblea: {
      id: asamblea.id,
      nombre: asamblea.nombre,
      descripcion: asamblea.descripcion,
      estado: asamblea.estado,
      en_curso: enCurso,
      fecha_programada: asamblea.fecha_programada,
      activada_at: asamblea.activada_at,
      cerrada_at: asamblea.cerrada_at,
      fin_sesion: finSesion,
      fin_sesion_fuente: finSesionFuente,
      duracion_segundos: duracionSegundos,
      usa_coeficientes: !!asamblea.usa_coeficientes,
      quorum_minimo_porcentaje: quorumMin
    },
    tenant: tenant || null,
    grabacion,
    participacion: {
      total_padron: allUsers.length,
      asistentes,
      pct_asistencia: allUsers.length > 0 ? asistentes / allUsers.length * 100 : 0,
      max_simultaneos: maxSimultaneos,
      tiempo_promedio_segundos: asistentes > 0 ? Math.round(totalAttendanceMs / asistentes / 1e3) : 0,
      total_coef: totalCoef,
      coef_presente: presentCoef,
      pct_coef: totalCoef > 0 ? presentCoef / totalCoef * 100 : 0
    },
    quorum: {
      minimo_pct: quorumMin,
      alcanzado: quorumAlcanzadoAt !== null,
      alcanzado_at: quorumAlcanzadoAt,
      pct_al_momento: quorumPctAlMomento
    },
    serie_asistencia: serieAsistencia,
    votaciones: votacionesResumen,
    invitaciones: invitacionesData.stats,
    poderes: {
      total: asambleaPoderes.length,
      activos: nonRevoked.length,
      revocados: asambleaPoderes.length - nonRevoked.length
    }
  });
});
reportRoutes.get("/asambleas/:id/reportes/poderes", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const poderesData = await db.select().from(poderes).where(and(eq(poderes.tenant_id, user.tenant_id), eq(poderes.asamblea_id, asambleaId))).all();
  const enriched = await Promise.all(poderesData.map(async (p) => {
    const repr = await db.select({ nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(eq(usuarios.id, p.representante_id)).get();
    const repdo = await db.select({ nombre: usuarios.nombre, correo: usuarios.correo, coeficiente: usuarios.coeficiente }).from(usuarios).where(eq(usuarios.id, p.representado_id)).get();
    return {
      representante: repr,
      representado: repdo,
      revocado: !!p.revocado_at,
      created_at: p.created_at
    };
  }));
  return c.json({
    total_poderes: poderesData.length,
    activos: poderesData.filter((p) => !p.revocado_at).length,
    revocados: poderesData.filter((p) => p.revocado_at).length,
    detalle: enriched
  });
});
reportRoutes.get("/asambleas/:id/reportes/auditoria", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const logs = await db.select().from(audit_log).where(and(eq(audit_log.tenant_id, user.tenant_id), eq(audit_log.asamblea_id, asambleaId))).orderBy(desc(audit_log.created_at)).all();
  const userMap = /* @__PURE__ */ new Map();
  const userIds = [...new Set(logs.filter((l) => l.usuario_id).map((l) => l.usuario_id))];
  if (userIds.length > 0) {
    const allUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre }).from(usuarios).where(eq(usuarios.tenant_id, user.tenant_id)).all();
    allUsers.forEach((u) => userMap.set(u.id, u.nombre));
  }
  const enriched = logs.map((log) => ({
    ...log,
    usuario_nombre: log.usuario_id ? userMap.get(log.usuario_id) || "" : "",
    detalle: log.detalle ? JSON.parse(log.detalle) : null
  }));
  return c.json({ total: logs.length, data: enriched });
});
async function buildCsvExport(db, user, asambleaId, tipo) {
  let csv = "";
  if (tipo === "resultados") {
    csv = "votacion,pregunta,opcion,conteo,suma_coeficientes,porcentaje\n";
    const vots = await db.select().from(votaciones).where(and(eq(votaciones.asamblea_id, asambleaId), eq(votaciones.tenant_id, user.tenant_id))).orderBy(votaciones.orden).all();
    for (const v of vots) {
      const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, v.id)).orderBy(preguntas.orden).all();
      for (const p of preg) {
        const opts = await db.select().from(opciones).where(eq(opciones.pregunta_id, p.id)).orderBy(opciones.orden).all();
        const allResp = await db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, user.tenant_id))).all();
        const totalV = new Set(allResp.map((r) => r.usuario_id)).size;
        for (const opt of opts) {
          const votos = allResp.filter((r) => r.opcion_id === opt.id);
          const sumaC = votos.reduce((s, r) => s + r.coeficiente_aplicado, 0);
          const pct = totalV > 0 ? (votos.length / totalV * 100).toFixed(2) : "0";
          csv += `"${v.titulo}","${p.texto}","${opt.texto}",${votos.length},${sumaC.toFixed(6)},${pct}%
`;
        }
      }
    }
  } else if (tipo === "votacion_detallada") {
    csv = "votacion,pregunta,votante,correo,opcion,coeficiente_aplicado,fecha_hora_voto,ip_address\n";
    const allUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(eq(usuarios.tenant_id, user.tenant_id)).all();
    const userMap = new Map(allUsers.map((u) => [u.id, u]));
    const vots = await db.select().from(votaciones).where(and(eq(votaciones.asamblea_id, asambleaId), eq(votaciones.tenant_id, user.tenant_id))).orderBy(votaciones.orden).all();
    for (const v of vots) {
      const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, v.id)).orderBy(preguntas.orden).all();
      for (const p of preg) {
        const opts = await db.select().from(opciones).where(eq(opciones.pregunta_id, p.id)).orderBy(opciones.orden).all();
        const optMap = new Map(opts.map((o) => [o.id, o.texto]));
        const allResp = await db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, user.tenant_id))).all();
        allResp.sort((a, b) => (a.created_at || "").localeCompare(b.created_at || ""));
        for (const r of allResp) {
          const u = userMap.get(r.usuario_id);
          csv += `"${v.titulo}","${p.texto}","${u?.nombre || "Desconocido"}","${u?.correo || ""}","${optMap.get(r.opcion_id) || ""}",${r.coeficiente_aplicado.toFixed(6)},"${formatFechaColombia(r.created_at)}","${r.ip_address || ""}"
`;
        }
      }
    }
  } else if (tipo === "quorum") {
    csv = "nombre,correo,coeficiente_base,coeficiente_delegado,coeficiente_acumulado,conectado_at,desconectado_at\n";
    const sessions = await db.select().from(sesiones_asamblea).where(and(eq(sesiones_asamblea.tenant_id, user.tenant_id), eq(sesiones_asamblea.asamblea_id, asambleaId))).all();
    const asambleaPoderes = await db.select().from(poderes).where(and(eq(poderes.tenant_id, user.tenant_id), eq(poderes.asamblea_id, asambleaId), sql`revocado_at IS NULL`)).all();
    const allUsers = await db.select().from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
    const userCoefMap = new Map(allUsers.map((u) => [u.id, u.coeficiente || 0]));
    const delegatedCoefMap = /* @__PURE__ */ new Map();
    for (const p of asambleaPoderes) {
      const current = delegatedCoefMap.get(p.representante_id) || 0;
      delegatedCoefMap.set(p.representante_id, current + (userCoefMap.get(p.representado_id) || 0));
    }
    const userIds = [...new Set(sessions.map((s) => s.usuario_id))];
    for (const uid of userIds) {
      const u = allUsers.find((x) => x.id === uid);
      const sess = sessions.filter((s) => s.usuario_id === uid);
      const firstConn = sess.sort((a, b) => (a.conectado_at || "").localeCompare(b.conectado_at || ""))[0];
      const lastDisconn = sess.filter((s) => s.desconectado_at).sort((a, b) => (b.desconectado_at || "").localeCompare(a.desconectado_at || ""))[0];
      const baseCoef = u?.coeficiente || 0;
      const delegatedCoef = delegatedCoefMap.get(uid) || 0;
      const accumCoef = baseCoef + delegatedCoef;
      csv += `"${u?.nombre || ""}","${u?.correo || ""}",${baseCoef.toFixed(6)},${delegatedCoef.toFixed(6)},${accumCoef.toFixed(6)},"${formatFechaColombia(firstConn?.conectado_at)}","${formatFechaColombia(lastDisconn?.desconectado_at)}"
`;
    }
  } else if (tipo === "poderes") {
    csv = "representante,representante_correo,representado,representado_correo,coeficiente_delegado,estado,fecha_creacion\n";
    const poderesData = await db.select().from(poderes).where(and(eq(poderes.tenant_id, user.tenant_id), eq(poderes.asamblea_id, asambleaId))).all();
    for (const p of poderesData) {
      const repr = await db.select({ nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(eq(usuarios.id, p.representante_id)).get();
      const repdo = await db.select({ nombre: usuarios.nombre, correo: usuarios.correo, coeficiente: usuarios.coeficiente }).from(usuarios).where(eq(usuarios.id, p.representado_id)).get();
      csv += `"${repr?.nombre || ""}","${repr?.correo || ""}","${repdo?.nombre || ""}","${repdo?.correo || ""}",${repdo?.coeficiente || 0},"${p.revocado_at ? "Revocado" : "Activo"}","${formatFechaColombia(p.created_at)}"
`;
    }
  } else if (tipo === "auditoria") {
    csv = "fecha,usuario,accion,detalle\n";
    const logs = await db.select().from(audit_log).where(and(eq(audit_log.tenant_id, user.tenant_id), eq(audit_log.asamblea_id, asambleaId))).orderBy(desc(audit_log.created_at)).all();
    const userMap = /* @__PURE__ */ new Map();
    const userIds = [...new Set(logs.filter((l) => l.usuario_id).map((l) => l.usuario_id))];
    if (userIds.length > 0) {
      const allUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre }).from(usuarios).where(eq(usuarios.tenant_id, user.tenant_id)).all();
      allUsers.forEach((u) => userMap.set(u.id, u.nombre));
    }
    for (const log of logs) {
      const detalle = log.detalle ? JSON.parse(log.detalle) : {};
      csv += `"${formatFechaColombia(log.created_at)}","${userMap.get(log.usuario_id) || ""}","${log.accion}","${JSON.stringify(detalle).replace(/"/g, '""')}"
`;
    }
  } else if (tipo === "invitaciones") {
    csv = "fecha_creacion,nombre,correo,estado\n";
    const invLogs = await db.select().from(invitaciones).where(and(eq(invitaciones.tenant_id, user.tenant_id), eq(invitaciones.asamblea_id, asambleaId))).orderBy(desc(invitaciones.created_at)).all();
    const userMap = /* @__PURE__ */ new Map();
    if (invLogs.length > 0) {
      const allUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre }).from(usuarios).where(eq(usuarios.tenant_id, user.tenant_id)).all();
      allUsers.forEach((u) => userMap.set(u.id, u.nombre));
    }
    for (const log of invLogs) {
      const usuario_nombre = userMap.get(log.usuario_id) || "Desconocido";
      csv += `"${formatFechaColombia(log.created_at)}","${usuario_nombre}","${log.correo}","${log.estado}"
`;
    }
  }
  return csv;
}
__name(buildCsvExport, "buildCsvExport");
reportRoutes.get("/asambleas/:id/exportar/csv", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const tipo = c.req.query("tipo") || "resultados";
  const TIPOS_CSV = ["resultados", "votacion_detallada", "quorum", "poderes", "auditoria", "invitaciones"];
  if (!TIPOS_CSV.includes(tipo)) {
    return c.json({ error: `Tipo de reporte no soportado para CSV: ${tipo}` }, 400);
  }
  const csv = await buildCsvExport(db, user, asambleaId, tipo);
  c.header("Content-Type", "text/csv; charset=utf-8");
  c.header("Content-Disposition", `attachment; filename="reporte_${tipo}_${asambleaId}.csv"`);
  return c.body("\uFEFF" + csv);
});
reportRoutes.get("/asambleas/:id/reportes/archivos-sesion", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, asambleaId), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  const archivos = await fetchArchivosSesion(c.env, asamblea);
  return c.json({ archivos });
});
reportRoutes.post("/asambleas/:id/reportes/enviar", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const body = await c.req.json();
  const destinatarios = (body.destinatario || "").split(",").map((e) => e.trim()).filter(Boolean);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  for (const d of destinatarios) {
    if (!emailRegex.test(d)) return c.json({ error: `Destinatario inv\xE1lido: ${d}` }, 400);
  }
  if (destinatarios.length === 0) return c.json({ error: "Ingrese al menos un destinatario" }, 400);
  if (body.enlace_video) {
    try {
      const u = new URL(body.enlace_video);
      if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error("protocolo");
    } catch {
      return c.json({ error: "El enlace del video debe ser una URL http(s) v\xE1lida" }, 400);
    }
  }
  if (!body.pdf_base64) return c.json({ error: "Falta el PDF del informe" }, 400);
  if (body.pdf_base64.length > 14 * 1024 * 1024) {
    return c.json({ error: "El informe es demasiado grande para enviarlo por correo; desc\xE1rguelo manualmente" }, 413);
  }
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, asambleaId), eq(asambleas.tenant_id, user.tenant_id))).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  const attachments = [
    { filename: "informe.pdf", type: "application/pdf", content_base64: body.pdf_base64 }
  ];
  const csvTipos = [
    ["votacion_detallada", "votacion_detallada.csv"],
    ["poderes", "poderes.csv"],
    ["invitaciones", "invitaciones.csv"],
    ["quorum", "participantes_quorum.csv"]
    // usuarios únicos conectados con marca de tiempo
  ];
  for (const [tipo, filename] of csvTipos) {
    try {
      const csv = await buildCsvExport(db, user, asambleaId, tipo);
      attachments.push({ filename, type: "text/csv", content_base64: toBase64("\uFEFF" + csv) });
    } catch {
    }
  }
  const omitidos = [];
  const sesionArchivos = await fetchArchivosSesion(c.env, asamblea);
  let totalB64 = attachments.reduce((s, a) => s + a.content_base64.length, 0);
  const MAX_B64 = 24 * 1024 * 1024;
  for (const f of sesionArchivos) {
    const b64 = toBase64("\uFEFF" + f.contenido);
    if (totalB64 + b64.length > MAX_B64) {
      omitidos.push(f.nombre);
      continue;
    }
    attachments.push({ filename: f.nombre, type: "text/csv", content_base64: b64 });
    totalB64 += b64.length;
  }
  const nombreAsamblea = escapeHtml(asamblea.nombre);
  const fechaRaw = asamblea.fecha_programada || asamblea.activada_at || "";
  const fechaTxt = fechaRaw ? new Date(fechaRaw.includes("T") ? fechaRaw : fechaRaw.replace(" ", "T") + "Z").toLocaleString("es-CO", { dateStyle: "long", timeStyle: "short" }) : "";
  const videoHtml = body.enlace_video ? `
            <tr><td style="padding:28px 32px;text-align:center">
                <p style="margin:0 0 16px;color:#4b5563;font-size:15px">Se grab\xF3 el video de la asamblea:</p>
                <a href="${escapeHtml(body.enlace_video)}" style="display:inline-block;background:#4f46e5;color:#ffffff;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:15px">\u25B6 Ver video de la asamblea</a>
                <p style="margin:12px 0 0;font-size:11px;color:#9ca3af">${escapeHtml(body.enlace_video)}</p>
            </td></tr>` : "";
  const mensajeHtml = body.mensaje ? `
            <tr><td style="padding:16px 32px 0">
                <div style="background:#f3f4f6;border-radius:8px;padding:16px;font-size:14px;color:#374151;white-space:pre-line">${escapeHtml(body.mensaje)}</div>
            </td></tr>` : "";
  const listaAdjuntos = attachments.map((a) => `<li style="margin:4px 0">${escapeHtml(a.filename)}</li>`).join("");
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:0;background:#f9fafb;font-family:Helvetica,Arial,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:32px 16px"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.06)">
    <tr><td style="background:#4f46e5;padding:24px 32px;text-align:center">
        <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-0.5px">Vezzino Asambleas</h1>
    </td></tr>
    <tr><td style="padding:32px 32px 16px">
        <h2 style="margin:0 0 8px;color:#111827;font-size:20px">Informe de Asamblea</h2>
        <p style="margin:0 0 4px;font-size:16px;color:#111827;font-weight:600">${nombreAsamblea}</p>
        ${fechaTxt ? `<p style="margin:0;font-size:13px;color:#6b7280">${escapeHtml(fechaTxt)}</p>` : ""}
    </td></tr>
    ${mensajeHtml}
    ${videoHtml}
    <tr><td style="padding:24px 32px">
        <p style="margin:0 0 12px;font-size:14px;color:#374151;font-weight:600">Archivos adjuntos en este correo:</p>
        <ul style="margin:0;padding-left:20px;font-size:13px;color:#4b5563">${listaAdjuntos}</ul>
    </td></tr>
    <tr><td style="padding:16px 32px;border-top:1px solid #e5e7eb;text-align:center">
        <p style="margin:0;font-size:11px;color:#9ca3af">Informe generado autom\xE1ticamente por Vezzino Asambleas. No responder a este correo.</p>
    </td></tr>
</table>
</td></tr></table></body></html>`;
  const configs = await db.select().from(plataforma_config).all();
  const configMap = configs.reduce((acc, curr) => {
    acc[curr.llave] = curr.valor;
    return acc;
  }, {});
  const resultados = [];
  for (const dest of destinatarios) {
    const result = await sendEmail(c.env, configMap, {
      to: dest,
      subject: `Informe de asamblea \u2014 ${asamblea.nombre}`,
      html,
      tenant_id: user.tenant_id,
      attachments
    });
    resultados.push({ email: dest, ok: result.ok, provider: result.provider, error: result.ok ? void 0 : result.errorMessage });
  }
  try {
    await db.insert(audit_log).values({
      id: generateId(),
      tenant_id: user.tenant_id,
      asamblea_id: asambleaId,
      usuario_id: user.id,
      accion: "reporte_enviado",
      detalle: JSON.stringify({
        destinatarios,
        adjuntos: attachments.map((a) => a.filename),
        omitidos,
        enlace_video: body.enlace_video || null,
        resultados
      })
    }).run();
  } catch (e) {
    console.error("Auditor\xEDa reporte_enviado fall\xF3 (env\xEDo ya completado):", e);
  }
  const allOk = resultados.every((r) => r.ok);
  if (!allOk && resultados.every((r) => !r.ok)) {
    const msg = resultados[0]?.error?.includes("TOO_LARGE") ? "Los adjuntos exceden el tama\xF1o permitido por el proveedor de correo" : resultados[0]?.error || "No se pudo enviar el correo";
    return c.json({ error: msg, resultados }, 502);
  }
  return c.json({ ok: true, resultados, adjuntos: attachments.map((a) => a.filename), omitidos });
});
reportRoutes.post("/asambleas/:id/sorteos", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const body = await c.req.json();
  const cant = body.cantidad_ganadores || 1;
  let participantes = [];
  if (body.filtrar_conectados) {
    const sessions = await db.select().from(sesiones_asamblea).where(and(eq(sesiones_asamblea.tenant_id, user.tenant_id), eq(sesiones_asamblea.asamblea_id, asambleaId))).all();
    const connectedIds = [...new Set(sessions.filter((s) => !s.desconectado_at).map((s) => s.usuario_id))];
    for (const uid of connectedIds) {
      const u = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(eq(usuarios.id, uid)).get();
      if (u) participantes.push(u);
    }
  } else {
    participantes = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(and(eq(usuarios.tenant_id, user.tenant_id), eq(usuarios.activo, 1))).all();
  }
  if (participantes.length === 0) {
    return c.json({ error: "No hay participantes elegibles" }, 400);
  }
  const shuffled = [...participantes];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomBytes = new Uint32Array(1);
    crypto.getRandomValues(randomBytes);
    const j = randomBytes[0] % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const ganadores = shuffled.slice(0, Math.min(cant, shuffled.length));
  const sorteoId = generateId();
  await db.insert(sorteos).values({
    id: sorteoId,
    tenant_id: user.tenant_id,
    asamblea_id: asambleaId,
    descripcion: body.descripcion || "Sorteo",
    participantes: JSON.stringify(participantes.map((p) => ({ id: p.id, nombre: p.nombre }))),
    ganadores: JSON.stringify(ganadores.map((g) => ({ id: g.id, nombre: g.nombre })))
  }).run();
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    asamblea_id: asambleaId,
    usuario_id: user.id,
    accion: "sorteo_realizado",
    detalle: JSON.stringify({ ganadores: ganadores.map((g) => g.nombre), total_participantes: participantes.length })
  }).run();
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${user.tenant_id}:${asambleaId}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  await doStub.fetch(new Request("https://internal/broadcast-votacion", {
    method: "POST",
    body: JSON.stringify({
      type: "sorteo_resultado",
      data: { descripcion: body.descripcion, ganadores, total_participantes: participantes.length }
    })
  }));
  return c.json({
    id: sorteoId,
    descripcion: body.descripcion,
    total_participantes: participantes.length,
    ganadores
  });
});
reportRoutes.get("/asambleas/:id/sorteos", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const asambleaId = c.req.param("id");
  const list = await db.select().from(sorteos).where(and(eq(sorteos.tenant_id, user.tenant_id), eq(sorteos.asamblea_id, asambleaId))).orderBy(desc(sorteos.created_at)).all();
  return c.json({
    data: list.map((s) => ({
      ...s,
      participantes: JSON.parse(s.participantes),
      ganadores: JSON.parse(s.ganadores)
    }))
  });
});
var reportes_default = reportRoutes;

// src/routes/emails.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_crypto();
var emailRoutes = new Hono2();
emailRoutes.use("/*", authMiddleware);
emailRoutes.get("/plantillas", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const templates = await db.select().from(plantillas_email).where(eq(plantillas_email.tenant_id, user.tenant_id)).all();
  return c.json({ data: templates });
});
emailRoutes.post("/plantillas", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  if (!body.nombre || !body.asunto || !body.cuerpo_html) {
    return c.json({ error: "nombre, asunto y cuerpo_html requeridos" }, 400);
  }
  const id = generateId();
  await db.insert(plantillas_email).values({
    id,
    tenant_id: user.tenant_id,
    nombre: body.nombre,
    asunto: body.asunto,
    cuerpo_html: body.cuerpo_html
  }).run();
  return c.json({ id, message: "Plantilla creada" }, 201);
});
emailRoutes.patch("/plantillas/:pid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const pid2 = c.req.param("pid");
  const body = await c.req.json();
  const updates = {};
  if (body.nombre !== void 0) updates.nombre = body.nombre;
  if (body.asunto !== void 0) updates.asunto = body.asunto;
  if (body.cuerpo_html !== void 0) updates.cuerpo_html = body.cuerpo_html;
  await db.update(plantillas_email).set(updates).where(and(eq(plantillas_email.id, pid2), eq(plantillas_email.tenant_id, user.tenant_id))).run();
  return c.json({ message: "Plantilla actualizada" });
});
emailRoutes.delete("/plantillas/:pid", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const pid2 = c.req.param("pid");
  await db.delete(plantillas_email).where(and(eq(plantillas_email.id, pid2), eq(plantillas_email.tenant_id, user.tenant_id))).run();
  return c.json({ message: "Plantilla eliminada" });
});
emailRoutes.post("/enviar", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  if (!body.asunto || !body.cuerpo_html) {
    return c.json({ error: "asunto y cuerpo_html son requeridos" }, 400);
  }
  let targetUsers;
  if (body.filtro === "personalizado" && body.usuario_ids?.length) {
    targetUsers = [];
    for (const uid of body.usuario_ids) {
      const u = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(and(eq(usuarios.id, uid), eq(usuarios.tenant_id, user.tenant_id))).get();
      if (u) targetUsers.push(u);
    }
  } else {
    targetUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(and(
      eq(usuarios.tenant_id, user.tenant_id),
      ...body.filtro !== "todos" ? [eq(usuarios.activo, 1)] : []
    )).all();
  }
  if (targetUsers.length === 0) {
    return c.json({ error: "No hay destinatarios" }, 400);
  }
  const batchSize = 25;
  let enqueued = 0;
  for (let i = 0; i < targetUsers.length; i += batchSize) {
    const batch = targetUsers.slice(i, i + batchSize);
    const messages = batch.map((u) => ({
      body: {
        to: u.correo,
        toName: u.nombre,
        subject: body.asunto.replace("{{nombre}}", u.nombre),
        html: body.cuerpo_html.replace(/\{\{nombre\}\}/g, u.nombre).replace(/\{\{correo\}\}/g, u.correo),
        tenant_id: user.tenant_id,
        from: `Vezzino <noreply@${c.env.APP_URL?.replace("https://", "") || "vezzino.co"}>`
      }
    }));
    await c.env.EMAIL_QUEUE.sendBatch(messages);
    enqueued += batch.length;
  }
  await db.insert(audit_log).values({
    id: generateId(),
    tenant_id: user.tenant_id,
    asamblea_id: body.asamblea_id || null,
    usuario_id: user.id,
    accion: "emails_enviados",
    detalle: JSON.stringify({ asunto: body.asunto, cantidad: enqueued })
  }).run();
  return c.json({ message: `${enqueued} emails encolados para env\xEDo`, total: enqueued });
});
emailRoutes.post("/enviar-credenciales", requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const body = await c.req.json();
  if (!body.credenciales?.length) {
    return c.json({ error: "No hay credenciales para enviar" }, 400);
  }
  const loginUrl = `${c.env.APP_URL}/login`;
  let enqueued = 0;
  const batchSize = 25;
  for (let i = 0; i < body.credenciales.length; i += batchSize) {
    const batch = body.credenciales.slice(i, i + batchSize);
    const messages = batch.map((cred) => ({
      body: {
        to: cred.correo,
        toName: cred.nombre,
        subject: "Bienvenido a Vezzino \u2014 Sus credenciales de acceso",
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Bienvenido a Vezzino</h2>
            <p>Hola <strong>${cred.nombre}</strong>,</p>
            <p>Se ha creado una cuenta para usted en la plataforma Vezzino.</p>
            <div style="background: #f5f5f5; padding: 16px; border-radius: 8px; margin: 16px 0;">
              <p><strong>Email:</strong> ${cred.correo}</p>
              <p><strong>Contrase\xF1a temporal:</strong> ${cred.password}</p>
            </div>
            <p>Por favor inicie sesi\xF3n en <a href="${loginUrl}">${loginUrl}</a> y cambie su contrase\xF1a.</p>
            <p style="color: #999; font-size: 0.85em;">Este email fue enviado autom\xE1ticamente por Vezzino.</p>
          </div>
        `,
        tenant_id: user.tenant_id,
        from: `Vezzino <noreply@${c.env.APP_URL?.replace("https://", "") || "vezzino.co"}>`
      }
    }));
    await c.env.EMAIL_QUEUE.sendBatch(messages);
    enqueued += batch.length;
  }
  return c.json({ message: `${enqueued} credenciales encoladas para env\xEDo` });
});
var emails_default = emailRoutes;

// src/routes/superadmin.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
init_jwt();

// node_modules/csv-parse/lib/sync.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/csv-parse/lib/api/index.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/csv-parse/lib/api/normalize_columns_array.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/csv-parse/lib/api/CsvError.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var CsvError = class _CsvError extends Error {
  static {
    __name(this, "CsvError");
  }
  constructor(code, message, options, ...contexts) {
    if (Array.isArray(message)) message = message.join(" ").trim();
    super(message);
    if (Error.captureStackTrace !== void 0) {
      Error.captureStackTrace(this, _CsvError);
    }
    this.code = code;
    for (const context of contexts) {
      for (const key in context) {
        const value = context[key];
        this[key] = Buffer.isBuffer(value) ? value.toString(options.encoding) : value == null ? value : JSON.parse(JSON.stringify(value));
      }
    }
  }
};

// node_modules/csv-parse/lib/utils/is_object.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var is_object = /* @__PURE__ */ __name(function(obj) {
  return typeof obj === "object" && obj !== null && !Array.isArray(obj);
}, "is_object");

// node_modules/csv-parse/lib/api/normalize_columns_array.js
var normalize_columns_array = /* @__PURE__ */ __name(function(columns) {
  const normalizedColumns = [];
  for (let i = 0, l = columns.length; i < l; i++) {
    const column = columns[i];
    if (column === void 0 || column === null || column === false) {
      normalizedColumns[i] = { disabled: true };
    } else if (typeof column === "string") {
      normalizedColumns[i] = { name: column };
    } else if (is_object(column)) {
      if (typeof column.name !== "string") {
        throw new CsvError("CSV_OPTION_COLUMNS_MISSING_NAME", [
          "Option columns missing name:",
          `property "name" is required at position ${i}`,
          "when column is an object literal"
        ]);
      }
      normalizedColumns[i] = column;
    } else {
      throw new CsvError("CSV_INVALID_COLUMN_DEFINITION", [
        "Invalid column definition:",
        "expect a string or a literal object,",
        `got ${JSON.stringify(column)} at position ${i}`
      ]);
    }
  }
  return normalizedColumns;
}, "normalize_columns_array");

// node_modules/csv-parse/lib/api/init_state.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/csv-parse/lib/utils/ResizeableBuffer.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var ResizeableBuffer = class {
  static {
    __name(this, "ResizeableBuffer");
  }
  constructor(size = 100) {
    this.size = size;
    this.length = 0;
    this.buf = Buffer.allocUnsafe(size);
  }
  prepend(val) {
    if (Buffer.isBuffer(val)) {
      const length = this.length + val.length;
      if (length >= this.size) {
        this.resize();
        if (length >= this.size) {
          throw Error("INVALID_BUFFER_STATE");
        }
      }
      const buf = this.buf;
      this.buf = Buffer.allocUnsafe(this.size);
      val.copy(this.buf, 0);
      buf.copy(this.buf, val.length);
      this.length += val.length;
    } else {
      const length = this.length++;
      if (length === this.size) {
        this.resize();
      }
      const buf = this.clone();
      this.buf[0] = val;
      buf.copy(this.buf, 1, 0, length);
    }
  }
  append(val) {
    const length = this.length++;
    if (length === this.size) {
      this.resize();
    }
    this.buf[length] = val;
  }
  clone() {
    return Buffer.from(this.buf.slice(0, this.length));
  }
  resize() {
    const length = this.length;
    this.size = this.size * 2;
    const buf = Buffer.allocUnsafe(this.size);
    this.buf.copy(buf, 0, 0, length);
    this.buf = buf;
  }
  toString(encoding) {
    if (encoding) {
      return this.buf.slice(0, this.length).toString(encoding);
    } else {
      return Uint8Array.prototype.slice.call(this.buf.slice(0, this.length));
    }
  }
  toJSON() {
    return this.toString("utf8");
  }
  reset() {
    this.length = 0;
  }
};
var ResizeableBuffer_default = ResizeableBuffer;

// node_modules/csv-parse/lib/api/init_state.js
var np = 12;
var cr = 13;
var nl = 10;
var space = 32;
var tab = 9;
var init_state = /* @__PURE__ */ __name(function(options) {
  return {
    bomSkipped: false,
    bufBytesStart: 0,
    castField: options.cast_function,
    commenting: false,
    // Current error encountered by a record
    error: void 0,
    enabled: options.from_line === 1,
    escaping: false,
    escapeIsQuote: Buffer.isBuffer(options.escape) && Buffer.isBuffer(options.quote) && Buffer.compare(options.escape, options.quote) === 0,
    // columns can be `false`, `true`, `Array`
    expectedRecordLength: Array.isArray(options.columns) ? options.columns.length : void 0,
    field: new ResizeableBuffer_default(20),
    firstLineToHeaders: options.cast_first_line_to_header,
    needMoreDataSize: Math.max(
      // Skip if the remaining buffer smaller than comment
      options.comment !== null ? options.comment.length : 0,
      ...options.delimiter.map((delimiter) => delimiter.length),
      // Skip if the remaining buffer can be escape sequence
      options.quote !== null ? options.quote.length : 0
    ),
    previousBuf: void 0,
    quoting: false,
    stop: false,
    rawBuffer: new ResizeableBuffer_default(100),
    record: [],
    recordHasError: false,
    record_length: 0,
    recordDelimiterMaxLength: options.record_delimiter.length === 0 ? 0 : Math.max(...options.record_delimiter.map((v) => v.length)),
    trimChars: [
      Buffer.from(" ", options.encoding)[0],
      Buffer.from("	", options.encoding)[0]
    ],
    wasQuoting: false,
    wasRowDelimiter: false,
    timchars: [
      Buffer.from(Buffer.from([cr], "utf8").toString(), options.encoding),
      Buffer.from(Buffer.from([nl], "utf8").toString(), options.encoding),
      Buffer.from(Buffer.from([np], "utf8").toString(), options.encoding),
      Buffer.from(Buffer.from([space], "utf8").toString(), options.encoding),
      Buffer.from(Buffer.from([tab], "utf8").toString(), options.encoding)
    ]
  };
}, "init_state");

// node_modules/csv-parse/lib/api/normalize_options.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();

// node_modules/csv-parse/lib/utils/underscore.js
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
var underscore = /* @__PURE__ */ __name(function(str) {
  return str.replace(/([A-Z])/g, function(_, match2) {
    return "_" + match2.toLowerCase();
  });
}, "underscore");

// node_modules/csv-parse/lib/api/normalize_options.js
var normalize_options = /* @__PURE__ */ __name(function(opts) {
  const options = {};
  for (const opt in opts) {
    options[underscore(opt)] = opts[opt];
  }
  if (options.encoding === void 0 || options.encoding === true) {
    options.encoding = "utf8";
  } else if (options.encoding === null || options.encoding === false) {
    options.encoding = null;
  } else if (typeof options.encoding !== "string" && options.encoding !== null) {
    throw new CsvError(
      "CSV_INVALID_OPTION_ENCODING",
      [
        "Invalid option encoding:",
        "encoding must be a string or null to return a buffer,",
        `got ${JSON.stringify(options.encoding)}`
      ],
      options
    );
  }
  if (options.bom === void 0 || options.bom === null || options.bom === false) {
    options.bom = false;
  } else if (options.bom !== true) {
    throw new CsvError(
      "CSV_INVALID_OPTION_BOM",
      [
        "Invalid option bom:",
        "bom must be true,",
        `got ${JSON.stringify(options.bom)}`
      ],
      options
    );
  }
  options.cast_function = null;
  if (options.cast === void 0 || options.cast === null || options.cast === false || options.cast === "") {
    options.cast = void 0;
  } else if (typeof options.cast === "function") {
    options.cast_function = options.cast;
    options.cast = true;
  } else if (options.cast !== true) {
    throw new CsvError(
      "CSV_INVALID_OPTION_CAST",
      [
        "Invalid option cast:",
        "cast must be true or a function,",
        `got ${JSON.stringify(options.cast)}`
      ],
      options
    );
  }
  if (options.cast_date === void 0 || options.cast_date === null || options.cast_date === false || options.cast_date === "") {
    options.cast_date = false;
  } else if (options.cast_date === true) {
    options.cast_date = function(value) {
      const date = Date.parse(value);
      return !isNaN(date) ? new Date(date) : value;
    };
  } else if (typeof options.cast_date !== "function") {
    throw new CsvError(
      "CSV_INVALID_OPTION_CAST_DATE",
      [
        "Invalid option cast_date:",
        "cast_date must be true or a function,",
        `got ${JSON.stringify(options.cast_date)}`
      ],
      options
    );
  }
  options.cast_first_line_to_header = void 0;
  if (options.columns === true) {
    options.cast_first_line_to_header = void 0;
  } else if (typeof options.columns === "function") {
    options.cast_first_line_to_header = options.columns;
    options.columns = true;
  } else if (Array.isArray(options.columns)) {
    options.columns = normalize_columns_array(options.columns);
  } else if (options.columns === void 0 || options.columns === null || options.columns === false) {
    options.columns = false;
  } else {
    throw new CsvError(
      "CSV_INVALID_OPTION_COLUMNS",
      [
        "Invalid option columns:",
        "expect an array, a function or true,",
        `got ${JSON.stringify(options.columns)}`
      ],
      options
    );
  }
  if (options.group_columns_by_name === void 0 || options.group_columns_by_name === null || options.group_columns_by_name === false) {
    options.group_columns_by_name = false;
  } else if (options.group_columns_by_name !== true) {
    throw new CsvError(
      "CSV_INVALID_OPTION_GROUP_COLUMNS_BY_NAME",
      [
        "Invalid option group_columns_by_name:",
        "expect an boolean,",
        `got ${JSON.stringify(options.group_columns_by_name)}`
      ],
      options
    );
  } else if (options.columns === false) {
    throw new CsvError(
      "CSV_INVALID_OPTION_GROUP_COLUMNS_BY_NAME",
      [
        "Invalid option group_columns_by_name:",
        "the `columns` mode must be activated."
      ],
      options
    );
  }
  if (options.comment === void 0 || options.comment === null || options.comment === false || options.comment === "") {
    options.comment = null;
  } else {
    if (typeof options.comment === "string") {
      options.comment = Buffer.from(options.comment, options.encoding);
    }
    if (!Buffer.isBuffer(options.comment)) {
      throw new CsvError(
        "CSV_INVALID_OPTION_COMMENT",
        [
          "Invalid option comment:",
          "comment must be a buffer or a string,",
          `got ${JSON.stringify(options.comment)}`
        ],
        options
      );
    }
  }
  if (options.comment_no_infix === void 0 || options.comment_no_infix === null || options.comment_no_infix === false) {
    options.comment_no_infix = false;
  } else if (options.comment_no_infix !== true) {
    throw new CsvError(
      "CSV_INVALID_OPTION_COMMENT",
      [
        "Invalid option comment_no_infix:",
        "value must be a boolean,",
        `got ${JSON.stringify(options.comment_no_infix)}`
      ],
      options
    );
  }
  const delimiter_json = JSON.stringify(options.delimiter);
  if (!Array.isArray(options.delimiter))
    options.delimiter = [options.delimiter];
  if (options.delimiter.length === 0) {
    throw new CsvError(
      "CSV_INVALID_OPTION_DELIMITER",
      [
        "Invalid option delimiter:",
        "delimiter must be a non empty string or buffer or array of string|buffer,",
        `got ${delimiter_json}`
      ],
      options
    );
  }
  options.delimiter = options.delimiter.map(function(delimiter) {
    if (delimiter === void 0 || delimiter === null || delimiter === false) {
      return Buffer.from(",", options.encoding);
    }
    if (typeof delimiter === "string") {
      delimiter = Buffer.from(delimiter, options.encoding);
    }
    if (!Buffer.isBuffer(delimiter) || delimiter.length === 0) {
      throw new CsvError(
        "CSV_INVALID_OPTION_DELIMITER",
        [
          "Invalid option delimiter:",
          "delimiter must be a non empty string or buffer or array of string|buffer,",
          `got ${delimiter_json}`
        ],
        options
      );
    }
    return delimiter;
  });
  if (options.escape === void 0 || options.escape === true) {
    options.escape = Buffer.from('"', options.encoding);
  } else if (typeof options.escape === "string") {
    options.escape = Buffer.from(options.escape, options.encoding);
  } else if (options.escape === null || options.escape === false) {
    options.escape = null;
  }
  if (options.escape !== null) {
    if (!Buffer.isBuffer(options.escape)) {
      throw new Error(
        `Invalid Option: escape must be a buffer, a string or a boolean, got ${JSON.stringify(options.escape)}`
      );
    }
  }
  if (options.from === void 0 || options.from === null) {
    options.from = 1;
  } else {
    if (typeof options.from === "string" && /\d+/.test(options.from)) {
      options.from = parseInt(options.from);
    }
    if (Number.isInteger(options.from)) {
      if (options.from < 0) {
        throw new Error(
          `Invalid Option: from must be a positive integer, got ${JSON.stringify(opts.from)}`
        );
      }
    } else {
      throw new Error(
        `Invalid Option: from must be an integer, got ${JSON.stringify(options.from)}`
      );
    }
  }
  if (options.from_line === void 0 || options.from_line === null) {
    options.from_line = 1;
  } else {
    if (typeof options.from_line === "string" && /\d+/.test(options.from_line)) {
      options.from_line = parseInt(options.from_line);
    }
    if (Number.isInteger(options.from_line)) {
      if (options.from_line <= 0) {
        throw new Error(
          `Invalid Option: from_line must be a positive integer greater than 0, got ${JSON.stringify(opts.from_line)}`
        );
      }
    } else {
      throw new Error(
        `Invalid Option: from_line must be an integer, got ${JSON.stringify(opts.from_line)}`
      );
    }
  }
  if (options.ignore_last_delimiters === void 0 || options.ignore_last_delimiters === null) {
    options.ignore_last_delimiters = false;
  } else if (typeof options.ignore_last_delimiters === "number") {
    options.ignore_last_delimiters = Math.floor(options.ignore_last_delimiters);
    if (options.ignore_last_delimiters === 0) {
      options.ignore_last_delimiters = false;
    }
  } else if (typeof options.ignore_last_delimiters !== "boolean") {
    throw new CsvError(
      "CSV_INVALID_OPTION_IGNORE_LAST_DELIMITERS",
      [
        "Invalid option `ignore_last_delimiters`:",
        "the value must be a boolean value or an integer,",
        `got ${JSON.stringify(options.ignore_last_delimiters)}`
      ],
      options
    );
  }
  if (options.ignore_last_delimiters === true && options.columns === false) {
    throw new CsvError(
      "CSV_IGNORE_LAST_DELIMITERS_REQUIRES_COLUMNS",
      [
        "The option `ignore_last_delimiters`",
        "requires the activation of the `columns` option"
      ],
      options
    );
  }
  if (options.info === void 0 || options.info === null || options.info === false) {
    options.info = false;
  } else if (options.info !== true) {
    throw new Error(
      `Invalid Option: info must be true, got ${JSON.stringify(options.info)}`
    );
  }
  if (options.max_record_size === void 0 || options.max_record_size === null || options.max_record_size === false) {
    options.max_record_size = 0;
  } else if (Number.isInteger(options.max_record_size) && options.max_record_size >= 0) {
  } else if (typeof options.max_record_size === "string" && /\d+/.test(options.max_record_size)) {
    options.max_record_size = parseInt(options.max_record_size);
  } else {
    throw new Error(
      `Invalid Option: max_record_size must be a positive integer, got ${JSON.stringify(options.max_record_size)}`
    );
  }
  if (options.objname === void 0 || options.objname === null || options.objname === false) {
    options.objname = void 0;
  } else if (Buffer.isBuffer(options.objname)) {
    if (options.objname.length === 0) {
      throw new Error(`Invalid Option: objname must be a non empty buffer`);
    }
    if (options.encoding === null) {
    } else {
      options.objname = options.objname.toString(options.encoding);
    }
  } else if (typeof options.objname === "string") {
    if (options.objname.length === 0) {
      throw new Error(`Invalid Option: objname must be a non empty string`);
    }
  } else if (typeof options.objname === "number") {
  } else {
    throw new Error(
      `Invalid Option: objname must be a string or a buffer, got ${options.objname}`
    );
  }
  if (options.objname !== void 0) {
    if (typeof options.objname === "number") {
      if (options.columns !== false) {
        throw Error(
          "Invalid Option: objname index cannot be combined with columns or be defined as a field"
        );
      }
    } else {
      if (options.columns === false) {
        throw Error(
          "Invalid Option: objname field must be combined with columns or be defined as an index"
        );
      }
    }
  }
  if (options.on_record === void 0 || options.on_record === null) {
    options.on_record = void 0;
  } else if (typeof options.on_record !== "function") {
    throw new CsvError(
      "CSV_INVALID_OPTION_ON_RECORD",
      [
        "Invalid option `on_record`:",
        "expect a function,",
        `got ${JSON.stringify(options.on_record)}`
      ],
      options
    );
  }
  if (options.on_skip !== void 0 && options.on_skip !== null && typeof options.on_skip !== "function") {
    throw new Error(
      `Invalid Option: on_skip must be a function, got ${JSON.stringify(options.on_skip)}`
    );
  }
  if (options.quote === null || options.quote === false || options.quote === "") {
    options.quote = null;
  } else {
    if (options.quote === void 0 || options.quote === true) {
      options.quote = Buffer.from('"', options.encoding);
    } else if (typeof options.quote === "string") {
      options.quote = Buffer.from(options.quote, options.encoding);
    }
    if (!Buffer.isBuffer(options.quote)) {
      throw new Error(
        `Invalid Option: quote must be a buffer or a string, got ${JSON.stringify(options.quote)}`
      );
    }
  }
  if (options.raw === void 0 || options.raw === null || options.raw === false) {
    options.raw = false;
  } else if (options.raw !== true) {
    throw new Error(
      `Invalid Option: raw must be true, got ${JSON.stringify(options.raw)}`
    );
  }
  if (options.record_delimiter === void 0) {
    options.record_delimiter = [];
  } else if (typeof options.record_delimiter === "string" || Buffer.isBuffer(options.record_delimiter)) {
    if (options.record_delimiter.length === 0) {
      throw new CsvError(
        "CSV_INVALID_OPTION_RECORD_DELIMITER",
        [
          "Invalid option `record_delimiter`:",
          "value must be a non empty string or buffer,",
          `got ${JSON.stringify(options.record_delimiter)}`
        ],
        options
      );
    }
    options.record_delimiter = [options.record_delimiter];
  } else if (!Array.isArray(options.record_delimiter)) {
    throw new CsvError(
      "CSV_INVALID_OPTION_RECORD_DELIMITER",
      [
        "Invalid option `record_delimiter`:",
        "value must be a string, a buffer or array of string|buffer,",
        `got ${JSON.stringify(options.record_delimiter)}`
      ],
      options
    );
  }
  options.record_delimiter = options.record_delimiter.map(function(rd, i) {
    if (typeof rd !== "string" && !Buffer.isBuffer(rd)) {
      throw new CsvError(
        "CSV_INVALID_OPTION_RECORD_DELIMITER",
        [
          "Invalid option `record_delimiter`:",
          "value must be a string, a buffer or array of string|buffer",
          `at index ${i},`,
          `got ${JSON.stringify(rd)}`
        ],
        options
      );
    } else if (rd.length === 0) {
      throw new CsvError(
        "CSV_INVALID_OPTION_RECORD_DELIMITER",
        [
          "Invalid option `record_delimiter`:",
          "value must be a non empty string or buffer",
          `at index ${i},`,
          `got ${JSON.stringify(rd)}`
        ],
        options
      );
    }
    if (typeof rd === "string") {
      rd = Buffer.from(rd, options.encoding);
    }
    return rd;
  });
  if (typeof options.relax_column_count === "boolean") {
  } else if (options.relax_column_count === void 0 || options.relax_column_count === null) {
    options.relax_column_count = false;
  } else {
    throw new Error(
      `Invalid Option: relax_column_count must be a boolean, got ${JSON.stringify(options.relax_column_count)}`
    );
  }
  if (typeof options.relax_column_count_less === "boolean") {
  } else if (options.relax_column_count_less === void 0 || options.relax_column_count_less === null) {
    options.relax_column_count_less = false;
  } else {
    throw new Error(
      `Invalid Option: relax_column_count_less must be a boolean, got ${JSON.stringify(options.relax_column_count_less)}`
    );
  }
  if (typeof options.relax_column_count_more === "boolean") {
  } else if (options.relax_column_count_more === void 0 || options.relax_column_count_more === null) {
    options.relax_column_count_more = false;
  } else {
    throw new Error(
      `Invalid Option: relax_column_count_more must be a boolean, got ${JSON.stringify(options.relax_column_count_more)}`
    );
  }
  if (typeof options.relax_quotes === "boolean") {
  } else if (options.relax_quotes === void 0 || options.relax_quotes === null) {
    options.relax_quotes = false;
  } else {
    throw new Error(
      `Invalid Option: relax_quotes must be a boolean, got ${JSON.stringify(options.relax_quotes)}`
    );
  }
  if (typeof options.skip_empty_lines === "boolean") {
  } else if (options.skip_empty_lines === void 0 || options.skip_empty_lines === null) {
    options.skip_empty_lines = false;
  } else {
    throw new Error(
      `Invalid Option: skip_empty_lines must be a boolean, got ${JSON.stringify(options.skip_empty_lines)}`
    );
  }
  if (typeof options.skip_records_with_empty_values === "boolean") {
  } else if (options.skip_records_with_empty_values === void 0 || options.skip_records_with_empty_values === null) {
    options.skip_records_with_empty_values = false;
  } else {
    throw new Error(
      `Invalid Option: skip_records_with_empty_values must be a boolean, got ${JSON.stringify(options.skip_records_with_empty_values)}`
    );
  }
  if (typeof options.skip_records_with_error === "boolean") {
  } else if (options.skip_records_with_error === void 0 || options.skip_records_with_error === null) {
    options.skip_records_with_error = false;
  } else {
    throw new Error(
      `Invalid Option: skip_records_with_error must be a boolean, got ${JSON.stringify(options.skip_records_with_error)}`
    );
  }
  if (options.rtrim === void 0 || options.rtrim === null || options.rtrim === false) {
    options.rtrim = false;
  } else if (options.rtrim !== true) {
    throw new Error(
      `Invalid Option: rtrim must be a boolean, got ${JSON.stringify(options.rtrim)}`
    );
  }
  if (options.ltrim === void 0 || options.ltrim === null || options.ltrim === false) {
    options.ltrim = false;
  } else if (options.ltrim !== true) {
    throw new Error(
      `Invalid Option: ltrim must be a boolean, got ${JSON.stringify(options.ltrim)}`
    );
  }
  if (options.trim === void 0 || options.trim === null || options.trim === false) {
    options.trim = false;
  } else if (options.trim !== true) {
    throw new Error(
      `Invalid Option: trim must be a boolean, got ${JSON.stringify(options.trim)}`
    );
  }
  if (options.trim === true && opts.ltrim !== false) {
    options.ltrim = true;
  } else if (options.ltrim !== true) {
    options.ltrim = false;
  }
  if (options.trim === true && opts.rtrim !== false) {
    options.rtrim = true;
  } else if (options.rtrim !== true) {
    options.rtrim = false;
  }
  if (options.to === void 0 || options.to === null) {
    options.to = -1;
  } else if (options.to !== -1) {
    if (typeof options.to === "string" && /\d+/.test(options.to)) {
      options.to = parseInt(options.to);
    }
    if (Number.isInteger(options.to)) {
      if (options.to <= 0) {
        throw new Error(
          `Invalid Option: to must be a positive integer greater than 0, got ${JSON.stringify(opts.to)}`
        );
      }
    } else {
      throw new Error(
        `Invalid Option: to must be an integer, got ${JSON.stringify(opts.to)}`
      );
    }
  }
  if (options.to_line === void 0 || options.to_line === null) {
    options.to_line = -1;
  } else if (options.to_line !== -1) {
    if (typeof options.to_line === "string" && /\d+/.test(options.to_line)) {
      options.to_line = parseInt(options.to_line);
    }
    if (Number.isInteger(options.to_line)) {
      if (options.to_line <= 0) {
        throw new Error(
          `Invalid Option: to_line must be a positive integer greater than 0, got ${JSON.stringify(opts.to_line)}`
        );
      }
    } else {
      throw new Error(
        `Invalid Option: to_line must be an integer, got ${JSON.stringify(opts.to_line)}`
      );
    }
  }
  return options;
}, "normalize_options");

// node_modules/csv-parse/lib/api/index.js
var isRecordEmpty = /* @__PURE__ */ __name(function(record) {
  return record.every(
    (field) => field == null || field.toString && field.toString().trim() === ""
  );
}, "isRecordEmpty");
var cr2 = 13;
var nl2 = 10;
var boms = {
  // Note, the following are equals:
  // Buffer.from("\ufeff")
  // Buffer.from([239, 187, 191])
  // Buffer.from('EFBBBF', 'hex')
  utf8: Buffer.from([239, 187, 191]),
  // Note, the following are equals:
  // Buffer.from "\ufeff", 'utf16le
  // Buffer.from([255, 254])
  utf16le: Buffer.from([255, 254])
};
var transform = /* @__PURE__ */ __name(function(original_options = {}) {
  const info = {
    bytes: 0,
    comment_lines: 0,
    empty_lines: 0,
    invalid_field_length: 0,
    lines: 1,
    records: 0
  };
  const options = normalize_options(original_options);
  return {
    info,
    original_options,
    options,
    state: init_state(options),
    __needMoreData: /* @__PURE__ */ __name(function(i, bufLen, end) {
      if (end) return false;
      const { encoding, escape, quote } = this.options;
      const { quoting, needMoreDataSize, recordDelimiterMaxLength } = this.state;
      const numOfCharLeft = bufLen - i - 1;
      const requiredLength = Math.max(
        needMoreDataSize,
        // Skip if the remaining buffer smaller than record delimiter
        // If "record_delimiter" is yet to be discovered:
        // 1. It is equals to `[]` and "recordDelimiterMaxLength" equals `0`
        // 2. We set the length to windows line ending in the current encoding
        // Note, that encoding is known from user or bom discovery at that point
        // recordDelimiterMaxLength,
        recordDelimiterMaxLength === 0 ? Buffer.from("\r\n", encoding).length : recordDelimiterMaxLength,
        // Skip if remaining buffer can be an escaped quote
        quoting ? (escape === null ? 0 : escape.length) + quote.length : 0,
        // Skip if remaining buffer can be record delimiter following the closing quote
        quoting ? quote.length + recordDelimiterMaxLength : 0
      );
      return numOfCharLeft < requiredLength;
    }, "__needMoreData"),
    // Central parser implementation
    parse: /* @__PURE__ */ __name(function(nextBuf, end, push, close) {
      const {
        bom,
        comment_no_infix,
        encoding,
        from_line,
        ltrim,
        max_record_size,
        raw: raw2,
        relax_quotes,
        rtrim,
        skip_empty_lines,
        to,
        to_line
      } = this.options;
      let { comment, escape, quote, record_delimiter } = this.options;
      const { bomSkipped, previousBuf, rawBuffer, escapeIsQuote } = this.state;
      let buf;
      if (previousBuf === void 0) {
        if (nextBuf === void 0) {
          close();
          return;
        } else {
          buf = nextBuf;
        }
      } else if (previousBuf !== void 0 && nextBuf === void 0) {
        buf = previousBuf;
      } else {
        buf = Buffer.concat([previousBuf, nextBuf]);
      }
      if (bomSkipped === false) {
        if (bom === false) {
          this.state.bomSkipped = true;
        } else if (buf.length < 3) {
          if (end === false) {
            this.state.previousBuf = buf;
            return;
          }
        } else {
          for (const encoding2 in boms) {
            if (boms[encoding2].compare(buf, 0, boms[encoding2].length) === 0) {
              const bomLength = boms[encoding2].length;
              this.state.bufBytesStart += bomLength;
              buf = buf.slice(bomLength);
              const options2 = normalize_options({
                ...this.original_options,
                encoding: encoding2
              });
              for (const key in options2) {
                this.options[key] = options2[key];
              }
              ({ comment, escape, quote } = this.options);
              break;
            }
          }
          this.state.bomSkipped = true;
        }
      }
      const bufLen = buf.length;
      let pos;
      for (pos = 0; pos < bufLen; pos++) {
        if (this.__needMoreData(pos, bufLen, end)) {
          break;
        }
        if (this.state.wasRowDelimiter === true) {
          this.info.lines++;
          this.state.wasRowDelimiter = false;
        }
        if (to_line !== -1 && this.info.lines > to_line) {
          this.state.stop = true;
          close();
          return;
        }
        if (this.state.quoting === false && record_delimiter.length === 0) {
          const record_delimiterCount = this.__autoDiscoverRecordDelimiter(
            buf,
            pos
          );
          if (record_delimiterCount) {
            record_delimiter = this.options.record_delimiter;
          }
        }
        const chr = buf[pos];
        if (raw2 === true) {
          rawBuffer.append(chr);
        }
        if ((chr === cr2 || chr === nl2) && this.state.wasRowDelimiter === false) {
          this.state.wasRowDelimiter = true;
        }
        if (this.state.escaping === true) {
          this.state.escaping = false;
        } else {
          if (escape !== null && this.state.quoting === true && this.__isEscape(buf, pos, chr) && pos + escape.length < bufLen) {
            if (escapeIsQuote) {
              if (this.__isQuote(buf, pos + escape.length)) {
                this.state.escaping = true;
                pos += escape.length - 1;
                continue;
              }
            } else {
              this.state.escaping = true;
              pos += escape.length - 1;
              continue;
            }
          }
          if (this.state.commenting === false && this.__isQuote(buf, pos)) {
            if (this.state.quoting === true) {
              const nextChr = buf[pos + quote.length];
              const isNextChrTrimable = rtrim && this.__isCharTrimable(buf, pos + quote.length);
              const isNextChrComment = comment !== null && this.__compareBytes(comment, buf, pos + quote.length, nextChr);
              const isNextChrDelimiter = this.__isDelimiter(
                buf,
                pos + quote.length,
                nextChr
              );
              const isNextChrRecordDelimiter = record_delimiter.length === 0 ? this.__autoDiscoverRecordDelimiter(buf, pos + quote.length) : this.__isRecordDelimiter(nextChr, buf, pos + quote.length);
              if (escape !== null && this.__isEscape(buf, pos, chr) && this.__isQuote(buf, pos + escape.length)) {
                pos += escape.length - 1;
              } else if (!nextChr || isNextChrDelimiter || isNextChrRecordDelimiter || isNextChrComment || isNextChrTrimable) {
                this.state.quoting = false;
                this.state.wasQuoting = true;
                pos += quote.length - 1;
                continue;
              } else if (relax_quotes === false) {
                const err = this.__error(
                  new CsvError(
                    "CSV_INVALID_CLOSING_QUOTE",
                    [
                      "Invalid Closing Quote:",
                      `got "${String.fromCharCode(nextChr)}"`,
                      `at line ${this.info.lines}`,
                      "instead of delimiter, record delimiter, trimable character",
                      "(if activated) or comment"
                    ],
                    this.options,
                    this.__infoField()
                  )
                );
                if (err !== void 0) return err;
              } else {
                this.state.quoting = false;
                this.state.wasQuoting = true;
                this.state.field.prepend(quote);
                pos += quote.length - 1;
              }
            } else {
              if (this.state.field.length !== 0) {
                if (relax_quotes === false) {
                  const info2 = this.__infoField();
                  const bom2 = Object.keys(boms).map(
                    (b) => boms[b].equals(this.state.field.toString()) ? b : false
                  ).filter(Boolean)[0];
                  const err = this.__error(
                    new CsvError(
                      "INVALID_OPENING_QUOTE",
                      [
                        "Invalid Opening Quote:",
                        `a quote is found on field ${JSON.stringify(info2.column)} at line ${info2.lines}, value is ${JSON.stringify(this.state.field.toString(encoding))}`,
                        bom2 ? `(${bom2} bom)` : void 0
                      ],
                      this.options,
                      info2,
                      {
                        field: this.state.field
                      }
                    )
                  );
                  if (err !== void 0) return err;
                }
              } else {
                this.state.quoting = true;
                pos += quote.length - 1;
                continue;
              }
            }
          }
          if (this.state.quoting === false) {
            const recordDelimiterLength = this.__isRecordDelimiter(
              chr,
              buf,
              pos
            );
            if (recordDelimiterLength !== 0) {
              const skipCommentLine = this.state.commenting && this.state.wasQuoting === false && this.state.record.length === 0 && this.state.field.length === 0;
              if (skipCommentLine) {
                this.info.comment_lines++;
              } else {
                if (this.state.enabled === false && this.info.lines + (this.state.wasRowDelimiter === true ? 1 : 0) >= from_line) {
                  this.state.enabled = true;
                  this.__resetField();
                  this.__resetRecord();
                  pos += recordDelimiterLength - 1;
                  continue;
                }
                if (skip_empty_lines === true && this.state.wasQuoting === false && this.state.record.length === 0 && this.state.field.length === 0) {
                  this.info.empty_lines++;
                  pos += recordDelimiterLength - 1;
                  continue;
                }
                this.info.bytes = this.state.bufBytesStart + pos;
                const errField = this.__onField();
                if (errField !== void 0) return errField;
                this.info.bytes = this.state.bufBytesStart + pos + recordDelimiterLength;
                const errRecord = this.__onRecord(push);
                if (errRecord !== void 0) return errRecord;
                if (to !== -1 && this.info.records >= to) {
                  this.state.stop = true;
                  close();
                  return;
                }
              }
              this.state.commenting = false;
              pos += recordDelimiterLength - 1;
              continue;
            }
            if (this.state.commenting) {
              continue;
            }
            if (comment !== null && (comment_no_infix === false || this.state.record.length === 0 && this.state.field.length === 0)) {
              const commentCount = this.__compareBytes(comment, buf, pos, chr);
              if (commentCount !== 0) {
                this.state.commenting = true;
                continue;
              }
            }
            const delimiterLength = this.__isDelimiter(buf, pos, chr);
            if (delimiterLength !== 0) {
              this.info.bytes = this.state.bufBytesStart + pos;
              const errField = this.__onField();
              if (errField !== void 0) return errField;
              pos += delimiterLength - 1;
              continue;
            }
          }
        }
        if (this.state.commenting === false) {
          if (max_record_size !== 0 && this.state.record_length + this.state.field.length > max_record_size) {
            return this.__error(
              new CsvError(
                "CSV_MAX_RECORD_SIZE",
                [
                  "Max Record Size:",
                  "record exceed the maximum number of tolerated bytes",
                  `of ${max_record_size}`,
                  `at line ${this.info.lines}`
                ],
                this.options,
                this.__infoField()
              )
            );
          }
        }
        const lappend = ltrim === false || this.state.quoting === true || this.state.field.length !== 0 || !this.__isCharTrimable(buf, pos);
        const rappend = rtrim === false || this.state.wasQuoting === false;
        if (lappend === true && rappend === true) {
          this.state.field.append(chr);
        } else if (rtrim === true && !this.__isCharTrimable(buf, pos)) {
          return this.__error(
            new CsvError(
              "CSV_NON_TRIMABLE_CHAR_AFTER_CLOSING_QUOTE",
              [
                "Invalid Closing Quote:",
                "found non trimable byte after quote",
                `at line ${this.info.lines}`
              ],
              this.options,
              this.__infoField()
            )
          );
        } else {
          if (lappend === false) {
            pos += this.__isCharTrimable(buf, pos) - 1;
          }
          continue;
        }
      }
      if (end === true) {
        if (this.state.quoting === true) {
          const err = this.__error(
            new CsvError(
              "CSV_QUOTE_NOT_CLOSED",
              [
                "Quote Not Closed:",
                `the parsing is finished with an opening quote at line ${this.info.lines}`
              ],
              this.options,
              this.__infoField()
            )
          );
          if (err !== void 0) return err;
        } else {
          if (this.state.wasQuoting === true || this.state.record.length !== 0 || this.state.field.length !== 0) {
            this.info.bytes = this.state.bufBytesStart + pos;
            const errField = this.__onField();
            if (errField !== void 0) return errField;
            const errRecord = this.__onRecord(push);
            if (errRecord !== void 0) return errRecord;
          } else if (this.state.wasRowDelimiter === true) {
            this.info.empty_lines++;
          } else if (this.state.commenting === true) {
            this.info.comment_lines++;
          }
        }
      } else {
        this.state.bufBytesStart += pos;
        this.state.previousBuf = buf.slice(pos);
      }
      if (this.state.wasRowDelimiter === true) {
        this.info.lines++;
        this.state.wasRowDelimiter = false;
      }
    }, "parse"),
    __onRecord: /* @__PURE__ */ __name(function(push) {
      const {
        columns,
        group_columns_by_name,
        encoding,
        info: info2,
        from,
        relax_column_count,
        relax_column_count_less,
        relax_column_count_more,
        raw: raw2,
        skip_records_with_empty_values
      } = this.options;
      const { enabled, record } = this.state;
      if (enabled === false) {
        return this.__resetRecord();
      }
      const recordLength = record.length;
      if (columns === true) {
        if (skip_records_with_empty_values === true && isRecordEmpty(record)) {
          this.__resetRecord();
          return;
        }
        return this.__firstLineToColumns(record);
      }
      if (columns === false && this.info.records === 0) {
        this.state.expectedRecordLength = recordLength;
      }
      if (recordLength !== this.state.expectedRecordLength) {
        const err = columns === false ? new CsvError(
          "CSV_RECORD_INCONSISTENT_FIELDS_LENGTH",
          [
            "Invalid Record Length:",
            `expect ${this.state.expectedRecordLength},`,
            `got ${recordLength} on line ${this.info.lines}`
          ],
          this.options,
          this.__infoField(),
          {
            record
          }
        ) : new CsvError(
          "CSV_RECORD_INCONSISTENT_COLUMNS",
          [
            "Invalid Record Length:",
            `columns length is ${columns.length},`,
            // rename columns
            `got ${recordLength} on line ${this.info.lines}`
          ],
          this.options,
          this.__infoField(),
          {
            record
          }
        );
        if (relax_column_count === true || relax_column_count_less === true && recordLength < this.state.expectedRecordLength || relax_column_count_more === true && recordLength > this.state.expectedRecordLength) {
          this.info.invalid_field_length++;
          this.state.error = err;
        } else {
          const finalErr = this.__error(err);
          if (finalErr) return finalErr;
        }
      }
      if (skip_records_with_empty_values === true && isRecordEmpty(record)) {
        this.__resetRecord();
        return;
      }
      if (this.state.recordHasError === true) {
        this.__resetRecord();
        this.state.recordHasError = false;
        return;
      }
      this.info.records++;
      if (from === 1 || this.info.records >= from) {
        const { objname } = this.options;
        if (columns !== false) {
          const obj = {};
          for (let i = 0, l = record.length; i < l; i++) {
            if (columns[i] === void 0 || columns[i].disabled) continue;
            if (group_columns_by_name === true && obj[columns[i].name] !== void 0) {
              if (Array.isArray(obj[columns[i].name])) {
                obj[columns[i].name] = obj[columns[i].name].concat(record[i]);
              } else {
                obj[columns[i].name] = [obj[columns[i].name], record[i]];
              }
            } else {
              obj[columns[i].name] = record[i];
            }
          }
          if (raw2 === true || info2 === true) {
            const extRecord = Object.assign(
              { record: obj },
              raw2 === true ? { raw: this.state.rawBuffer.toString(encoding) } : {},
              info2 === true ? { info: this.__infoRecord() } : {}
            );
            const err = this.__push(
              objname === void 0 ? extRecord : [obj[objname], extRecord],
              push
            );
            if (err) {
              return err;
            }
          } else {
            const err = this.__push(
              objname === void 0 ? obj : [obj[objname], obj],
              push
            );
            if (err) {
              return err;
            }
          }
        } else {
          if (raw2 === true || info2 === true) {
            const extRecord = Object.assign(
              { record },
              raw2 === true ? { raw: this.state.rawBuffer.toString(encoding) } : {},
              info2 === true ? { info: this.__infoRecord() } : {}
            );
            const err = this.__push(
              objname === void 0 ? extRecord : [record[objname], extRecord],
              push
            );
            if (err) {
              return err;
            }
          } else {
            const err = this.__push(
              objname === void 0 ? record : [record[objname], record],
              push
            );
            if (err) {
              return err;
            }
          }
        }
      }
      this.__resetRecord();
    }, "__onRecord"),
    __firstLineToColumns: /* @__PURE__ */ __name(function(record) {
      const { firstLineToHeaders } = this.state;
      try {
        const headers = firstLineToHeaders === void 0 ? record : firstLineToHeaders.call(null, record);
        if (!Array.isArray(headers)) {
          return this.__error(
            new CsvError(
              "CSV_INVALID_COLUMN_MAPPING",
              [
                "Invalid Column Mapping:",
                "expect an array from column function,",
                `got ${JSON.stringify(headers)}`
              ],
              this.options,
              this.__infoField(),
              {
                headers
              }
            )
          );
        }
        const normalizedHeaders = normalize_columns_array(headers);
        this.state.expectedRecordLength = normalizedHeaders.length;
        this.options.columns = normalizedHeaders;
        this.__resetRecord();
        return;
      } catch (err) {
        return err;
      }
    }, "__firstLineToColumns"),
    __resetRecord: /* @__PURE__ */ __name(function() {
      if (this.options.raw === true) {
        this.state.rawBuffer.reset();
      }
      this.state.error = void 0;
      this.state.record = [];
      this.state.record_length = 0;
    }, "__resetRecord"),
    __onField: /* @__PURE__ */ __name(function() {
      const { cast, encoding, rtrim, max_record_size } = this.options;
      const { enabled, wasQuoting } = this.state;
      if (enabled === false) {
        return this.__resetField();
      }
      let field = this.state.field.toString(encoding);
      if (rtrim === true && wasQuoting === false) {
        field = field.trimRight();
      }
      if (cast === true) {
        const [err, f] = this.__cast(field);
        if (err !== void 0) return err;
        field = f;
      }
      this.state.record.push(field);
      if (max_record_size !== 0 && typeof field === "string") {
        this.state.record_length += field.length;
      }
      this.__resetField();
    }, "__onField"),
    __resetField: /* @__PURE__ */ __name(function() {
      this.state.field.reset();
      this.state.wasQuoting = false;
    }, "__resetField"),
    __push: /* @__PURE__ */ __name(function(record, push) {
      const { on_record } = this.options;
      if (on_record !== void 0) {
        const info2 = this.__infoRecord();
        try {
          record = on_record.call(null, record, info2);
        } catch (err) {
          return err;
        }
        if (record === void 0 || record === null) {
          return;
        }
      }
      push(record);
    }, "__push"),
    // Return a tuple with the error and the casted value
    __cast: /* @__PURE__ */ __name(function(field) {
      const { columns, relax_column_count } = this.options;
      const isColumns = Array.isArray(columns);
      if (isColumns === true && relax_column_count && this.options.columns.length <= this.state.record.length) {
        return [void 0, void 0];
      }
      if (this.state.castField !== null) {
        try {
          const info2 = this.__infoField();
          return [void 0, this.state.castField.call(null, field, info2)];
        } catch (err) {
          return [err];
        }
      }
      if (this.__isFloat(field)) {
        return [void 0, parseFloat(field)];
      } else if (this.options.cast_date !== false) {
        const info2 = this.__infoField();
        return [void 0, this.options.cast_date.call(null, field, info2)];
      }
      return [void 0, field];
    }, "__cast"),
    // Helper to test if a character is a space or a line delimiter
    __isCharTrimable: /* @__PURE__ */ __name(function(buf, pos) {
      const isTrim = /* @__PURE__ */ __name((buf2, pos2) => {
        const { timchars } = this.state;
        loop1: for (let i = 0; i < timchars.length; i++) {
          const timchar = timchars[i];
          for (let j = 0; j < timchar.length; j++) {
            if (timchar[j] !== buf2[pos2 + j]) continue loop1;
          }
          return timchar.length;
        }
        return 0;
      }, "isTrim");
      return isTrim(buf, pos);
    }, "__isCharTrimable"),
    // Keep it in case we implement the `cast_int` option
    // __isInt(value){
    //   // return Number.isInteger(parseInt(value))
    //   // return !isNaN( parseInt( obj ) );
    //   return /^(\-|\+)?[1-9][0-9]*$/.test(value)
    // }
    __isFloat: /* @__PURE__ */ __name(function(value) {
      return value - parseFloat(value) + 1 >= 0;
    }, "__isFloat"),
    __compareBytes: /* @__PURE__ */ __name(function(sourceBuf, targetBuf, targetPos, firstByte) {
      if (sourceBuf[0] !== firstByte) return 0;
      const sourceLength = sourceBuf.length;
      for (let i = 1; i < sourceLength; i++) {
        if (sourceBuf[i] !== targetBuf[targetPos + i]) return 0;
      }
      return sourceLength;
    }, "__compareBytes"),
    __isDelimiter: /* @__PURE__ */ __name(function(buf, pos, chr) {
      const { delimiter, ignore_last_delimiters } = this.options;
      if (ignore_last_delimiters === true && this.state.record.length === this.options.columns.length - 1) {
        return 0;
      } else if (ignore_last_delimiters !== false && typeof ignore_last_delimiters === "number" && this.state.record.length === ignore_last_delimiters - 1) {
        return 0;
      }
      loop1: for (let i = 0; i < delimiter.length; i++) {
        const del = delimiter[i];
        if (del[0] === chr) {
          for (let j = 1; j < del.length; j++) {
            if (del[j] !== buf[pos + j]) continue loop1;
          }
          return del.length;
        }
      }
      return 0;
    }, "__isDelimiter"),
    __isRecordDelimiter: /* @__PURE__ */ __name(function(chr, buf, pos) {
      const { record_delimiter } = this.options;
      const recordDelimiterLength = record_delimiter.length;
      loop1: for (let i = 0; i < recordDelimiterLength; i++) {
        const rd = record_delimiter[i];
        const rdLength = rd.length;
        if (rd[0] !== chr) {
          continue;
        }
        for (let j = 1; j < rdLength; j++) {
          if (rd[j] !== buf[pos + j]) {
            continue loop1;
          }
        }
        return rd.length;
      }
      return 0;
    }, "__isRecordDelimiter"),
    __isEscape: /* @__PURE__ */ __name(function(buf, pos, chr) {
      const { escape } = this.options;
      if (escape === null) return false;
      const l = escape.length;
      if (escape[0] === chr) {
        for (let i = 0; i < l; i++) {
          if (escape[i] !== buf[pos + i]) {
            return false;
          }
        }
        return true;
      }
      return false;
    }, "__isEscape"),
    __isQuote: /* @__PURE__ */ __name(function(buf, pos) {
      const { quote } = this.options;
      if (quote === null) return false;
      const l = quote.length;
      for (let i = 0; i < l; i++) {
        if (quote[i] !== buf[pos + i]) {
          return false;
        }
      }
      return true;
    }, "__isQuote"),
    __autoDiscoverRecordDelimiter: /* @__PURE__ */ __name(function(buf, pos) {
      const { encoding } = this.options;
      const rds = [
        // Important, the windows line ending must be before mac os 9
        Buffer.from("\r\n", encoding),
        Buffer.from("\n", encoding),
        Buffer.from("\r", encoding)
      ];
      loop: for (let i = 0; i < rds.length; i++) {
        const l = rds[i].length;
        for (let j = 0; j < l; j++) {
          if (rds[i][j] !== buf[pos + j]) {
            continue loop;
          }
        }
        this.options.record_delimiter.push(rds[i]);
        this.state.recordDelimiterMaxLength = rds[i].length;
        return rds[i].length;
      }
      return 0;
    }, "__autoDiscoverRecordDelimiter"),
    __error: /* @__PURE__ */ __name(function(msg) {
      const { encoding, raw: raw2, skip_records_with_error } = this.options;
      const err = typeof msg === "string" ? new Error(msg) : msg;
      if (skip_records_with_error) {
        this.state.recordHasError = true;
        if (this.options.on_skip !== void 0) {
          try {
            this.options.on_skip(
              err,
              raw2 ? this.state.rawBuffer.toString(encoding) : void 0
            );
          } catch (err2) {
            return err2;
          }
        }
        return void 0;
      } else {
        return err;
      }
    }, "__error"),
    __infoDataSet: /* @__PURE__ */ __name(function() {
      return {
        ...this.info,
        columns: this.options.columns
      };
    }, "__infoDataSet"),
    __infoRecord: /* @__PURE__ */ __name(function() {
      const { columns, raw: raw2, encoding } = this.options;
      return {
        ...this.__infoDataSet(),
        error: this.state.error,
        header: columns === true,
        index: this.state.record.length,
        raw: raw2 ? this.state.rawBuffer.toString(encoding) : void 0
      };
    }, "__infoRecord"),
    __infoField: /* @__PURE__ */ __name(function() {
      const { columns } = this.options;
      const isColumns = Array.isArray(columns);
      return {
        ...this.__infoRecord(),
        column: isColumns === true ? columns.length > this.state.record.length ? columns[this.state.record.length].name : null : this.state.record.length,
        quoting: this.state.wasQuoting
      };
    }, "__infoField")
  };
}, "transform");

// node_modules/csv-parse/lib/sync.js
var parse = /* @__PURE__ */ __name(function(data, opts = {}) {
  if (typeof data === "string") {
    data = Buffer.from(data);
  }
  const records = opts && opts.objname ? {} : [];
  const parser = transform(opts);
  const push = /* @__PURE__ */ __name((record) => {
    if (parser.options.objname === void 0) records.push(record);
    else {
      records[record[0]] = record[1];
    }
  }, "push");
  const close = /* @__PURE__ */ __name(() => {
  }, "close");
  const error = parser.parse(data, true, push, close);
  if (error !== void 0) throw error;
  return records;
}, "parse");

// src/routes/superadmin.ts
init_password();
init_crypto();
var superadminRoutes = new Hono2();
superadminRoutes.use("/*", authMiddleware, requirePlatformAdmin);
superadminRoutes.get("/stats", async (c) => {
  const db = c.get("db");
  const totalTenants = await db.select({ count: sql`count(*)` }).from(tenants).where(eq(tenants.activo, 1)).get();
  const totalTenantsAll = await db.select({ count: sql`count(*)` }).from(tenants).get();
  const asambleasActivas = await db.select({ count: sql`count(*)` }).from(asambleas).where(eq(asambleas.estado, "activa")).get();
  return c.json({
    total_tenants_activos: totalTenants?.count || 0,
    total_tenants: totalTenantsAll?.count || 0,
    asambleas_en_curso: asambleasActivas?.count || 0,
    infraestructura: "normal"
  });
});
superadminRoutes.get("/infraestructura", async (c) => {
  const db = c.get("db");
  const now = /* @__PURE__ */ new Date();
  const hoy = now.toISOString().slice(0, 10);
  const [d1Health, kvHealth] = await Promise.all([
    (async () => {
      const t0 = Date.now();
      try {
        await db.run(sql`SELECT 1`);
        return { status: "ok", latency_ms: Date.now() - t0 };
      } catch {
        return { status: "error", latency_ms: Date.now() - t0 };
      }
    })(),
    (async () => {
      const t0 = Date.now();
      try {
        await c.env.SESSIONS.get("__health");
        return { status: "ok", latency_ms: Date.now() - t0 };
      } catch {
        return { status: "error", latency_ms: Date.now() - t0 };
      }
    })()
  ]);
  const [tenantsActivos, asambleasActivasRes, sesionesActivas, emailStats, recentEvents, activeAsambleas] = await Promise.all([
    db.select({ n: sql`count(*)` }).from(tenants).where(eq(tenants.activo, 1)).get(),
    db.select({ n: sql`count(*)` }).from(asambleas).where(eq(asambleas.estado, "activa")).get(),
    db.select({ n: sql`count(*)` }).from(sesiones_asamblea).where(sql`${sesiones_asamblea.desconectado_at} IS NULL`).get(),
    // Email queue status (hoy)
    db.select({
      encolados: sql`SUM(CASE WHEN estado = 'encolado' THEN 1 ELSE 0 END)`,
      enviados_hoy: sql`SUM(CASE WHEN estado IN ('enviado','entregado','abierto') AND substr(updated_at, 1, 10) = ${hoy} THEN 1 ELSE 0 END)`,
      errores_hoy: sql`SUM(CASE WHEN estado = 'error' AND substr(updated_at, 1, 10) = ${hoy} THEN 1 ELSE 0 END)`,
      rebotados_hoy: sql`SUM(CASE WHEN estado = 'rebotado' AND substr(updated_at, 1, 10) = ${hoy} THEN 1 ELSE 0 END)`
    }).from(invitaciones).get(),
    // Audit log recientes (últimos 10 eventos significativos)
    db.select({
      accion: audit_log.accion,
      tenant_id: audit_log.tenant_id,
      asamblea_id: audit_log.asamblea_id,
      created_at: audit_log.created_at
    }).from(audit_log).where(sql`${audit_log.accion} IN ('asamblea_activada','asamblea_cerrada','grabacion_iniciada','grabacion_detenida','grabacion_error','invitaciones_enviadas')`).orderBy(desc(audit_log.created_at)).limit(10).all(),
    // Asambleas activas para consultar DOs
    db.select({ id: asambleas.id, nombre: asambleas.nombre, tenant_id: asambleas.tenant_id, activada_at: asambleas.activada_at }).from(asambleas).where(eq(asambleas.estado, "activa")).limit(20).all()
  ]);
  const tenantNames = new Map(
    (await db.select({ id: tenants.id, nombre: tenants.nombre }).from(tenants).all()).map((t) => [t.id, t.nombre])
  );
  let totalConexiones = 0;
  const rooms = [];
  let doStatus = "ok";
  if (activeAsambleas.length > 0) {
    const doResults = await Promise.allSettled(
      activeAsambleas.map(async (asm) => {
        const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${asm.tenant_id}:${asm.id}`);
        const doStub = c.env.ASSEMBLY_DO.get(doId);
        const res = await doStub.fetch(new Request("https://internal/session-metrics"));
        if (!res.ok) throw new Error(`DO ${asm.id} status ${res.status}`);
        const data = await res.json();
        const uptimeMin = asm.activada_at ? Math.round((now.getTime() - new Date(asm.activada_at).getTime()) / 6e4) : 0;
        return {
          asamblea_id: asm.id,
          nombre: asm.nombre,
          tenant: tenantNames.get(asm.tenant_id) || asm.tenant_id,
          connections: data.connections_now || 0,
          peak_connections: data.peak_connections || 0,
          total_chat_messages: data.total_chat_messages || 0,
          total_votaciones: data.total_votaciones || 0,
          broadcast_count: data.broadcast_count || 0,
          broadcast_ms_max: data.broadcast_ms_max || 0,
          uptime_min: uptimeMin
        };
      })
    );
    let doErrors = 0;
    for (const r of doResults) {
      if (r.status === "fulfilled") {
        rooms.push(r.value);
        totalConexiones += r.value.connections;
      } else {
        doErrors++;
      }
    }
    if (doErrors > 0 && doErrors < activeAsambleas.length) doStatus = "degraded";
    if (doErrors === activeAsambleas.length && activeAsambleas.length > 0) doStatus = "error";
  }
  const enrichedEvents = recentEvents.map((e) => ({
    accion: e.accion,
    tenant: tenantNames.get(e.tenant_id) || e.tenant_id,
    asamblea_id: e.asamblea_id,
    created_at: e.created_at
  }));
  return c.json({
    timestamp: now.toISOString(),
    health: {
      d1: d1Health,
      kv: kvHealth,
      durable_objects: { status: doStatus, active_rooms: activeAsambleas.length }
    },
    platform: {
      tenants_activos: tenantsActivos?.n || 0,
      asambleas_activas: asambleasActivasRes?.n || 0,
      sesiones_activas: sesionesActivas?.n || 0,
      usuarios_conectados_ahora: totalConexiones
    },
    email_queue: {
      encolados: emailStats?.encolados || 0,
      enviados_hoy: emailStats?.enviados_hoy || 0,
      errores_hoy: emailStats?.errores_hoy || 0,
      rebotados_hoy: emailStats?.rebotados_hoy || 0
    },
    rooms,
    recent_events: enrichedEvents
  });
});
superadminRoutes.get("/uso", async (c) => {
  const db = c.get("db");
  const mes = c.req.query("mes") || (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
  if (!/^\d{4}-\d{2}$/.test(mes)) {
    return c.json({ error: "mes debe tener formato YYYY-MM" }, 400);
  }
  const sesionesUso = await db.select({
    tenant_id: sesiones_asamblea.tenant_id,
    sesiones_totales: sql`count(*)`,
    sesiones_en_curso: sql`SUM(CASE WHEN ${sesiones_asamblea.desconectado_at} IS NULL THEN 1 ELSE 0 END)`,
    minutos_participante: sql`ROUND(SUM(CASE WHEN ${sesiones_asamblea.desconectado_at} IS NOT NULL THEN MAX(unixepoch(${sesiones_asamblea.desconectado_at}) - unixepoch(${sesiones_asamblea.conectado_at}), 0) ELSE 0 END) / 60.0, 1)`
  }).from(sesiones_asamblea).where(sql`substr(${sesiones_asamblea.conectado_at}, 1, 7) = ${mes}`).groupBy(sesiones_asamblea.tenant_id).all();
  const asambleasUso = await db.select({
    tenant_id: asambleas.tenant_id,
    asambleas_realizadas: sql`count(*)`
  }).from(asambleas).where(sql`substr(${asambleas.cerrada_at}, 1, 7) = ${mes}`).groupBy(asambleas.tenant_id).all();
  const grabacionesUso = await db.select({
    tenant_id: audit_log.tenant_id,
    grabaciones: sql`count(*)`
  }).from(audit_log).where(and(
    eq(audit_log.accion, "grabacion_iniciada"),
    sql`substr(${audit_log.created_at}, 1, 7) = ${mes}`
  )).groupBy(audit_log.tenant_id).all();
  const sesionesMap = new Map(sesionesUso.map((s) => [s.tenant_id, s]));
  const asambleasMap = new Map(asambleasUso.map((a) => [a.tenant_id, a.asambleas_realizadas]));
  const grabacionesMap = new Map(grabacionesUso.map((g) => [g.tenant_id, g.grabaciones]));
  const tenantList = await db.select({
    id: tenants.id,
    nombre: tenants.nombre,
    plan: tenants.plan
  }).from(tenants).all();
  const data = tenantList.map((t) => {
    const ses = sesionesMap.get(t.id);
    return {
      tenant_id: t.id,
      nombre: t.nombre,
      plan: t.plan,
      minutos_participante: ses?.minutos_participante || 0,
      sesiones_totales: ses?.sesiones_totales || 0,
      sesiones_en_curso: ses?.sesiones_en_curso || 0,
      asambleas_realizadas: asambleasMap.get(t.id) || 0,
      grabaciones: grabacionesMap.get(t.id) || 0
    };
  });
  return c.json({ mes, data });
});
superadminRoutes.get("/metricas-sesion/:asambleaId", async (c) => {
  const db = c.get("db");
  const asambleaId = c.req.param("asambleaId");
  const asamblea = await db.select({
    id: asambleas.id,
    nombre: asambleas.nombre,
    tenant_id: asambleas.tenant_id,
    estado: asambleas.estado,
    activada_at: asambleas.activada_at,
    cerrada_at: asambleas.cerrada_at,
    metricas_sesion: asambleas.metricas_sesion
  }).from(asambleas).where(eq(asambleas.id, asambleaId)).get();
  if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
  const metricas = asamblea.metricas_sesion ? JSON.parse(asamblea.metricas_sesion) : null;
  const tenantInfo = await db.select({ nombre: tenants.nombre }).from(tenants).where(eq(tenants.id, asamblea.tenant_id)).get();
  return c.json({
    asamblea: { id: asamblea.id, nombre: asamblea.nombre, estado: asamblea.estado, tenant: tenantInfo?.nombre },
    metricas
  });
});
superadminRoutes.get("/metricas-sesiones", async (c) => {
  const db = c.get("db");
  const mes = c.req.query("mes") || (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
  if (!/^\d{4}-\d{2}$/.test(mes)) return c.json({ error: "mes debe ser YYYY-MM" }, 400);
  const lista = await db.select({
    id: asambleas.id,
    nombre: asambleas.nombre,
    tenant_id: asambleas.tenant_id,
    cerrada_at: asambleas.cerrada_at,
    metricas_sesion: asambleas.metricas_sesion
  }).from(asambleas).where(sql`substr(${asambleas.cerrada_at}, 1, 7) = ${mes}`).orderBy(desc(asambleas.cerrada_at)).all();
  const tenantNames = new Map(
    (await db.select({ id: tenants.id, nombre: tenants.nombre }).from(tenants).all()).map((t) => [t.id, t.nombre])
  );
  const data = lista.map((a) => ({
    id: a.id,
    nombre: a.nombre,
    tenant: tenantNames.get(a.tenant_id) || a.tenant_id,
    cerrada_at: a.cerrada_at,
    metricas: a.metricas_sesion ? JSON.parse(a.metricas_sesion) : null
  }));
  const totales = data.reduce((acc, d) => {
    if (!d.metricas) return acc;
    acc.participant_minutes += d.metricas.participant_minutes || 0;
    acc.costo_total += d.metricas.costo_total_estimado_usd || 0;
    acc.egress_gb += d.metricas.egress_gb_estimado || 0;
    acc.sesiones++;
    return acc;
  }, { participant_minutes: 0, costo_total: 0, egress_gb: 0, sesiones: 0 });
  return c.json({ mes, totales, data });
});
superadminRoutes.get("/tenants", async (c) => {
  const db = c.get("db");
  const page = parseInt(c.req.query("page") || "1");
  const limit = parseInt(c.req.query("limit") || "10");
  const estado = c.req.query("estado") || "todos";
  const search = c.req.query("search") || "";
  const offset = (page - 1) * limit;
  const conditions = [];
  if (estado === "activo") conditions.push(eq(tenants.activo, 1));
  if (estado === "suspendido") conditions.push(eq(tenants.activo, 0));
  if (search) conditions.push(like(tenants.nombre, `%${search}%`));
  const whereClause = conditions.length > 0 ? and(...conditions) : void 0;
  const totalResult = await db.select({ count: sql`count(*)` }).from(tenants).where(whereClause).get();
  const total = totalResult?.count || 0;
  const tenantList = await db.select().from(tenants).where(whereClause).limit(limit).offset(offset).all();
  const enriched = await Promise.all(tenantList.map(async (t) => {
    const usersCount = await db.select({ count: sql`count(*)` }).from(usuarios).where(eq(usuarios.tenant_id, t.id)).get();
    const adminUser = await db.select({ correo: usuarios.correo, nombre: usuarios.nombre }).from(usuarios).where(and(
      eq(usuarios.tenant_id, t.id),
      or(eq(usuarios.rol, "staff"), eq(usuarios.rol, "admin"))
    )).orderBy(desc(usuarios.rol)).get();
    const activeAsambleas = await db.select({ count: sql`count(*)` }).from(asambleas).where(and(
      eq(asambleas.tenant_id, t.id),
      eq(asambleas.estado, "activa")
    )).get();
    const lastSession = await db.select({ conectado_at: sesiones_asamblea.conectado_at }).from(sesiones_asamblea).where(eq(sesiones_asamblea.tenant_id, t.id)).orderBy(desc(sesiones_asamblea.conectado_at)).limit(1).get();
    return {
      id: t.id,
      nombre: t.nombre,
      dominio: t.dominio,
      email_admin: t.email_admin,
      plan: t.plan,
      videollamada_modo: t.videollamada_modo,
      activo: t.activo,
      created_at: t.created_at,
      admin_principal: adminUser?.correo || t.email_admin,
      admin_nombre: adminUser?.nombre || t.nombre,
      total_usuarios: usersCount?.count || 0,
      asambleas_activas: activeAsambleas?.count || 0,
      ultima_actividad: lastSession?.conectado_at || t.created_at
    };
  }));
  return c.json({
    data: enriched,
    pagination: {
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit)
    }
  });
});
superadminRoutes.get("/tenants/:id", async (c) => {
  const db = c.get("db");
  const tenantId = c.req.param("id");
  const tenant = await db.select().from(tenants).where(eq(tenants.id, tenantId)).get();
  if (!tenant) {
    return c.json({ error: "Tenant no encontrado" }, 404);
  }
  const usersCount = await db.select({ count: sql`count(*)` }).from(usuarios).where(eq(usuarios.tenant_id, tenantId)).get();
  const adminUsers = await db.select({
    id: usuarios.id,
    nombre: usuarios.nombre,
    correo: usuarios.correo,
    rol: usuarios.rol,
    activo: usuarios.activo,
    created_at: usuarios.created_at
  }).from(usuarios).where(and(
    eq(usuarios.tenant_id, tenantId),
    or(eq(usuarios.rol, "staff"), eq(usuarios.rol, "admin"))
  )).all();
  const totalAsambleas = await db.select({ count: sql`count(*)` }).from(asambleas).where(eq(asambleas.tenant_id, tenantId)).get();
  const activeAsambleas = await db.select({ count: sql`count(*)` }).from(asambleas).where(and(
    eq(asambleas.tenant_id, tenantId),
    eq(asambleas.estado, "activa")
  )).get();
  const closedAsambleas = await db.select({ count: sql`count(*)` }).from(asambleas).where(and(
    eq(asambleas.tenant_id, tenantId),
    eq(asambleas.estado, "cerrada")
  )).get();
  const recentAsambleas = await db.select({
    id: asambleas.id,
    nombre: asambleas.nombre,
    estado: asambleas.estado,
    fecha_programada: asambleas.fecha_programada,
    activada_at: asambleas.activada_at,
    cerrada_at: asambleas.cerrada_at,
    created_at: asambleas.created_at
  }).from(asambleas).where(eq(asambleas.tenant_id, tenantId)).orderBy(desc(asambleas.created_at)).limit(5).all();
  const totalVotaciones = await db.select({ count: sql`count(*)` }).from(votaciones).where(eq(votaciones.tenant_id, tenantId)).get();
  const closedVotaciones = await db.select({ count: sql`count(*)` }).from(votaciones).where(and(
    eq(votaciones.tenant_id, tenantId),
    eq(votaciones.estado, "cerrada")
  )).get();
  const lastSession = await db.select({ conectado_at: sesiones_asamblea.conectado_at }).from(sesiones_asamblea).where(eq(sesiones_asamblea.tenant_id, tenantId)).orderBy(desc(sesiones_asamblea.conectado_at)).limit(1).get();
  return c.json({
    ...tenant,
    total_usuarios: usersCount?.count || 0,
    admin_users: adminUsers,
    total_asambleas: totalAsambleas?.count || 0,
    asambleas_activas: activeAsambleas?.count || 0,
    asambleas_cerradas: closedAsambleas?.count || 0,
    recent_asambleas: recentAsambleas,
    total_votaciones: totalVotaciones?.count || 0,
    votaciones_cerradas: closedVotaciones?.count || 0,
    ultima_actividad: lastSession?.conectado_at || tenant.created_at
  });
});
superadminRoutes.post("/tenants", async (c) => {
  const db = c.get("db");
  const body = await c.req.json();
  if (!body.nombre || !body.email_admin || !body.password) {
    return c.json({ error: "nombre, email_admin y password son requeridos" }, 400);
  }
  if (body.password.length < 6) {
    return c.json({ error: "La contrase\xF1a debe tener al menos 6 caracteres" }, 400);
  }
  const existing = await db.select().from(usuarios).where(eq(usuarios.correo, body.email_admin.toLowerCase().trim())).get();
  if (existing) {
    return c.json({ error: "Ya existe un usuario con ese email" }, 409);
  }
  const tenantId = generateId();
  const userId = generateId();
  const passwordHash = await hashPassword(body.password);
  await db.insert(tenants).values({
    id: tenantId,
    nombre: body.nombre,
    dominio: body.dominio || null,
    email_admin: body.email_admin.toLowerCase().trim(),
    plan: body.plan || "basic"
  }).run();
  await db.insert(usuarios).values({
    id: userId,
    tenant_id: tenantId,
    nombre: body.nombre,
    correo: body.email_admin.toLowerCase().trim(),
    password_hash: passwordHash,
    rol: "admin",
    primer_login: 1
  }).run();
  return c.json({
    tenant: { id: tenantId, nombre: body.nombre },
    admin: { id: userId, correo: body.email_admin },
    message: "Tenant creado exitosamente"
  }, 201);
});
superadminRoutes.patch("/tenants/:id", async (c) => {
  const db = c.get("db");
  const tenantId = c.req.param("id");
  const body = await c.req.json();
  const tenant = await db.select().from(tenants).where(eq(tenants.id, tenantId)).get();
  if (!tenant) {
    return c.json({ error: "Tenant no encontrado" }, 404);
  }
  const updates = {};
  if (body.nombre !== void 0) updates.nombre = body.nombre;
  if (body.dominio !== void 0) updates.dominio = body.dominio;
  if (body.plan !== void 0) updates.plan = body.plan;
  if (body.videollamada_modo !== void 0) {
    if (!["meeting", "webinar"].includes(body.videollamada_modo)) {
      return c.json({ error: 'videollamada_modo debe ser "meeting" o "webinar"' }, 400);
    }
    updates.videollamada_modo = body.videollamada_modo;
  }
  if (body.activo !== void 0) updates.activo = body.activo;
  if (Object.keys(updates).length === 0) {
    return c.json({ error: "No hay campos para actualizar" }, 400);
  }
  await db.update(tenants).set(updates).where(eq(tenants.id, tenantId)).run();
  return c.json({ message: "Tenant actualizado exitosamente" });
});
superadminRoutes.post("/tenants/:id/impersonate", async (c) => {
  const db = c.get("db");
  const user = c.get("user");
  const tenantId = c.req.param("id");
  if (user.rol !== "platform_admin") {
    return c.json({ error: "No autorizado para suplantar identidades" }, 403);
  }
  const tenant = await db.select().from(tenants).where(eq(tenants.id, tenantId)).get();
  if (!tenant) {
    return c.json({ error: "Tenant no encontrado" }, 404);
  }
  if (!tenant.activo) {
    return c.json({ error: "El tenant se encuentra suspendido" }, 403);
  }
  let targetAdmin = await db.select().from(usuarios).where(and(
    eq(usuarios.tenant_id, tenantId),
    or(eq(usuarios.rol, "admin"), eq(usuarios.rol, "staff"))
  )).orderBy(desc(usuarios.rol), usuarios.created_at).limit(1).get();
  if (!targetAdmin) {
    const virtualAdminId = `virt_${tenantId.slice(0, 10)}`;
    const existingVirtual = await db.select().from(usuarios).where(eq(usuarios.id, virtualAdminId)).get();
    if (!existingVirtual) {
      await db.insert(usuarios).values({
        id: virtualAdminId,
        tenant_id: tenantId,
        nombre: "Soporte Plataforma",
        correo: `soporte+${tenantId.slice(0, 5)}@vezzino.co`,
        password_hash: "virtual",
        rol: "admin",
        activo: 1,
        coeficiente: 0
      }).run();
    }
    targetAdmin = await db.select().from(usuarios).where(eq(usuarios.id, virtualAdminId)).get();
  }
  const sessionId = generateId();
  const expirySeconds = parseInt(c.env.JWT_EXPIRY_SECONDS) || 28800;
  const token = await signJwt(
    {
      sub: targetAdmin.id,
      tid: targetAdmin.tenant_id,
      rol: "admin",
      /* FORCED ROLE FOR SUPERADMIN IMPERSONATION */
      correo: targetAdmin.correo,
      nombre: targetAdmin.nombre || "Administrador",
      coeficiente: targetAdmin.coeficiente || 1,
      jti: sessionId,
      is_impersonated: true,
      original_user_id: user.id
    },
    c.env.JWT_SECRET,
    expirySeconds
  );
  const sessionKey = `${targetAdmin.tenant_id}:session:${sessionId}`;
  await c.env.SESSIONS.put(sessionKey, JSON.stringify({
    user_id: targetAdmin.id,
    tenant_id: targetAdmin.tenant_id,
    rol: "admin",
    /* FORCED ROLE FOR SUPERADMIN IMPERSONATION */
    is_impersonated: true,
    original_user_id: user.id,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  }), { expirationTtl: expirySeconds });
  return c.json({ token, message: "Sesi\xF3n iniciada como administrador del tenant" });
});
superadminRoutes.post("/importacion/preview", async (c) => {
  try {
    const formData = await c.req.formData();
    const fileData = formData.get("archivo");
    if (!fileData || typeof fileData === "string") {
      return c.json({ error: "Archivo no proporcionado o inv\xE1lido" }, 400);
    }
    const text2 = await fileData.text();
    const d = text2.includes(";") ? ";" : ",";
    const records = parse(text2, {
      columns: true,
      skip_empty_lines: true,
      delimiter: d,
      trim: true
    });
    const errores = [];
    const tenantsUnicos = /* @__PURE__ */ new Set();
    const preview = [];
    records.forEach((row, i) => {
      const fila = i + 2;
      const nm = row.nombre || row.tenant || "";
      const em = row.email_admin || row.correo || row.admin_email || "";
      const dm = row.dominio || "";
      if (!nm) errores.push({ fila, campo: "nombre", valor: "", error: "El nombre del tenant es obligatorio" });
      if (!em) errores.push({ fila, campo: "email_admin", valor: "", error: "El email del administrador es obligatorio" });
      if (nm) tenantsUnicos.add(nm);
      if (preview.length < 10 && nm) {
        preview.push({
          nombre: nm,
          dominio: dm,
          email_admin: em,
          plan: row.plan || "basic"
        });
      }
    });
    return c.json({
      filas_validas: records.length,
      errores_validacion: errores.length,
      tenants_unicos: tenantsUnicos.size,
      nuevos_dominios: 0,
      preview,
      errores: errores.slice(0, 50),
      archivo: fileData.name,
      delimitador_detectado: d
    });
  } catch (e) {
    return c.json({ error: "Error procesando archivo: " + e.message }, 500);
  }
});
superadminRoutes.post("/importacion/ejecutar", async (c) => {
  try {
    const db = c.get("db");
    const formData = await c.req.formData();
    const fileData = formData.get("archivo");
    const updateIfExists = formData.get("actualizar_si_existe") === "true";
    if (!fileData || typeof fileData === "string") {
      return c.json({ error: "Archivo no proporcionado o inv\xE1lido" }, 400);
    }
    const text2 = await fileData.text();
    const records = parse(text2, {
      columns: true,
      skip_empty_lines: true,
      delimiter: text2.includes(";") ? ";" : ",",
      trim: true
    });
    let insertados = 0;
    let actualizados = 0;
    let errores = 0;
    for (const row of records) {
      const nm = row.nombre || row.tenant || "";
      const em = row.email_admin || row.correo || row.admin_email || "";
      let pw = row.password || row.clave || "";
      const dm = row.dominio || null;
      const pn = row.plan || "basic";
      if (!nm || !em) {
        errores++;
        continue;
      }
      if (!pw) {
        pw = Math.random().toString(36).slice(-8);
      }
      const existingT = await db.select().from(tenants).where(eq(tenants.nombre, nm)).get();
      if (existingT) {
        if (updateIfExists) {
          await db.update(tenants).set({ plan: pn, dominio: dm }).where(eq(tenants.id, existingT.id)).run();
          actualizados++;
        }
      } else {
        const tenantId = generateId();
        const userId = generateId();
        const pHash = await hashPassword(pw);
        await db.insert(tenants).values({
          id: tenantId,
          nombre: nm,
          dominio: dm,
          email_admin: em,
          plan: pn
        }).run();
        await db.insert(usuarios).values({
          id: userId,
          tenant_id: tenantId,
          nombre: nm,
          correo: em,
          password_hash: pHash,
          rol: "admin",
          primer_login: 1
        }).run();
        insertados++;
      }
    }
    return c.json({
      insertados,
      actualizados,
      errores_validacion: errores,
      message: "Importaci\xF3n finalizada"
    });
  } catch (e) {
    return c.json({ error: "Error ejecutando importaci\xF3n: " + e.message }, 500);
  }
});
superadminRoutes.get("/configuracion", async (c) => {
  const db = c.get("db");
  const configs = await db.select().from(plataforma_config).all();
  const configMap = configs.reduce((acc, curr) => {
    acc[curr.llave] = curr.valor;
    return acc;
  }, {});
  return c.json(configMap);
});
superadminRoutes.patch("/configuracion", async (c) => {
  const db = c.get("db");
  const body = await c.req.json();
  for (const [key, value] of Object.entries(body)) {
    const existing = await db.select().from(plataforma_config).where(eq(plataforma_config.llave, key)).get();
    if (existing) {
      await db.update(plataforma_config).set({ valor: value, updated_at: sql`(datetime('now'))` }).where(eq(plataforma_config.llave, key)).run();
    } else {
      await db.insert(plataforma_config).values({ llave: key, valor: value }).run();
    }
  }
  return c.json({ message: "Configuraci\xF3n actualizada exitosamente" });
});
superadminRoutes.post("/configuracion/test-email", async (c) => {
  const body = await c.req.json();
  if (!body.email) {
    return c.json({ error: "El correo destino es obligatorio" }, 400);
  }
  const config2 = body.configuracion || {};
  const proveedor = config2.proveedor_correo || "resend";
  try {
    if (proveedor === "resend") {
      const apiKey = config2.resend_api_key;
      if (!apiKey) return c.json({ error: "Falta Resend API Key en la configuraci\xF3n" }, 400);
      const fromEmail = config2.correo_remitente || "onboarding@resend.dev";
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: `Vezzino <${fromEmail}>`,
          to: [body.email],
          subject: "Correo de Prueba - SuperAdmin Vezzino",
          html: `<h2>Prueba Exitosa</h2><p>El proveedor Resend est\xE1 configurado correctamente en Vezzino.</p><p>Remitente configurado: ${fromEmail}</p>`
        })
      });
      if (!response.ok) {
        const err = await response.text();
        return c.json({ error: "Error enviando correo con Resend: " + err }, 400);
      }
      return c.json({ message: "Correo de prueba enviado correctamente v\xEDa Resend" });
    } else if (proveedor === "cloudflare") {
      if (!c.env.EMAIL) {
        return c.json({ error: "El binding EMAIL no est\xE1 disponible. Verifique que [[send_email]] est\xE9 configurado en wrangler.toml y el dominio habilitado." }, 400);
      }
      const fromEmail = config2.correo_remitente || "noreply@vezzino.co";
      try {
        const result = await c.env.EMAIL.send({
          to: body.email,
          from: { email: fromEmail, name: "Vezzino" },
          subject: "Correo de Prueba - SuperAdmin Vezzino",
          html: `<h2>Prueba Exitosa</h2><p>El proveedor Cloudflare Email Service est\xE1 configurado correctamente en Vezzino.</p><p>Remitente configurado: ${fromEmail}</p>`,
          text: `Prueba Exitosa
Cloudflare Email Service configurado correctamente.
Remitente: ${fromEmail}`
        });
        return c.json({ message: `Correo de prueba enviado correctamente v\xEDa Cloudflare Email Service (id: ${result.messageId})` });
      } catch (emailErr) {
        const code = emailErr?.code || "UNKNOWN";
        const msg = emailErr?.message || String(emailErr);
        return c.json({ error: `Error Cloudflare Email [${code}]: ${msg}` }, 400);
      }
    } else if (proveedor === "smtp") {
      return c.json({ error: "La prueba SMTP nativa no est\xE1 soportada desde este panel a\xFAn, defina Resend." }, 400);
    } else {
      return c.json({ error: "Proveedor de correo no soportado: " + proveedor }, 400);
    }
  } catch (e) {
    return c.json({ error: "Excepci\xF3n ejecutando prueba: " + e.message }, 500);
  }
});
superadminRoutes.delete("/tenants/:id", async (c) => {
  const db = c.get("db");
  const tenantId = c.req.param("id");
  const tenant = await db.select().from(tenants).where(eq(tenants.id, tenantId)).get();
  if (!tenant) {
    return c.json({ error: "Tenant no encontrado" }, 404);
  }
  const platformAdmin = await db.select().from(usuarios).where(and(eq(usuarios.tenant_id, tenantId), eq(usuarios.rol, "platform_admin"))).get();
  if (platformAdmin) {
    return c.json({ error: "No se puede eliminar un tenant que contiene un administrador de plataforma. Por favor, reasigne al administrador antes de eliminar." }, 403);
  }
  try {
    await db.delete(respuestas).where(eq(respuestas.tenant_id, tenantId)).run();
    await db.delete(opciones).where(eq(opciones.tenant_id, tenantId)).run();
    await db.delete(preguntas).where(eq(preguntas.tenant_id, tenantId)).run();
    await db.delete(votaciones).where(eq(votaciones.tenant_id, tenantId)).run();
    await db.delete(invitaciones).where(eq(invitaciones.tenant_id, tenantId)).run();
    await db.delete(poderes).where(eq(poderes.tenant_id, tenantId)).run();
    await db.delete(sesiones_asamblea).where(eq(sesiones_asamblea.tenant_id, tenantId)).run();
    await db.delete(sorteos).where(eq(sorteos.tenant_id, tenantId)).run();
    await db.delete(exportaciones).where(eq(exportaciones.tenant_id, tenantId)).run();
    await db.delete(asambleas).where(eq(asambleas.tenant_id, tenantId)).run();
    await db.delete(inmuebles).where(eq(inmuebles.tenant_id, tenantId)).run();
    await db.delete(importaciones).where(eq(importaciones.tenant_id, tenantId)).run();
    await db.delete(audit_log).where(eq(audit_log.tenant_id, tenantId)).run();
    await db.delete(plantillas_email).where(eq(plantillas_email.tenant_id, tenantId)).run();
    await db.delete(usuarios).where(eq(usuarios.tenant_id, tenantId)).run();
    await db.delete(tenants).where(eq(tenants.id, tenantId)).run();
    return c.json({ message: "Tenant y todos sus datos asociados eliminados exitosamente" });
  } catch (e) {
    console.error("Error deleting tenant:", e);
    return c.json({ error: "Error eliminando tenant: " + e.message }, 500);
  }
});
var superadmin_default = superadminRoutes;

// src/durable-objects/assembly-room.ts
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_performance2();
import { DurableObject } from "cloudflare:workers";
var STAFF_ROLES = ["staff", "admin", "moderador", "auditor", "platform_admin"];
var MAX_CONNECTIONS = 2e3;
var API_PRESENCE_TTL_MS = QUORUM_PRESENCE_MS;
var ALARM_INTERVAL_MS = 3e5;
var QUORUM_DEBOUNCE_MS = 1e3;
var CHAT_HISTORY_LIMIT = 200;
var CHAT_HISTORY_SEND = 50;
var ROSTER_PAGE_SIZE = 100;
var CHAT_BATCH_WINDOW_MS = 150;
var CHAT_BATCH_MAX = 50;
var CHAT_BUFFER_CAP = 200;
var VOTE_BATCH_WINDOW_MS = 200;
var RATE_LIMITS = {
  chat: { intervalMs: 2e3, burst: 5 },
  question: { intervalMs: 3e4, burst: 1 },
  upvote: { intervalMs: 2e3, burst: 5 },
  // Límite agregado POR SALA: ~10 msg/s sostenidos, ráfaga de 20. Cierra el techo
  // teórico de 300 msg/s (600 usuarios al límite individual) que saturaría el fan-out.
  room_chat: { intervalMs: 100, burst: 20 }
};
var AssemblyDurableObject = class extends DurableObject {
  static {
    __name(this, "AssemblyDurableObject");
  }
  state = {
    asamblea_id: "",
    tenant_id: "",
    meeting_id: null,
    initialized: false
  };
  censo = null;
  apiParticipants = /* @__PURE__ */ new Map();
  loaded = false;
  // In-memory only (reconstruible, no necesita persistir)
  quorumTimer = null;
  questionListTimer = null;
  rateBuckets = /* @__PURE__ */ new Map();
  messagesSinceAlarm = 0;
  // Persistencia diferida de apiParticipants (Fase 3.1)
  apiParticipantsDirty = false;
  apiParticipantsTimer = null;
  // Coalescencia de broadcasts de chat (ventana 150 ms)
  chatBatchBuffer = [];
  chatBatchTimer = null;
  // Instrumentación de fan-out (reportada vía alarm → ROOM_METRICS y /status)
  broadcastCount = 0;
  broadcastMsMax = 0;
  // Coalescencia de la proyección del quórum (el último estado gana; ventana de 120 ms)
  lastQuorumInteract = null;
  quorumInteractTimer = null;
  // Acumuladores de votación en vivo (Fase 1.2) — in-memory, hidratados desde D1
  voteAccumulators = /* @__PURE__ */ new Map();
  voteFlushTimer = null;
  // Hidrataciones pendientes por pregunta (el flush espera antes de emitir)
  voteHydration = /* @__PURE__ */ new Map();
  // Cachés de estado inicial (Fase 3.2): reutilizados en ráfagas de joins
  quorumCache = null;
  chatHistoryCache = null;
  // Refresh de censo: cada 4 alarms (~2 min) si la sala está viva
  alarmTicks = 0;
  lastCensoRefresh = 0;
  // time-based (P1): el censo se refresca ~cada 2 min
  // Acumuladores de métricas de la sesión (persistidos como snapshot al cerrar)
  peakConnections = 0;
  totalChatMessages = 0;
  totalVotaciones = 0;
  sessionStartedAt = null;
  constructor(ctx, env2) {
    super(ctx, env2);
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair(
      JSON.stringify({ type: "ping" }),
      JSON.stringify({ type: "pong" })
    ));
    this.ctx.blockConcurrencyWhile(async () => {
      await this.loadState();
      this.initSql();
    });
  }
  async loadState() {
    if (this.loaded) return;
    const [state, censo, apiParts] = await Promise.all([
      this.ctx.storage.get("state"),
      this.ctx.storage.get("censo"),
      this.ctx.storage.get("apiParticipants")
    ]);
    if (state) this.state = state;
    if (censo) this.censo = censo;
    if (apiParts) this.apiParticipants = new Map(Object.entries(apiParts));
    this.loaded = true;
  }
  initSql() {
    this.ctx.storage.sql.exec(`
            CREATE TABLE IF NOT EXISTS preguntas_sala (
                id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                nombre TEXT NOT NULL,
                texto TEXT NOT NULL,
                estado TEXT NOT NULL DEFAULT 'pendiente',
                prioridad INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS chat_sala (
                id TEXT PRIMARY KEY,
                canal TEXT NOT NULL,
                user_id TEXT NOT NULL,
                nombre TEXT NOT NULL,
                texto TEXT NOT NULL,
                to_user_id TEXT,
                estado TEXT NOT NULL DEFAULT 'aprobado',
                created_at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_chat_sala_canal_fecha ON chat_sala(canal, created_at);
            CREATE TABLE IF NOT EXISTS pending_disconnects (
                user_id TEXT PRIMARY KEY,
                at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS pregunta_upvotes (
                pregunta_id TEXT NOT NULL,
                user_id TEXT NOT NULL,
                PRIMARY KEY (pregunta_id, user_id)
            );
        `);
  }
  async persistApiParticipants() {
    await this.ctx.storage.put("apiParticipants", Object.fromEntries(this.apiParticipants));
  }
  /**
   * Persistencia diferida de apiParticipants (Fase 3.1): en ráfagas de joins/leaves
   * (600 usuarios) se persiste el mapa completo UNA vez por ventana de 1 s en vez de
   * en cada evento (evita O(n²) de storage). El latido NO persiste (solo memoria);
   * la fuente de verdad de presencia a largo plazo es el flush de sesiones del alarm.
   */
  markApiParticipantsDirty() {
    this.apiParticipantsDirty = true;
    if (this.apiParticipantsTimer) return;
    this.apiParticipantsTimer = setTimeout(() => {
      this.apiParticipantsTimer = null;
      if (!this.apiParticipantsDirty) return;
      this.apiParticipantsDirty = false;
      this.ctx.waitUntil(this.persistApiParticipants());
    }, 1e3);
  }
  // ── HTTP entrypoints (llamadas internas del worker) ─────────
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/init" && request.method === "POST") {
      const body = await request.json();
      this.state = {
        asamblea_id: body.asamblea_id ?? this.state.asamblea_id,
        tenant_id: body.tenant_id ?? this.state.tenant_id,
        meeting_id: body.meeting_id ?? this.state.meeting_id,
        initialized: true
      };
      await this.ctx.storage.put("state", this.state);
      if (body.censo) {
        this.censo = body.censo;
        await this.ctx.storage.put("censo", this.censo);
        this.scheduleQuorumBroadcast();
      }
      await this.ensureAlarm();
      return Response.json({ status: "initialized" });
    }
    if (url.pathname === "/poder-updated" && request.method === "POST") {
      const body = await request.json();
      if (this.censo) {
        if (body.revocado) {
          delete this.censo.poderes[body.representado_id];
        } else {
          this.censo.poderes[body.representado_id] = {
            representante_id: body.representante_id,
            coeficiente: body.coeficiente || 0
          };
        }
        await this.ctx.storage.put("censo", this.censo);
        this.scheduleQuorumBroadcast();
      }
      return Response.json({ status: "ok" });
    }
    if (url.pathname === "/ws") {
      const upgradeHeader = request.headers.get("Upgrade");
      if (upgradeHeader !== "websocket") {
        return new Response("Expected WebSocket upgrade", { status: 426 });
      }
      const userId = url.searchParams.get("userId") || "";
      const nombre = url.searchParams.get("nombre") || "";
      const coeficiente = parseFloat(url.searchParams.get("coeficiente") || "1");
      const rol = url.searchParams.get("rol") || "asistente";
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      if (this.ctx.getWebSockets().length >= MAX_CONNECTIONS) {
        server.accept();
        server.close(4001, "sala llena");
        return new Response(null, { status: 101, webSocket: client });
      }
      for (const old of this.ctx.getWebSockets(userId)) {
        try {
          old.close(4e3, "replaced");
        } catch {
        }
      }
      this.ctx.acceptWebSocket(server, [userId, `rol:${rol}`]);
      const attachment = {
        userId,
        nombre,
        coeficiente,
        rol,
        connectedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      server.serializeAttachment(attachment);
      this.ctx.storage.sql.exec("DELETE FROM pending_disconnects WHERE user_id = ?", userId);
      this.scheduleQuorumBroadcast();
      this.ctx.waitUntil(this.ensureAlarm());
      this.ctx.waitUntil(this.sendInitialState(server, attachment));
      return new Response(null, { status: 101, webSocket: client });
    }
    if (url.pathname === "/status") {
      const quorum = this.computeQuorum();
      const includeRoster = url.searchParams.get("roster") === "1";
      return Response.json({
        state: this.state,
        initialized: this.state.initialized && !!this.censo,
        connections: this.ctx.getWebSockets().length,
        apiParticipants: this.apiParticipants.size,
        quorum,
        metrics: {
          messages_since_alarm: this.messagesSinceAlarm,
          broadcast_count: this.broadcastCount,
          broadcast_ms_max: this.broadcastMsMax,
          chat_buffer_size: this.chatBatchBuffer.length
        },
        users: includeRoster ? this.buildRoster() : []
      });
    }
    if (url.pathname === "/session-metrics") {
      const connections = this.ctx.getWebSockets().length;
      if (connections > this.peakConnections) this.peakConnections = connections;
      const preguntasCount = Number(
        this.ctx.storage.sql.exec("SELECT COUNT(*) as n FROM preguntas_sala").one()?.n || 0
      );
      return Response.json({
        peak_connections: this.peakConnections,
        total_chat_messages: this.totalChatMessages,
        total_votaciones: this.totalVotaciones,
        total_preguntas: preguntasCount,
        session_started_at: this.sessionStartedAt,
        broadcast_count: this.broadcastCount,
        broadcast_ms_max: this.broadcastMsMax,
        connections_now: connections
      });
    }
    if (url.pathname === "/broadcast-vote" && request.method === "POST") {
      const body = await request.json();
      const visibility = body.visibility || "publico";
      if (body.voto) {
        await this.acumularVoto(body.voto, visibility);
      } else {
        const message = { type: "vote_update", data: body.resultados };
        if (visibility === "publico") {
          this.broadcastAll(message);
        } else {
          this.broadcastToRoles(["staff", "admin", "auditor", "platform_admin"], message);
        }
      }
      return Response.json({ status: "broadcasted" });
    }
    if (url.pathname === "/broadcast-votacion" && request.method === "POST") {
      const body = await request.json();
      if (body.type === "votacion_activada") this.totalVotaciones++;
      if (body.type === "votacion_cerrada" || body.type === "votacion_desactivada") {
        const pids = body.data?.pregunta_ids || [];
        if (pids.length > 0) {
          for (const pid2 of pids) this.voteAccumulators.delete(pid2);
        } else {
          this.voteAccumulators.clear();
        }
      }
      this.broadcastAll({ type: body.type, data: body.data });
      return Response.json({ status: "broadcasted" });
    }
    if (url.pathname === "/broadcast-cierre" && request.method === "POST") {
      this.broadcastAll({
        type: "asamblea_cerrada",
        data: { asamblea_id: this.state.asamblea_id }
      });
      this.ctx.waitUntil(this.persistAuditToD1());
      return Response.json({ status: "broadcasted" });
    }
    if (url.pathname === "/participant-joined" && request.method === "POST") {
      const body = await request.json();
      if (body.userId) {
        const now = (/* @__PURE__ */ new Date()).toISOString();
        this.apiParticipants.set(body.userId, {
          userId: body.userId,
          nombre: body.nombre || "Participante",
          coeficiente: body.coeficiente || 0,
          rol: body.rol || "asistente",
          joinedAt: now,
          lastSeen: now
        });
        this.markApiParticipantsDirty();
        this.scheduleQuorumBroadcast();
      }
      return Response.json({ status: "ok" });
    }
    if (url.pathname === "/latido" && request.method === "POST") {
      const body = await request.json();
      const p = body.userId ? this.apiParticipants.get(body.userId) : void 0;
      if (p) {
        p.lastSeen = (/* @__PURE__ */ new Date()).toISOString();
      }
      return Response.json({ status: "ok" });
    }
    if (url.pathname === "/participant-left" && request.method === "POST") {
      const body = await request.json();
      const userId = body.userId || body.participantId;
      if (userId && this.apiParticipants.delete(userId)) {
        this.markApiParticipantsDirty();
      }
      this.scheduleQuorumBroadcast();
      return Response.json({ status: "ok" });
    }
    return new Response("Not found", { status: 404 });
  }
  // ── WebSocket handlers (Hibernation API) ─────────────────────
  async webSocketMessage(ws, message) {
    let data;
    try {
      data = JSON.parse(message);
    } catch {
      ws.send(JSON.stringify({ type: "error", message: "Invalid message format" }));
      return;
    }
    const att = ws.deserializeAttachment();
    if (!att) return;
    this.messagesSinceAlarm++;
    try {
      switch (data.type) {
        case "request_quorum":
          ws.send(JSON.stringify({ type: "quorum_update", data: this.computeQuorum() }));
          break;
        case "request_roster":
          this.handleRequestRoster(ws, att, data);
          break;
        case "question_submit":
          this.handleQuestionSubmit(ws, att, data);
          break;
        case "question_moderate":
          this.handleQuestionModerate(ws, att, data);
          break;
        case "question_upvote":
          this.handleQuestionUpvote(ws, att, data);
          break;
        case "request_questions":
          this.sendQuestionList(ws, att);
          break;
        case "chat_send":
          this.handleChatSend(ws, att, data);
          break;
        case "quorum_interact": {
          if (!STAFF_ROLES.includes(att.rol)) break;
          this.lastQuorumInteract = { data: data.data };
          if (this.quorumInteractTimer) break;
          this.quorumInteractTimer = setTimeout(() => {
            this.quorumInteractTimer = null;
            if (!this.lastQuorumInteract) return;
            const msg = { type: "quorum_interact", data: this.lastQuorumInteract.data };
            this.lastQuorumInteract = null;
            this.broadcastAll(msg);
          }, 120);
          break;
        }
        default:
          ws.send(JSON.stringify({ type: "ack", received: data.type }));
      }
    } catch (err) {
      console.error("[DO] webSocketMessage error:", err);
      try {
        ws.send(JSON.stringify({ type: "error", message: "Error interno" }));
      } catch {
      }
    }
  }
  async webSocketClose(ws, _code, _reason, _wasClean) {
    this.onSocketGone(ws);
  }
  async webSocketError(ws, _error) {
    this.onSocketGone(ws);
    try {
      ws.close(1011, "Internal error");
    } catch {
    }
  }
  onSocketGone(ws) {
    const att = ws.deserializeAttachment();
    if (att) {
      const remaining = this.ctx.getWebSockets(att.userId).filter((s) => s !== ws);
      if (remaining.length === 0) {
        this.ctx.storage.sql.exec(
          "INSERT OR REPLACE INTO pending_disconnects (user_id, at) VALUES (?, ?)",
          att.userId,
          (/* @__PURE__ */ new Date()).toISOString()
        );
      }
    }
    this.scheduleQuorumBroadcast();
  }
  // ── Quorum (Fase 2.3: autoritativo, incremental con debounce) ─
  /**
   * Presencia = union(sockets WS vivos, participantes API con lastSeen < 5 min),
   * deduplicada por userId. Recalculado O(n) desde getWebSockets() — inherentemente
   * reconciliado tras hibernación (los sockets son la fuente de verdad).
   */
  computeQuorum() {
    const present = /* @__PURE__ */ new Map();
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (att) present.set(att.userId, { coeficiente: att.coeficiente || 0, rol: att.rol });
    }
    const cutoff = Date.now() - API_PRESENCE_TTL_MS;
    for (const p of this.apiParticipants.values()) {
      if (new Date(p.lastSeen).getTime() < cutoff) continue;
      if (!present.has(p.userId)) {
        present.set(p.userId, { coeficiente: p.coeficiente || 0, rol: p.rol });
      }
    }
    let presentCoef = 0;
    let connectedCount = 0;
    for (const info of present.values()) {
      if (info.rol !== "asistente") continue;
      presentCoef += info.coeficiente;
      connectedCount++;
    }
    if (this.censo) {
      for (const [repId, poder] of Object.entries(this.censo.poderes)) {
        if (!present.has(repId) && present.has(poder.representante_id)) {
          presentCoef += poder.coeficiente;
          connectedCount++;
        }
      }
    }
    const totalCoef = this.censo?.total_coeficientes ?? 0;
    const totalUsuarios = this.censo?.total_asistentes ?? 0;
    const quorumMinimo = this.censo?.quorum_minimo ?? 0;
    const pctCoef = totalCoef > 0 ? presentCoef / totalCoef * 100 : 0;
    return {
      total_usuarios: totalUsuarios,
      conectados: connectedCount,
      pct_usuarios: totalUsuarios > 0 ? connectedCount / totalUsuarios * 100 : 0,
      total_coeficientes: totalCoef,
      coeficientes_presentes: presentCoef,
      pct_coeficientes: pctCoef,
      quorum_minimo: quorumMinimo,
      quorum_alcanzado: totalCoef > 0 ? pctCoef >= quorumMinimo : false
    };
  }
  // Debounce 1s (Fase 1.5): ráfagas de joins/leaves → 1 solo broadcast agregado
  scheduleQuorumBroadcast() {
    if (this.quorumTimer) return;
    this.quorumTimer = setTimeout(() => {
      this.quorumTimer = null;
      this.broadcastAll({ type: "quorum_update", data: this.computeQuorum() });
    }, QUORUM_DEBOUNCE_MS);
  }
  // ── Roster bajo demanda (Fase 1.5, solo staff, paginado) ─────
  buildRoster() {
    const roster = /* @__PURE__ */ new Map();
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (att) {
        roster.set(att.userId, {
          userId: att.userId,
          nombre: att.nombre,
          coeficiente: att.coeficiente,
          rol: att.rol,
          type: "websocket"
        });
      }
    }
    const cutoff = Date.now() - API_PRESENCE_TTL_MS;
    for (const p of this.apiParticipants.values()) {
      if (new Date(p.lastSeen).getTime() < cutoff) continue;
      if (!roster.has(p.userId)) {
        roster.set(p.userId, {
          userId: p.userId,
          nombre: p.nombre,
          coeficiente: p.coeficiente,
          rol: p.rol,
          type: "api"
        });
      }
    }
    return Array.from(roster.values());
  }
  handleRequestRoster(ws, att, data) {
    if (!STAFF_ROLES.includes(att.rol)) {
      ws.send(JSON.stringify({ type: "error", message: "No autorizado" }));
      return;
    }
    const page = Math.max(1, parseInt(data.page, 10) || 1);
    const roster = this.buildRoster();
    const start = (page - 1) * ROSTER_PAGE_SIZE;
    ws.send(JSON.stringify({
      type: "roster",
      data: {
        page,
        page_size: ROSTER_PAGE_SIZE,
        total: roster.length,
        users: roster.slice(start, start + ROSTER_PAGE_SIZE)
      }
    }));
  }
  // ── Rate limiting: token bucket por usuario (Fase 4.2) ───────
  checkRate(userId, kind) {
    const cfg = RATE_LIMITS[kind];
    const key = `${kind}:${userId}`;
    const now = Date.now();
    let bucket = this.rateBuckets.get(key);
    if (!bucket) {
      bucket = { tokens: cfg.burst, last: now };
      this.rateBuckets.set(key, bucket);
    }
    const refill = (now - bucket.last) / cfg.intervalMs;
    bucket.tokens = Math.min(cfg.burst, bucket.tokens + refill);
    bucket.last = now;
    if (bucket.tokens < 1) {
      return Math.ceil((1 - bucket.tokens) * cfg.intervalMs / 1e3);
    }
    bucket.tokens -= 1;
    return 0;
  }
  // ── Votación en vivo: acumulador absoluto con fan-out coalescido (Fase 1.2) ──
  /**
   * Acumula un voto (delta) por pregunta y programa el flush en ventana de 200 ms.
   * La primera vez hidrata la base desde D1 (2 agregados indexados). El voto que
   * DISPARA la hidratación ya está persistido en D1 (commit previo al fetch) y
   * queda en la base → NO entra a los deltas (evita el doble conteo). Los votos
   * siguientes se bufferizan hasta que la hidratación resuelva.
   */
  async acumularVoto(voto, visibility) {
    const pid2 = voto.pregunta_id;
    if (!pid2) return;
    let acc = this.voteAccumulators.get(pid2);
    if (!acc) {
      acc = {
        votantesBase: 0,
        votantesDelta: /* @__PURE__ */ new Set(),
        opcionesBase: /* @__PURE__ */ new Map(),
        opcionesDelta: /* @__PURE__ */ new Map(),
        visibilidad: visibility,
        lastActivity: Date.now()
      };
      this.voteAccumulators.set(pid2, acc);
      const hyd = this.hidratarAcumulador(pid2, acc).catch((err) => {
        console.error("[DO] Error hidratando acumulador de votos:", err);
      });
      this.voteHydration.set(pid2, hyd);
      this.ctx.waitUntil(hyd);
    } else {
      acc.visibilidad = visibility;
      const hyd = this.voteHydration.get(pid2);
      if (hyd) {
        this.ctx.waitUntil(hyd.then(() => this.aplicarDeltaVoto(acc, voto)));
      } else {
        this.aplicarDeltaVoto(acc, voto);
      }
    }
    this.scheduleVoteFlush();
  }
  aplicarDeltaVoto(acc, voto) {
    acc.lastActivity = Date.now();
    if (voto.usuario_id) acc.votantesDelta.add(voto.usuario_id);
    for (const oid of voto.opcion_ids || []) {
      const d = acc.opcionesDelta.get(oid) || { conteo: 0, sumaCoef: 0 };
      d.conteo += 1;
      d.sumaCoef += voto.coeficiente_aplicado || 0;
      acc.opcionesDelta.set(oid, d);
    }
  }
  /** Hidrata la base del acumulador desde D1 (agregados, 2 queries indexadas). */
  async hidratarAcumulador(pid2, acc) {
    const db = this.env.DB;
    if (!db || !this.state.tenant_id) return;
    const rows = await db.prepare(
      "SELECT opcion_id, COUNT(*) AS conteo, SUM(coeficiente_aplicado) AS suma FROM respuestas WHERE pregunta_id = ? AND tenant_id = ? GROUP BY opcion_id"
    ).bind(pid2, this.state.tenant_id).all();
    const votantes = await db.prepare(
      "SELECT COUNT(DISTINCT usuario_id) AS n FROM respuestas WHERE pregunta_id = ? AND tenant_id = ?"
    ).bind(pid2, this.state.tenant_id).all();
    acc.votantesBase = Number(votantes.results?.[0]?.n || 0);
    acc.opcionesBase = /* @__PURE__ */ new Map();
    for (const r of rows.results || []) {
      acc.opcionesBase.set(r.opcion_id, {
        conteo: Number(r.conteo || 0),
        sumaCoef: Number(r.suma || 0)
      });
    }
  }
  /** Debounce del flush: todos los votos de la ventana salen en UN broadcast. */
  scheduleVoteFlush() {
    if (this.voteFlushTimer) return;
    this.voteFlushTimer = setTimeout(() => {
      this.voteFlushTimer = null;
      this.flushVotes();
    }, VOTE_BATCH_WINDOW_MS);
  }
  /** Emite los totales absolutos por pregunta (shape idéntico a getResultados). */
  async flushVotes() {
    if (this.voteAccumulators.size === 0) return;
    for (const [pid2, acc] of this.voteAccumulators) {
      if (acc.votantesDelta.size === 0 && acc.opcionesDelta.size === 0 && Date.now() - acc.lastActivity > 5e3) continue;
      const hyd = this.voteHydration.get(pid2);
      if (hyd) {
        try {
          await hyd;
        } catch {
        }
        this.voteHydration.delete(pid2);
      }
      const total_votantes = acc.votantesBase + acc.votantesDelta.size;
      const opciones2 = [];
      const allOids = /* @__PURE__ */ new Set([...acc.opcionesBase.keys(), ...acc.opcionesDelta.keys()]);
      let total_respuestas = 0;
      for (const oid of allOids) {
        const b = acc.opcionesBase.get(oid) || { conteo: 0, sumaCoef: 0 };
        const d = acc.opcionesDelta.get(oid) || { conteo: 0, sumaCoef: 0 };
        const conteo = b.conteo + d.conteo;
        total_respuestas += conteo;
        opciones2.push({
          opcion_id: oid,
          conteo,
          suma_coeficientes: parseFloat((b.sumaCoef + d.sumaCoef).toFixed(6))
        });
      }
      const message = {
        type: "vote_update",
        data: {
          pregunta_id: pid2,
          total_votantes,
          total_respuestas,
          opciones: opciones2,
          t_envio: Date.now()
          // aditivo: permite medir latencia de fan-out
        }
      };
      if (acc.visibilidad === "publico") {
        this.broadcastAll(message);
      } else {
        this.broadcastToRoles(["staff", "admin", "auditor", "platform_admin"], message);
      }
    }
  }
  // ── Cola de preguntas con moderación (Fase 4.1) ──────────────
  handleQuestionSubmit(ws, att, data) {
    const texto = String(data.texto || "").trim();
    if (!texto || texto.length > 500) {
      ws.send(JSON.stringify({ type: "error", message: "Pregunta inv\xE1lida (m\xE1x. 500 caracteres)" }));
      return;
    }
    const retryIn = this.checkRate(att.userId, "question");
    if (retryIn > 0) {
      ws.send(JSON.stringify({ type: "rate_limited", retry_in: retryIn }));
      return;
    }
    const normalizedText = texto.toLowerCase().replace(/\s+/g, " ");
    const existing = this.ctx.storage.sql.exec(
      "SELECT COUNT(*) as cnt FROM preguntas_sala WHERE user_id = ? AND estado IN ('pendiente', 'aprobada') AND LOWER(REPLACE(REPLACE(REPLACE(texto, '\n', ' '), '\r', ' '), '  ', ' ')) = ?",
      att.userId,
      normalizedText
    ).toArray();
    if (existing.length > 0 && existing[0].cnt > 0) {
      ws.send(JSON.stringify({ type: "error", message: "Ya envi\xF3 esta pregunta; est\xE1 en revisi\xF3n o publicada" }));
      return;
    }
    const id = crypto.randomUUID();
    const createdAt = (/* @__PURE__ */ new Date()).toISOString();
    this.ctx.storage.sql.exec(
      "INSERT INTO preguntas_sala (id, user_id, nombre, texto, estado, prioridad, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)",
      id,
      att.userId,
      att.nombre,
      texto,
      "pendiente",
      createdAt
    );
    ws.send(JSON.stringify({ type: "question_submitted", data: { id } }));
    this.broadcastToRoles(STAFF_ROLES, {
      type: "question_new",
      data: { id, user_id: att.userId, nombre: att.nombre, texto, estado: "pendiente", prioridad: 0, created_at: createdAt }
    });
  }
  handleQuestionModerate(ws, att, data) {
    if (!STAFF_ROLES.includes(att.rol)) {
      ws.send(JSON.stringify({ type: "error", message: "No autorizado" }));
      return;
    }
    const id = String(data.id || "");
    const accion = String(data.accion || "");
    if (!id) return;
    switch (accion) {
      case "aprobar":
        this.ctx.storage.sql.exec("UPDATE preguntas_sala SET estado = 'aprobada' WHERE id = ?", id);
        break;
      case "rechazar":
        this.ctx.storage.sql.exec("UPDATE preguntas_sala SET estado = 'rechazada' WHERE id = ?", id);
        break;
      case "priorizar":
        this.ctx.storage.sql.exec("UPDATE preguntas_sala SET prioridad = prioridad + 1 WHERE id = ?", id);
        break;
      case "marcar_respondida":
        this.ctx.storage.sql.exec("UPDATE preguntas_sala SET estado = 'respondida' WHERE id = ?", id);
        break;
      default:
        ws.send(JSON.stringify({ type: "error", message: "Acci\xF3n de moderaci\xF3n desconocida" }));
        return;
    }
    this.broadcastAll({ type: "question_list", data: this.getVisibleQuestions() });
    this.broadcastToRoles(STAFF_ROLES, { type: "question_queue", data: this.getPendingQuestions() });
  }
  handleQuestionUpvote(ws, att, data) {
    const id = String(data.id || "");
    if (!id) return;
    const retryIn = this.checkRate(att.userId, "upvote");
    if (retryIn > 0) {
      ws.send(JSON.stringify({ type: "rate_limited", retry_in: retryIn }));
      return;
    }
    const pregunta = this.ctx.storage.sql.exec(
      "SELECT id FROM preguntas_sala WHERE id = ? AND estado IN ('aprobada', 'respondida')",
      id
    ).toArray();
    if (pregunta.length === 0) {
      ws.send(JSON.stringify({ type: "error", message: "Pregunta no encontrada o no aprobada" }));
      return;
    }
    this.ctx.storage.sql.exec(
      "INSERT OR IGNORE INTO pregunta_upvotes (pregunta_id, user_id) VALUES (?, ?)",
      id,
      att.userId
    );
    this.scheduleQuestionListBroadcast();
  }
  scheduleQuestionListBroadcast() {
    if (this.questionListTimer) return;
    this.questionListTimer = setTimeout(() => {
      this.questionListTimer = null;
      this.broadcastAll({ type: "question_list", data: this.getVisibleQuestions() });
    }, 1e3);
  }
  getVisibleQuestions() {
    return this.ctx.storage.sql.exec(
      `SELECT p.id, p.nombre, p.texto, p.estado, p.prioridad, p.created_at,
                    (SELECT COUNT(*) FROM pregunta_upvotes u WHERE u.pregunta_id = p.id) AS votos
             FROM preguntas_sala p
             WHERE p.estado IN ('aprobada', 'respondida')
             ORDER BY p.prioridad DESC, votos DESC, p.created_at ASC
             LIMIT 200`
    ).toArray();
  }
  getPendingQuestions() {
    return this.ctx.storage.sql.exec(
      "SELECT id, user_id, nombre, texto, estado, prioridad, created_at FROM preguntas_sala WHERE estado = 'pendiente' ORDER BY created_at ASC LIMIT 200"
    ).toArray();
  }
  sendQuestionList(ws, att) {
    ws.send(JSON.stringify({ type: "question_list", data: this.getVisibleQuestions() }));
    if (STAFF_ROLES.includes(att.rol)) {
      ws.send(JSON.stringify({ type: "question_queue", data: this.getPendingQuestions() }));
    }
  }
  // ── Chat multicanal (Fase 4.1) ───────────────────────────────
  handleChatSend(ws, att, data) {
    const canal = String(data.canal || "general");
    const texto = String(data.texto || "").trim();
    if (!texto || texto.length > 1e3) {
      ws.send(JSON.stringify({ type: "error", message: "Mensaje inv\xE1lido (m\xE1x. 1000 caracteres)" }));
      return;
    }
    if (!["general", "moderado", "privado"].includes(canal)) {
      ws.send(JSON.stringify({ type: "error", message: "Canal desconocido" }));
      return;
    }
    const retryIn = this.checkRate(att.userId, "chat");
    if (retryIn > 0) {
      ws.send(JSON.stringify({ type: "rate_limited", retry_in: retryIn }));
      return;
    }
    const roomRetry = this.checkRate("__room__", "room_chat");
    if (roomRetry > 0) {
      ws.send(JSON.stringify({ type: "rate_limited", retry_in: roomRetry }));
      return;
    }
    const id = crypto.randomUUID();
    const createdAt = (/* @__PURE__ */ new Date()).toISOString();
    const isStaff = STAFF_ROLES.includes(att.rol);
    if (canal === "privado") {
      const toUserId = String(data.to_user_id || "");
      if (!toUserId) {
        ws.send(JSON.stringify({ type: "error", message: "to_user_id requerido para canal privado" }));
        return;
      }
      if (!isStaff) {
        const target = this.ctx.getWebSockets(toUserId)[0];
        const targetAtt = target?.deserializeAttachment();
        if (!targetAtt || !STAFF_ROLES.includes(targetAtt.rol)) {
          ws.send(JSON.stringify({ type: "error", message: "Solo puede escribir a moderadores o staff" }));
          return;
        }
      }
      this.insertChat(id, canal, att, texto, toUserId, "aprobado", createdAt);
      const message = JSON.stringify({
        type: "chat_message",
        data: { id, canal, user_id: att.userId, nombre: att.nombre, texto, to_user_id: toUserId, created_at: createdAt }
      });
      for (const target of this.ctx.getWebSockets(toUserId)) {
        try {
          target.send(message);
        } catch {
        }
      }
      try {
        ws.send(message);
      } catch {
      }
      return;
    }
    if (canal === "moderado" && !isStaff) {
      this.insertChat(id, canal, att, texto, null, "pendiente", createdAt);
      ws.send(JSON.stringify({ type: "chat_pending", data: { id } }));
      this.broadcastToRoles(STAFF_ROLES, {
        type: "chat_moderation_queue",
        data: { id, canal, user_id: att.userId, nombre: att.nombre, texto, created_at: createdAt }
      });
      return;
    }
    this.insertChat(id, canal, att, texto, null, "aprobado", createdAt);
    this.totalChatMessages++;
    this.queueChatBroadcast({ id, canal, user_id: att.userId, nombre: att.nombre, texto, created_at: createdAt });
  }
  /**
   * Coalescencia de broadcasts de chat: múltiples mensajes en la ventana de 150 ms
   * salen en UN solo fan-out. 1 mensaje → `chat_message` (compatibilidad con clientes
   * viejos); ≥2 → `chat_batch` en trozos de 50. Peor caso: 300 broadcasts/s → ~7/s.
   */
  queueChatBroadcast(data) {
    this.chatBatchBuffer.push(data);
    if (this.chatBatchBuffer.length > CHAT_BUFFER_CAP) {
      this.chatBatchBuffer.splice(0, this.chatBatchBuffer.length - CHAT_BUFFER_CAP);
    }
    if (this.chatBatchTimer) return;
    this.chatBatchTimer = setTimeout(() => {
      this.chatBatchTimer = null;
      const pending = this.chatBatchBuffer;
      this.chatBatchBuffer = [];
      if (pending.length === 0) return;
      if (pending.length === 1) {
        this.broadcastAll({ type: "chat_message", data: pending[0] });
        return;
      }
      for (let i = 0; i < pending.length; i += CHAT_BATCH_MAX) {
        this.broadcastAll({ type: "chat_batch", data: pending.slice(i, i + CHAT_BATCH_MAX) });
      }
    }, CHAT_BATCH_WINDOW_MS);
  }
  insertChat(id, canal, att, texto, toUserId, estado, createdAt) {
    this.ctx.storage.sql.exec(
      "INSERT INTO chat_sala (id, canal, user_id, nombre, texto, to_user_id, estado, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      id,
      canal,
      att.userId,
      att.nombre,
      texto,
      toUserId,
      estado,
      createdAt
    );
    this.ctx.storage.sql.exec(
      `DELETE FROM chat_sala WHERE canal = ? AND id NOT IN (
                SELECT id FROM chat_sala WHERE canal = ? ORDER BY created_at DESC LIMIT ?
            )`,
      canal,
      canal,
      CHAT_HISTORY_LIMIT
    );
  }
  /** Quórum con caché de 250 ms: 600 joins en ráfaga → 1-2 cómputos en vez de 600. */
  getQuorumCached() {
    const now = Date.now();
    if (this.quorumCache && now - this.quorumCache.ts < 250) return this.quorumCache.data;
    const q = this.computeQuorum();
    this.quorumCache = { data: q, ts: now };
    return q;
  }
  // Estado inicial para un socket recién conectado
  async sendInitialState(ws, att) {
    try {
      ws.send(JSON.stringify({ type: "quorum_update", data: this.getQuorumCached() }));
      const isStaff = STAFF_ROLES.includes(att.rol);
      const nowHist = Date.now();
      let historyGeneral;
      if (this.chatHistoryCache && nowHist - this.chatHistoryCache.ts < 1e3) {
        historyGeneral = this.chatHistoryCache.data;
      } else {
        historyGeneral = this.ctx.storage.sql.exec(
          `SELECT id, canal, user_id, nombre, texto, to_user_id, created_at FROM chat_sala
                     WHERE estado = 'aprobado' AND canal IN ('general', 'moderado')
                     ORDER BY created_at DESC LIMIT ?`,
          CHAT_HISTORY_SEND
        ).toArray().reverse();
        this.chatHistoryCache = { data: historyGeneral, ts: nowHist };
      }
      const privados = this.ctx.storage.sql.exec(
        `SELECT id, canal, user_id, nombre, texto, to_user_id, created_at FROM chat_sala
                 WHERE estado = 'aprobado' AND canal = 'privado' AND (user_id = ? OR to_user_id = ?)
                 ORDER BY created_at DESC LIMIT ?`,
        att.userId,
        att.userId,
        CHAT_HISTORY_SEND
      ).toArray().reverse();
      const history = [...historyGeneral, ...privados].sort((a, b) => a.created_at < b.created_at ? -1 : 1).slice(-CHAT_HISTORY_SEND);
      ws.send(JSON.stringify({ type: "chat_history", data: history }));
      ws.send(JSON.stringify({ type: "question_list", data: this.getVisibleQuestions() }));
      if (isStaff) {
        ws.send(JSON.stringify({ type: "question_queue", data: this.getPendingQuestions() }));
      }
    } catch {
    }
  }
  // ── Persistencia diferida y métricas (Fases 2.5 y 5.4) ───────
  async ensureAlarm() {
    const current = await this.ctx.storage.getAlarm();
    if (current === null) {
      await this.ctx.storage.setAlarm(Date.now() + ALARM_INTERVAL_MS);
    }
  }
  async alarm() {
    const connectedIds = /* @__PURE__ */ new Set();
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (att) connectedIds.add(att.userId);
    }
    for (const [uid, p] of this.apiParticipants) {
      if (Date.now() - new Date(p.lastSeen).getTime() < API_PRESENCE_TTL_MS) connectedIds.add(uid);
    }
    if (connectedIds.size > this.peakConnections) this.peakConnections = connectedIds.size;
    if (!this.sessionStartedAt && connectedIds.size > 0) this.sessionStartedAt = (/* @__PURE__ */ new Date()).toISOString();
    const t0 = Date.now();
    try {
      await this.flushSessionsToD1(connectedIds);
    } catch (err) {
      console.error("[DO] Error flushing sessions to D1:", err);
    }
    this.alarmTicks++;
    if (Date.now() - this.lastCensoRefresh > 12e4 && this.censo && connectedIds.size > 0) {
      this.lastCensoRefresh = Date.now();
      await this.refreshCensoFromD1();
    }
    if (this.voteAccumulators.size > 0) {
      for (const [pid2, acc] of this.voteAccumulators) {
        try {
          const deltasBefore = acc.votantesDelta.size;
          await this.hidratarAcumulador(pid2, acc);
          if (acc.votantesDelta.size === deltasBefore) {
            acc.votantesDelta.clear();
            acc.opcionesDelta.clear();
          }
        } catch (err) {
          console.error("[DO] Error refrescando acumulador de votos:", err);
        }
      }
    }
    try {
      this.env.ROOM_METRICS?.writeDataPoint({
        blobs: [this.state.tenant_id, this.state.asamblea_id],
        doubles: [connectedIds.size, this.messagesSinceAlarm, Date.now() - t0, this.broadcastCount, this.broadcastMsMax],
        indexes: [this.state.asamblea_id]
      });
    } catch {
    }
    this.messagesSinceAlarm = 0;
    this.broadcastCount = 0;
    this.broadcastMsMax = 0;
    const pendingRows = this.ctx.storage.sql.exec("SELECT COUNT(*) as n FROM pending_disconnects").one();
    if (connectedIds.size > 0 || (pendingRows?.n || 0) > 0) {
      await this.ctx.storage.setAlarm(Date.now() + ALARM_INTERVAL_MS);
    }
  }
  /**
   * Escritura en batch a sesiones_asamblea (Fase 2.5):
   *  - last_seen_at de los conectados por WS (sustituye el latido HTTP)
   *  - desconectado_at de los cierres bufferizados (si no se reconectaron)
   * D1 admite máx ~100 parámetros por statement → chunks de 90.
   */
  /**
   * Refresh periódico del censo desde D1 (~cada 2 min). Refleja importaciones de
   * usuarios o cambios de coeficiente post-activación sin requerir re-activar la asamblea.
   * Conserva quorum_minimo (configuración del admin). Best-effort.
   */
  async refreshCensoFromD1() {
    const db = this.env.DB;
    if (!db || !this.state.tenant_id || !this.state.asamblea_id) return;
    try {
      const usersRes = await db.prepare(
        "SELECT id, coeficiente, rol FROM usuarios WHERE tenant_id = ? AND activo = 1"
      ).bind(this.state.tenant_id).all();
      const poderesRes = await db.prepare(
        "SELECT representante_id, representado_id FROM poderes WHERE asamblea_id = ? AND tenant_id = ? AND revocado_at IS NULL"
      ).bind(this.state.asamblea_id, this.state.tenant_id).all();
      const users = usersRes.results || [];
      const asistentes = users.filter((u) => u.rol === "asistente");
      const coefById = new Map(users.map((u) => [u.id, u.coeficiente || 0]));
      const newPoderes = {};
      for (const p of poderesRes.results || []) {
        newPoderes[p.representado_id] = {
          representante_id: p.representante_id,
          coeficiente: coefById.get(p.representado_id) || 0
        };
      }
      const newTotal = asistentes.reduce((s, u) => s + (u.coeficiente || 0), 0);
      const newCount = asistentes.length;
      if (newTotal !== this.censo.total_coeficientes || newCount !== this.censo.total_asistentes || JSON.stringify(newPoderes) !== JSON.stringify(this.censo.poderes)) {
        this.censo.total_coeficientes = newTotal;
        this.censo.total_asistentes = newCount;
        this.censo.poderes = newPoderes;
        await this.ctx.storage.put("censo", this.censo);
        this.scheduleQuorumBroadcast();
      }
    } catch (err) {
      console.error("[DO] Error refreshing censo from D1:", err);
    }
  }
  async flushSessionsToD1(connectedIds) {
    const db = this.env.DB;
    if (!db || !this.state.asamblea_id) return;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const statements = [];
    const chunk = /* @__PURE__ */ __name((arr, size) => {
      const out = [];
      for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
      return out;
    }, "chunk");
    for (const ids of chunk(Array.from(connectedIds), 90)) {
      const placeholders = ids.map(() => "?").join(",");
      statements.push(db.prepare(
        `UPDATE sesiones_asamblea SET last_seen_at = ?
                 WHERE asamblea_id = ? AND desconectado_at IS NULL AND usuario_id IN (${placeholders})`
      ).bind(now, this.state.asamblea_id, ...ids));
    }
    const pending = this.ctx.storage.sql.exec("SELECT user_id, at FROM pending_disconnects").toArray();
    const toClose = pending.filter((p) => !connectedIds.has(p.user_id));
    for (const rows of chunk(toClose, 45)) {
      for (const row of rows) {
        statements.push(db.prepare(
          `UPDATE sesiones_asamblea SET desconectado_at = ?
                     WHERE asamblea_id = ? AND usuario_id = ? AND desconectado_at IS NULL`
        ).bind(row.at, this.state.asamblea_id, row.user_id));
      }
    }
    if (statements.length > 0) {
      await db.batch(statements);
    }
    this.ctx.storage.sql.exec("DELETE FROM pending_disconnects");
  }
  // Volcado de auditoría al cerrar la asamblea (Fase 4.3, alternativa db.batch directa)
  async persistAuditToD1() {
    const db = this.env.DB;
    if (!db || !this.state.asamblea_id) return;
    try {
      const questions = this.ctx.storage.sql.exec(
        "SELECT id, user_id, nombre, texto, estado, prioridad, created_at FROM preguntas_sala"
      ).toArray();
      const chats = this.ctx.storage.sql.exec(
        "SELECT id, canal, user_id, nombre, texto, to_user_id, estado, created_at FROM chat_sala WHERE canal IN ('general', 'moderado')"
      ).toArray();
      const statements = [];
      for (const q of questions) {
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO preguntas_asamblea (id, tenant_id, asamblea_id, usuario_id, nombre, texto, estado, prioridad, created_at)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(q.id, this.state.tenant_id, this.state.asamblea_id, q.user_id, q.nombre, q.texto, q.estado, q.prioridad, q.created_at));
      }
      for (const m of chats) {
        statements.push(db.prepare(
          `INSERT OR IGNORE INTO chat_mensajes (id, tenant_id, asamblea_id, canal, usuario_id, nombre, texto, to_usuario_id, estado, created_at)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(m.id, this.state.tenant_id, this.state.asamblea_id, m.canal, m.user_id, m.nombre, m.texto, m.to_user_id, m.estado, m.created_at));
      }
      for (let i = 0; i < statements.length; i += 50) {
        await db.batch(statements.slice(i, i + 50));
      }
    } catch (err) {
      console.error("[DO] Error persisting audit data to D1:", err);
    }
  }
  // ── Broadcast helpers (Fase 1.2: serialización única + getWebSockets) ─
  broadcastAll(message) {
    const payload = JSON.stringify(message);
    const t0 = Date.now();
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(payload);
      } catch {
      }
    }
    const elapsed = Date.now() - t0;
    if (elapsed > this.broadcastMsMax) this.broadcastMsMax = elapsed;
    this.broadcastCount++;
  }
  broadcastToRoles(roles, message) {
    const payload = JSON.stringify(message);
    for (const rol of roles) {
      for (const ws of this.ctx.getWebSockets(`rol:${rol}`)) {
        try {
          ws.send(payload);
        } catch {
        }
      }
    }
  }
};

// src/worker.ts
var app = new Hono2();
app.use("/*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization", "X-Recording-Token"],
  maxAge: 86400
}));
app.get("/api/health", (c) => c.json({
  status: "ok",
  version: "2.0.0",
  environment: c.env.APP_ENV,
  timestamp: (/* @__PURE__ */ new Date()).toISOString()
}));
app.route("/api/auth", auth_default);
app.route("/api/tenants", tenants_default);
app.route("/api/usuarios", usuarios_default);
app.route("/api/importacion", importacion_default);
app.get("/api/asambleas/:id/ws", async (c) => {
  const asambleaId = c.req.param("id");
  const upgradeHeader = c.req.header("Upgrade");
  if (upgradeHeader !== "websocket") {
    return c.json({ error: "Expected WebSocket upgrade" }, 426);
  }
  const authHeader = c.req.header("Authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : c.req.query("token");
  if (!token) return c.json({ error: "Token de autenticaci\xF3n requerido" }, 401);
  const { verifyJwt: verifyJwt2 } = await Promise.resolve().then(() => (init_jwt(), jwt_exports));
  const payload = await verifyJwt2(token, c.env.JWT_SECRET);
  if (!payload) return c.json({ error: "Token inv\xE1lido o expirado" }, 401);
  const session = await c.env.SESSIONS.get(`${payload.tid}:session:${payload.jti}`);
  if (!session) return c.json({ error: "Sesi\xF3n expirada o revocada" }, 401);
  const metaKey = `asamblea:${asambleaId}:meta`;
  let metaRaw = await c.env.SESSIONS.get(metaKey);
  if (!metaRaw) {
    const db = createDb(c.env.DB);
    const asamblea = await db.select({ id: asambleas.id, estado: asambleas.estado }).from(asambleas).where(and(eq(asambleas.id, asambleaId), eq(asambleas.tenant_id, payload.tid))).get();
    if (!asamblea) return c.json({ error: "Asamblea no encontrada" }, 404);
    metaRaw = JSON.stringify({ tenant_id: payload.tid, estado: asamblea.estado });
    await c.env.SESSIONS.put(metaKey, metaRaw, { expirationTtl: 60 });
  } else {
    const meta = JSON.parse(metaRaw);
    if (meta.tenant_id !== payload.tid) return c.json({ error: "Asamblea no encontrada" }, 404);
  }
  const doId = c.env.ASSEMBLY_DO.idFromName(`assembly:${payload.tid}:${asambleaId}`);
  const doStub = c.env.ASSEMBLY_DO.get(doId);
  const nombreConInmueble = payload.nombre;
  const wsUrl = new URL(`https://internal/ws`);
  wsUrl.searchParams.set("userId", payload.sub);
  wsUrl.searchParams.set("nombre", nombreConInmueble);
  wsUrl.searchParams.set("coeficiente", String(payload.coeficiente ?? 1));
  wsUrl.searchParams.set("rol", payload.rol);
  return doStub.fetch(new Request(wsUrl.toString(), {
    headers: c.req.raw.headers
  }));
});
app.route("/api/recording", recordingRoutes);
app.route("/api/asambleas", asambleas_default);
app.route("/api/asambleas/:id/poderes", poderes_default);
app.route("/api/webhooks", webhooks_default);
app.route("/api", votaciones_default);
app.route("/api", reportes_default);
app.route("/api/emails", emails_default);
app.route("/api/superadmin", superadmin_default);
app.get("/api/usuarios/exportar-padron", authMiddleware, requireAdmin, async (c) => {
  const user = c.get("user");
  const db = c.get("db");
  const allUsers = await db.select({
    id: usuarios.id,
    nombre: usuarios.nombre,
    correo: usuarios.correo,
    telefono: usuarios.telefono,
    coeficiente: usuarios.coeficiente,
    empresa: usuarios.empresa,
    activo: usuarios.activo
  }).from(usuarios).where(eq(usuarios.tenant_id, user.tenant_id)).all();
  const allProps = await db.select().from(inmuebles).where(eq(inmuebles.tenant_id, user.tenant_id)).all();
  let csv = "nombre,inmueble,coeficiente,correo,telefono,empresa,estado\n";
  for (const u of allUsers) {
    const userProps = allProps.filter((p) => p.usuario_id === u.id);
    if (userProps.length > 0) {
      for (const prop of userProps) {
        csv += `"${u.nombre}","${prop.inmueble}",${prop.coeficiente},"${u.correo}","${u.telefono || ""}","${u.empresa || ""}",${u.activo ? "activo" : "inactivo"}
`;
      }
    } else {
      csv += `"${u.nombre}","",${u.coeficiente},"${u.correo}","${u.telefono || ""}","${u.empresa || ""}",${u.activo ? "activo" : "inactivo"}
`;
    }
  }
  c.header("Content-Type", "text/csv; charset=utf-8");
  c.header("Content-Disposition", 'attachment; filename="padron_propietarios.csv"');
  return c.body("\uFEFF" + csv);
});
app.get("/api/auditor/:token", async (c) => {
  const token = c.req.param("token");
  const data = await c.env.AUDITOR_TOKENS.get(`auditor:${token}`);
  if (!data) {
    return c.json({ error: "Token inv\xE1lido o expirado" }, 401);
  }
  const { asamblea_id, tenant_id } = JSON.parse(data);
  const db = createDb(c.env.DB);
  const asamblea = await db.select().from(asambleas).where(and(eq(asambleas.id, asamblea_id), eq(asambleas.tenant_id, tenant_id))).get();
  if (!asamblea) {
    return c.json({ error: "Asamblea no encontrada" }, 404);
  }
  const vots = await db.select().from(votaciones).where(and(eq(votaciones.asamblea_id, asamblea_id), eq(votaciones.tenant_id, tenant_id))).all();
  const results = await Promise.all(vots.map(async (v) => {
    const preg = await db.select().from(preguntas).where(eq(preguntas.votacion_id, v.id)).all();
    const pregResults = await Promise.all(preg.map(async (p) => {
      const opts = await db.select().from(opciones).where(eq(opciones.pregunta_id, p.id)).all();
      const allResp = await db.select().from(respuestas).where(and(eq(respuestas.pregunta_id, p.id), eq(respuestas.tenant_id, tenant_id))).all();
      return {
        pregunta: p.texto,
        opciones: opts.map((opt) => {
          const votos = allResp.filter((r) => r.opcion_id === opt.id);
          return {
            texto: opt.texto,
            conteo: votos.length,
            suma_coef: votos.reduce((s, r) => s + r.coeficiente_aplicado, 0)
          };
        })
      };
    }));
    return { titulo: v.titulo, estado: v.estado, preguntas: pregResults };
  }));
  return c.json({
    asamblea: { nombre: asamblea.nombre, estado: asamblea.estado },
    votaciones: results,
    access: "auditor",
    readonly: true
  });
});
app.onError((err, c) => {
  console.error("Unhandled error:", err);
  if (isD1TransientError(err)) {
    return c.json({ error: "La base de datos est\xE1 temporalmente saturada. Intente de nuevo en unos segundos." }, 503, { "Retry-After": "2" });
  }
  return c.json({
    error: c.env.APP_ENV === "development" ? err.message : "Error interno del servidor",
    ...c.env.APP_ENV === "development" && { stack: err.stack }
  }, 500);
});
app.notFound((c) => {
  return c.json({ error: "Endpoint no encontrado" }, 404);
});
var worker_default = {
  fetch: app.fetch,
  // Queue consumer for email sending (Cloudflare Email Service / Resend)
  async queue(batch, env2) {
    const db = createDb(env2.DB);
    const configs = await db.select().from(plataforma_config).all();
    const configMap = configs.reduce((acc, curr) => {
      acc[curr.llave] = curr.valor;
      return acc;
    }, {});
    for (const msg of batch.messages) {
      try {
        const email = msg.body;
        const result = await sendEmail(env2, configMap, email);
        if (result.ok) {
          console.log(`[Email Queue] Sent to ${email.to} via ${result.provider}, id: ${result.messageId || "n/a"}`);
          if (email.invitacion_id) {
            try {
              await db.update(invitaciones).set({
                resend_id: result.messageId || "",
                estado: "enviado",
                updated_at: (/* @__PURE__ */ new Date()).toISOString()
              }).where(eq(invitaciones.id, email.invitacion_id)).run();
            } catch (e) {
              console.error("[Email Queue] Error updating invitacion:", e);
            }
          }
          msg.ack();
        } else if (result.permanent) {
          const estado = result.errorCode === "E_RECIPIENT_SUPPRESSED" ? "rebotado" : "error";
          console.error(`[Email Queue] Permanent error for ${email.to}: ${result.errorCode} (${result.provider})`);
          if (email.invitacion_id) {
            try {
              await db.update(invitaciones).set({ estado, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(invitaciones.id, email.invitacion_id)).run();
            } catch (e) {
            }
          }
          msg.ack();
        } else {
          console.error(`[Email Queue] Transient error for ${email.to}: ${result.errorCode} (${result.provider})`);
          if (email.invitacion_id) {
            try {
              await db.update(invitaciones).set({ estado: "error", updated_at: (/* @__PURE__ */ new Date()).toISOString() }).where(eq(invitaciones.id, email.invitacion_id)).run();
            } catch (e) {
            }
          }
          msg.retry();
        }
      } catch (error) {
        console.error("[Email Queue] Unexpected error:", error);
        const email = msg.body;
        if (email?.invitacion_id) {
          try {
            await db.update(invitaciones).set({ estado: "error" }).where(eq(invitaciones.id, email.invitacion_id)).run();
          } catch (e) {
          }
        }
        msg.retry();
      }
    }
  },
  // Scheduled cron job: mantenimiento de salas/sesiones + recordatorios de asambleas
  async scheduled(event, env2, ctx) {
    const db = createDb(env2.DB);
    const now = /* @__PURE__ */ new Date();
    const nowMs = now.getTime();
    const esCiclo15 = event.cron === "*/15 * * * *";
    if (esCiclo15) {
      try {
        await db.update(sesiones_asamblea).set({ desconectado_at: sql`${sesiones_asamblea.last_seen_at}` }).where(and(
          sql`${sesiones_asamblea.desconectado_at} IS NULL`,
          sql`unixepoch(${sesiones_asamblea.last_seen_at}) < unixepoch('now', ${SESION_ORFANA_TIMEOUT})`
        )).run();
      } catch (err) {
        console.error("[Cron] Error limpiando sesiones hu\xE9rfanas:", err);
      }
      try {
        const inactivas = await db.select().from(asambleas).where(and(
          eq(asambleas.estado, "activa"),
          sql`COALESCE((SELECT MAX(unixepoch(s.last_seen_at)) FROM sesiones_asamblea s WHERE s.asamblea_id = ${asambleas.id}), unixepoch(COALESCE(${asambleas.activada_at}, ${asambleas.created_at}))) < unixepoch('now', ${ASAMBLEA_AUTO_CIERRE_TIMEOUT})`
        )).all();
        for (const asm of inactivas) {
          try {
            await cerrarAsambleaCompleta(db, env2, asm, { origen: "auto_inactividad" });
            console.log(`[Cron] Asamblea ${asm.id} auto-cerrada por inactividad`);
          } catch (err) {
            console.error(`[Cron] Error auto-cerrando asamblea ${asm.id}:`, err);
          }
        }
      } catch (err) {
        console.error("[Cron] Error en auto-cierre de asambleas:", err);
      }
    }
    try {
      const procesados = await procesarEnviosCorreoVencidos(db, env2, 600);
      if (procesados > 0) console.log(`[Cron] Env\xEDos de correo procesados: ${procesados} usuarios`);
    } catch (err) {
      console.error("[Cron] Error procesando env\xEDos de correo:", err);
    }
    if (!esCiclo15) return;
    const upcomingAsambleas = await db.select().from(asambleas).where(
      and(
        sql`${asambleas.fecha_programada} IS NOT NULL`,
        sql`(${asambleas.estado} = 'borrador' OR ${asambleas.estado} = 'activa')`,
        sql`(${asambleas.recordatorio_1dia} = 1 OR ${asambleas.recordatorio_1hora} = 1)`
      )
    ).all();
    if (upcomingAsambleas.length === 0) return;
    const configs = await db.select().from(plataforma_config).all();
    const configMap = configs.reduce((acc, curr) => {
      acc[curr.llave] = curr.valor;
      return acc;
    }, {});
    for (const asm of upcomingAsambleas) {
      const fechaProgramada = new Date(asm.fecha_programada);
      const msUntil = fechaProgramada.getTime() - nowMs;
      const is1HourWindow = asm.recordatorio_1hora === 1 && msUntil > 0 && msUntil <= 60 * 60 * 1e3;
      const is1DayWindow = asm.recordatorio_1dia === 1 && msUntil > 60 * 60 * 1e3 && msUntil <= 24 * 60 * 60 * 1e3;
      if (!is1HourWindow && !is1DayWindow) continue;
      const sentRecordatorios = await db.select().from(audit_log).where(and(
        eq(audit_log.asamblea_id, asm.id),
        eq(audit_log.accion, is1HourWindow ? "recordatorio_1hora_enviado" : "recordatorio_1dia_enviado")
      )).all();
      if (sentRecordatorios.length > 0) continue;
      const targetUsers = await db.select({ id: usuarios.id, nombre: usuarios.nombre, correo: usuarios.correo }).from(usuarios).where(and(
        eq(usuarios.tenant_id, asm.tenant_id),
        eq(usuarios.activo, 1),
        sql`rol NOT IN ('admin', 'platform_admin')`
      )).all();
      const poderesDelegados = await db.select({ representado_id: poderes.representado_id }).from(poderes).where(and(eq(poderes.asamblea_id, asm.id), sql`${poderes.revocado_at} IS NULL`)).all();
      const representadosIds = new Set(poderesDelegados.map((p) => p.representado_id));
      const sessionRecords = await db.select({ usuario_id: sesiones_asamblea.usuario_id }).from(sesiones_asamblea).where(eq(sesiones_asamblea.asamblea_id, asm.id)).all();
      const joinedIds = new Set(sessionRecords.map((s) => s.usuario_id));
      const filteredUsers = targetUsers.filter((u) => !representadosIds.has(u.id) && !joinedIds.has(u.id));
      if (filteredUsers.length === 0) continue;
      const baseHtmlUrl = configMap.plantilla_html || `<h2>Recordatorio de Asamblea</h2><p>Le recordamos que la asamblea {{asamblea_nombre}} se realizar\xE1 pr\xF3ximamente.</p><p><a href="{{asamblea_url}}">Unirse aqu\xED</a></p>`;
      const baseAsunto = configMap.plantilla_asunto || `Recordatorio: Asamblea {{asamblea_nombre}}`;
      const asambleaUrl = `${env2.APP_URL}/asambleas/${asm.id}/sala`;
      const asambleaFecha = fechaProgramada.toLocaleString("es-CO", { timeZone: "America/Bogota" });
      const messages = [];
      const invitacionInserts = [];
      for (const u of filteredUsers) {
        const mergedHtml = baseHtmlUrl.replace(/\{\{nombre\}\}/g, u.nombre).replace(/\{\{correo\}\}/g, u.correo).replace(/\{\{asamblea_nombre\}\}/g, asm.nombre).replace(/\{\{asamblea_fecha\}\}/g, asambleaFecha).replace(/\{\{asamblea_url\}\}/g, asambleaUrl);
        const mergedAsunto = baseAsunto.replace(/\{\{asamblea_nombre\}\}/g, asm.nombre);
        const { generateId: generateId3 } = await Promise.resolve().then(() => (init_crypto(), crypto_exports));
        const invitacionId = generateId3();
        invitacionInserts.push({
          id: invitacionId,
          tenant_id: asm.tenant_id,
          asamblea_id: asm.id,
          usuario_id: u.id,
          correo: u.correo,
          estado: "encolado"
        });
        messages.push({
          body: {
            to: u.correo,
            toName: u.nombre,
            subject: mergedAsunto,
            html: mergedHtml,
            tenant_id: asm.tenant_id,
            invitacion_id: invitacionId
          }
        });
      }
      if (invitacionInserts.length > 0) {
        for (let i = 0; i < invitacionInserts.length; i += D1_INVITACION_CHUNK) {
          await db.insert(invitaciones).values(invitacionInserts.slice(i, i + D1_INVITACION_CHUNK)).run();
        }
      }
      for (let i = 0; i < messages.length; i += 20) {
        await env2.EMAIL_QUEUE.sendBatch(messages.slice(i, i + 20));
      }
      const { generateId: generateId2 } = await Promise.resolve().then(() => (init_crypto(), crypto_exports));
      await db.insert(audit_log).values({
        id: generateId2(),
        tenant_id: asm.tenant_id,
        asamblea_id: asm.id,
        accion: is1HourWindow ? "recordatorio_1hora_enviado" : "recordatorio_1dia_enviado",
        detalle: JSON.stringify({ count: messages.length })
      }).run();
    }
  }
};
export {
  AssemblyDurableObject,
  worker_default as default
};
//# sourceMappingURL=worker.js.map

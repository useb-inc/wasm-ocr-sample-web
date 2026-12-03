function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var DUO_SCREEN_SHORT_SIDE = 466;
var DUO_SCREEN_LONG_SIDE = 678;
var REDUCED_SAFARI_SCREEN_SHORT_SIDE = 414;
var REDUCED_SAFARI_SCREEN_LONG_SIDE = 896;
var FRAME_RESIZE_TIMEOUT_MS = 1000;
function hasScreenSize(screen, shortSide, longSide) {
  return Math.min(screen.width, screen.height) === shortSide && Math.max(screen.width, screen.height) === longSide;
}
export function isDuoRearCamera(view, track) {
  var _track$getSettings;
  var screen = view.screen,
    devicePixelRatio = view.devicePixelRatio,
    navigator = view.navigator;
  var userAgent = navigator.userAgent;
  if ((track === null || track === void 0 ? void 0 : (_track$getSettings = track.getSettings) === null || _track$getSettings === void 0 ? void 0 : _track$getSettings.call(track).facingMode) !== 'environment' || !userAgent.includes('(iPhone;') || screen.orientation == null || devicePixelRatio !== 3) {
    return false;
  }
  if (hasScreenSize(screen, DUO_SCREEN_SHORT_SIDE, DUO_SCREEN_LONG_SIDE)) return true;

  // Safari can mask the screen size. Match a known Duo viewport before observing the stream.
  return userAgent.includes('Version/') && userAgent.includes('Safari/') && getDisplayPose(screen, getViewport(view)) !== 'other';
}
function getViewport(view) {
  try {
    var _view$top;
    // Same-origin embeds can use the full browser viewport for display detection.
    if ((_view$top = view.top) !== null && _view$top !== void 0 && _view$top.document) return view.top;
  } catch (_unused) {
    // Cross-origin embeds can read their own viewport.
  }
  return view;
}
function getSafariDisplayPose(screen, viewport, portraitScreen, landscapeScreen, angle) {
  var topLevel = viewport === viewport.top;
  var width = viewport.innerWidth,
    height = viewport.innerHeight,
    viewportScreen = viewport.screen;
  var reducedScreen = hasScreenSize(screen, REDUCED_SAFARI_SCREEN_SHORT_SIDE, REDUCED_SAFARI_SCREEN_LONG_SIDE);
  var matchesTopLevelViewport = topLevel && (viewportScreen === null || viewportScreen === void 0 ? void 0 : viewportScreen.width) === width && (viewportScreen === null || viewportScreen === void 0 ? void 0 : viewportScreen.height) === height;

  // With the reduced screen signature, a viewport-filling iframe can supply the full-display dimensions.
  if (!reducedScreen && !matchesTopLevelViewport) return 'other';
  if (width === 951 && height > DUO_SCREEN_SHORT_SIDE && height <= 620) {
    return landscapeScreen ? 'inner-landscape' : 'changing';
  }
  if (width === 669 && height >= width && height <= 902) {
    return portraitScreen ? 'inner-portrait' : 'changing';
  }

  // The top-level protected split view reported 192px before settling at 385px.
  if (topLevel && reducedScreen && landscapeScreen && angle === 270 && (width === 192 || width === 385) && height >= width * 1.4 && height <= width * 1.6) {
    return 'inner-landscape';
  }

  // Recognize the cover viewports so the same stream can follow a later unfold.
  if (width === 159 && height === 242 || width === 382 && height >= 580 && height <= 618) {
    return portraitScreen ? 'outer-portrait' : 'changing';
  }
  if (width === 364 && height === 226 || width === 594 && height >= 368 && height <= 406) {
    return landscapeScreen ? 'outer-landscape' : 'changing';
  }
  return 'other';
}
function getDisplayPose(screen, viewport) {
  var width = viewport.innerWidth,
    height = viewport.innerHeight;
  var shortSide = Math.min(width, height);
  var _screen$orientation = screen.orientation,
    angle = _screen$orientation.angle,
    type = _screen$orientation.type;
  var portraitScreen = type === 'portrait-primary' && angle === 0 || type === 'portrait-secondary' && angle === 180;
  var landscapeScreen = type === 'landscape-primary' && angle === 90 || type === 'landscape-secondary' && angle === 270;
  if (!hasScreenSize(screen, DUO_SCREEN_SHORT_SIDE, DUO_SCREEN_LONG_SIDE)) {
    return getSafariDisplayPose(screen, viewport, portraitScreen, landscapeScreen, angle);
  }
  var portraitViewport = width <= height;
  // A narrow Safari window can have a portrait viewport on the landscape inner display.
  var narrowBrowserWindow = viewport === viewport.top && portraitViewport && shortSide > 0;
  if (landscapeScreen && (shortSide > DUO_SCREEN_SHORT_SIDE || narrowBrowserWindow)) {
    return 'inner-landscape';
  }
  if (portraitScreen && portraitViewport && shortSide !== DUO_SCREEN_SHORT_SIDE) {
    return shortSide > DUO_SCREEN_SHORT_SIDE ? 'inner-portrait' : 'outer-portrait';
  }
  if (shortSide === DUO_SCREEN_SHORT_SIDE || portraitScreen && !portraitViewport || landscapeScreen && portraitViewport) {
    return 'changing';
  }
  return 'other';
}
function waitForFrame(view, video, callback) {
  if (video.requestVideoFrameCallback) {
    var _id = video.requestVideoFrameCallback(callback);
    return () => {
      var _video$cancelVideoFra;
      return (_video$cancelVideoFra = video.cancelVideoFrameCallback) === null || _video$cancelVideoFra === void 0 ? void 0 : _video$cancelVideoFra.call(video, _id);
    };
  }
  var id = view.requestAnimationFrame(callback);
  return () => view.cancelAnimationFrame(id);
}
export function observeDuoCamera(_ref) {
  var _captureButton$style$, _view$visualViewport;
  var video = _ref.video,
    stream = _ref.stream,
    track = _ref.track,
    container = _ref.container,
    captureButton = _ref.captureButton,
    applyLayout = _ref.applyLayout,
    onEnded = _ref.onEnded,
    onError = _ref.onError;
  var view = video.ownerDocument.defaultView;
  var viewport = getViewport(view);
  var controller = new AbortController();
  var signal = controller.signal;
  var pointerEvents = (_captureButton$style$ = captureButton === null || captureButton === void 0 ? void 0 : captureButton.style.pointerEvents) !== null && _captureButton$style$ !== void 0 ? _captureButton$style$ : '';
  var pose;
  var lastScreenAngle;
  var frame = null;
  var pending = null;
  var cancelFrame;
  var resizeTimer;
  var resizeTimedOut = false;
  function canReadVideo() {
    return video.srcObject === stream && track.readyState === 'live' && !track.muted && video.readyState >= view.HTMLMediaElement.HAVE_CURRENT_DATA && video.videoWidth > 0 && video.videoHeight > 0;
  }
  function getFrame() {
    if (frame && canReadVideo() && frame.width === video.videoWidth && frame.height === video.videoHeight && frame.screenAngle === view.screen.orientation.angle && frame.display === getDisplayPose(view.screen, viewport) && frame.previewWidth === container.clientWidth && frame.previewHeight === container.clientHeight) {
      return frame;
    }
    return null;
  }
  function invalidate() {
    var _cancelFrame;
    (_cancelFrame = cancelFrame) === null || _cancelFrame === void 0 ? void 0 : _cancelFrame();
    cancelFrame = undefined;
    pending = null;
    frame = null;
    if (captureButton) captureButton.style.pointerEvents = 'none';
  }
  function clearResizeTimer() {
    view.clearTimeout(resizeTimer);
    resizeTimer = undefined;
  }
  function readLayout() {
    var display = getDisplayPose(view.screen, viewport);
    var width = video.videoWidth;
    var height = video.videoHeight;
    var screenAngle = view.screen.orientation.angle;
    var previewWidth = container.clientWidth;
    var previewHeight = container.clientHeight;
    var needsRotation = display === 'inner-landscape' && width > height || display === 'inner-portrait' && width < height;
    return {
      display,
      width,
      height,
      screenAngle,
      previewWidth,
      previewHeight,
      rotation: needsRotation ? 270 : 0,
      key: [display, screenAngle, width, height, previewWidth, previewHeight].join(':')
    };
  }
  function publishLayout(_x) {
    return _publishLayout.apply(this, arguments);
  }
  function _publishLayout() {
    _publishLayout = _asyncToGenerator(function* (layout) {
      cancelFrame = undefined;
      if (pending !== layout || signal.aborted) return;
      if (!canReadVideo() || readLayout().key !== layout.key) {
        refresh();
        return;
      }
      yield applyLayout(layout);
      if (pending !== layout || signal.aborted) return;
      if (!canReadVideo() || readLayout().key !== layout.key) {
        refresh();
        return;
      }
      pending = null;
      frame = layout;
      if (captureButton) captureButton.style.pointerEvents = pointerEvents;
    });
    return _publishLayout.apply(this, arguments);
  }
  function refresh() {
    var _frame, _pending;
    if (signal.aborted) return;
    var layout = readLayout();
    if (layout.display !== pose || layout.screenAngle !== lastScreenAngle) {
      pose = layout.display;
      lastScreenAngle = layout.screenAngle;
      clearResizeTimer();
      resizeTimedOut = false;
    }
    if (!canReadVideo() || layout.previewWidth === 0 || layout.previewHeight === 0) {
      invalidate();
      return;
    }

    // Safari can update the display and the track before delivering the new-sized frame.
    var portraitDisplay = pose === 'outer-portrait' || pose === 'inner-portrait';
    var landscapeDisplay = pose === 'outer-landscape' || pose === 'inner-landscape';
    var sizeMismatch = landscapeDisplay && layout.width < layout.height || portraitDisplay && layout.width > layout.height;
    if ((pose === 'changing' || sizeMismatch) && !resizeTimedOut) {
      invalidate();
      if (resizeTimer === undefined) {
        resizeTimer = view.setTimeout(() => {
          resizeTimer = undefined;
          resizeTimedOut = true;
          refresh();
        }, FRAME_RESIZE_TIMEOUT_MS);
      }
      return;
    }
    clearResizeTimer();
    if (pose !== 'changing' && !sizeMismatch) resizeTimedOut = false;
    if (((_frame = frame) === null || _frame === void 0 ? void 0 : _frame.key) === layout.key || ((_pending = pending) === null || _pending === void 0 ? void 0 : _pending.key) === layout.key) return;
    invalidate();
    pending = layout;
    cancelFrame = waitForFrame(view, video, () => {
      publishLayout(layout).catch(error => {
        if (pending === layout && !signal.aborted) onError(error);
      });
    });
  }
  view.addEventListener('resize', refresh, {
    signal
  });
  if (viewport !== view) viewport.addEventListener('resize', refresh, {
    signal
  });
  (_view$visualViewport = view.visualViewport) === null || _view$visualViewport === void 0 ? void 0 : _view$visualViewport.addEventListener('resize', refresh, {
    signal
  });
  view.screen.orientation.addEventListener('change', refresh, {
    signal
  });
  for (var event of ['loadedmetadata', 'canplay', 'playing', 'resize']) {
    video.addEventListener(event, refresh, {
      signal
    });
  }
  track.addEventListener('mute', refresh, {
    signal
  });
  track.addEventListener('unmute', refresh, {
    signal
  });
  track.addEventListener('ended', onEnded, {
    signal,
    once: true
  });
  captureButton === null || captureButton === void 0 ? void 0 : captureButton.addEventListener('click', event => {
    if (!getFrame()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, {
    signal,
    capture: true
  });
  var containerObserver = view.ResizeObserver ? new view.ResizeObserver(refresh) : null;
  containerObserver === null || containerObserver === void 0 ? void 0 : containerObserver.observe(container);
  refresh();
  return {
    getFrame,
    signal,
    stop() {
      controller.abort();
      invalidate();
      clearResizeTimer();
      containerObserver === null || containerObserver === void 0 ? void 0 : containerObserver.disconnect();
      if (captureButton) captureButton.style.pointerEvents = pointerEvents;
    }
  };
}
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* eslint-disable */
/* global-module */
import detector from './helpers/detector.js?ver=v1.40.11';
import { isDuoRearCamera, observeDuoCamera } from './helpers/duo-camera.js?ver=v1.40.11';
import usebOCRWASMParser from './helpers/useb-ocr-wasm-parser.js?ver=v1.40.11';
import usebOCRAPIParser from './helpers/useb-ocr-api-parser.js?ver=v1.40.11';
import { isSupportWasm, measure, simd } from './helpers/wasm-feature-detect.js?ver=v1.40.11';
import ImageUtil from './helpers/image-util.js?ver=v1.40.11';
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
var QURAM_RESOURCE_ERROR_CODE = Object.freeze({
  JS: 'WA013',
  WASM: 'WA014',
  DATA: 'WA015'
});
function createQuramResourceError(resourceFileName, errorCode) {
  return new OCRError("[Resource Error] Failed to load ".concat(resourceFileName), errorCode);
}
function loadQuramResource(_x, _x2, _x3) {
  return _loadQuramResource.apply(this, arguments);
}
function _loadQuramResource() {
  _loadQuramResource = _asyncToGenerator(function* (loadResource, resourceFileName, errorCode) {
    try {
      return yield loadResource();
    } catch (error) {
      if (error instanceof OCRError) throw error;
      throw createQuramResourceError(resourceFileName, errorCode);
    }
  });
  return _loadQuramResource.apply(this, arguments);
}
function fetchQuramGlueSource(_x4, _x5) {
  return _fetchQuramGlueSource.apply(this, arguments);
}
function _fetchQuramGlueSource() {
  _fetchQuramGlueSource = _asyncToGenerator(function* (resourceUrl, resourceFileName) {
    var fetchResource = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : fetch;
    return loadQuramResource(/*#__PURE__*/_asyncToGenerator(function* () {
      var response = yield fetchResource(resourceUrl);
      if (!response.ok) throw new Error("HTTP ".concat(response.status));
      return response.text();
    }), resourceFileName, QURAM_RESOURCE_ERROR_CODE.JS);
  });
  return _fetchQuramGlueSource.apply(this, arguments);
}
function initializeQuramResources(_x6, _x7, _x8, _x9) {
  return _initializeQuramResources.apply(this, arguments);
}
function _initializeQuramResources() {
  _initializeQuramResources = _asyncToGenerator(function* (createWasm, createModelData, wasmFileName, dataFileName) {
    yield Promise.all([loadQuramResource(createWasm, wasmFileName, QURAM_RESOURCE_ERROR_CODE.WASM), loadQuramResource(createModelData, dataFileName, QURAM_RESOURCE_ERROR_CODE.DATA)]);
  });
  return _initializeQuramResources.apply(this, arguments);
}
function replaceWasmDataSourceOnce(source, target, replacement, dataFileName) {
  var targetIndex = source.indexOf(target);
  var duplicateIndex = targetIndex === -1 ? -1 : source.indexOf(target, targetIndex + target.length);
  if (targetIndex === -1 || duplicateIndex !== -1) {
    throw createQuramResourceError(dataFileName, QURAM_RESOURCE_ERROR_CODE.DATA);
  }
  return source.slice(0, targetIndex) + replacement + source.slice(targetIndex + target.length);
}
function rewriteWasmDataErrorHandling(source, dataFileName) {
  var errorHandlerLog = 'console.error("package error:", error);';
  source = replaceWasmDataSourceOnce(source, errorHandlerLog, "reject(error);\n   ".concat(errorHandlerLog), dataFileName);
  source = replaceWasmDataSourceOnce(source, 'throw new Error("NetworkError for: " + packageName);', 'handleError(new Error("NetworkError for: " + packageName));', dataFileName);
  source = replaceWasmDataSourceOnce(source, 'throw new Error(xhr.statusText + " : " + xhr.responseURL);', 'handleError(new Error(xhr.statusText + " : " + xhr.responseURL));', dataFileName);
  source = replaceWasmDataSourceOnce(source, 'function processPackageData(arrayBuffer) {', 'function processPackageData(arrayBuffer) {\n    try {', dataFileName);
  var processDataCompletion = "Module[\"removeRunDependency\"](\"datafile_".concat(dataFileName, "\");");
  return replaceWasmDataSourceOnce(source, processDataCompletion, "".concat(processDataCompletion, "\n    } catch (error) {\n     handleError(error);\n    }"), dataFileName);
}
function findWasmDataAssignmentLiteralRange(source, dataFileName) {
  var assignmentPattern = new RegExp("[ \\t]*(?:var|let|const)[ \\t]+REMOTE_PACKAGE_BASE[ \\t]*=[ \\t]*([\"'])".concat(escapeRegExp(dataFileName), "\\1"), 'y');
  var state = 'code';
  var literalRange = null;
  for (var index = 0; index < source.length; index++) {
    var character = source[index];
    var nextCharacter = source[index + 1];
    var isLineStart = index === 0 || source[index - 1] === '\n' || source[index - 1] === '\r';
    if (state === 'code' && isLineStart) {
      assignmentPattern.lastIndex = index;
      var match = assignmentPattern.exec(source);
      if (match) {
        if (literalRange) {
          throw new Error("Multiple WASM data resource assignments found for ".concat(dataFileName));
        }
        var literalLength = dataFileName.length + 2;
        literalRange = {
          start: assignmentPattern.lastIndex - literalLength,
          end: assignmentPattern.lastIndex
        };
      }
    }
    if (state === 'code') {
      if (character === "'") state = 'single-quote';else if (character === '"') state = 'double-quote';else if (character === '`') state = 'template';else if (character === '/' && nextCharacter === '/') {
        state = 'line-comment';
        index++;
      } else if (character === '/' && nextCharacter === '*') {
        state = 'block-comment';
        index++;
      }
    } else if (state === 'line-comment') {
      if (character === '\n' || character === '\r') state = 'code';
    } else if (state === 'block-comment') {
      if (character === '*' && nextCharacter === '/') {
        state = 'code';
        index++;
      }
    } else if (character === '\\') {
      index++;
    } else if (state === 'single-quote' && character === "'" || state === 'double-quote' && character === '"' || state === 'template' && character === '`') {
      state = 'code';
    }
  }
  return literalRange;
}
function rewriteWasmDataResourceUrl(source, dataFileName, dataFileUrl) {
  var literalRange;
  try {
    literalRange = findWasmDataAssignmentLiteralRange(source, dataFileName);
  } catch (_) {
    throw createQuramResourceError(dataFileName, QURAM_RESOURCE_ERROR_CODE.DATA);
  }
  if (!literalRange) {
    throw createQuramResourceError(dataFileName, QURAM_RESOURCE_ERROR_CODE.DATA);
  }
  return source.slice(0, literalRange.start) + JSON.stringify(dataFileUrl) + source.slice(literalRange.end);
}
var instance;
var OCRRESULT_KEY_SET = new Object({
  IDCARD: new Set(['result_scan_type', 'name', 'jumin', 'issued_date', 'region', 'overseas_resident', 'driver_number', 'driver_serial', 'driver_type', 'aptitude_test_date_start', 'aptitude_test_date_end',
  // 'is_old_format_driver_number',
  // 'birth',
  'veterans_number',
  // 국가보훈증
  'masked_veterans_number',
  // 국가보훈증

  'color_point', 'found_face', 'found_eye', 'specular_ratio', 'start_time', 'end_time', 'ocr_origin_image', 'ocr_masking_image', 'ocr_face_image']),
  PASSPORT: new Set(['result_scan_type', 'name', 'sur_name', 'given_name', 'passport_type', 'issuing_country', 'passport_number', 'nationality', 'issued_date', 'sex', 'expiry_date', 'personal_number', 'jumin', 'birthday', 'name_kor', 'mrz1', 'mrz2', 'color_point', 'found_face', 'found_eye', 'specular_ratio', 'start_time', 'end_time', 'ocr_origin_image', 'ocr_masking_image', 'ocr_face_image']),
  ALIEN: new Set(['result_scan_type', 'name', 'jumin', 'issued_date', 'nationality', 'visa_type', 'name_kor', 'color_point', 'found_face', 'found_eye', 'specular_ratio', 'start_time', 'end_time', 'ocr_origin_image', 'ocr_masking_image', 'ocr_face_image']),
  VETERAN: new Set(['result_scan_type', 'name', 'jumin', 'issued_date', 'veterans_number', 'masked_veterans_number', 'found_face', 'found_eye', 'specular_ratio', 'start_time', 'end_time', 'ocr_origin_image', 'ocr_masking_image', 'ocr_face_image'])
});
var OPTION_TEMPLATE = new Object({
  // 디버깅 옵션
  showClipFrame: false,
  // cilp-frame 보기
  showCanvasPreview: false,
  // canvas preview 보기
  useIDNumberValidation: true,
  // 주민번호, 운전면허번호, 외국인등록번호 뒷자리 유효성 검증 사용 여부

  // 출력 옵션
  // 암호화
  // useEncryptModeJSLevel: false, // 암호화 적용 (개인고유식별부호 관련 항목 암호화)
  // useEncryptAllMode: false, // 암호화 적용 (전체 암호화, encrypt object 별도 제공)
  useEncryptValueMode: false,
  useEncryptOverallMode: false,
  // 암호화 적용 (ocr 이미지, 마스킹 이미지, 얼굴이미지 포함)
  useEncryptMode: false,
  // 암호화 적용 (pii)
  useLegacyFormat: false,
  // Legacy format 지원
  useMaskInfo: true,
  // 마스킹 좌표 지원
  useFaceImage: true,
  // 신분증 내 얼굴 사진
  useImageCropping: false,
  // 신분증 이미지를 Cropping(크롭 보정 할지 여부)
  useImageWarping: false,
  // 신분증 이미지를 Warping(왜곡 보정 할지 여부)
  useCompressImage: false,
  // 신분증 이미지를 압축할지 여부
  useCompressImageMaxWidth: 1080,
  // 이미지 리사이징 가로 해상도
  useCompressImageMaxVolume: 1024 * 50,
  // 이미지 압축 목표 용량 (kb)
  ocrResultIdcardKeylist: [],
  // 주민증/면허증 평문 결과 출력 키 목록
  encryptedOcrResultIdcardKeylist: [],
  // 주민증/면허증 암호화 결과 출력 키 목록
  ocrResultPassportKeylist: [],
  // 여권 평문 결과 출력 키 목록
  encryptedOcrResultPassportKeylist: [],
  // 여권 암호화 결과 출력 키 목록
  ocrResultAlienKeylist: [],
  // 외국인등록증 평문 결과 출력 키 목록
  encryptedOcrResultAlienKeylist: [],
  // 외국인등록증 암호화 결과 출력 키 목록

  // UI 설정
  useTopUI: true,
  // 상단 UI
  useTopUITextMsg: false,
  //상단 UI > TEXT
  useMiddleUI: true,
  //중단 UI
  useMiddleUITextMsg: true,
  // 중단 UI > TEXT
  useBottomUI: true,
  // 하단 UI
  useBottomUITextMsg: false,
  // 하단 UI > TEXT
  usePreviewUI: true,
  // Preview UI
  useCaptureUI: true,
  // 캡처버튼 UI
  preloadingUITextMsg: '신분증인증 모듈을 불러오는 중 입니다<br />잠시만 기다려주세요',
  // 인식 프레임 옵션
  frameBorderStyle: {
    width: 5,
    // border-width
    radius: 20,
    // border-radius
    style: 'solid',
    // border-style

    // 단계별 인식 프레임 border 색상
    not_ready: '#000000',
    // 스캔준비 : 검정
    ready: '#b8b8b8',
    // 스캔대기 : 회색
    detect_success: '#5e8fff',
    // 카드검출 성공 : 하늘
    detect_failed: '#725b67',
    // 카드검출 실패 : 보라
    manual_capture_success: '#5e8fff',
    // 수동촬영 성공 : 하늘
    manual_capture_failed: '#725b67',
    // 수동촬영 실패 : 보라
    recognized: '#003ac2',
    // OCR완료 : 파랑
    recognized_with_ssa: '#003ac2',
    // 사본판별중(사본판별 ON) : 파랑
    ocr_success: '#14b00e',
    // OCR완료 : 초록
    ocr_success_with_ssa: '#14b00e',
    // OCR완료(사본판별 ON) : 초록
    ocr_failed: '#FA113D' // OCR실패 : 빨강
  },
  // 마스크 프레임 fill 컬러 변경 사용 여부
  useMaskFrameColorChange: true,
  // 마스크 프레임 옵션 (카메라 비디오 영역에서 인식 프레임만 보이게 하고 나머지를 덮어쓰는 프레임 영역)
  maskFrameStyle: {
    clip_frame: '#ff00bf',
    // clip-frame 색상 : 딥퍼플 (수정불가)
    base_color: '#333333',
    // mask-frame 색상 : 다크그레이 (투명도는 수정불가 ff로 고정)

    // 단계별 마스크 프레임 fill 색상
    not_ready: '#333333',
    // 스캔준비
    ready: '#333333',
    // 스캔대기
    detect_success: '#222222',
    // 카드검출 성공
    detect_failed: '#333333',
    // 카드검출 실패
    manual_capture_success: '#222222',
    // 수동촬영 성공
    manual_capture_failed: '#333333',
    // 수동촬영 실패
    recognized: '#222222',
    // OCR완료
    recognized_with_ssa: '#222222',
    // 사본판별중(사본판별 ON)
    ocr_success: '#111111',
    //OCR완료
    ocr_success_with_ssa: '#111111',
    // OCR완료(사본판별 ON)
    ocr_failed: '#111111' // OCR실패
  },
  // 촬영옵션
  useAutoSwitchToServerMode: false,
  // 저사양 단말에서 서버OCR로 자동 전환 기능
  useManualSwitchToServerMode: false,
  // 수동으로 서버OCR 전환 기능 (수동이 true이면 자동은 무시됨)
  switchToServerThreshold: 20,
  // 자동전환 기준값 (성능 측정치 ms)
  useForceCompleteUI: false,
  // WASM 모드일때 버튼 누를시 해당 시점에 강제로 완료 사용여부
  skipServerModeRequestOCR: false,
  // ServerMode일 때 OCR서버 요청 skip 여부

  useHybridMode: false,
  // 자동+수동 결합 모드

  // 수동촬영 버튼 옵션
  captureButtonStyle: {
    stroke_color: '#ffffff',
    // 버튼 테두리(stroke) 색상
    base_color: '#5e8fff' // 버튼 색상
  },
  resourceBaseUrl: window.location.origin,
  // wasm, data 파일 리소스 base 경로 (CDN 사용시 변경)
  deviceLabel: '',
  videoTargetId: '',
  // 카메라 설정
  rotationDegree: 0,
  // rotation-degree 카메라가 회전된 각도 (90, 190, 270)
  mirrorMode: false,
  // mirror-mode 셀피 카메라(키오스크 등) 사용시 좌우 반전
  cameraResourceRequestRetryInterval: 1000,
  // 카메라 리소스 재요청 간격(ms)
  cameraResourceRequestRetryLimit: -1,
  // 카메라 리소스 재요청 최대 횟수, -1이면 무한 재요청.

  // 카메라 해상도 설정  : 'compatibility' (호환성 우선) || 'highQuality' (고화질 우선)
  // cameraResolutionCriteria: 'compatibility', // 호환성 우선(권장, 디폴트) : 720으로 고정, 저사양 단말기 호환성 좋음
  cameraResolutionCriteria: 'highQuality',
  // 고화질 우선 : 1080이 가능하면 1080 불가능하면 720

  // 가이드 박스 설정 : 'cameraResolution' (카메라 해상도) || 'ocrViewSize' (ocr div 크기)
  calcGuideBoxCriteria: 'cameraResolution',
  // 카메라 해상도 기준(권장, 디폴트) : 720x1280 해상도(세로모드) 일때 ocr view width size가 720보다 큰 경우, 가이드 박스를 720에 맞춤 (preview 화면 깨짐 없음)
  // calcGuideBoxCriteria: 'ocrViewSize', // 화면 사이즈 기준 : 720x1280 해상도(세로모드) 일때 ocr view width size가 720보다 큰경우, 가이드 박스를 ocr view width 사에즈에 맞춤 (preview 화면 강제로 늘리기 때문에 다소 깨짐)
  useOriginImageSquareRatio: false,
  // 신분증 원본이미지를 1080x1080 정방형 비율로 사용할지 여부. (default: false)

  // 사본판별 RETRY 설정
  // ssaRetryType
  //   - REAL     : 본인(REAL) 거부율 -> False Negative(실제값은 REAL인데 예측값은 FAKE라서 틀린경우)를 낮추기 위해,
  //   - FAKE     : 타인(FAKE) 수락율 -> False Positive(실제값은 FAKE인데 예측값은 REAL이라서 틀린경우)를 낮추기 위해
  //   - ENSEMBLE : 평균 절대값 -> ssaMaxRetryCount 만큼 반복 수행하고 fd_confidence 절대값 값의 평균으로 판정
  // ssaMaxRetryCount 설정 값만큼 재시도하여 한번이라도 기준값(REAL 또는 FAKE)이 뜨면 기준값(REAL 또는 FAKE)로 판정
  ssaRetryType: 'ENSEMBLE',
  ssaRetryPivot: 0.5,
  // REAL/FAKE를 판정하는 fd_confidence 기준값 (wasm 배포 버전에 따라 다름) ※ 수정불가
  ssaMaxRetryCount: 0,
  // 최대 RETRY 회수설정 0이면 미사용

  // this.__debug()를 통해 찍은 메시지를 alert으로 띄울지 여부
  useDebugAlert: false,
  // WASM 리소스 갱신 여부
  force_wasm_reload: false,
  force_wasm_reload_flag: '',
  wasmResourceTimeout: -1,
  // WASM 리소스 load 시 최대 대기 시간, -1이면 무한 대기.

  // ocr config 설정: 키오스크 등 특정 목적으로 사용되는 경우 config 값 설정, 해당 없는 경우 빈값('')으로 설정
  ocr_config: '',
  ocrServerBaseUrl: 'https://quram.useb.co.kr',
  ocrServerUrlIdcardDriver: '',
  ocrServerUrlPassport: '',
  ocrServerUrlForeignPassport: '',
  ocrServerUrlAlien: '',
  ocrServerUrlAlienBack: '',
  ocrServerUrlVeteran: '',
  ocrServerParseKeyList: [],
  // ServerOCR 응답값에서 ocrResult로 추가할 키 목록
  useFakeImage: false,
  // ServerOCR 신분증 원본이미지 fake 처리 여부
  useRequestCameraBeforeModuleLoad: false // 카메라 권한 요청을 모듈 로드 전에 할지 여부 (기본값 false)
});
function defaultServerOCRPreprocessor(result) {
  return result;
}
export class OCRError extends Error {
  constructor(e, errorCode) {
    super(e);
    _defineProperty(this, "errorCode", void 0);
    _defineProperty(this, "name", void 0);
    this.errorCode = errorCode;
    this.name = (e === null || e === void 0 ? void 0 : e.name) || 'Error';
  }
}
class UseBOCR {
  /** public properties */

  /** private properties */

  // 임시
  // 임시

  // 수정불가
  // 수정불가
  // 수정불가

  // wasm resource 타이머 id
  // wasm resource 타이머 반환값 (Promise)
  // wasm resource timeout 여부

  // 하이브리드 모드 상태
  // 'NOT_STARTED' | 'SERVER_ONLY' | 'WASM_LOADING' | 'WASM_LOADED' | 'SERVER_WITH_BACKGROUND_LOADING'
  // 사용자가 토글을 직접 조작했는지 여부

  /** Default options */

  /** constructor */
  constructor() {
    _defineProperty(this, "IN_PROGRESS", {
      NONE: 'none',
      NOT_READY: 'not_ready',
      READY: 'ready',
      CARD_DETECT_SUCCESS: 'detect_success',
      CARD_DETECT_FAILED: 'detect_failed',
      MANUAL_CAPTURE_SUCCESS: 'manual_capture_success',
      MANUAL_CAPTURE_FAILED: 'manual_capture_failed',
      OCR_RECOGNIZED: 'recognized',
      OCR_RECOGNIZED_WITH_SSA: 'recognized_with_ssa',
      OCR_SUCCESS: 'ocr_success',
      OCR_SUCCESS_WITH_SSA: 'ocr_success_with_ssa',
      OCR_FAILED: 'ocr_failed'
    });
    _defineProperty(this, "OCR_STATUS", {
      NOT_READY: -1,
      READY: 0,
      OCR_SUCCESS: 1,
      DONE: 2
    });
    _defineProperty(this, "PRELOADING_STATUS", {
      NOT_STARTED: -1,
      STARTED: 0,
      DONE: 1
    });
    _defineProperty(this, "OCR_IMG_MODE", {
      WARPING: 0,
      CROPPING: 1,
      NONE: 2
    });
    _defineProperty(this, "OCR_IMG_MASK_MODE", {
      FALSE: 0,
      TRUE: 1
    });
    _defineProperty(this, "__debugMode", false);
    _defineProperty(this, "__OCREngine", null);
    _defineProperty(this, "__EncryptModule", null);
    _defineProperty(this, "__isSupportWasm", false);
    _defineProperty(this, "__isSupportSimd", false);
    _defineProperty(this, "__initialized", false);
    _defineProperty(this, "__preloaded", false);
    _defineProperty(this, "__preloadingStatus", this.PRELOADING_STATUS.NOT_STARTED);
    _defineProperty(this, "__preloadingPromise", null);
    _defineProperty(this, "__license", void 0);
    _defineProperty(this, "__ocrType", void 0);
    _defineProperty(this, "__ssaMode", false);
    _defineProperty(this, "__ocrStatus", this.OCR_STATUS.NOT_READY);
    _defineProperty(this, "__manualOCRMaxRetryCount", 10);
    _defineProperty(this, "__manualOCRRetryCount", 0);
    _defineProperty(this, "__ssaRetryCount", 0);
    _defineProperty(this, "__detectedCardQueue", []);
    _defineProperty(this, "__onSuccess", null);
    _defineProperty(this, "__onFailure", null);
    _defineProperty(this, "__onInProgressChange", null);
    _defineProperty(this, "__serverOCRPreprocessor", defaultServerOCRPreprocessor.bind(this));
    _defineProperty(this, "__ocrTypeList", ['idcard', 'driver', 'passport', 'foreign-passport', 'alien', 'alien-back', 'veteran', 'credit', 'idcard-ssa', 'driver-ssa', 'passport-ssa', 'foreign-passport-ssa', 'alien-ssa', 'veteran-ssa', 'barcode']);
    _defineProperty(this, "__ocrTypeNumberToString", new Map([['1', 'idcard'], ['2', 'driver'], ['3', 'passport'], ['4', 'foreign-passport'], ['5', 'alien'], ['5-1', 'alien'], ['5-2', 'alien'], ['5-3', 'alien'], ['6', 'alien-back'], ['13', 'veteran']]));
    _defineProperty(this, "__ocrStringToTypeNumber", new Map([['idcard', '1'], ['driver', '2'], ['passport', '3'], ['foreign-passport', '4'], ['alien', '5'], ['alien', '5-1'], ['alien', '5-2'], ['alien', '5-3'], ['alien-back', '6'], ['veteran', '13']]));
    _defineProperty(this, "__ocrResultIdcardKeySet", _.cloneDeep(OCRRESULT_KEY_SET.IDCARD));
    _defineProperty(this, "__ocrResultPassportKeySet", _.cloneDeep(OCRRESULT_KEY_SET.PASSPORT));
    _defineProperty(this, "__ocrResultAlienKeySet", _.cloneDeep(OCRRESULT_KEY_SET.ALIEN));
    _defineProperty(this, "__ocrResultVeteranKeySet", _.cloneDeep(OCRRESULT_KEY_SET.VETERAN));
    _defineProperty(this, "__ocrResultTruthKeySet", new Set(['truth', 'conf']));
    _defineProperty(this, "__pageEnd", false);
    _defineProperty(this, "__ocr", void 0);
    _defineProperty(this, "__canvas", void 0);
    _defineProperty(this, "__rotationCanvas", void 0);
    _defineProperty(this, "__video", void 0);
    _defineProperty(this, "__videoWrap", void 0);
    _defineProperty(this, "__guideBox", void 0);
    _defineProperty(this, "__guideBoxWrap", void 0);
    _defineProperty(this, "__maskBoxWrap", void 0);
    _defineProperty(this, "__preventToFreezeVideo", void 0);
    _defineProperty(this, "__customUIWrap", void 0);
    _defineProperty(this, "__topUI", void 0);
    _defineProperty(this, "__middleUI", void 0);
    _defineProperty(this, "__bottomUI", void 0);
    _defineProperty(this, "__previewUIWrap", void 0);
    _defineProperty(this, "__previewUI", void 0);
    _defineProperty(this, "__previewImage", void 0);
    _defineProperty(this, "__captureUIWrap", void 0);
    _defineProperty(this, "__captureUI", void 0);
    _defineProperty(this, "__switchUIWrap", void 0);
    _defineProperty(this, "__switchUI", void 0);
    _defineProperty(this, "__captureButton", void 0);
    _defineProperty(this, "__address", 0);
    _defineProperty(this, "__detected", false);
    _defineProperty(this, "__recovered", false);
    _defineProperty(this, "__Buffer", null);
    _defineProperty(this, "__resultBuffer", null);
    _defineProperty(this, "__maskInfoResultBuf", null);
    _defineProperty(this, "__PrevImage", null);
    _defineProperty(this, "__stringOnWasmHeap", null);
    _defineProperty(this, "__camSetComplete", false);
    _defineProperty(this, "__resolutionWidth", 0);
    _defineProperty(this, "__resolutionHeight", 0);
    _defineProperty(this, "__videoWidth", 0);
    _defineProperty(this, "__videoHeight", 0);
    _defineProperty(this, "__resourcesLoaded", false);
    _defineProperty(this, "__intervalTimer", void 0);
    _defineProperty(this, "__cameraPermissionTimeoutTimer", void 0);
    _defineProperty(this, "__cameraResourceRetryCount", 0);
    _defineProperty(this, "__requestAnimationFrameId", void 0);
    _defineProperty(this, "__stream", void 0);
    _defineProperty(this, "__duoCamera", null);
    _defineProperty(this, "__cameraScan", null);
    _defineProperty(this, "__destroyScannerCallback", null);
    _defineProperty(this, "__facingModeConstraint", 'environment');
    _defineProperty(this, "__uiOrientation", '');
    _defineProperty(this, "__prevUiOrientation", '');
    _defineProperty(this, "__videoOrientation", '');
    _defineProperty(this, "__throttlingResizeTimer", null);
    _defineProperty(this, "__throttlingResizeDelay", 500);
    _defineProperty(this, "__maxRetryCountGetAddress", 300);
    _defineProperty(this, "__retryCountGetAddress", 0);
    _defineProperty(this, "__deviceInfo", void 0);
    _defineProperty(this, "__isRotated90or270", false);
    _defineProperty(this, "__inProgressStep", this.IN_PROGRESS.NOT_READY);
    _defineProperty(this, "__previousInProgressStep", this.IN_PROGRESS.NONE);
    _defineProperty(this, "__isInProgressHandleResize", false);
    _defineProperty(this, "__guideBoxRatioByWidth", 1.0);
    _defineProperty(this, "__videoRatioByHeight", 0.9);
    _defineProperty(this, "__guideBoxReduceRatio", 0.8);
    _defineProperty(this, "__cropImageSizeWidth", 0);
    _defineProperty(this, "__cropImageSizeHeight", 0);
    _defineProperty(this, "__isSwitchToServerMode", false);
    _defineProperty(this, "__maxWasmResourceTimeout", 1000 * 60 * 60 * 24);
    _defineProperty(this, "__wasmResourceTimerId", void 0);
    _defineProperty(this, "__wasmResourceTimeoutFn", void 0);
    _defineProperty(this, "__isResourceTimeout", false);
    _defineProperty(this, "__hybridModeState", 'NOT_STARTED');
    _defineProperty(this, "__isManuallyToggled", false);
    _defineProperty(this, "__options", _objectSpread({}, OPTION_TEMPLATE));
    if (instance) return instance;
    instance = this;
    return instance;
  }

  /** public methods */
  preloading(onPreloaded) {
    var _this = this;
    return _asyncToGenerator(function* () {
      if (_this.isPreloaded()) {
        void 0;
        if (onPreloaded) onPreloaded();
        return;
      }
      if (!_this.__preloadingPromise) {
        void 0;
        _this.__preloadingPromise = _this.__preloadingWasm().finally(() => {
          _this.__preloadingPromise = null;
        });
      } else {
        void 0;
      }
      yield _this.__preloadingPromise;
      if (onPreloaded) onPreloaded();
    })();
  }
  isInitialized() {
    return this.__initialized;
  }
  isPreloaded() {
    return this.__preloaded;
  }
  getPreloadingStatus() {
    return this.__preloadingStatus;
  }
  isEncryptMode() {
    return this.__options.useEncryptMode || this.__options.useEncryptValueMode || this.__options.useEncryptOverallMode;
  }
  isCreditCard() {
    return this.__ocrType === 'credit';
  }
  isBarcode() {
    return this.__ocrType === 'barcode';
  }
  isUsebServerOCR() {
    return this.__options.ocrServerBaseUrl === 'https://quram.useb.co.kr';
  }
  showOCRLoadingUI() {
    var _detector$getOCREleme = detector.getOCRElements(),
      preloadingUIWrap = _detector$getOCREleme.preloadingUIWrap;
    if (preloadingUIWrap) {
      preloadingUIWrap.style.display = 'flex';
    }
  }
  hideOCRLoadingUI() {
    var _detector$getOCREleme2 = detector.getOCRElements(),
      preloadingUIWrap = _detector$getOCREleme2.preloadingUIWrap;
    if (preloadingUIWrap) {
      preloadingUIWrap.style.display = 'none';
    }
  }

  // 미사용 : wasm 레벨에서 암호화하여 불필요 해짐
  // encryptResult(review_result) {
  //   if (this.isCreditCard()) {
  //     return;
  //   }
  //
  //   if (this.isEncryptMode() && this.__isSupportWasm) {
  //     // prettier-ignore
  //     if (this.__options.useEncryptModeJSLevel) {
  //       const includeList = ['jumin', 'driver_number', 'passport_number', 'personal_number', 'mrz2'];
  //       const encrypted = {
  //         ocr_result: _.toPairs(_.pick(review_result.ocr_result, includeList)).reduce((acc, [key, value]) => {
  //           acc[key] = this.__encryptScanResult(value);
  //           return acc;
  //         }, {}),
  //         ocr_origin_image: this.__encryptScanResult(review_result.ocr_origin_image),
  //       };
  //
  //       review_result.ocr_result = {
  //         ...review_result.ocr_result,
  //         ...encrypted.ocr_result,
  //       };
  //       review_result.ocr_origin_image = encrypted.ocr_origin_image;
  //     } else if (this.__options.useEncryptAllMode) {
  //       const excludeList = [
  //         'complete',
  //         'result_scan_type',
  //         'color_point',
  //         'found_face',
  //         'specular_ratio',
  //         'start_time',
  //         'end_time',
  //         'fd_confidence',
  //         'id_truth',
  //         'id_truth_retry_count',
  //       ];
  //       const encrypted = {
  //         ocr_result: _.toPairs(_.omit(review_result.ocr_result, excludeList)).reduce((acc, [key, value]) => {
  //           acc[key] = this.__encryptScanResult(value);
  //           return acc;
  //         }, {}),
  //         ocr_origin_image: this.__encryptScanResult(review_result.ocr_origin_image),
  //         ocr_masking_image: this.__encryptScanResult(review_result.ocr_masking_image),
  //         ocr_face_image: this.__encryptScanResult(review_result.ocr_face_image),
  //       };
  //       review_result.encrypted = encrypted;
  //     } else if (this.__options.useEncryptOverallMode) {
  //       const excludeOcrResult = this.__options.encryptedOcrResultIdcardKeylist.includes('all') ? {} : _.omit(review_result.ocr_result, this.__options.encryptedOcrResultIdcardKeylist);
  //       const excludeOcrImage = this.__options.encryptedOcrResultPassportKeylist.includes('all') ? _.omit(review_result, [...this.__ocrResultPassportKeySet]) : _.omit(review_result, this.__options.encryptedOcrResultPassportKeylist);
  //       const encrypted = { ocr_result: excludeOcrResult, ...excludeOcrImage };
  //
  //       review_result.timestamp = Date.now();
  //       review_result.encrypted_overall = this.__encryptScanResult(JSON.stringify(encrypted));
  //     }
  //   }
  // }

  excludeOcrResult(ocr_result, excludeKeylist) {
    return _.omit(ocr_result, excludeKeylist);
  }
  excludeOcrImage(review_result, excludeKeylist) {
    return _.omit(review_result, excludeKeylist);
  }
  getOCREngine() {
    return this.__OCREngine;
  }
  getEncryptEngine() {
    return this.__EncryptModule;
  }
  init(settings) {
    var _settings = _.cloneDeep(settings);
    if (!!!_settings.licenseKey) throw new OCRError('License key is empty', 'WA001');
    this.__license = _settings.licenseKey;
    this.__setOptionResultKeyList(_settings);
    this.__setOptionServerOcrResultKeyList(_settings);
    var mergedOptions = _.merge({}, this.__options, _settings);
    this.setOption(mergedOptions);
    void 0;
    if (!this.isInitialized()) {
      this.__windowEventBind();
      this.__deviceInfo = detector.getOsVersion();
      void 0;
      this.__isSupportWasm = isSupportWasm();
      if (!this.__isSupportWasm) {
        throw new OCRError('WebAssembly is not supported. in this browser.', 'WA005');
      }
      this.__initialized = true;
    }
  }
  setOption(settings) {
    this.__options = settings;
  }
  getOption() {
    return this.__options;
  }
  getOcrType(type) {
    return this.__ocrTypeNumberToString.get(type);
  }
  getOcrTypeNumber(string) {
    return this.__ocrStringToTypeNumber.get(string);
  }
  getUIOrientation() {
    return this.__uiOrientation;
  }
  getVideoOrientation() {
    return this.__videoOrientation;
  }

  // async checkSwitchToServerMode() {
  //   if (this.__options.useManualSwitchToServerMode) {
  //     // 수동전환 on 이면 수동전환 우선
  //     return this.__isSwitchToServerMode;
  //   } else {
  //     // 수동전환 off 이면 자동전환 체크
  //     if (this.__options.useAutoSwitchToServerMode) {
  //       // 자동전환 on일때
  //       if (this.__isResourceTimeout) return true;

  //       // threshold를 0으로 사용할 때 즉시 전환
  //       if (parseFloat(this.__options.switchToServerThreshold) === 0) return true;

  //       // 성능 측정값을 기준으로 WASM or Server
  //       const [latencyPer100ms, measureReport] = await measure();
  //       this.__debug(measureReport);
  //       return latencyPer100ms > parseFloat(this.__options.switchToServerThreshold);
  //     } else {
  //       // 수동전환도 off, 자동전환 off
  //       return false;
  //     }
  //   }
  // }

  checkSwitchToServerMode() {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      // 타임아웃 발생 시 무조건 Server OCR
      if (_this2.__isResourceTimeout) {
        void 0;
        return true;
      }

      // 하이브리드 모드 우선 체크
      if (_this2.__options.useHybridMode) {
        // 사용자가 토글을 직접 조작한 경우 그 값 사용 (Manual)
        if (_this2.__isManuallyToggled) {
          return _this2.__isSwitchToServerMode;
        }
        // 수동 조작 안했으면 자동 판단 (Auto)
        return yield _this2.__checkHybridMode();
      }

      // 기존 로직
      if (_this2.__options.useManualSwitchToServerMode) {
        // 수동전환 on 이면 수동전환 우선
        return _this2.__isSwitchToServerMode;
      } else {
        // 수동전환 off 이면 자동전환 체크
        if (_this2.__options.useAutoSwitchToServerMode) {
          // 자동전환 on일때
          if (_this2.__isResourceTimeout) return true;

          // threshold를 0으로 사용할 때 즉시 전환
          if (parseFloat(_this2.__options.switchToServerThreshold) === 0) return true;

          // 성능 측정값을 기준으로 WASM or Server
          var _yield$measure = yield measure(),
            _yield$measure2 = _slicedToArray(_yield$measure, 2),
            latencyPer100ms = _yield$measure2[0],
            measureReport = _yield$measure2[1];
          _this2.__debug(measureReport);
          return latencyPer100ms > parseFloat(_this2.__options.switchToServerThreshold);
        } else {
          // 수동전환도 off, 자동전환 off
          return false;
        }
      }
    })();
  }

  // 하이브리드 모드 체크 로직
  __checkHybridMode() {
    var _this3 = this;
    return _asyncToGenerator(function* () {
      void 0;

      // 퍼포먼스 체크
      var _yield$measure3 = yield measure(),
        _yield$measure4 = _slicedToArray(_yield$measure3, 2),
        latencyPer100ms = _yield$measure4[0],
        measureReport = _yield$measure4[1];
      _this3.__debug(measureReport);
      var threshold = parseFloat(_this3.__options.switchToServerThreshold);
      if (latencyPer100ms > threshold) {
        // 퍼포먼스 체크 실패 (저사양)
        void 0;
        _this3.__hybridModeState = 'SERVER_ONLY';
        // Server OCR 전환 (WASM 리소스 다운 X)
        return true;
      }

      // 퍼포먼스 체크 성공 (고사양)
      void 0;
      _this3.__hybridModeState = 'WASM_LOADING';
      // WASM OCR 시도
      return false;
    })();
  }

  // 백그라운드 로딩 함수
  __continueWasmLoadingInBackground(initializeOCREngine) {
    var _this4 = this;
    void 0;

    // Promise를 저장해서 중복 호출 방지
    if (this.__backgroundWasmLoadingPromise) {
      return;
    }
    this.__backgroundWasmLoadingPromise = initializeOCREngine.then(/*#__PURE__*/function () {
      var _ref = _asyncToGenerator(function* (engine) {
        _this4.__OCREngine = engine;
        _this4.__OCREngine.onRuntimeInitialized = /*#__PURE__*/function () {
          var _ref2 = _asyncToGenerator(function* (_) {
            void 0;
          });
          return function (_x1) {
            return _ref2.apply(this, arguments);
          };
        }();
        yield _this4.__OCREngine.onRuntimeInitialized();
        _this4.__resourcesLoaded = true;
        _this4.__hybridModeState = 'WASM_LOADED';
        void 0;

        // 토글 UI동적 생성
        _this4.__showDelayedToggleButton();
      });
      return function (_x0) {
        return _ref.apply(this, arguments);
      };
    }()).catch(e => {
      void 0;
      this.__backgroundWasmLoadingPromise = null;
    });
  }

  // 토글 UI 동적 표시 함수
  __showDelayedToggleButton() {
    var _this$__switchUI;
    void 0;

    // switchUIWrap이 없으면 오류
    if (!this.__switchUIWrap || !this.__switchUI) {
      void 0;
      return;
    }

    // 체크박스 상태를 현재 모드에 맞게 설정
    var switchCheckbox = (_this$__switchUI = this.__switchUI) === null || _this$__switchUI === void 0 ? void 0 : _this$__switchUI.getElementsByTagName('input')[0];
    if (switchCheckbox) {
      switchCheckbox.checked = this.__isSwitchToServerMode;
      void 0;
    }

    // 토글 UI 표시
    this.__setStyle(this.__switchUIWrap, {
      display: 'flex'
    });

    // 이벤트 리스너 바인딩
    this.__bindSwitchUIEvent();
  }
  __bindSwitchUIEvent() {
    var _this$__switchUI2;
    var switchCheckbox = (_this$__switchUI2 = this.__switchUI) === null || _this$__switchUI2 === void 0 ? void 0 : _this$__switchUI2.getElementsByTagName('input')[0];
    if (!switchCheckbox) {
      void 0;
      return;
    }

    // 이미 이벤트가 바인딩되었는지 체크
    // if (switchCheckbox.dataset.eventBound === 'true') {
    //   console.log('Switch event already bound, skip');
    //   return;
    // }

    if (switchCheckbox.dataset.eventBound === 'true') {
      void 0;
      switchCheckbox.dataset.eventBound = 'false';
      // 기존 리스너는 once: true라서 자동으로 제거됨
    }
    var _this_ = this;
    var __onClickSwitchUI = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(function* (event) {
        _this_.__isSwitchToServerMode = event.target.checked;
        _this_.__isManuallyToggled = true;
        clearTimeout(_this_.__requestAnimationFrameId);
        void 0;
        yield _this_.restartOCR(_this_.__ocrType, _this_.__onSuccess, _this_.__onFailure, _this_.__onInProgressChange, _this_.__serverOCRPreprocessor, true);
      });
      return function __onClickSwitchUI(_x10) {
        return _ref3.apply(this, arguments);
      };
    }();
    switchCheckbox.addEventListener('click', __onClickSwitchUI, {
      once: true
    });
    // 중복 방지 플래그
    switchCheckbox.dataset.eventBound = 'true';
    void 0;
  }
  __setOptionResultKeyList(settings) {
    var ocrResultKeylistStringToIter = (str, keyIter) => str.toLowerCase().replace(/\s/g, '').split(',').filter(k => keyIter.has(k));
    var ocrResultIdcardKeylist = typeof settings.ocrResultIdcardKeylist === 'string' ? ocrResultKeylistStringToIter(settings.ocrResultIdcardKeylist, this.__ocrResultIdcardKeySet) : [...this.__ocrResultIdcardKeySet];
    var encryptedOcrResultIdcardKeylist = typeof settings.encryptedOcrResultIdcardKeylist === 'string' ? ocrResultKeylistStringToIter(settings.encryptedOcrResultIdcardKeylist, this.__ocrResultIdcardKeySet) : [...this.__ocrResultIdcardKeySet];
    var ocrResultPassportKeylist = typeof settings.ocrResultPassportKeylist === 'string' ? ocrResultKeylistStringToIter(settings.ocrResultPassportKeylist, this.__ocrResultPassportKeySet) : [...this.__ocrResultPassportKeySet];
    var encryptedOcrResultPassportKeylist = typeof settings.encryptedOcrResultPassportKeylist === 'string' ? ocrResultKeylistStringToIter(settings.encryptedOcrResultPassportKeylist, this.__ocrResultPassportKeySet) : [...this.__ocrResultPassportKeySet];
    var ocrResultAlienKeylist = typeof settings.ocrResultAlienKeylist === 'string' ? ocrResultKeylistStringToIter(settings.ocrResultAlienKeylist, this.__ocrResultAlienKeySet) : [...this.__ocrResultAlienKeySet];
    var encryptedOcrResultAlienKeylist = typeof settings.encryptedOcrResultAlienKeylist === 'string' ? ocrResultKeylistStringToIter(settings.encryptedOcrResultAlienKeylist, this.__ocrResultAlienKeySet) : [...this.__ocrResultAlienKeySet];
    var ocrResultVeteranKeylist = typeof settings.ocrResultVeteranKeylist === 'string' ? ocrResultKeylistStringToIter(settings.ocrResultVeteranKeylist, this.__ocrResultVeteranKeySet) : [...this.__ocrResultVeteranKeySet];
    var encryptedOcrResultVeteranKeylist = typeof settings.encryptedOcrResultVeteranKeylist === 'string' ? ocrResultKeylistStringToIter(settings.encryptedOcrResultVeteranKeylist, this.__ocrResultVeteranKeySet) : [...this.__ocrResultVeteranKeySet];
    settings.ocrResultIdcardKeylist = ocrResultIdcardKeylist;
    settings.encryptedOcrResultIdcardKeylist = encryptedOcrResultIdcardKeylist;
    settings.ocrResultPassportKeylist = ocrResultPassportKeylist;
    settings.encryptedOcrResultPassportKeylist = encryptedOcrResultPassportKeylist;
    settings.ocrResultAlienKeylist = ocrResultAlienKeylist;
    settings.encryptedOcrResultAlienKeylist = encryptedOcrResultAlienKeylist;
    settings.ocrResultVeteranKeylist = ocrResultVeteranKeylist;
    settings.encryptedOcrResultVeteranKeylist = encryptedOcrResultVeteranKeylist;
  }
  __setOptionServerOcrResultKeyList(settings) {
    if (!!settings.ocrServerParseKeyList) {
      settings.ocrServerParseKeyList = settings.ocrServerParseKeyList.replace(/\s/g, '').split(',');
    }
  }
  startOCR(type, onSuccess, onFailure) {
    var _arguments = arguments,
      _this5 = this;
    return _asyncToGenerator(function* () {
      var onInProgressChange = _arguments.length > 3 && _arguments[3] !== undefined ? _arguments[3] : null;
      var serverOCRPreprocessor = _arguments.length > 4 ? _arguments[4] : undefined;
      if (!!!type || !!!onSuccess || !!!onFailure) {
        void 0;
        return;
      }
      _this5.__isSwitchToServerMode = yield _this5.checkSwitchToServerMode();
      if (_this5.__duoCamera) _this5.__closeCamera();
      var scan = {
        stopped: false,
        onStop: null,
        failure: null
      };
      _this5.__cameraScan = scan;
      _this5.__ocrType = type;
      _this5.__ssaMode = _this5.__ocrType.indexOf('-ssa') > -1;
      _this5.__onSuccess = onSuccess.bind(_this5);
      _this5.__onFailure = onFailure.bind(_this5);
      _this5.__onInProgressChange = onInProgressChange && typeof onInProgressChange === 'function' ? onInProgressChange.bind(_this5) : null;
      _this5.__serverOCRPreprocessor = serverOCRPreprocessor && typeof serverOCRPreprocessor === 'function' ? serverOCRPreprocessor.bind(_this5) : defaultServerOCRPreprocessor.bind(_this5);
      if (_this5.__onInProgressChange) {
        if (_this5.__options.useTopUI) {
          _this5.__topUI = detector.getOCRElements().topUI;
        }
        if (_this5.__options.useMiddleUI) {
          _this5.__middleUI = detector.getOCRElements().middleUI;
        }
        if (_this5.__options.useBottomUI) {
          _this5.__bottomUI = detector.getOCRElements().bottomUI;
        }
      }
      yield _this5.__changeStage(_this5.IN_PROGRESS.NOT_READY);
      if (!_this5.isInitialized()) {
        throw new OCRError('Not initialized!', 'WA011');
      }
      try {
        _this5.__preprocess();
        yield _this5.__setupDomElements();

        // 옵션에 따라 카메라 권한 요청과 모듈 로드 순서 분기
        if (_this5.__options.useRequestCameraBeforeModuleLoad) {
          yield _this5.__proceedCameraPermission();
          if (_this5.__isSwitchToServerMode) {
            yield _this5.__startScanServer(scan);
          } else {
            yield _this5.__startScanWasm(scan);
          }
        } else {
          if (_this5.__isSwitchToServerMode) {
            // serverMode
            // TODO : 서버 모드일때 wasm 암호화를 하더라도 JS에서 평문값을 받는순간 메모리에 남기때문의 무의미
            // if (this.isEncryptMode() && this.__isSupportWasm) {
            //   await this.__preloadingWasm(); // 서버모드 이지만 암호화 하기위해 wasm을 preloading 함
            // }
            yield _this5.__startScanServerWithCamera(scan);
          } else {
            yield _this5.__startScanWasmWithCamera(scan);
          }
        }
      } catch (e) {
        if ((e === null || e === void 0 ? void 0 : e.errorCode) === 'SE001') {
          if (_this5.__options.useHybridMode && _this5.__isResourceTimeout) {
            void 0;
            _this5.__isSwitchToServerMode = true;
            yield _this5.startOCR(type, onSuccess, onFailure, onInProgressChange, serverOCRPreprocessor);
          } else {
            yield _this5.startOCR(type, onSuccess, onFailure, onInProgressChange, serverOCRPreprocessor);
          }
          return;
        } else {
          void 0;
          if (Object.values(QURAM_RESOURCE_ERROR_CODE).includes(e === null || e === void 0 ? void 0 : e.errorCode)) {
            try {
              yield _this5.__onFailureProcess(e.errorCode, e, e.message);
            } finally {
              _this5.__closeCamera();
            }
          }
        }
      } finally {
        // await this.stopOCR();
      }
    })();
  }
  stopOCR() {
    var _this6 = this;
    return _asyncToGenerator(function* () {
      return new Promise(/*#__PURE__*/function () {
        var _ref4 = _asyncToGenerator(function* (resolve) {
          yield _this6.cleanup();
          _this6.__closeCamera();
          _this6.__onSuccess = null;
          _this6.__onFailure = null;
          resolve();
        });
        return function (_x11) {
          return _ref4.apply(this, arguments);
        };
      }());
    })();
  }
  setIgnoreComplete(val) {
    this.__OCREngine.setIgnoreComplete(val);
  }

  // 미사용 : wasm 레벨에서 암호화하여 불필요 해짐
  // encrypt(plainStr) {
  //   return this.__encryptScanResult(plainStr);
  // }

  restartOCR(ocrType, onSuccess, onFailure, onInProgressChange, serverOCRPreprocessor) {
    var _arguments2 = arguments,
      _this7 = this;
    return _asyncToGenerator(function* () {
      var isSwitchMode = _arguments2.length > 5 && _arguments2[5] !== undefined ? _arguments2[5] : false;
      if (!_this7.__camSetComplete) {
        void 0;
        return;
      }
      if (isSwitchMode) {
        yield _this7.stopOCR();
      } else {
        _this7.__closeCamera();
      }
      yield _this7.startOCR(ocrType, onSuccess, onFailure, onInProgressChange, serverOCRPreprocessor);
    })();
  }

  /** private methods */
  __waitPreloaded() {
    var _this8 = this;
    return _asyncToGenerator(function* () {
      var waitingRetryCount = 0;
      return new Promise((resolve, reject) => {
        var check = () => {
          var preloadingStatus = _this8.getPreloadingStatus();
          setTimeout(/*#__PURE__*/_asyncToGenerator(function* () {
            if (_this8.isPreloaded()) {
              resolve();
            } else if (!_this8.isPreloaded() && preloadingStatus === _this8.PRELOADING_STATUS.NOT_STARTED) {
              reject(new OCRError('[Network Error] Load to WASM Resource failed with timeout', 'SE001'));
            } else {
              waitingRetryCount++;
              void 0;
              check();
            }
          }), 500);
        };
        check();
      });
    })();
  }
  __preprocess() {
    var convertTypeToInteger = function convertTypeToInteger(option, defaultValue) {
      return isNaN(parseInt(option)) ? defaultValue : parseInt(option);
    };
    var convertTypeToFloat = function convertTypeToFloat(option, defaultValue) {
      return isNaN(parseFloat(option)) ? defaultValue : parseFloat(option);
    };
    var convertTypeToBoolean = function convertTypeToBoolean(option, defaultValue) {
      if (typeof option === 'string') {
        return option === 'true' ? true : defaultValue;
      } else {
        return option;
      }
    };
    var getOptionKeyListByType = (targetObj, targetType) => {
      if (targetType === 'boolean') {
        return Object.keys(targetObj).filter(value => {
          return typeof targetObj[value] === targetType;
        });
      } else if (targetType === 'integer') {
        return Object.keys(targetObj).filter(value => {
          return typeof targetObj[value] === 'number' && Number.isInteger(targetObj[value]);
        });
      } else if (targetType === 'float') {
        return Object.keys(targetObj).filter(value => {
          return typeof targetObj[value] === 'number' && !Number.isInteger(targetObj[value]);
        });
      } else {
        return [];
      }
    };

    // boolean type list 가져오기
    var booleanTypeOptions = getOptionKeyListByType(OPTION_TEMPLATE, 'boolean');
    void 0;

    // number type list 가져오기
    var integerTypeOptions = getOptionKeyListByType(OPTION_TEMPLATE, 'integer');
    void 0;

    // float type list 가져오기
    var floatTypeOptions = getOptionKeyListByType(OPTION_TEMPLATE, 'float');
    void 0;

    // boolean type 인 옵션에 string 값이 들어간 경우 boolean 변환 처리
    booleanTypeOptions.forEach(key => {
      this.__options[key] = convertTypeToBoolean(this.__options[key], OPTION_TEMPLATE[key]);
    });

    // integer type 인 옵션에 string 값이 들어간 경우 integer 변환 처리
    integerTypeOptions.forEach(key => {
      this.__options[key] = convertTypeToInteger(this.__options[key], OPTION_TEMPLATE[key]);
    });

    // float type 인 옵션에 string 값이 들어간 경우 float 변환 처리
    floatTypeOptions.forEach(key => {
      this.__options[key] = convertTypeToFloat(this.__options[key], OPTION_TEMPLATE[key]);
    });
    if (this.isEncryptMode() && this.__options.ssaMaxRetryCount > 0) {
      this.__options.ssaMaxRetryCount = 0;
      void 0;
    }
  }
  __windowEventBind() {
    var _this_ = this;
    if (/iphone|ipod|ipad/.test(window.navigator.userAgent.toLowerCase())) {
      var skipTouchActionforZoom = ev => {
        if (ev.touches.length > 1) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
        }
      };
      window.addEventListener('touchstart', skipTouchActionforZoom, {
        passive: false
      });
      window.addEventListener('touchmove', skipTouchActionforZoom, {
        passive: false
      });
      window.addEventListener('touchend', skipTouchActionforZoom, {
        passive: false
      });
    }
    window.onbeforeunload = function () {
      _this_.__pageEnd = true;
      _this_.cleanup();
    };
    var handleResize = /*#__PURE__*/function () {
      var _ref6 = _asyncToGenerator(function* () {
        _this_.__throttlingResizeTimer = null;
        if (!_this_.__ocrType || _this_.__duoCamera) return;
        if (!_this_.__isInProgressHandleResize) {
          _this_.__isInProgressHandleResize = true;
          void 0;
          _this_.__isInProgressHandleResize = false;
          yield _this_.restartOCR(_this_.__ocrType, _this_.__onSuccess, _this_.__onFailure, _this_.__onInProgressChange, _this_.__serverOCRPreprocessor);
        } else {
          void 0;
        }
      });
      return function handleResize() {
        return _ref6.apply(this, arguments);
      };
    }();
    window.addEventListener('resize', /*#__PURE__*/_asyncToGenerator(function* () {
      if (!_this_.__duoCamera && !_this_.__throttlingResizeTimer) {
        _this_.__throttlingResizeTimer = setTimeout(handleResize, _this_.__throttlingResizeDelay);
      }
    }));
  }
  __debug(msg) {
    if (this.__options.useDebugAlert) {
      void 0;
    } else {
      void 0;
    }
  }
  __sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  __blobToBase64(blob) {
    return new Promise((resolve, _) => {
      var reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  }
  __base64toBlob(base64) {
    // convert base64 to raw binary data held in a string
    // doesn't handle URLEncoded DataURIs - see SO answer #6850276 for code that does this
    var byteString = atob(base64.split(',')[1]);

    // separate out the mime component
    var mimeString = base64.split(',')[0].split(':')[1].split(';')[0];

    // write the bytes of the string to an ArrayBuffer
    var ab = new ArrayBuffer(byteString.length);
    var ia = new Uint8Array(ab);
    for (var i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new Blob([ab], {
      type: mimeString
    });
  }
  __removeMimeType(base64) {
    var mimeType = /data:image\/(?:jpe?g|png|gif|);base64,/i;
    var result = mimeType.exec(base64);
    return result ? base64.slice(result.index + result[0].length) : base64;
  }
  __compressBase64Image(base64, options, constantNumber) {
    var _this9 = this;
    return _asyncToGenerator(function* () {
      if (base64 === null) return null;
      var blobFile = _this9.__base64toBlob(base64);
      var compressed = yield ImageUtil.compressImage(blobFile, options, constantNumber);
      var compressionRatio = Math.round((1 - compressed.size / blobFile.size) * 10000) / 100;
      void 0;
      return yield _this9.__blobToBase64(compressed);
    })();
  }

  /** 라이센스 키를 heap 에 allocation */
  __getStringOnWasmHeap() {
    if (!!!this.__license) {
      throw new OCRError('License Key is empty', 'WA001');
    }
    var lengthBytes = this.__OCREngine.lengthBytesUTF8(this.__license) + 1;
    this.__stringOnWasmHeap = this.__OCREngine._malloc(lengthBytes);
    this.__OCREngine.stringToUTF8(this.__license, this.__stringOnWasmHeap, lengthBytes);
    return this.__stringOnWasmHeap;
  }

  // 미사용 : wasm 레벨에서 암호화하여 불필요 해짐
  // __encryptScanResult(ocrResult) {
  //   let stringOnWasmHeap = null;
  //   try {
  //     if (typeof ocrResult === 'number' || typeof ocrResult === 'boolean') ocrResult = ocrResult.toString();
  //     if (ocrResult === '') return '';
  //     if (typeof ocrResult !== 'string' && !!!ocrResult) {
  //       throw new Error('ocrResult is empty');
  //     }
  //     const jsonString = ocrResult;
  //     const lengthBytes = this.__OCREngine.lengthBytesUTF8(jsonString) + 1;
  //     stringOnWasmHeap = this.__OCREngine._malloc(lengthBytes);
  //     this.__OCREngine.stringToUTF8(jsonString, stringOnWasmHeap, lengthBytes);
  //
  //     return this.__OCREngine.encryptResult(stringOnWasmHeap);
  //   } finally {
  //     if (stringOnWasmHeap) {
  //       this.__OCREngine._free(stringOnWasmHeap);
  //       stringOnWasmHeap = null;
  //     }
  //   }
  // }

  __setVideoResolution(videoElement) {
    var _this0 = this;
    return _asyncToGenerator(function* () {
      var isSupportedResolution = false;
      var resolutionText = 'not ready';
      if (!_this0.__camSetComplete) {
        return {
          isSupportedResolution,
          resolutionText
        };
      }
      if (videoElement.videoWidth === 0 && videoElement.videoHeight === 0) {
        yield _this0.__changeStage(_this0.IN_PROGRESS.NOT_READY);
        return {
          isSupportedResolution,
          resolutionText
        };
      }
      resolutionText = videoElement.videoWidth + 'x' + videoElement.videoHeight;
      if (videoElement.videoWidth === 1080 && videoElement.videoHeight === 1920 || videoElement.videoWidth === 1920 && videoElement.videoHeight === 1080) {
        isSupportedResolution = true;
      } else if (videoElement.videoWidth === 1280 && videoElement.videoHeight === 720 || videoElement.videoWidth === 720 && videoElement.videoHeight === 1280) {
        isSupportedResolution = true;
      } else if (videoElement.videoWidth === 1080 && videoElement.videoHeight === 1080 || videoElement.videoWidth === 720 && videoElement.videoHeight === 720) {
        isSupportedResolution = true;
      } else {
        videoElement.srcObject = null;
        isSupportedResolution = false;
      }
      _this0.__videoWidth = videoElement.videoWidth;
      _this0.__videoHeight = videoElement.videoHeight;
      return {
        isSupportedResolution,
        resolutionText
      };
    })();
  }
  __getScannerAddress(ocrType) {
    if (!this.__ocrTypeList.includes(ocrType)) throw new OCRError('Unsupported OCR type', 'WA003');
    try {
      var address = 0;
      var destroyCallback = null;
      var stringOnWasmHeap = this.__getStringOnWasmHeap();
      switch (ocrType) {
        // OCR
        case 'idcard':
        case 'driver':
        case 'idcard-ssa':
        case 'driver-ssa':
        case 'barcode':
          address = this.__OCREngine.getIDCardScanner(stringOnWasmHeap);
          destroyCallback = () => this.__OCREngine.destroyIDCardScanner(address);
          break;
        case 'passport':
        case 'foreign-passport':
        case 'passport-ssa':
        case 'foreign-passport-ssa':
          address = this.__OCREngine.getPassportScanner(stringOnWasmHeap);
          destroyCallback = () => this.__OCREngine.destroyPassportScanner(address);
          break;
        case 'alien':
        case 'alien-back':
        case 'alien-ssa':
          address = this.__OCREngine.getAlienScanner(stringOnWasmHeap);
          destroyCallback = () => this.__OCREngine.destroyAlienScanner(address);
          break;
        case 'veteran':
        case 'veteran-ssa':
          address = this.__OCREngine.getVeteransScanner(stringOnWasmHeap);
          destroyCallback = () => this.__OCREngine.destroyVeteransScanner(address);
          break;
        case 'credit':
          address = this.__OCREngine.getCreditScanner(stringOnWasmHeap);
          destroyCallback = () => this.__OCREngine.destroyCreditScanner(address);
          break;
        default:
          throw new OCRError('Scanner does not exists', 'WA002');
      }
      if (this.__options.ocr_config !== '') {
        this.__setOcrConfig(this.__options.ocr_config);
        void 0;
      }
      if (address === 0) {
        if (this.__maxRetryCountGetAddress === this.__retryCountGetAddress) {
          throw new OCRError('Wrong License Key', 'WA001');
        }
        this.__retryCountGetAddress++;
      }
      return [address, destroyCallback];
    } catch (e) {
      // TODO : License Issue인 경우 에러 값을 받아서 error 로그를 찍을 수 있게 요청필요 (임시 N번 이상 address를 못받으면 강제 에러)
      void 0;
      if (e.errorCode) {
        throw e;
      }
      throw new OCRError('Cannot find Scanner address : ' + e, 'WA004');
    }
  }
  __getBuffer() {
    if (!this.__Buffer) {
      this.__Buffer = this.__OCREngine._malloc(this.__resolutionWidth * this.__resolutionHeight * 4);
    }
    if (!this.__resultBuffer) {
      this.__resultBuffer = this.__OCREngine._malloc(4096);
    }
    if (this.__options.useMaskInfo) {
      if (!this.__maskInfoResultBuf) {
        this.__maskInfoResultBuf = this.__OCREngine._malloc(4096);
      }
    }
    return [this.__Buffer, this.__resultBuffer, this.__maskInfoResultBuf];
  }

  /** Free buffer */
  __destroyBuffer() {
    if (this.__Buffer) {
      this.__OCREngine._free(this.__Buffer);
      this.__Buffer = null;
    }
    this.__destroyResultBuffer();
    this.__destroyMaskInfoResultBuffer();
  }
  __destroyResultBuffer() {
    if (this.__resultBuffer !== null) {
      this.__OCREngine._free(this.__resultBuffer);
      this.__resultBuffer = null;
    }
  }
  __destroyMaskInfoResultBuffer() {
    if (this.__maskInfoResultBuf !== null) {
      this.__OCREngine._free(this.__maskInfoResultBuf);
      this.__maskInfoResultBuf = null;
    }
  }

  /** Free PrevImage buffer */
  __destroyPrevImage() {
    if (this.__PrevImage !== null) {
      this.__OCREngine._free(this.__PrevImage);
      this.__PrevImage = null;
    }
  }

  /** free string heap buffer */
  __destroyStringOnWasmHeap() {
    if (this.__stringOnWasmHeap) {
      this.__OCREngine._free(this.__stringOnWasmHeap);
      this.__stringOnWasmHeap = null;
    }
  }

  /** free scanner address */
  __destroyScannerAddress() {
    if (this.__destroyScannerCallback) {
      this.__destroyScannerCallback();
      this.__destroyScannerCallback = null;
    }
  }
  __destroyEncryptedScanResult() {
    if (this.__OCREngine && this.isEncryptMode()) {
      this.__OCREngine.destroyEncryptedResult();
    }
  }
  __setValidation(validation) {
    this.__OCREngine.setNumberValidation(validation);
  }
  __setOcrConfig(config) {
    this.__OCREngine.setConfig(config);
  }
  __getOcrConfig() {
    return this.__OCREngine.getConfig();
  }
  __isVideoResolutionCompatible(videoElement) {
    var _this1 = this;
    return _asyncToGenerator(function* () {
      var _yield$_this1$__setVi = yield _this1.__setVideoResolution(videoElement),
        isSupportedResolution = _yield$_this1$__setVi.isSupportedResolution,
        resolutionText = _yield$_this1$__setVi.resolutionText;
      if (!isSupportedResolution) {
        if (resolutionText !== 'not ready') {
          void 0;
        }
      }
      return isSupportedResolution;
    })();
  }
  __getRotationDegree() {
    if (this.isEncryptMode()) {
      this.__options.rotationDegree = 0;
      void 0;
    }
    return (this.__options.rotationDegree % 360 + 360) % 360;
  }
  __getMirrorMode() {
    return this.__options.mirrorMode;
  }
  __applyVideoTransform(video, rotation) {
    var mirror = this.__getMirrorMode() ? 'rotateY(180deg)' : '';
    var rotate = [90, 270].includes(rotation) ? "rotate(".concat(rotation, "deg)") : '';
    var transform = [mirror, rotate].filter(Boolean).join(' ');
    this.__setStyle(video, {
      '-webkit-transform': transform,
      '-moz-transform': transform,
      '-o-transform': transform,
      '-ms-transform': transform,
      transform
    });
  }
  __isServerOcrMode() {
    return this.__isSwitchToServerMode;
  }
  __drawCameraCrop(canvas, video, sourceRect, width, height, rotation) {
    var rotated = rotation === 270;
    canvas.setAttribute('width', rotated ? height : width);
    canvas.setAttribute('height', rotated ? width : height);
    var context = canvas.getContext('2d', {
      willReadFrequently: true
    });
    if (rotated) {
      context.setTransform(0, -1, 1, 0, 0, width);
    }
    context.drawImage(video, ...sourceRect, 0, 0, width, height);
    return context.getImageData(0, 0, canvas.width, canvas.height);
  }
  __cropImageFromVideo() {
    var _this10 = this;
    return _asyncToGenerator(function* () {
      var camera = _this10.__duoCamera;
      var frame = camera === null || camera === void 0 ? void 0 : camera.getFrame();
      if (!_this10.__camSetComplete || camera && !frame) return [null, null, null];
      var _ref8 = [_this10.__resolutionWidth, _this10.__resolutionHeight],
        calcResolution_w = _ref8[0],
        calcResolution_h = _ref8[1];
      var _detector$getOCREleme3 = detector.getOCRElements(),
        video = _detector$getOCREleme3.video,
        canvas = _detector$getOCREleme3.canvas,
        rotationCanvas = _detector$getOCREleme3.rotationCanvas;
      if (!video) {
        void 0;
        return [null, null, null];
      }

      // source image (or video)
      // ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
      // ┃     ┊ sy                              ┃
      // ┃┈┈┈┈ ┏━━━━━━━━━━━━━━━┓ ┊               ┃
      // ┃ sx  ┃               ┃ ┊               ┃
      // ┃     ┃               ┃ ┊ sHeight       ┃
      // ┃     ┃               ┃ ┊               ┃               destination canvas
      // ┃     ┗━━━━━━━━━━━━━━━┛ ┊               ┃━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
      // ┃     ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈                 ┃    ┊                           ┃
      // ┃           sWidth                      ┃    ┊ dy                        ┃
      // ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛    ┏━━━━━━━━━━━━━━━┓ ┊         ┃
      //                                  ┃┈┈┈┈┈┈┈┈┈┈┈┃               ┃ ┊         ┃
      //                                  ┃    dx     ┃               ┃ ┊ dHeight ┃
      //                                  ┃           ┃               ┃ ┊         ┃
      //                                  ┃           ┗━━━━━━━━━━━━━━━┛ ┊         ┃
      //                                  ┃           ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈           ┃
      //                                  ┃                 dWidth                ┃
      //                                  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
      // drawImage(image, dx, dy)
      // drawImage(image, dx, dy, dWidth, dHeight)
      // drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
      // https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage

      var calcCanvas = canvas;
      var calcVideoWidth = video.videoWidth || 0;
      var calcVideoHeight = video.videoHeight || 0;
      var calcVideoClientWidth = video.clientWidth || 0;
      var calcVideoClientHeight = video.clientHeight || 0;
      if (calcVideoWidth === 0 || calcVideoHeight === 0) {
        void 0;
        return [null, null, null];
      }
      var calcCropImageSizeWidth = _this10.__cropImageSizeWidth;
      var calcCropImageSizeHeight = _this10.__cropImageSizeHeight;
      var calcVideoOrientation = _this10.__videoOrientation;
      var isAlienBack = _this10.__ocrType === 'alien-back';
      if (_this10.__isRotated90or270) {
        var _ref9 = [calcCropImageSizeHeight, calcCropImageSizeWidth];
        calcCropImageSizeWidth = _ref9[0];
        calcCropImageSizeHeight = _ref9[1];
        var _ref0 = [calcResolution_h, calcResolution_w];
        calcResolution_w = _ref0[0];
        calcResolution_h = _ref0[1];
        calcCanvas = rotationCanvas;
        calcVideoOrientation = _this10.__videoOrientation === 'portrait' ? 'landscape' : 'portrait';
      }
      var calcMaxSWidth = 99999;
      var calcMaxSHeight = 99999;
      if (_this10.__uiOrientation === 'portrait') {
        if (calcVideoOrientation === _this10.__uiOrientation) {
          // 세로 UI / 세로 카메라
          calcMaxSWidth = calcVideoWidth;
          calcMaxSHeight = calcVideoHeight;
        } else {
          // 세로 UI / 가로 카메라
          calcMaxSHeight = calcVideoHeight;
        }
      } else {
        if (calcVideoOrientation === _this10.__uiOrientation) {
          // 가로 UI / 가로 카메라
          calcMaxSHeight = calcVideoHeight;
        } else {
          // 가로 UI / 세로 카메라
          calcMaxSWidth = calcVideoWidth;
          calcMaxSHeight = calcVideoHeight;
        }
      }
      var sx, sy;
      var ratio = calcVideoWidth / calcVideoClientWidth;
      var sWidth = Math.min(Math.round(calcCropImageSizeWidth * ratio), calcMaxSWidth);
      var sHeight = Math.min(Math.round(calcCropImageSizeHeight * ratio), calcMaxSHeight);
      sx = Math.max(Math.round((calcVideoClientWidth - calcCropImageSizeWidth) / 2 * ratio), 0);
      sy = Math.max(Math.round((calcVideoClientHeight - calcCropImageSizeHeight) / 2 * ratio), 0);
      if (_this10.__options.useOriginImageSquareRatio) {
        sx = sy = 0;
        var _ref1 = [Math.min(calcVideoWidth, calcResolution_w), Math.min(calcVideoHeight, calcResolution_h)];
        sWidth = _ref1[0];
        sHeight = _ref1[1];
      }
      if (isAlienBack) {
        var _ref10 = [calcResolution_h, calcResolution_w];
        calcResolution_w = _ref10[0];
        calcResolution_h = _ref10[1];
      }
      var imgData = _this10.__drawCameraCrop(calcCanvas, video, [sx, sy, sWidth, sHeight], calcResolution_w, calcResolution_h, frame === null || frame === void 0 ? void 0 : frame.rotation);
      var useDataURL = false;
      if (isAlienBack) {
        useDataURL = true;
      } else {
        if (_this10.isEncryptMode() && !_this10.__isServerOcrMode()) {
          void 0;
        } else {
          useDataURL = true;
        }
      }
      var imgDataUrl = useDataURL ? calcCanvas.toDataURL('image/jpeg') : '';
      if (isAlienBack) {
        var _yield$_this10$__rota = yield _this10.__rotate(imgData, imgDataUrl, 270);
        var _yield$_this10$__rota2 = _slicedToArray(_yield$_this10$__rota, 2);
        imgData = _yield$_this10$__rota2[0];
        imgDataUrl = _yield$_this10$__rota2[1];
      }
      if (camera && camera.getFrame() !== frame) return [null, null, null];
      if (!camera && _this10.__isRotated90or270) return yield _this10.__rotate(imgData, imgDataUrl, _this10.__getRotationDegree());
      return [imgData, imgDataUrl];
    })();
  }
  __cropFakeImageFromVideo() {
    var _this11 = this;
    return _asyncToGenerator(function* () {
      var camera = _this11.__duoCamera;
      var frame = camera === null || camera === void 0 ? void 0 : camera.getFrame();
      if (!_this11.__camSetComplete || camera && !frame) return [null, null, null];
      var resolutionWidth = 1280;
      var resolutionHeight = 720;
      var calcResolution_w = resolutionWidth,
        calcResolution_h = resolutionHeight;
      var _detector$getOCREleme4 = detector.getOCRElements(),
        video = _detector$getOCREleme4.video,
        canvas = _detector$getOCREleme4.canvas,
        rotationCanvas = _detector$getOCREleme4.rotationCanvas;
      if (!video) {
        void 0;
        return [null, null, null];
      }

      // source image (or video)
      // ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
      // ┃     ┊ sy                              ┃
      // ┃┈┈┈┈ ┏━━━━━━━━━━━━━━━┓ ┊               ┃
      // ┃ sx  ┃               ┃ ┊               ┃
      // ┃     ┃               ┃ ┊ sHeight       ┃
      // ┃     ┃               ┃ ┊               ┃               destination canvas
      // ┃     ┗━━━━━━━━━━━━━━━┛ ┊               ┃━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
      // ┃     ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈                 ┃    ┊                           ┃
      // ┃           sWidth                      ┃    ┊ dy                        ┃
      // ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛    ┏━━━━━━━━━━━━━━━┓ ┊         ┃
      //                                  ┃┈┈┈┈┈┈┈┈┈┈┈┃               ┃ ┊         ┃
      //                                  ┃    dx     ┃               ┃ ┊ dHeight ┃
      //                                  ┃           ┃               ┃ ┊         ┃
      //                                  ┃           ┗━━━━━━━━━━━━━━━┛ ┊         ┃
      //                                  ┃           ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈           ┃
      //                                  ┃                 dWidth                ┃
      //                                  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
      // drawImage(image, dx, dy)
      // drawImage(image, dx, dy, dWidth, dHeight)
      // drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
      // https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage

      var calcCanvas = canvas;
      var calcVideoWidth = video.videoWidth || 0;
      var calcVideoHeight = video.videoHeight || 0;
      var calcVideoClientWidth = video.clientWidth || 0;
      var calcVideoClientHeight = video.clientHeight || 0;
      if (calcVideoWidth === 0 || calcVideoHeight === 0) {
        void 0;
        return [null, null, null];
      }
      var calcCropImageSizeWidth = _this11.__cropImageSizeWidth;
      var calcCropImageSizeHeight = _this11.__cropImageSizeHeight;
      var calcVideoOrientation = _this11.__videoOrientation;
      var isAlienBack = _this11.__ocrType === 'alien-back';
      if (_this11.__isRotated90or270) {
        var _ref11 = [calcCropImageSizeHeight, calcCropImageSizeWidth];
        calcCropImageSizeWidth = _ref11[0];
        calcCropImageSizeHeight = _ref11[1];
        var _ref12 = [calcResolution_h, calcResolution_w];
        calcResolution_w = _ref12[0];
        calcResolution_h = _ref12[1];
        calcCanvas = rotationCanvas;
        calcVideoOrientation = _this11.__videoOrientation === 'portrait' ? 'landscape' : 'portrait';
      }
      var calcMaxSWidth = 99999;
      var calcMaxSHeight = 99999;
      if (_this11.__uiOrientation === 'portrait') {
        if (calcVideoOrientation === _this11.__uiOrientation) {
          // 세로 UI / 세로 카메라
          calcMaxSWidth = calcVideoWidth;
          calcMaxSHeight = calcVideoHeight;
        } else {
          // 세로 UI / 가로 카메라
          calcMaxSHeight = calcVideoHeight;
        }
      } else {
        if (calcVideoOrientation === _this11.__uiOrientation) {
          // 가로 UI / 가로 카메라
          calcMaxSHeight = calcVideoHeight;
        } else {
          // 가로 UI / 세로 카메라
          calcMaxSWidth = calcVideoWidth;
          calcMaxSHeight = calcVideoHeight;
        }
      }
      var sx, sy;
      var ratio = calcVideoWidth / calcVideoClientWidth;
      var sWidth = Math.min(Math.round(calcCropImageSizeWidth * ratio), calcMaxSWidth);
      var sHeight = Math.min(Math.round(calcCropImageSizeHeight * ratio), calcMaxSHeight);
      sx = Math.max(Math.round((calcVideoClientWidth - calcCropImageSizeWidth) / 2 * ratio), 0);
      sy = Math.max(Math.round((calcVideoClientHeight - calcCropImageSizeHeight) / 2 * ratio), 0);
      if (_this11.__options.useOriginImageSquareRatio) {
        sx = sy = 0;
        var _ref13 = [Math.min(calcVideoWidth, calcResolution_w), Math.min(calcVideoHeight, calcResolution_h)];
        sWidth = _ref13[0];
        sHeight = _ref13[1];
      }
      if (isAlienBack) {
        var _ref14 = [calcResolution_h, calcResolution_w];
        calcResolution_w = _ref14[0];
        calcResolution_h = _ref14[1];
      }
      var shuffleCanvas = document.createElement('canvas');
      // Normalize the camera pixels before applying the existing fake-image row layout.
      var _this11$__drawCameraC = _this11.__drawCameraCrop(shuffleCanvas, video, [sx, sy, sWidth, sHeight], calcResolution_w, calcResolution_h, frame === null || frame === void 0 ? void 0 : frame.rotation),
        data = _this11$__drawCameraC.data,
        width = _this11$__drawCameraC.width,
        height = _this11$__drawCameraC.height;
      calcCanvas.setAttribute('width', height);
      calcCanvas.setAttribute('height', width);
      var calcContext = calcCanvas.getContext('2d');
      var newImageData = calcContext.getImageData(0, 0, height, width);
      newImageData.data.set(data);
      calcContext.putImageData(newImageData, 0, 0);
      var imgData = newImageData.data;
      var imgDataUrl = calcCanvas.toDataURL('image/png');
      if (isAlienBack) {
        var _yield$_this11$__rota = yield _this11.__rotate(imgData, imgDataUrl, 270);
        var _yield$_this11$__rota2 = _slicedToArray(_yield$_this11$__rota, 2);
        imgData = _yield$_this11$__rota2[0];
        imgDataUrl = _yield$_this11$__rota2[1];
      }
      if (camera && camera.getFrame() !== frame) return [null, null, null];
      if (!camera && _this11.__isRotated90or270) return yield _this11.__rotate(imgData, imgDataUrl, _this11.__getRotationDegree());
      return [imgData, imgDataUrl];
    })();
  }
  __rotate(imgData, imgDataUrl, degree) {
    return _asyncToGenerator(function* () {
      return new Promise(resolve => {
        if (degree === 0) {
          resolve([imgData, imgDataUrl]);
        }
        var img = new Image();
        var tempCanvas = document.createElement('canvas');
        img.src = imgDataUrl;
        img.addEventListener('load', /*#__PURE__*/_asyncToGenerator(function* () {
          // canvas = rotationCanvas;
          var tempContext = tempCanvas.getContext('2d');
          tempCanvas.style.position = 'absolute';
          if ([90, 270].includes(degree)) {
            tempCanvas.width = img.height;
            tempCanvas.height = img.width;
          } else if ([0, 180].includes(degree)) {
            tempCanvas.width = img.width;
            tempCanvas.height = img.height;
          }
          if (degree === 90) tempContext.translate(img.height, 0);else if (degree === 180) tempContext.translate(img.width, img.height);else if (degree === 270) tempContext.translate(0, img.width);
          tempContext.rotate(degree * Math.PI / 180);
          tempContext.drawImage(img, 0, 0);
          var newImageData = [90, 270].includes(degree) ? tempContext.getImageData(0, 0, img.height, img.width) : tempContext.getImageData(0, 0, img.width, img.height);
          resolve([newImageData, tempCanvas.toDataURL('image/jpeg')]);
          tempContext.restore();
        }));
      });
    })();
  }
  __isCardboxDetected(address) {
    var _arguments3 = arguments,
      _this12 = this;
    return _asyncToGenerator(function* () {
      var boxType = _arguments3.length > 1 && _arguments3[1] !== undefined ? _arguments3[1] : 0;
      var retryImg = _arguments3.length > 2 && _arguments3[2] !== undefined ? _arguments3[2] : null;
      if (!address || address < 0) {
        return [false, null];
      }
      try {
        var imgData;
        var imgDataUrl = null;
        var _this12$__getBuffer = _this12.__getBuffer(),
          _this12$__getBuffer2 = _slicedToArray(_this12$__getBuffer, 1),
          buffer = _this12$__getBuffer2[0];
        if (retryImg !== null) {
          imgData = retryImg;
        } else {
          var _yield$_this12$__crop = yield _this12.__cropImageFromVideo();
          var _yield$_this12$__crop2 = _slicedToArray(_yield$_this12$__crop, 2);
          imgData = _yield$_this12$__crop2[0];
          imgDataUrl = _yield$_this12$__crop2[1];
        }
        if (!!!imgData) {
          return [false, null];
        }
        _this12.__OCREngine.HEAP8.set(imgData.data, buffer);
        var kor = false,
          alien = false,
          passport = false,
          barcode = false;
        switch (_this12.__ocrType) {
          case 'idcard':
          case 'driver':
          case 'idcard-ssa':
          case 'driver-ssa':
          case 'veteran':
          case 'veteran-ssa':
            kor = true;
            break;
          case 'passport':
          case 'passport-ssa':
          case 'foreign-passport':
          case 'foreign-passport-ssa':
            passport = true;
            break;
          case 'alien':
          case 'alien-back':
          case 'alien-ssa':
            alien = true;
            break;
          case 'credit':
            // nothing
            break;
          case 'barcode':
            barcode = true;
            break;
          default:
            throw new OCRError('Unsupported OCR type', 'WA003');
        }
        var result = null;
        if (kor || passport || alien) {
          result = _this12.__OCREngine.detect_idcard_opt(buffer, _this12.__resolutionWidth, _this12.__resolutionHeight, address, kor, alien, passport);
        } else if (barcode) {
          result = _this12.__OCREngine.detect_barcode(buffer, _this12.__resolutionWidth, _this12.__resolutionHeight, address);
        } else {
          result = _this12.__OCREngine.detect_idcard(buffer, _this12.__resolutionWidth, _this12.__resolutionHeight, address, boxType);
        }

        // console.log('isCardboxDetected result -=-----', result)
        return [!!result, imgData, imgDataUrl];
      } catch (e) {
        var message = 'Card detection error : ' + e;
        if (e.toString().includes('memory')) {
          void 0;
        } else {
          void 0;
          if (e.errorCode) {
            throw e;
          }
          throw new OCRError(message, '');
        }
      }
    })();
  }
  __startRecognition(address, ocrType, ssaMode, isSetIgnoreComplete, imgData, imgDataUrl, scan) {
    var _this13 = this;
    return _asyncToGenerator(function* () {
      try {
        if (address === null) {
          return '';
        } else if (address === -1) {
          return 'checkValidation Fail';
        }
        var rawData = null;
        var ocrResult = null;
        if (!_this13.__ocrTypeList.includes(ocrType)) throw new OCRError('Unsupported OCR type', 'WA003');
        var recognition = /*#__PURE__*/function () {
          var _ref16 = _asyncToGenerator(function* (isSetIgnoreComplete) {
            var _ocrResult, _ocrResult$ocr_result, _ocrResult2, _ocrResult2$ocr_resul;
            if (isSetIgnoreComplete) {
              yield _this13.__isCardboxDetected(address, 0, imgData);
              if (scan !== null && scan !== void 0 && scan.stopped) return false;
            }
            switch (ocrType) {
              case 'idcard':
              case 'driver':
              case 'idcard-ssa':
              case 'driver-ssa':
                rawData = _this13.__OCREngine.scanIDCard(address, 0);
                break;
              case 'passport':
              case 'foreign-passport':
              case 'passport-ssa':
              case 'foreign-passport-ssa':
                rawData = _this13.__OCREngine.scanPassport(address, 0);
                break;
              case 'alien':
              case 'alien-ssa':
                rawData = _this13.__OCREngine.scanAlien(address, 0);
                break;
              case 'alien-back':
                rawData = _this13.__OCREngine.scanAlienBack(address, 0);
                break;
              case 'credit':
                rawData = _this13.__OCREngine.scanCredit(address, 0);
                break;
              case 'veteran':
              case 'veteran-ssa':
                rawData = _this13.__OCREngine.scanVeterans(address, 0);
                break;
              case 'barcode':
                rawData = _this13.__OCREngine.scanBarcode(address, 0);
                break;
              default:
                throw new OCRError('Scanner does not exists', 'WA002');
            }

            // TODO: 신용카드는 아직 key:value 형태로 변환 안되어 있음
            if (_this13.isCreditCard()) {
              if (rawData === null || rawData === '' || rawData === 'false' || rawData[0] === 'false') {
                return false;
              } else {
                var _yield$_this13$__getR = yield _this13.__getResultImages(ocrType, address),
                  originImage = _yield$_this13$__getR.originImage;
                ocrResult = {
                  ocr_result: rawData,
                  ocr_origin_image: originImage
                };
                return true;
              }
            } else if (_this13.isBarcode()) {
              if (rawData !== 'complete:false') {
                rawData = _this13.__stringToJson(rawData);
                ocrResult = {
                  ocr_result: rawData
                };
              }
            } else {
              if (rawData !== 'complete:false') {
                rawData = _this13.__stringToJson(rawData);

                // Pii encrypt 일때만 포멧이 다름
                if (_this13.isEncryptMode() && _this13.__options.useEncryptMode) {
                  ocrResult = {
                    ocr_result: rawData,
                    ocr_origin_image: rawData.ocr_origin_image,
                    ocr_masking_image: rawData.ocr_masking_image,
                    ocr_face_image: rawData.ocr_face_image
                  };
                  delete ocrResult.ocr_result.ocr_origin_image;
                  delete ocrResult.ocr_result.ocr_masking_image;
                  delete ocrResult.ocr_result.ocr_face_image;
                } else {
                  var ocrResultTmp = _objectSpread(_objectSpread({}, rawData.ocr_result), rawData);
                  delete ocrResultTmp.ocr_result;
                  ocrResult = {
                    ocr_result: ocrResultTmp,
                    ocr_origin_image: _this13.__ocrImageGuard(ocrResultTmp.ocr_origin_image),
                    ocr_masking_image: _this13.__ocrImageGuard(ocrResultTmp.ocr_masking_image),
                    ocr_face_image: _this13.__ocrImageGuard(ocrResultTmp.ocr_face_image)
                  };
                  delete ocrResult.ocr_result.ocr_origin_image;
                  delete ocrResult.ocr_result.ocr_masking_image;
                  delete ocrResult.ocr_result.ocr_face_image;

                  // valueEncryptMode 일때 포멧 맞춰주기
                  if (_this13.isEncryptMode() && _this13.__options.useEncryptValueMode) {
                    var encryptedOcrResult = _objectSpread({}, ocrResult.ocr_result.encrypted);
                    var encrypted = {
                      ocr_result: encryptedOcrResult,
                      ocr_origin_image: encryptedOcrResult.ocr_origin_image,
                      ocr_masking_image: encryptedOcrResult.ocr_masking_image,
                      ocr_face_image: encryptedOcrResult.ocr_face_image
                    };
                    delete encrypted.ocr_result.ocr_origin_image;
                    delete encrypted.ocr_result.ocr_masking_image;
                    delete encrypted.ocr_result.ocr_face_image;
                    ocrResult.encrypted = encrypted;
                    delete ocrResult.ocr_result.encrypted;
                  } else if (_this13.isEncryptMode() && _this13.__options.useEncryptOverallMode) {
                    ocrResult.encrypted_overall = ocrResult.ocr_result.encrypted_overall;
                    delete ocrResult.ocr_result.encrypted_overall;
                  }
                }

                // overall 인 경우만 timestamp 처리 /
                if (_this13.isEncryptMode() && _this13.__options.useEncryptOverallMode) {
                  ocrResult.timestamp = ocrResult.ocr_result.timestamp;
                  delete ocrResult.ocr_result.timestamp;
                } else {
                  delete ocrResult.ocr_result.timestamp;
                }
              }
            }
            if (((_ocrResult = ocrResult) === null || _ocrResult === void 0 ? void 0 : (_ocrResult$ocr_result = _ocrResult.ocr_result) === null || _ocrResult$ocr_result === void 0 ? void 0 : _ocrResult$ocr_result.complete) !== 'undefined' && ((_ocrResult2 = ocrResult) === null || _ocrResult2 === void 0 ? void 0 : (_ocrResult2$ocr_resul = _ocrResult2.ocr_result) === null || _ocrResult2$ocr_resul === void 0 ? void 0 : _ocrResult2$ocr_resul.complete) === 'true') {
              return true;
            } else {
              if (!isSetIgnoreComplete) return false;
              if (_this13.__manualOCRRetryCount < _this13.__manualOCRMaxRetryCount && _this13.__detectedCardQueue.length > 0) {
                // detectedCardQueue에서 한장을 꺼내서 갱신한다.
                // 저장되어있는 이미지의 숫자가 retry 보다 작은경우 대비하여 %를 사용함
                var queueIdx = _this13.__manualOCRRetryCount % _this13.__detectedCardQueue.length;
                imgData = _this13.__detectedCardQueue[queueIdx];
                _this13.__manualOCRRetryCount++;
                return yield recognition(isSetIgnoreComplete);
              } else {
                // 사진 한장으로 OCR 실패 (popup 내리고 setIgnoreComplete(false) 처리?
                _this13.__manualOCRRetryCount = 0;
                _this13.setIgnoreComplete(false);
                _this13.__blurCaptureButton(); // 팝업이 내려갈때 처리되지만 미리 처리
                yield _this13.__changeStage(_this13.IN_PROGRESS.MANUAL_CAPTURE_FAILED, false, imgDataUrl);
                if (scan !== null && scan !== void 0 && scan.stopped) return false;
                _this13.__setStyle(detector.getOCRElements().video, {
                  display: ''
                });
                return false;
              }
            }
          });
          return function recognition(_x12) {
            return _ref16.apply(this, arguments);
          };
        }();
        // end of function recognition()

        if ((yield recognition(isSetIgnoreComplete)) && !(scan !== null && scan !== void 0 && scan.stopped)) {
          if (ssaMode) {
            yield _this13.__changeStage(_this13.IN_PROGRESS.OCR_RECOGNIZED_WITH_SSA, false, ocrResult.ocr_masking_image);
          } else {
            yield _this13.__changeStage(_this13.IN_PROGRESS.OCR_RECOGNIZED);
          }
          return ocrResult;
        } else {
          return false;
        }
      } catch (e) {
        void 0;
        if (e.errorCode) {
          throw e;
        }
        throw new OCRError('Recognition error : ' + e, 'WA006');
      }
    })();
  }
  __getResultImages(ocrType, address) {
    var _this14 = this;
    return _asyncToGenerator(function* () {
      var originImageMode;
      if (_this14.isCreditCard()) {
        originImageMode = _this14.OCR_IMG_MODE.CROPPING;
      } else if (_this14.__options.useImageCropping) {
        originImageMode = _this14.OCR_IMG_MODE.CROPPING;
      } else if (_this14.__options.useImageWarping) {
        originImageMode = _this14.OCR_IMG_MODE.WARPING;
      } else {
        originImageMode = _this14.OCR_IMG_MODE.NONE;
      }
      var originImage;
      if (!_this14.isCreditCard() && _this14.isEncryptMode()) {
        originImage = _this14.__getPiiEncryptImageBase64(address, _this14.OCR_IMG_MASK_MODE.FALSE, originImageMode);
        void 0;
      } else {
        originImage = yield _this14.__getImageBase64(address, _this14.OCR_IMG_MASK_MODE.FALSE, originImageMode);
      }
      var maskImageMode;
      var maskImage = null;
      var faceImage = null;
      if (!_this14.isCreditCard()) {
        if (_this14.__options.useImageCropping) {
          maskImageMode = _this14.OCR_IMG_MODE.CROPPING;
        } else {
          maskImageMode = _this14.OCR_IMG_MODE.WARPING;
        }
        if (_this14.isEncryptMode()) {
          maskImage = _this14.__getPiiEncryptImageBase64(address, _this14.OCR_IMG_MASK_MODE.TRUE, maskImageMode);
          faceImage = _this14.__options.useFaceImage ? _this14.__getPiiEncryptImageBase64(address, null, originImageMode, 'face') : null;
        } else {
          maskImage = yield _this14.__getImageBase64(address, _this14.OCR_IMG_MASK_MODE.TRUE, maskImageMode);
          maskImage = maskImage === 'data:' ? null : maskImage;
          faceImage = _this14.__options.useFaceImage ? yield _this14.__getImageBase64(address, null, originImageMode, 'face') : null;
        }
      }
      return {
        originImage,
        maskImage,
        faceImage
      };
    })();
  }
  __startTruth(ocrType, address, scan) {
    return new Promise((resolve, reject) => {
      var _this$__getBuffer = this.__getBuffer(),
        _this$__getBuffer2 = _slicedToArray(_this$__getBuffer, 2),
        resultBuffer = _this$__getBuffer2[1];
      if (ocrType.indexOf('-ssa') === -1) {
        // TODO: worker를 사용하여 메인(UI 랜더링) 스레드가 멈추지 않도록 처리 필요 (현재 loading UI 띄우면 애니메이션 멈춤)
        // TODO: setTimeout 으로 나누더라도 효과 없음 setTimeout 지우고, worker로 변경 필요
        reject(new OCRError("SSA Mode is true. but, ocrType is invalid : ".concat(ocrType), 'SE001'));
        return;
      }
      setTimeout(() => {
        if (scan !== null && scan !== void 0 && scan.stopped) {
          resolve();
          return;
        }
        try {
          var ssaResult = this.__OCREngine.scanTruth(address, resultBuffer);
          resolve(ssaResult);
        } catch (e) {
          // Emscripten C++ 예외는 숫자 포인터로 전달될 수 있음
          var detail = e instanceof Error ? e.message : "WASM exception: ".concat(String(e));
          reject(new OCRError("SSA scanTruth error: ".concat(detail), 'WA012'));
        }
      }, 500);
    });
  }
  __csvToObject(str) {
    var pairs = str.split(';');
    var obj = {};
    for (var i = 0; i < pairs.length; i++) {
      var pair = pairs[i].split(':');
      if (pair.length === 2) obj[pair[0]] = pair[1];
    }
    return obj;
  }
  __stringToJson(str) {
    var obj = {};
    var keyValuePairs = str.match(/\w+:(?:\([^)]*\)|[^;]*)/g);
    if (keyValuePairs) {
      for (var i = 0; i < keyValuePairs.length; i++) {
        var pair = keyValuePairs[i].split(':');
        var key = pair[0].trim();
        var value = pair.slice(1).join(':').trim();
        if (value.startsWith('(') && value.endsWith(')')) {
          var subStr = value.substring(1, value.length - 1); // 서브 문자열 추출
          var subObj = this.__stringToJson(subStr); // 재귀적으로 서브 오브젝트 변환
          obj[key] = subObj;
        } else {
          obj[key] = value;
        }
      }
    }
    return obj;
  }
  __getMaskInfo(address) {
    if (address == null) {
      return '';
    } else if (address === -1) {
      return 'checkValidation Fail';
    }
    var _this$__getBuffer3 = this.__getBuffer(),
      _this$__getBuffer4 = _slicedToArray(_this$__getBuffer3, 3),
      maskInfoResultBuf = _this$__getBuffer4[2];
    var result = null;
    result = this.__OCREngine.getMaskRect(address, maskInfoResultBuf);
    if (result == null || result === '') {
      void 0;
    }

    // this.__destroyMaskInfoResultBuffer();

    return result === null ? null : this.__csvToObject(result);
  }
  __startTruthRetry(ocrType, address, imgData, scan) {
    var _this15 = this;
    return _asyncToGenerator(function* () {
      yield _this15.__isCardboxDetected(address, 0, imgData);
      if (scan !== null && scan !== void 0 && scan.stopped) return;
      // await this.__startRecognition(address, ocrType, true);      // for 성능을 위해 진행 X
      return yield _this15.__startTruth(ocrType, address, scan);
    })();
  }
  __setCameraPermissionTimeoutTimer() {
    var _this16 = this;
    this.__clearCameraPermissionTimeoutTimer();
    this.__cameraPermissionTimeoutTimer = setTimeout(/*#__PURE__*/_asyncToGenerator(function* () {
      // 1초 delay 후 실행
      yield _this16.__proceedCameraPermission();
    }), this.__options.cameraResourceRequestRetryInterval);
  }
  __watchDuoCamera(video) {
    var _this17 = this;
    var stream = this.__stream;
    var track = stream === null || stream === void 0 ? void 0 : stream.getVideoTracks()[0];
    if (!isDuoRearCamera(window, track) || this.__getRotationDegree() !== 0) return false;
    var scan = this.__cameraScan;
    var fail = (code, error, message) => {
      if (this.__duoCamera !== camera) return;
      var onFailure = this.__onFailure;
      var report = Promise.resolve().then(() => {
        if (onFailure && this.__onFailure === onFailure) {
          return this.__onFailureProcess(code, error, message);
        }
      }).catch(failure => void 0);
      if (scan) scan.failure = report;
      this.__closeCamera();
    };
    var camera = observeDuoCamera({
      video,
      stream,
      track,
      container: this.__ocr,
      captureButton: this.__captureButton,
      applyLayout: function () {
        var _applyLayout = _asyncToGenerator(function* (_ref18) {
          var rotation = _ref18.rotation,
            width = _ref18.width,
            height = _ref18.height;
          if (_this17.__duoCamera !== camera) return;
          var isFirstLayout = !_this17.__camSetComplete;
          var rotated = rotation !== 0;
          if (_this17.__isRotated90or270 !== rotated || _this17.__videoWidth !== width || _this17.__videoHeight !== height) {
            _this17.__detectedCardQueue = [];
          }
          _this17.__videoWidth = width;
          _this17.__videoHeight = height;
          _this17.__videoOrientation = width < height ? 'portrait' : 'landscape';
          _this17.__isRotated90or270 = rotated;
          _this17.__camSetComplete = true;
          _this17.checkUIOrientation();
          _this17.__setStyle(video, {
            width: '100%',
            height: 'auto'
          });
          _this17.__applyVideoTransform(video, rotation);
          if (_this17.__options.showCanvasPreview) {
            _this17.__setStyle(_this17.__canvas, {
              display: rotated ? 'none' : ''
            });
            _this17.__setStyle(_this17.__rotationCanvas, {
              display: rotated ? '' : 'none'
            });
          }
          var ready = isFirstLayout ? _this17.__changeStage(_this17.IN_PROGRESS.READY) : null;
          yield Promise.all([ready, _this17.__adjustStyle()]);
        });
        function applyLayout(_x13) {
          return _applyLayout.apply(this, arguments);
        }
        return applyLayout;
      }(),
      onEnded: () => fail('E403', new Error('Camera stream is unavailable'), 'Camera stream is unavailable'),
      onError: error => fail('E999', error, 'Unknown Camera Error Occured')
    });
    this.__duoCamera = camera;
    video.muted = true;
    video.play().catch(error => {
      if (error.name !== 'AbortError') fail('E999', error, 'Unknown Camera Error Occured');
    });
    return true;
  }
  __proceedCameraPermission() {
    var _this18 = this;
    return _asyncToGenerator(function* () {
      try {
        _this18.__clearCameraPermissionTimeoutTimer();

        // useRequestCameraBeforeModuleLoad 기능 사용 시 카메라 요청에서 stage 변경
        if (_this18.__options.useRequestCameraBeforeModuleLoad) {
          yield _this18.__changeStage(_this18.IN_PROGRESS.NOT_READY);
        }
        var isPassport = _this18.__ocrType.includes('passport');
        yield _this18.__setupVideo(isPassport);
        var _detector$getOCREleme5 = detector.getOCRElements(),
          video = _detector$getOCREleme5.video;
        if (video) {
          // const [track] = this.__stream.getVideoTracks();
          // const capability = track.getCapabilities();
          // console.debug('CardScan__initialize capability', capability);
          if ('srcObject' in video) {
            video.srcObject = _this18.__stream;
          } else {
            // Avoid using this in new browsers, as it is going away.
            video.src = window.URL.createObjectURL(_this18.__stream);
          }
          if (_this18.__watchDuoCamera(video)) {
            _this18.exitFullscreen(video);
            return;
          }
          video.addEventListener('loadedmetadata', () => {
            // console.debug('proceedCameraPermission - onloadedmetadata');
            video.play();
          });
          video.addEventListener('canplay', /*#__PURE__*/_asyncToGenerator(function* () {
            void 0;

            // video element style 설정
            _this18.__videoOrientation = video.videoWidth / video.videoHeight < 1 ? 'portrait' : 'landscape';
            void 0;
            void 0;
            void 0;
            _this18.__camSetComplete = true;
            yield _this18.__changeStage(_this18.IN_PROGRESS.READY);
            yield _this18.__adjustStyle();
          }));
          _this18.exitFullscreen(video);
        } else {
          yield _this18.__changeStage(_this18.IN_PROGRESS.NOT_READY);
          _this18.__closeCamera();
        }
      } catch (e) {
        void 0;
        if (e.name === 'NotAllowedError') {
          var errorMessage = 'Camera Access Permission is not allowed';
          void 0;
          void 0;
          _this18.__onFailureProcess('E403', e, errorMessage);
        } else if (e.name === 'NotReadableError') {
          // 다른곳에서 카메라 자원을 사용중
          yield _this18.__changeStage(_this18.IN_PROGRESS.NOT_READY);
          _this18.stopStream();
          if (_this18.__options.cameraResourceRequestRetryLimit < 0) {
            // 카메라 리소스 재요청 횟수제한 없음
            _this18.__cameraResourceRetryCount += 1;
            _this18.__setCameraPermissionTimeoutTimer(); // 재귀 호출
          } else {
            if (_this18.__options.cameraResourceRequestRetryLimit > _this18.__cameraResourceRetryCount) {
              _this18.__cameraResourceRetryCount += 1;
              _this18.__setCameraPermissionTimeoutTimer(); // 재귀 호출
            } else {
              var _errorMessage = 'Camera permissions were granted, but Failed to acquire Camera resources.';
              _this18.__onFailureProcess('E403', e, _errorMessage);
            }
          }
        } else if (e.name === 'NotFoundError') {
          // 기기에 연결된 카메라가 없음
          var _errorMessage2 = 'Camera Not Found';
          void 0;
          void 0;
          _this18.__onFailureProcess('E404', e, _errorMessage2);
        } else if (e.name === 'OverconstrainedError') {
          var _errorMessage3 = "Camera resolution over: ".concat(e.constraint);
          void 0;
          void 0;
          _this18.__onFailureProcess('E400', e, _errorMessage3);
        } else if (e.name === 'UnsupportedError') {
          // navigator.mediaDevices WebAPI가 없음
          var _errorMessage4 = e.message;
          void 0;
          void 0;
          _this18.__onFailureProcess('E400', e, _errorMessage4);
        } else {
          var _errorMessage5 = 'Unknown Error Occured';
          void 0;
          void 0;
          _this18.__onFailureProcess('E999', e, _errorMessage5);
        }
      }
    })();
  }
  __setStyle(el, style) {
    if (el && style) {
      Object.assign(el.style, style);
    }
  }
  __changeOCRStatus(val) {
    switch (val) {
      // OCR
      case this.IN_PROGRESS.NOT_READY:
        this.__ocrStatus = this.OCR_STATUS.NOT_READY;
        break;
      case this.IN_PROGRESS.READY:
        this.__ocrStatus = this.OCR_STATUS.READY;
        break;
      case this.IN_PROGRESS.OCR_RECOGNIZED:
      case this.IN_PROGRESS.OCR_RECOGNIZED_WITH_SSA:
        this.__ocrStatus = this.OCR_STATUS.OCR_SUCCESS;
        break;
      case this.IN_PROGRESS.OCR_SUCCESS:
      case this.IN_PROGRESS.OCR_SUCCESS_WITH_SSA:
      case this.IN_PROGRESS.OCR_FAILED:
        this.__ocrStatus = this.OCR_STATUS.DONE;
        break;
    }
  }
  __changeStage(val) {
    var _arguments4 = arguments,
      _this19 = this;
    return _asyncToGenerator(function* () {
      var forceUpdate = _arguments4.length > 1 && _arguments4[1] !== undefined ? _arguments4[1] : false;
      var recognizedImage = _arguments4.length > 2 && _arguments4[2] !== undefined ? _arguments4[2] : null;
      if (_this19.__previousInProgressStep === val && forceUpdate === false) {
        return;
      }
      _this19.__changeOCRStatus(val);
      _this19.__previousInProgressStep = val;
      _this19.__inProgressStep = val;
      var _detector$getOCREleme6 = detector.getOCRElements(),
        guideBox = _detector$getOCREleme6.guideBox,
        maskBoxWrap = _detector$getOCREleme6.maskBoxWrap,
        captureButton = _detector$getOCREleme6.captureButton;
      var style = {
        borderWidth: _this19.__options.frameBorderStyle.width + 'px',
        borderStyle: _this19.__options.frameBorderStyle.style,
        borderRadius: _this19.__options.frameBorderStyle.radius + 'px',
        borderColor: _this19.__options.frameBorderStyle[val]
      };
      if (guideBox) {
        _this19.__setStyle(guideBox, style);
      }
      if (_this19.__options.useMaskFrameColorChange) {
        if (!!_this19.__options.showClipFrame) {
          void 0;
        } else {
          var _maskBoxWrap$querySel;
          maskBoxWrap === null || maskBoxWrap === void 0 ? void 0 : (_maskBoxWrap$querySel = maskBoxWrap.querySelector('#maskBoxOuter')) === null || _maskBoxWrap$querySel === void 0 ? void 0 : _maskBoxWrap$querySel.setAttribute('fill', _this19.__options.maskFrameStyle[val]);
        }
      }
      if (_this19.__options.useCaptureUI) {
        var _captureButton$queryS, _captureButton$queryS2;
        captureButton === null || captureButton === void 0 ? void 0 : (_captureButton$queryS = captureButton.querySelector('#captureButton')) === null || _captureButton$queryS === void 0 ? void 0 : _captureButton$queryS.setAttribute('fill', _this19.__options.captureButtonStyle['base_color']);
        captureButton === null || captureButton === void 0 ? void 0 : (_captureButton$queryS2 = captureButton.querySelector('#captureButton')) === null || _captureButton$queryS2 === void 0 ? void 0 : _captureButton$queryS2.setAttribute('stroke', _this19.__options.captureButtonStyle['stroke_color']);
      }
      var ocrMode = _this19.__isSwitchToServerMode ? 'server' : 'wasm';
      if (_this19.__onInProgressChange) {
        if (_this19.__options.useTopUI || _this19.__options.useTopUITextMsg) {
          _this19.__onInProgressChange.call(_this19, ocrMode, _this19.__ocrType, _this19.__inProgressStep, _this19.__topUI, 'top', _this19.__options.useTopUITextMsg, _this19.__options.useCaptureUI, _this19.__options.usePreviewUI, recognizedImage);
        }
        if (_this19.__options.useMiddleUI || _this19.__options.useMiddleUITextMsg) {
          _this19.__onInProgressChange.call(_this19, ocrMode, _this19.__ocrType, _this19.__inProgressStep, _this19.__middleUI, 'middle', _this19.__options.useMiddleUITextMsg, _this19.__options.useCaptureUI, _this19.__options.usePreviewUI, recognizedImage);
        }
        if (_this19.__options.useBottomUI || _this19.__options.useBottomUITextMsg) {
          _this19.__onInProgressChange.call(_this19, ocrMode, _this19.__ocrType, _this19.__inProgressStep, _this19.__bottomUI, 'bottom', _this19.__options.useBottomUITextMsg, _this19.__options.useCaptureUI, _this19.__options.usePreviewUI, recognizedImage);
        }
      }
      if (val === _this19.IN_PROGRESS.MANUAL_CAPTURE_SUCCESS || val === _this19.IN_PROGRESS.MANUAL_CAPTURE_FAILED) {
        if (_this19.__options.usePreviewUI) {
          _this19.__updatePreviewUI(recognizedImage);

          // FAIL인 경우 5초후 자동을 창닫음
          if (val === _this19.IN_PROGRESS.MANUAL_CAPTURE_FAILED) {
            setTimeout(_this19.__hidePreviewUI, 3000, _this19);
          }
        }
      }
      if (val === _this19.IN_PROGRESS.OCR_RECOGNIZED_WITH_SSA) {
        var _detector$getOCREleme7 = detector.getOCRElements(),
          video = _detector$getOCREleme7.video;
        _this19.__setStyle(video, {
          display: 'none'
        });
        if (_this19.__options.usePreviewUI) {
          _this19.__updatePreviewUI(recognizedImage);
        }
      }
      if (val === _this19.IN_PROGRESS.OCR_SUCCESS_WITH_SSA) {
        if (_this19.__options.usePreviewUI) {
          _this19.__hidePreviewUI();
        }
      }
      yield _this19.__sleep(1); // for UI update
    })();
  }
  __updatePreviewUI(recognizedImage) {
    var _detector$getOCREleme8 = detector.getOCRElements(),
      previewUIWrap = _detector$getOCREleme8.previewUIWrap,
      previewImage = _detector$getOCREleme8.previewImage;
    previewImage.src = recognizedImage;
    var imgStyle = {
      'max-width': '70%',
      'max-height': '60%'
    };
    this.__setStyle(previewImage, imgStyle);
    this.__setStyle(previewUIWrap, {
      display: 'flex'
    });
  }
  __hidePreviewUI(context) {
    var _this_ = this;
    if (context) {
      _this_ = context;
    }
    var _detector$getOCREleme9 = detector.getOCRElements(),
      video = _detector$getOCREleme9.video,
      previewUIWrap = _detector$getOCREleme9.previewUIWrap,
      previewImage = _detector$getOCREleme9.previewImage;
    _this_.__setStyle(video, {
      display: 'block'
    });
    _this_.__setStyle(previewUIWrap, {
      display: 'none'
    });
    previewImage.src = '';
  }
  __setResolution(_ref20) {
    var width = _ref20.width,
      height = _ref20.height;
    this.__resolutionWidth = width;
    this.__resolutionHeight = height;
  }
  __getInputDevices() {
    var _this20 = this;
    return _asyncToGenerator(function* () {
      // throw error if navigator.mediaDevices is not supported
      if (!navigator.mediaDevices) {
        var error = new Error('navigator.mediaDevices is not supported');
        error.name = 'UnsupportedError';
        throw new OCRError(error, 'E400');
      }
      var devices = yield navigator.mediaDevices.enumerateDevices();
      var camera = [];
      for (var device of devices) {
        if (device.kind === 'videoinput') {
          try {
            if (device instanceof InputDeviceInfo) {
              if (device.getCapabilities) {
                var _cap$facingMode;
                var cap = device.getCapabilities();
                if (cap !== null && cap !== void 0 && (_cap$facingMode = cap.facingMode) !== null && _cap$facingMode !== void 0 && _cap$facingMode.includes(_this20.__facingModeConstraint)) {
                  var _device$label;
                  var isUltraCameraReg = /ultra|울트라/gi;
                  if (isUltraCameraReg.test((_device$label = device.label) === null || _device$label === void 0 ? void 0 : _device$label.toLowerCase())) continue;
                  camera.push(cap.deviceId);
                }
              }
            }
          } catch (e) {
            // iOS 17 미만의 chrome, safari 에서는
            // InputDeviceInfo 객체가 없어서 getCapabilities를 확인할 수 없기 때문에
            // device label만 보고 후면 카메라로 사용
            if (e instanceof ReferenceError) {
              var _device$label2;
              var isBackCameraReg = /back|후면/g;
              if ((_device$label2 = device.label) !== null && _device$label2 !== void 0 && _device$label2.length && isBackCameraReg.test(device.label)) {
                camera.push(device.deviceId);
              }
            }
          }
        }
      }
      _this20.__debug("camera = ".concat(camera, ", camera.length = ").concat(camera.length));
      return camera;
    })();
  }
  checkUIOrientation() {
    var current = detector.getUIOrientation(detector.getOCRElements().ocr);
    var isChanged = false;
    if (current !== this.__prevUiOrientation) {
      this.__uiOrientation = current;
      this.__prevUiOrientation = current;
      isChanged = true;
    }
    return {
      current,
      isChanged
    };
  }
  __clearCustomUI(obj) {
    obj.innerHTML = '';
    obj.removeAttribute('style');
    obj.removeAttribute('class');
    this.__setStyle(obj, {
      display: 'none'
    });
  }
  __setupDomElements() {
    var _this21 = this;
    return _asyncToGenerator(function* () {
      if (_this21.__duoCamera) _this21.stopStream();
      var _detector$getOCREleme0 = detector.getOCRElements(),
        ocr = _detector$getOCREleme0.ocr,
        video = _detector$getOCREleme0.video,
        canvas = _detector$getOCREleme0.canvas,
        rotationCanvas = _detector$getOCREleme0.rotationCanvas,
        guideBox = _detector$getOCREleme0.guideBox,
        videoWrap = _detector$getOCREleme0.videoWrap,
        guideBoxWrap = _detector$getOCREleme0.guideBoxWrap,
        maskBoxWrap = _detector$getOCREleme0.maskBoxWrap,
        preventToFreezeVideo = _detector$getOCREleme0.preventToFreezeVideo,
        customUIWrap = _detector$getOCREleme0.customUIWrap,
        topUI = _detector$getOCREleme0.topUI,
        middleUI = _detector$getOCREleme0.middleUI,
        bottomUI = _detector$getOCREleme0.bottomUI,
        captureUIWrap = _detector$getOCREleme0.captureUIWrap,
        captureUI = _detector$getOCREleme0.captureUI,
        captureButton = _detector$getOCREleme0.captureButton,
        previewUIWrap = _detector$getOCREleme0.previewUIWrap,
        previewUI = _detector$getOCREleme0.previewUI,
        previewImage = _detector$getOCREleme0.previewImage,
        switchUIWrap = _detector$getOCREleme0.switchUIWrap,
        switchUI = _detector$getOCREleme0.switchUI,
        preloadingUIWrap = _detector$getOCREleme0.preloadingUIWrap,
        preloadingUI = _detector$getOCREleme0.preloadingUI;
      if (!ocr) throw new OCRError('ocr div element is not exist', 'WA007');
      if (videoWrap) videoWrap.remove();
      if (guideBoxWrap) guideBoxWrap.remove();
      if (video) video.remove();
      if (canvas) canvas.remove();
      if (rotationCanvas) rotationCanvas.remove();
      if (guideBox) guideBox.remove();
      if (maskBoxWrap) maskBoxWrap.remove();
      if (preventToFreezeVideo) preventToFreezeVideo.remove();
      if (customUIWrap) customUIWrap.remove();
      // 각 top, middle, bottom UI를 미사용일 경우 안의 내용을 삭제
      if (topUI && !_this21.__options.useTopUI) _this21.__clearCustomUI(topUI);
      if (middleUI && !_this21.__options.useMiddleUI) _this21.__clearCustomUI(middleUI);
      if (bottomUI && !_this21.__options.useBottomUI) _this21.__clearCustomUI(bottomUI);
      if (captureUIWrap) captureUIWrap.remove();
      // capture UI를 미사용일 경우 안의 내용을 삭제
      if (captureUI && !_this21.__options.useCaptureUI) _this21.__clearCustomUI(captureUI);
      if (previewUIWrap) previewUIWrap.remove();
      // preview UI를 미사용일 경우 안의 내용을 삭제
      if (previewUI && !_this21.__options.usePreviewUI) _this21.__clearCustomUI(previewUI);
      if (switchUIWrap) switchUIWrap.remove();
      // switch UI를 미사용일 경우 안의 내용을 삭제
      if (switchUI && !_this21.__options.useManualSwitchToServerMode && !_this21.__options.useHybridMode) _this21.__clearCustomUI(switchUI);
      if (preloadingUIWrap) preloadingUIWrap.remove();
      var rotationDegree = _this21.__getRotationDegree();
      _this21.__isRotated90or270 = [90, 270].includes(rotationDegree);
      var ocrStyle = {
        width: '100%',
        height: '100%'
      };
      _this21.__setStyle(ocr, ocrStyle);
      var wrapStyle = {
        position: 'absolute',
        display: 'flex',
        // vertical align middle
        'align-items': 'center',
        'justify-content': 'center',
        width: '100%',
        height: '100%',
        margin: '0 auto',
        overflow: 'hidden'
      };
      videoWrap = document.createElement('div');
      videoWrap.setAttribute('data-useb-ocr', 'videoWrap');
      if (videoWrap) {
        while (videoWrap.firstChild) {
          videoWrap.removeChild(videoWrap.lastChild);
        }
        _this21.__setStyle(videoWrap, wrapStyle);
      }
      ocr.appendChild(videoWrap);
      maskBoxWrap = document.createElement('svg');
      maskBoxWrap.setAttribute('data-useb-ocr', 'maskBoxWrap');
      maskBoxWrap.setAttribute('fill', 'none');
      maskBoxWrap.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      _this21.__setStyle(maskBoxWrap, wrapStyle);
      var mask_frame = _this21.__options.maskFrameStyle.base_color + 'ff';
      if (!!_this21.__options.showClipFrame) {
        mask_frame = _this21.__options.maskFrameStyle.clip_frame + '55';
      }
      maskBoxWrap.innerHTML = '' + "  <svg id='maskBoxContainer' width='100%' height='100%' fill='none' xmlns='http://www.w3.org/2000/svg'>\n" + "    <mask id='mask-rect'>\n" + "      <rect width='100%' height='100%' fill='white'></rect>\n" + "      <svg x='50%' y='50%' overflow='visible'>\n" + "          <rect id='maskBoxInner'\n" + "            width='400' height='260'\n" + "            x='-200' y='-130'\n" + "            rx='10' ry='10'\n" + "            fill='black' stroke='black'></rect>\n" + '      </svg>\n' + '    </mask>\n' + "    <rect id='maskBoxOuter'\n" + "          x='0' y='0' width='100%' height='100%'\n" + "          fill='" + mask_frame + "' mask='url(#mask-rect)'></rect>\n" + '  </svg>';
      ocr.appendChild(maskBoxWrap);
      video = document.createElement('video');
      video.setAttribute('data-useb-ocr', 'video');
      video.setAttribute('autoplay', 'true');
      video.setAttribute('muted', 'true');
      video.setAttribute('playsinline', 'true');
      _this21.__setStyle(video, {
        position: 'relative',
        width: '100%'
      });
      _this21.__applyVideoTransform(video, rotationDegree);
      videoWrap.appendChild(video);
      guideBoxWrap = document.createElement('div');
      guideBoxWrap.setAttribute('data-useb-ocr', 'guideBoxWrap');
      _this21.__setStyle(guideBoxWrap, wrapStyle);
      ocr.appendChild(guideBoxWrap);
      guideBox = document.createElement('svg');
      guideBox.setAttribute('data-useb-ocr', 'guideBox');
      guideBox.setAttribute('fill', 'none');
      guideBox.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      _this21.__setStyle(guideBox, {
        width: '100%',
        margin: '0 auto',
        position: 'absolute'
      });
      guideBoxWrap.appendChild(guideBox);
      canvas = document.createElement('canvas');
      canvas.setAttribute('data-useb-ocr', 'canvas');
      var canvasStyle = {
        display: _this21.__options.showCanvasPreview ? _this21.__isRotated90or270 ? 'none' : 'display' : 'none',
        width: '25%',
        position: 'absolute',
        left: '0px',
        top: '30px',
        border: 'green 2px solid'
      };
      _this21.__setStyle(canvas, canvasStyle);
      ocr.appendChild(canvas);
      rotationCanvas = document.createElement('canvas');
      rotationCanvas.setAttribute('data-useb-ocr', 'rotationCanvas');
      _this21.__setStyle(rotationCanvas, {
        display: _this21.__options.showCanvasPreview ? _this21.__isRotated90or270 ? 'display' : 'none' : 'none',
        height: '25%',
        position: 'absolute',
        right: '0px',
        top: '30px',
        border: 'blue 2px solid'
      });
      ocr.appendChild(rotationCanvas);
      preventToFreezeVideo = document.createElement('div');
      preventToFreezeVideo.setAttribute('data-useb-ocr', 'preventToFreezeVideo');
      _this21.__setStyle(preventToFreezeVideo, {
        position: 'absolute',
        bottom: '10',
        right: '10'
      });
      preventToFreezeVideo.innerHTML = '' + '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="margin: auto; background: none; display: block; shape-rendering: auto;" width="32px" height="32px" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid">\n' + '  <circle cx="84" cy="50" r="10" fill="#86868600">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="0.5555555555555556s" calcMode="spline" keyTimes="0;1" values="10;0" keySplines="0 0.5 0.5 1" begin="0s"></animate>\n' + '    <animate attributeName="fill" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="discrete" keyTimes="0;0.25;0.5;0.75;1" values="#86868600;#86868600;#86868600;#86868600;#86868600" begin="0s"></animate>\n' + '  </circle>' + '  <circle cx="16" cy="50" r="10" fill="#86868600">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="0s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="0s"></animate>\n' + '  </circle>' + '  <circle cx="50" cy="50" r="10" fill="#86868600">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-0.5555555555555556s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-0.5555555555555556s"></animate>\n' + '  </circle>' + '  <circle cx="84" cy="50" r="10" fill="#86868600">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.1111111111111112s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.1111111111111112s"></animate>\n' + '  </circle>' + '  <circle cx="16" cy="50" r="10" fill="#86868600">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.6666666666666665s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.6666666666666665s"></animate>\n' + '  </circle>' + '</svg>';
      ocr.appendChild(preventToFreezeVideo);
      customUIWrap = document.createElement('div');
      customUIWrap.setAttribute('data-useb-ocr', 'customUIWrap');
      var customUIWrapStyle = _objectSpread(_objectSpread({}, wrapStyle), {}, {
        'flex-direction': 'column'
      });
      _this21.__setStyle(customUIWrap, customUIWrapStyle);
      ocr.appendChild(customUIWrap);

      // 각 top, middle, bottom UI 사용(use)여부와 관계없이 영역을 잡기 위해, div가 없으면 생성
      // adjustStyle() 에서 세부적인 사이즈와 위치값 동적으로 설정됨.
      if (!topUI) {
        topUI = document.createElement('div');
        topUI.setAttribute('data-useb-ocr', 'topUI');
      }
      customUIWrap.appendChild(topUI);
      if (!middleUI) {
        middleUI = document.createElement('div');
        middleUI.setAttribute('data-useb-ocr', 'middleUI');
      }
      customUIWrap.appendChild(middleUI);
      if (!bottomUI) {
        bottomUI = document.createElement('div');
        bottomUI.setAttribute('data-useb-ocr', 'bottomUI');
      }
      customUIWrap.appendChild(bottomUI);
      captureUIWrap = document.createElement('div');
      captureUIWrap.setAttribute('data-useb-ocr', 'captureUIWrap');
      var captureUIWrapStyle = _objectSpread(_objectSpread({}, wrapStyle), {}, {
        'flex-direction': 'center'
      });
      _this21.__setStyle(captureUIWrap, captureUIWrapStyle);
      ocr.appendChild(captureUIWrap);
      if (_this21.__options.useCaptureUI) {
        if (_this21.__isSwitchToServerMode || _this21.__options.useForceCompleteUI) {
          if (!captureUI) {
            captureUI = document.createElement('div');
            captureUI.setAttribute('data-useb-ocr', 'captureUI');
            _this21.__setStyle(captureUI, {
              display: 'none',
              cursor: 'pointer'
            });
          }
          if (!captureButton) {
            captureButton = document.createElement('div');
            captureButton.setAttribute('data-useb-ocr', 'captureButton');
            var captureButtonSrcSVG = "";
            captureButtonSrcSVG += "<svg width='80' height='80' viewBox='0 0 80 80' fill='none' xmlns='http://www.w3.org/2000/svg'>";
            captureButtonSrcSVG += "  <circle id='captureButton' cx='40' cy='40' r='38' fill='#555555' stroke='#ffffff' stroke-width='4'/>";
            captureButtonSrcSVG += "</svg>";
            captureButton.innerHTML = captureButtonSrcSVG;
            captureUI.appendChild(captureButton);
          }
          captureUIWrap.appendChild(captureUI);
          var _this_ = _this21;
          var __onClickCaptureButton = function __onClickCaptureButton() {
            if (_this_.__isSwitchToServerMode) {
              detector.getOCRElements().captureButton.setAttribute('is-clicked', 'true');
              _this_.__setStyle(detector.getOCRElements().captureButton, {
                display: 'none'
              });
            } else {
              detector.getOCRElements().captureButton.setAttribute('is-clicked', 'true');
              if (!_this_.__duoCamera) _this_.__setStyle(detector.getOCRElements().video, {
                display: 'none'
              });
              _this_.__setStyle(detector.getOCRElements().captureButton, {
                display: 'none'
              });
            }
          };
          captureButton.addEventListener('click', __onClickCaptureButton, {
            once: true
          });
        }
      }
      if (_this21.__options.usePreviewUI) {
        previewUIWrap = document.createElement('div');
        previewUIWrap.setAttribute('data-useb-ocr', 'previewUIWrap');
        var previewUIWrapStyle = _objectSpread(_objectSpread({}, wrapStyle), {}, {
          'flex-direction': 'column',
          display: 'none',
          'background-color': '#000000aa'
        });
        _this21.__setStyle(previewUIWrap, previewUIWrapStyle);
        ocr.appendChild(previewUIWrap);
        if (!previewUI) {
          previewUI = document.createElement('div');
          previewUI.setAttribute('data-useb-ocr', 'previewUI');
        }
        _this21.__setStyle(previewUI, _objectSpread(_objectSpread({}, wrapStyle), {}, {
          'flex-direction': 'column',
          width: '',
          height: '',
          'max-width': '90%',
          'max-height': '90%'
        }));
        previewUIWrap.appendChild(previewUI);
        if (!previewImage) {
          previewImage = document.createElement('img');
          previewImage.setAttribute('data-useb-ocr', 'previewImage');
          previewUI.appendChild(previewImage);
        }
      }
      if (_this21.__options.useManualSwitchToServerMode || _this21.__options.useHybridMode) {
        switchUIWrap = document.createElement('div');
        switchUIWrap.setAttribute('data-useb-ocr', 'switchUIWrap');
        var switchUIWrapStyle = _objectSpread(_objectSpread({}, wrapStyle), {}, {
          'align-items': '',
          'justify-content': '',
          width: '',
          overflow: '',
          'flex-direction': 'column-reverse',
          'z-index': 1
        });
        _this21.__setStyle(switchUIWrap, switchUIWrapStyle);
        ocr.appendChild(switchUIWrap);
        if (!switchUI) {
          switchUI = document.createElement('div');
          switchUI.setAttribute('data-useb-ocr', 'switchUI');
          var switchHTML = "";
          switchHTML += "<div class='custom--label flex justify-center align-center gap10'>";
          switchHTML += "  <label for='manual-switch-wasm-to-server-checkbox'>WASM</label>";
          switchHTML += "  <label class='switch'>";
          switchHTML += "    <input id='manual-switch-wasm-to-server-checkbox' type='checkbox'>";
          switchHTML += "    <span class='slider round'></span>";
          switchHTML += "  </label>";
          switchHTML += "  <label for='priority-finance-cohtmlForlist-checkbox'>Server</label>";
          switchHTML += "</div>";
          switchUI.innerHTML = switchHTML;
        }
        _this21.__setStyle(switchUI, {
          overflow: 'hidden'
        });
        switchUIWrap.appendChild(switchUI);

        // 하이브리드 모드: WASM이 이미 로드되었으면 토글 표시, 아니면 숨김
        if (_this21.__options.useHybridMode) {
          if (_this21.__hybridModeState === 'WASM_LOADED') {
            _this21.__setStyle(switchUIWrap, {
              display: 'flex'
            });
          } else {
            _this21.__setStyle(switchUIWrap, {
              display: 'none'
            });
          }
        }
        if (_this21.__options.useManualSwitchToServerMode || _this21.__options.useHybridMode) {
          var _switchUI;
          var switchCheckbox = (_switchUI = switchUI) === null || _switchUI === void 0 ? void 0 : _switchUI.getElementsByTagName('input')[0];
          if (switchCheckbox) {
            var _this_2 = _this21;
            var __onClickSwitchUI = /*#__PURE__*/function () {
              var _ref21 = _asyncToGenerator(function* (event) {
                _this_2.__isSwitchToServerMode = event.target.checked;

                // 하이브리드 모드 일때 플래그 설정
                if (_this_2.__options.useHybridMode) {
                  _this_2.__isManuallyToggled = true;
                }
                clearTimeout(_this_2.__requestAnimationFrameId);
                yield _this_2.restartOCR(_this_2.__ocrType, _this_2.__onSuccess, _this_2.__onFailure, _this_2.__onInProgressChange, _this_2.__serverOCRPreprocessor, true);
              });
              return function __onClickSwitchUI(_x14) {
                return _ref21.apply(this, arguments);
              };
            }();
            switchCheckbox.addEventListener('click', __onClickSwitchUI, {
              once: true
            });
          }
        }
      }
      preloadingUIWrap = document.createElement('div');
      preloadingUIWrap.setAttribute('data-useb-ocr', 'preloadingUIWrap');
      var preloadingUIWrapStyle = _objectSpread(_objectSpread({}, wrapStyle), {}, {
        'flex-direction': 'column',
        display: 'none',
        'background-color': '#000000ff'
      });
      _this21.__setStyle(preloadingUIWrap, preloadingUIWrapStyle);
      ocr.appendChild(preloadingUIWrap);
      if (!preloadingUI) {
        preloadingUI = document.createElement('div');
        preloadingUI.setAttribute('data-useb-ocr', 'preloadingUI');
        preloadingUI.setAttribute('class', 'text-info');
        preloadingUI.innerHTML = '' + '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="background: none; display: block; shape-rendering: auto;" width="32px" height="32px" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid">\n' + '  <circle cx="84" cy="50" r="10" fill="#ffffffff">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="0.5555555555555556s" calcMode="spline" keyTimes="0;1" values="10;0" keySplines="0 0.5 0.5 1" begin="0s"></animate>\n' + '    <animate attributeName="fill" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="discrete" keyTimes="0;0.25;0.5;0.75;1" values="#86868600;#86868600;#86868600;#86868600;#86868600" begin="0s"></animate>\n' + '  </circle>' + '  <circle cx="16" cy="50" r="10" fill="#ffffffff">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="0s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="0s"></animate>\n' + '  </circle>' + '  <circle cx="50" cy="50" r="10" fill="#ffffffff">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-0.5555555555555556s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-0.5555555555555556s"></animate>\n' + '  </circle>' + '  <circle cx="84" cy="50" r="10" fill="#ffffffff">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.1111111111111112s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.1111111111111112s"></animate>\n' + '  </circle>' + '  <circle cx="16" cy="50" r="10" fill="#ffffffff">\n' + '    <animate attributeName="r" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="0;0;10;10;10" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.6666666666666665s"></animate>\n' + '    <animate attributeName="cx" repeatCount="indefinite" dur="2.2222222222222223s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" values="16;16;16;50;84" keySplines="0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1" begin="-1.6666666666666665s"></animate>\n' + '  </circle>' + '</svg>';
        if (_this21.__options.preloadingUITextMsg === '' || _this21.__options.preloadingUITextMsg) {
          preloadingUI.innerHTML += _this21.__options.preloadingUITextMsg;
        }
      }
      _this21.__setStyle(preloadingUI, _objectSpread(_objectSpread({}, wrapStyle), {}, {
        'flex-direction': 'column'
      }));
      preloadingUIWrap.appendChild(preloadingUI);

      // loading UI 위치 자리잡게 하기 위해
      yield _this21.__initStyle();

      // 화면과도 현상 해결
      _this21.__setStyle(ocr, {
        display: ''
      });
      _this21.__ocr = ocr;
      _this21.__canvas = canvas;
      _this21.__rotationCanvas = rotationCanvas;
      _this21.__video = video;
      _this21.__videoWrap = videoWrap;
      _this21.__guideBox = guideBox;
      _this21.__guideBoxWrap = guideBoxWrap;
      _this21.__maskBoxWrap = maskBoxWrap;
      _this21.__preventToFreezeVideo = preventToFreezeVideo;
      _this21.__customUIWrap = customUIWrap;
      _this21.__topUI = topUI;
      _this21.__middleUI = middleUI;
      _this21.__bottomUI = bottomUI;
      _this21.__captureUIWrap = captureUIWrap;
      _this21.__captureUI = captureUI;
      _this21.__captureButton = captureButton;
      _this21.__previewUIWrap = previewUIWrap;
      _this21.__previewUI = previewUI;
      _this21.__previewImage = previewImage;
      _this21.__switchUIWrap = switchUIWrap;
      _this21.__switchUI = switchUI;
      return {
        ocr,
        canvas,
        rotationCanvas,
        video,
        videoWrap,
        guideBox,
        guideBoxWrap,
        maskBoxWrap,
        preventToFreezeVideo,
        customUIWrap,
        topUI,
        middleUI,
        bottomUI,
        captureUIWrap,
        captureUI,
        captureButton,
        previewUIWrap,
        previewUI,
        previewImage,
        switchUIWrap,
        switchUI
      };
    })();
  }
  __blurCaptureButton() {
    this.__setStyle(detector.getOCRElements().video, {
      display: ''
    });
    var _detector$getOCREleme1 = detector.getOCRElements(),
      captureButton = _detector$getOCREleme1.captureButton;
    if (captureButton) {
      captureButton.setAttribute('is-clicked', 'false');
      this.__setStyle(captureButton, {
        display: ''
      });
    }
  }
  __isClickedCaptureButton() {
    var _detector$getOCREleme10 = detector.getOCRElements(),
      captureButton = _detector$getOCREleme10.captureButton;
    return captureButton ? captureButton.getAttribute('is-clicked') === 'true' : false;
  }
  exitFullscreen(video) {
    try {
      if (video.exitFullscreen) video.exitFullscreen();else if (video.webkitExitFullscreen) video.webkitExitFullscreen(); //chrome & safari
      else if (video.mozCancelFullScreen) video.mozCancelFullScreen(); // firefox
      else if (video.msExitFullscreen) video.msExitFullscreen(); // IE
      else if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); // default
      else if (document.fullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen(); // chrome & safari
      else if (document.fullscreenElement && document.msExitFullscreen) document.msExitFullscreen(); // IE
    } catch (e) {
      void 0;
    }
  }
  __setupVideo(isPassport) {
    var _this22 = this;
    return _asyncToGenerator(function* () {
      // wasm 인식성능 최적화된 해상도 (1080 x 720)
      // 원본이미지 정방형 비율 사용시 1080 x 1080
      var resolution = _this22.__options.useOriginImageSquareRatio ? {
        width: 1080,
        height: 1080
      } : {
        width: 1080,
        height: 720
      };
      _this22.__setResolution(resolution);
      _this22.__camSetComplete = false;
      var _detector$getOCREleme11 = detector.getOCRElements(),
        video = _detector$getOCREleme11.video,
        canvas = _detector$getOCREleme11.canvas,
        rotationCanvas = _detector$getOCREleme11.rotationCanvas;
      var camera = yield _this22.__getInputDevices();
      // console.log('videoDevices :: ', camera)

      _this22.checkUIOrientation();
      var constraintWidth, constraintHeight;
      if (_this22.__options.cameraResolutionCriteria === 'highQuality') {
        // 카메라 해상도 설정 : 화질 우선
        // 1920 x 1080이 가능한경우 사용 아니면 1280 x 720 사용
        constraintWidth = _this22.__options.useOriginImageSquareRatio ? {
          ideal: 1080,
          min: 720
        } : {
          ideal: 1920,
          min: 1280
        };
        constraintHeight = _this22.__options.useOriginImageSquareRatio ? {
          ideal: 1080,
          min: 720
        } : {
          ideal: 1080,
          min: 720
        };
      } else {
        // 'compatibility'
        // 카메라 해상도 설정 : 호환성 우선
        // 1920x1080이 사용 가능하더라도 1280 x 720을 사용하도록 고정
        // 사유 : 갤럭시 entry 모델(A시리즈 / Wide 모델 등)에서 1920 x 1080 처리시 비율이 이상해짐(홀쭉이됨)
        // 항상 1280 x 720을 사용하도록 변경
        // 원본이미지 정방형 비율 사용하면 720 x 720을 사용하도록 함
        constraintWidth = _this22.__options.useOriginImageSquareRatio ? {
          ideal: 1080
        } : {
          ideal: 1280
        };
        constraintHeight = _this22.__options.useOriginImageSquareRatio ? {
          ideal: 1080
        } : {
          ideal: 720
        };
      }
      var constraints = {
        audio: false,
        video: {
          zoom: {
            ideal: 1
          },
          facingMode: {
            ideal: _this22.__facingModeConstraint
          },
          focusMode: {
            ideal: 'continuous'
          },
          whiteBalanceMode: {
            ideal: 'continuous'
          },
          deviceId: camera.length ? {
            ideal: camera[camera.length - 1]
          } : null,
          width: constraintWidth,
          height: constraintHeight
        }
      };

      // 최초 진입 이어서 videoDeivce 리스트를 가져올 수 없으면,
      // getUserMedia를 임의 호출하여 권한을 받은뒤 다시 가져옴
      if (camera.length === 0) {
        _this22.__debug('cannot to get camera devices. so, try to get camera devices again');
        _this22.__debug("constraints : ".concat(JSON.stringify(constraints)));
        _this22.__stream = yield navigator.mediaDevices.getUserMedia(constraints);
        _this22.stopStream();
        camera = yield _this22.__getInputDevices();
        constraints.video.deviceId = camera.length ? {
          ideal: camera[camera.length - 1]
        } : null;
      }

      // 갤럭시 wide 등 저사양 기기에서 FHD 해상도 카메라 사용시 홀쭉이되는 현상 방지
      // 저사양 기기 판단기준 : 후면카메라의 개수가 1개라는 가정
      if (camera.length <= 1) {
        _this22.__debug('maybe device is entry model such as galaxy wide');
        constraints.video.width = _this22.__options.useOriginImageSquareRatio ? {
          ideal: 720
        } : {
          ideal: 1280
        };
        constraints.video.height = _this22.__options.useOriginImageSquareRatio ? {
          ideal: 720
        } : {
          ideal: 720
        };
      }
      try {
        // const dumptrack = ([a, b], track) =>
        //   `${a}${track.kind == 'video' ? 'Camera' : 'Microphone'} (${track.readyState}): ${track.label}${b}`;

        var stream = yield navigator.mediaDevices.getUserMedia(constraints);
        _this22.__debug("constraints : ".concat(JSON.stringify(constraints)));
        // this.__debug('videoTracks :: ', stream.getVideoTracks());
        var streamSettings = stream.getVideoTracks()[0].getSettings();
        // this.__debug(
        //   'streamCapabilities :: ',
        //   stream.getVideoTracks()[0].getCapabilities()
        // );
        // this.__debug('stream :: ', stream.getVideoTracks()[0].getConstraints());
        // this.__debug('streamSettings :: ', streamSettings);
        _this22.__debug("stream width * height :: ".concat(streamSettings.width, " * ").concat(streamSettings.height));
        _this22.__debug('stream width / height :: ' + streamSettings.width / streamSettings.height);
        _this22.__debug('stream aspectRatio :: ' + streamSettings.aspectRatio);
        _this22.__debug('stream facingMode :: ' + streamSettings.facingMode);
        var _ref22 = [_this22.__resolutionWidth, _this22.__resolutionHeight];
        canvas.width = _ref22[0];
        canvas.height = _ref22[1];
        if (_this22.__isRotated90or270) {
          var _ref23 = [_this22.__resolutionHeight, _this22.__resolutionWidth];
          rotationCanvas.width = _ref23[0];
          rotationCanvas.height = _ref23[1];
        }
        video.srcObject = stream;
        _this22.__stream = stream;
      } catch (e) {
        void 0;
        throw e;
      }
    })();
  }
  __initStyle() {
    var _this23 = this;
    return _asyncToGenerator(function* () {
      void 0;
      var _detector$getOCREleme12 = detector.getOCRElements(),
        ocr = _detector$getOCREleme12.ocr,
        guideBox = _detector$getOCREleme12.guideBox,
        maskBoxWrap = _detector$getOCREleme12.maskBoxWrap,
        topUI = _detector$getOCREleme12.topUI,
        middleUI = _detector$getOCREleme12.middleUI,
        bottomUI = _detector$getOCREleme12.bottomUI,
        captureUI = _detector$getOCREleme12.captureUI;
      _this23.__setStyle(captureUI, {
        display: 'none'
      });
      _this23.checkUIOrientation();

      // 기준정보
      var baseWidth = 400;
      var baseHeight = 260;
      var scannerFrameRatio = baseHeight / baseWidth; // 신분증 비율

      var guideBoxWidth, guideBoxHeight;
      var calcOcrClientWidth = ocr.clientWidth;
      var calcOcrClientHeight = ocr.clientHeight;
      var borderWidth = _this23.__options.frameBorderStyle.width;
      var borderRadius = _this23.__options.frameBorderStyle.radius;
      var guideBoxRatioByWidth = _this23.__guideBoxRatioByWidth;
      var videoRatioByHeight = _this23.__videoRatioByHeight;
      if (_this23.__uiOrientation === 'portrait') {
        // 세로 UI && 세로 비디오로 간주
        // 가로 기준으로 가이드박스 계산
        guideBoxWidth = calcOcrClientWidth * guideBoxRatioByWidth;
        guideBoxHeight = guideBoxWidth * scannerFrameRatio;
      } else {
        // 가로 UI && 가로 비디오로 간주
        // 비디오를 가로 UI의 height 기준으로 줄이고
        // 가로 UI height 기준으로 비디오의 width 계산
        guideBoxHeight = calcOcrClientHeight * videoRatioByHeight;
        guideBoxWidth = guideBoxHeight / scannerFrameRatio;
      }
      var guideBoxWidthIncludeBorder = guideBoxWidth + borderWidth * 2;
      var guideBoxHeightIncludeBorder = guideBoxHeight + borderWidth * 2;
      var reducedGuideBoxWidth = guideBoxWidthIncludeBorder * _this23.__guideBoxReduceRatio;
      var reducedGuideBoxHeight = guideBoxHeightIncludeBorder * _this23.__guideBoxReduceRatio;
      if (topUI) {
        _this23.__setStyle(topUI, {
          'padding-bottom': '10px',
          height: (calcOcrClientHeight - guideBoxHeightIncludeBorder) / 2 + 'px',
          display: 'flex',
          'flex-direction': 'column-reverse'
        });
      }
      if (middleUI) {
        _this23.__setStyle(middleUI, {
          width: reducedGuideBoxWidth - borderWidth * 2 + 'px',
          height: reducedGuideBoxHeight - borderWidth * 2 + 'px',
          display: 'flex',
          'align-items': 'center',
          'justify-content': 'center',
          padding: '10px'
        });
      }
      if (bottomUI) {
        _this23.__setStyle(bottomUI, {
          'padding-top': '10px',
          height: (calcOcrClientHeight - guideBoxHeightIncludeBorder) / 2 + 'px',
          display: 'flex',
          'flex-direction': 'column'
        });
      }
      var videoInnerGap = 2; // 미세하게 maskBoxInner보다 guideBox가 작은것 보정
      _this23.__setStyle(guideBox, {
        width: reducedGuideBoxWidth - videoInnerGap + 'px',
        height: reducedGuideBoxHeight - videoInnerGap + 'px',
        backgroundColor: 'transparent'
      });
      var maskBoxInner = maskBoxWrap.querySelector('#maskBoxInner');
      var r = borderRadius - borderWidth * 2;
      r = r < 0 ? 0 : r;
      if (!isNaN(reducedGuideBoxWidth) && !isNaN(reducedGuideBoxHeight) && !isNaN(borderRadius) && !isNaN(borderWidth)) {
        var maskBoxInnerWidth = Math.max(reducedGuideBoxWidth - borderWidth * 2 - videoInnerGap, 0);
        var maskBoxInnerHeight = Math.max(reducedGuideBoxHeight - borderWidth * 2 - videoInnerGap, 0);
        maskBoxInner.setAttribute('width', maskBoxInnerWidth + '');
        maskBoxInner.setAttribute('height', maskBoxInnerHeight + '');
        maskBoxInner.setAttribute('x', maskBoxInnerWidth / 2 * -1 + '');
        maskBoxInner.setAttribute('y', maskBoxInnerHeight / 2 * -1 + '');
        maskBoxInner.setAttribute('rx', r + '');
        maskBoxInner.setAttribute('ry', r + '');
      }
    })();
  }
  __adjustStyle() {
    var _this24 = this;
    return _asyncToGenerator(function* () {
      var __calcGuideBoxCriteria = (a, b) => {
        if (_this24.__options.calcGuideBoxCriteria === 'cameraResolution') {
          return Math.min(a, b);
        } else if (_this24.__options.calcGuideBoxCriteria === 'ocrViewSize') {
          return Math.max(a, b);
        } else {
          return Math.min(a, b); // default : cameraResolution
        }
      };
      void 0;
      var _detector$getOCREleme13 = detector.getOCRElements(),
        ocr = _detector$getOCREleme13.ocr,
        video = _detector$getOCREleme13.video,
        guideBox = _detector$getOCREleme13.guideBox,
        maskBoxWrap = _detector$getOCREleme13.maskBoxWrap,
        topUI = _detector$getOCREleme13.topUI,
        middleUI = _detector$getOCREleme13.middleUI,
        bottomUI = _detector$getOCREleme13.bottomUI,
        captureUIWrap = _detector$getOCREleme13.captureUIWrap,
        captureUI = _detector$getOCREleme13.captureUI,
        captureButton = _detector$getOCREleme13.captureButton;
      _this24.__setStyle(captureUI, {
        display: 'none'
      });
      var isAlienBack = _this24.__ocrType === 'alien-back';

      // 기준정보
      var baseWidth = isAlienBack ? 260 : 400;
      var baseHeight = isAlienBack ? 400 : 260;
      var scannerFrameRatio = baseHeight / baseWidth; // 신분증 비율

      var guideBoxWidth, guideBoxHeight;
      var calcOcrClientWidth = ocr.clientWidth;
      var calcOcrClientHeight = ocr.clientHeight;
      var calcVideoWidth = video.videoWidth || 0;
      var calcVideoHeight = video.videoHeight || 0;
      var calcVideoClientWidth = video.clientWidth || 0;
      var calcVideoClientHeight = video.clientHeight || 0;
      var calcVideoOrientation = _this24.__videoOrientation;
      if (calcVideoWidth === 0 || calcVideoHeight === 0 || calcVideoClientWidth === 0 || calcVideoClientHeight === 0) {
        return;
      }
      var borderWidth = _this24.__options.frameBorderStyle.width;
      var borderRadius = _this24.__options.frameBorderStyle.radius;
      if (_this24.__isRotated90or270) {
        var _ref24 = [calcVideoHeight, calcVideoWidth];
        calcVideoWidth = _ref24[0];
        calcVideoHeight = _ref24[1];
        var _ref25 = [calcVideoClientHeight, calcVideoClientWidth];
        calcVideoClientWidth = _ref25[0];
        calcVideoClientHeight = _ref25[1];
        calcVideoOrientation = _this24.__videoOrientation === 'portrait' ? 'landscape' : 'portrait';
      }
      var newVideoWidth = calcVideoClientWidth;
      var newVideoHeight = calcVideoClientHeight;
      var guideBoxRatioByWidth = _this24.__guideBoxRatioByWidth; // 너비에 따른 가이드박스 비율, 1
      var videoRatioByHeight = _this24.__videoRatioByHeight; // 높이에 따른 비디오 비율, 0.9
      var newVideoRatioByWidth = calcVideoClientHeight / calcVideoClientWidth; // 비디오 UI 높이/너비
      var newVideoRatioByHeight = calcVideoClientWidth / calcVideoClientHeight; // 비디오 UI 너비/높이

      if (_this24.__uiOrientation === 'portrait') {
        // 세로 UI
        _this24.__setStyle(captureUIWrap, {
          'justify-content': 'center',
          'align-items': 'flex-end'
        });
        // video 가로 기준 100% 유지 (변경없음)
        if (calcVideoOrientation === _this24.__uiOrientation) {
          // 카메라도 세로
          // 세로 UI && 세로 비디오
          if (_this24.__options.useOriginImageSquareRatio) {
            // 신분증 원본이미지 정방형 옵션 사용 시
            // 비디오 너비를 기준으로 가이드박스 너비를 먼저 계산
            if (isAlienBack) {
              guideBoxHeight = __calcGuideBoxCriteria(calcOcrClientHeight, calcVideoHeight);
              guideBoxWidth = guideBoxHeight / scannerFrameRatio;
            } else {
              guideBoxWidth = __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth);
              guideBoxHeight = guideBoxWidth * scannerFrameRatio;
            }
          } else {
            // 기본 동작
            // 가로 기준으로 가이드박스 계산
            guideBoxWidth = __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth) * guideBoxRatioByWidth;
            guideBoxHeight = guideBoxWidth * scannerFrameRatio;

            // 가이드 박스 가로 기준으로 비디오 확대
            newVideoWidth = guideBoxWidth;
            newVideoHeight = newVideoWidth * newVideoRatioByWidth;
          }
        } else {
          // 카메라는 가로
          // 세로 UI && 가로 비디오
          if (_this24.__options.useOriginImageSquareRatio) {
            // 신분증 원본이미지 정방형 옵션 사용 시
            // 비디오 높이를 기준으로 가이드박스 너비를 먼저 계산
            if (isAlienBack) {
              // 외국인등록증 뒷면은 가이드박스가 세로로 길어야 해서 높이/너비 계산순서를 바꿈
              guideBoxHeight = __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth);
              guideBoxWidth = guideBoxHeight / scannerFrameRatio;
            } else {
              guideBoxWidth = __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth);
              guideBoxHeight = guideBoxWidth * scannerFrameRatio;
            }
          } else {
            // 기본 동작
            // 가이드 박스를 비디오 세로 길이에 맞춤
            guideBoxHeight = __calcGuideBoxCriteria(calcVideoClientHeight, calcVideoHeight);
            guideBoxWidth = guideBoxHeight / scannerFrameRatio;
          }
        }
      } else {
        // 가로 UI
        _this24.__setStyle(captureUIWrap, {
          'justify-content': 'end',
          'align-items': 'center'
        });
        if (calcVideoOrientation === _this24.__uiOrientation) {
          // 가로 UI && 가로 비디오
          // 비디오를 가로 UI의 height 기준으로 줄이고
          // 가로 UI height 기준으로 비디오의 width 계산

          if (_this24.__options.useOriginImageSquareRatio) {
            // 신분증 원본이미지 정방형 옵션 사용 시
            // UI높이를 기준으로 가이드박스 너비를 먼저 계산
            if (isAlienBack) {
              guideBoxHeight = __calcGuideBoxCriteria(calcOcrClientHeight, calcVideoHeight);
              guideBoxWidth = guideBoxHeight / scannerFrameRatio;

              // 비디오를 세로 기준으로 다시 맞춤
              newVideoWidth = guideBoxHeight;
              newVideoHeight = newVideoWidth * newVideoRatioByWidth;
            } else {
              guideBoxWidth = __calcGuideBoxCriteria(calcOcrClientHeight, calcVideoHeight);
              guideBoxHeight = guideBoxWidth * scannerFrameRatio;

              // 비디오를 세로 기준으로 다시 맞춤
              newVideoWidth = guideBoxWidth;
              newVideoHeight = newVideoWidth * newVideoRatioByWidth;
            }
          } else {
            // 기본 동작
            // 가이드박스는 세로 기준으로 맞춤
            guideBoxHeight = __calcGuideBoxCriteria(calcOcrClientHeight, calcVideoHeight) * videoRatioByHeight;
            guideBoxWidth = guideBoxHeight / scannerFrameRatio;

            // 비디오를 세로 기준으로 다시 맞춤
            newVideoHeight = guideBoxHeight;
            newVideoWidth = newVideoHeight * newVideoRatioByHeight;

            // 가이드박스의 가로 크기가 가로 UI width * ratio 값보다 크면,
            if (guideBoxWidth > __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth) * guideBoxRatioByWidth) {
              // 계산 방식을 바꾼다 (사유 : 거의 정사각형에 가까운 경우 가이드 박스 가로가 꽉차게 됨.)
              guideBoxWidth = __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth) * guideBoxRatioByWidth;
              guideBoxHeight = guideBoxWidth * scannerFrameRatio;

              // 가이드 박스 가로 기준으로 비디오 확대
              newVideoWidth = guideBoxWidth;
              newVideoHeight = newVideoWidth * newVideoRatioByWidth;
            }
          }
        } else {
          // 가로 UI && 세로 비디오
          // 가로 기준으로 가이드박스 계산
          if (_this24.__options.useOriginImageSquareRatio) {
            // 신분증 원본이미지 정방형 옵션 사용 시
            // UI높이를 기준으로 가이드박스 너비를 먼저 계산
            guideBoxWidth = __calcGuideBoxCriteria(calcOcrClientHeight, calcVideoHeight);
            guideBoxHeight = guideBoxWidth * scannerFrameRatio;

            // 비디오를 세로 기준으로 다시 맞춤
            newVideoWidth = guideBoxWidth;
            newVideoHeight = newVideoWidth * newVideoRatioByWidth;
          } else {
            // 기본 동작
            // 가이드박스의 height 크기를 UI의 height 기준에 맞춤
            guideBoxHeight = __calcGuideBoxCriteria(calcOcrClientHeight, calcVideoHeight) * videoRatioByHeight;
            guideBoxWidth = guideBoxHeight / scannerFrameRatio;

            // 가이드박스의 가로 크기가 가로 UI width * ratio 값보다 크면,
            if (guideBoxWidth > __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth) * guideBoxRatioByWidth) {
              // 계산 방식을 바꾼다 (사유 : 거의 정사각형에 가까운 경우 가이드 박스 가로가 꽉차게 됨.)
              guideBoxWidth = __calcGuideBoxCriteria(calcOcrClientWidth, calcVideoWidth) * guideBoxRatioByWidth;
              guideBoxHeight = guideBoxWidth * scannerFrameRatio;
            }

            // 가이드 박스 가로 기준으로 비디오 축소
            newVideoWidth = guideBoxWidth;
            newVideoHeight = newVideoWidth * newVideoRatioByWidth;
          }
        }
      }

      // calcGuideBoxCriteria(카메라 해상도 설정 기준)가 ocrViewSize(화면 크기) 기준일때
      if (_this24.__options.calcGuideBoxCriteria === 'ocrViewSize') {
        // guideBoxHeight 이 calcOcrClientHeight 보다 큰경우(가이드박스가 화면을 넘어가는 경우) 다시 계산
        if (guideBoxHeight > calcOcrClientHeight) {
          if (_this24.__options.useOriginImageSquareRatio) {
            if (isAlienBack) {
              guideBoxHeight = Math.min(_this24.__uiOrientation === 'portrait' ? calcVideoClientHeight : calcOcrClientHeight, calcVideoHeight); // prettier-ignore
              guideBoxWidth = guideBoxHeight / scannerFrameRatio;
              newVideoWidth = guideBoxHeight;
              newVideoHeight = newVideoWidth * newVideoRatioByWidth;
            } else {
              guideBoxWidth = Math.min(calcOcrClientHeight, calcVideoHeight) * videoRatioByHeight;
              guideBoxHeight = guideBoxWidth * scannerFrameRatio;
              newVideoWidth = calcOcrClientHeight;
              newVideoHeight = newVideoWidth * newVideoRatioByWidth;
            }
          } else {
            guideBoxHeight = Math.min(calcOcrClientHeight, calcVideoHeight) * videoRatioByHeight;
            guideBoxWidth = guideBoxHeight / scannerFrameRatio;
            newVideoWidth = guideBoxWidth;
            newVideoHeight = newVideoWidth * newVideoRatioByWidth;
          }
        }

        // guideBoxWidth 이 calcOcrClientWidth 보다 큰경우(가이드박스가 화면을 넘어가는 경우) 다시 계산
        if (guideBoxWidth > calcOcrClientWidth) {
          guideBoxWidth = Math.min(calcOcrClientWidth, calcVideoWidth) * guideBoxRatioByWidth;
          guideBoxHeight = guideBoxWidth * scannerFrameRatio;
          newVideoWidth = guideBoxWidth;
          newVideoHeight = newVideoWidth * newVideoRatioByWidth;
        }
      }
      if (_this24.__isRotated90or270 && guideBoxWidth > 0 && guideBoxHeight > 0) {
        var availableWidth = Math.max(0, calcOcrClientWidth - borderWidth * 2);
        var availableHeight = Math.max(0, calcOcrClientHeight - borderWidth * 2);
        var guideScale = Math.min(1, availableWidth / guideBoxWidth, availableHeight / guideBoxHeight);
        guideBoxWidth *= guideScale;
        guideBoxHeight *= guideScale;
      }
      _this24.__cropImageSizeWidth = Math.min(guideBoxWidth, newVideoWidth);
      _this24.__cropImageSizeHeight = Math.min(guideBoxHeight, newVideoHeight);
      if (_this24.__isRotated90or270) {
        var _ref26 = [newVideoHeight, newVideoWidth];
        newVideoWidth = _ref26[0];
        newVideoHeight = _ref26[1];
      }
      var guideBoxWidthIncludeBorder = guideBoxWidth + borderWidth * 2;
      var guideBoxHeightIncludeBorder = guideBoxHeight + borderWidth * 2;
      var reducedGuideBoxWidth = guideBoxWidthIncludeBorder * _this24.__guideBoxReduceRatio;
      var reducedGuideBoxHeight = guideBoxHeightIncludeBorder * _this24.__guideBoxReduceRatio;
      if (topUI) {
        _this24.__setStyle(topUI, {
          'padding-bottom': '10px',
          height: (calcOcrClientHeight - guideBoxHeightIncludeBorder) / 2 + 'px',
          display: 'flex',
          'flex-direction': 'column-reverse'
        });
      }
      if (middleUI) {
        _this24.__setStyle(middleUI, {
          width: reducedGuideBoxWidth - borderWidth * 2 + 'px',
          height: reducedGuideBoxHeight - borderWidth * 2 + 'px',
          display: 'flex',
          'align-items': 'center',
          'justify-content': 'center',
          padding: '10px'
        });
      }
      if (bottomUI) {
        _this24.__setStyle(bottomUI, {
          'padding-top': '10px',
          height: (calcOcrClientHeight - guideBoxHeightIncludeBorder) / 2 + 'px',
          display: 'flex',
          'flex-direction': 'column'
        });
      }
      _this24.__setStyle(video, {
        width: newVideoWidth + 'px'
      });
      _this24.__setStyle(video, {
        height: newVideoHeight + 'px'
      });
      var videoInnerGap = 2; // 미세하게 maskBoxInner보다 guideBox가 작은것 보정
      _this24.__setStyle(guideBox, {
        width: reducedGuideBoxWidth - videoInnerGap + 'px',
        height: reducedGuideBoxHeight - videoInnerGap + 'px',
        backgroundColor: 'transparent'
      });
      var maskBoxInner = maskBoxWrap.querySelector('#maskBoxInner');
      var r = borderRadius - borderWidth * 2;
      r = r < 0 ? 0 : r;
      if (!isNaN(reducedGuideBoxWidth) && !isNaN(reducedGuideBoxHeight) && !isNaN(borderRadius) && !isNaN(borderWidth)) {
        var maskBoxInnerWidth = Math.max(reducedGuideBoxWidth - borderWidth * 2 - videoInnerGap, 0);
        var maskBoxInnerHeight = Math.max(reducedGuideBoxHeight - borderWidth * 2 - videoInnerGap, 0);
        maskBoxInner.setAttribute('width', maskBoxInnerWidth + '');
        maskBoxInner.setAttribute('height', maskBoxInnerHeight + '');
        maskBoxInner.setAttribute('x', maskBoxInnerWidth / 2 * -1 + '');
        maskBoxInner.setAttribute('y', maskBoxInnerHeight / 2 * -1 + '');
        maskBoxInner.setAttribute('rx', r + '');
        maskBoxInner.setAttribute('ry', r + '');
      }

      // 수동 촬영 UI 사용
      // firstCalled인 경우 아직 captureUI가 그려지지 않아 무의미
      if (_this24.__options.useCaptureUI) {
        _this24.__setStyle(captureUI, {
          display: ''
        });
        if (_this24.__uiOrientation === 'portrait' && bottomUI && captureUI) {
          var calcSumOfHeightBottomUIChildNodes = _this24.__calcSumOfHeightChildNodes(bottomUI);
          var calcCaptureButtonHeight = captureButton.querySelector('svg').getAttribute('height');
          calcCaptureButtonHeight = calcCaptureButtonHeight === 0 ? 80 : calcCaptureButtonHeight;
          var captureUIPaddingBottom = bottomUI.clientHeight;
          captureUIPaddingBottom -= isNaN(parseInt(bottomUI.style.paddingTop)) ? 0 : parseInt(bottomUI.style.paddingTop);
          captureUIPaddingBottom -= calcSumOfHeightBottomUIChildNodes;
          captureUIPaddingBottom -= calcCaptureButtonHeight;
          var baseline = calcOcrClientHeight - (calcOcrClientHeight / 2 + guideBoxHeightIncludeBorder / 2);
          if (captureUIPaddingBottom > 0 && captureUIPaddingBottom < baseline) {
            _this24.__setStyle(captureUI, {
              'padding-right': '',
              'padding-bottom': captureUIPaddingBottom + 'px'
            });
          }
        } else {
          _this24.__setStyle(captureUI, {
            'padding-right': '10px',
            'padding-bottom': ''
          });
        }
      }

      // Reflowing a live Duo preview must not replay capture and result stages.
      if (!_this24.__duoCamera) yield _this24.__changeStage(_this24.__inProgressStep, true);
      void 0;
    })();
  }
  __calcSumOfHeightChildNodes(obj) {
    var sum = 0;
    for (var item of obj === null || obj === void 0 ? void 0 : obj.childNodes) {
      sum += item.clientHeight ? item.clientHeight : 0;
    }
    return sum;
  }
  __closeCamera() {
    this.__clearCameraPermissionTimeoutTimer();
    this.stopScan();
    this.stopStream();
  }
  __resolveOnCameraStop(scan, resolve, cleanup) {
    if (!scan) return false;
    var onStop = () => {
      cleanup();
      scan.onStop = null;
      Promise.resolve(scan.failure).then(resolve);
    };
    if (scan.stopped) {
      onStop();
      return true;
    }
    scan.onStop = onStop;
    return false;
  }
  __loadResources() {
    var _this25 = this;
    return _asyncToGenerator(function* () {
      var _this25$__OCREngine;
      var hasUsableEngine = !!((_this25$__OCREngine = _this25.__OCREngine) !== null && _this25$__OCREngine !== void 0 && _this25$__OCREngine.asm);
      if (hasUsableEngine) {
        if (_this25.__options.force_wasm_reload) {
          void 0;
        }
        void 0;
        _this25.__resourcesLoaded = true;
        if (_this25.__options.useHybridMode) {
          _this25.__hybridModeState = 'WASM_LOADED';
        }
        return;
      }

      // resourcesLoaded만 true이고 실제 엔진이 없는 비정상 상태
      if (_this25.__resourcesLoaded) {
        void 0;
        _this25.__resourcesLoaded = false;
      }

      // console.log('loadResources() START');
      // if (this.__resourcesLoaded) {
      //   console.log('loadResource() SKIP, already loaded!');
      //   return;
      // }

      _this25.__isSupportSimd = yield simd();
      var envInfo = '';
      envInfo += "os : ".concat(_this25.__deviceInfo.os, "\n");
      envInfo += "osSimple : ".concat(_this25.__deviceInfo.osSimple, "\n");
      envInfo += "isSupportWasm: ".concat(_this25.__isSupportWasm, "\n");
      envInfo += "simd(wasm-feature-detect) : ".concat(_this25.__isSupportSimd, "\n");
      if (_this25.__deviceInfo.osSimple === 'IOS' || _this25.__deviceInfo.osSimple === 'MAC') {
        _this25.__isSupportSimd = false;
      }
      envInfo += "isSupportSimd(final) : ".concat(_this25.__isSupportSimd, "\n");
      envInfo += "UserAgent : ".concat(navigator.userAgent, "\n");
      void 0;
      _this25.__debug(envInfo);
      window.usebOCREnvInfo = envInfo;
      var sdkSupportEnv = 'quram';
      if (_this25.__isSupportSimd) {
        void 0;
        sdkSupportEnv += '_simd';
      } else {
        void 0;
      }
      void 0;
      window.usebOCREnvInfo = envInfo;
      void 0;
      var postfix = '';
      if (_this25.__options.force_wasm_reload) {
        // 옵션이 활성화 되면 새로운 WASM 리소스를 요청함.
        postfix = '?ver=' + _this25.__options.force_wasm_reload_flag;
      }
      var jsFileName = sdkSupportEnv + '.js';
      var wasmFileName = sdkSupportEnv + '.wasm';
      var dataFileName = sdkSupportEnv + '.data';
      var url = new URL(jsFileName + postfix, _this25.__options.resourceBaseUrl);
      var text = yield fetchQuramGlueSource(url.href, jsFileName);
      var regex = /(.*) = Module.cwrap/gm;
      var src = text.replace(regex, 'Module.$1 = Module.cwrap');

      // data(model)
      src = src.replace(/^\(function\(\) \{/m, 'var createModelData = async function() {\n' + ' return new Promise(function (resolve, reject) {\n');
      src = rewriteWasmDataErrorHandling(src, dataFileName);
      src = src.replace('  }, handleError)', '  resolve();\n' + '  }, handleError)');
      src = src.replace(/^\}\)\(\);/m, '\n })\n' + '};');

      // wasm
      src = src.replace(wasmFileName, new URL(wasmFileName + postfix, _this25.__options.resourceBaseUrl).href);
      src = rewriteWasmDataResourceUrl(src, dataFileName, new URL(dataFileName + postfix, _this25.__options.resourceBaseUrl).href);
      src = src.replace('function createWasm', 'async function createWasm');
      src = src.replace('instantiateAsync();', 'await instantiateAsync();');

      // wasm and data(model) file 병렬로 fetch 하기 위해
      src = src.replace('var asm = createWasm();', 'console.log("create wasm and data - start")\n' + "await initializeQuramResources(createWasm, createModelData, ".concat(JSON.stringify(wasmFileName), ", ").concat(JSON.stringify(dataFileName), ");\n") + 'console.log("create wasm and data - end")');
      src = "\n    return (async function() {\n      ".concat(src, "\n      Module.lengthBytesUTF8 = lengthBytesUTF8\n      Module.stringToUTF8 = stringToUTF8\n      return Module\n    })()\n        ");
      var initializeOCREngine = loadQuramResource(() => new Function('initializeQuramResources', src)(initializeQuramResources), jsFileName, QURAM_RESOURCE_ERROR_CODE.JS);

      // const useLoadResourceTimeout = this.__options.useAutoSwitchToServerMode && this.__options.wasmResourceTimeout > -1;
      var useLoadResourceTimeout = _this25.__options.useAutoSwitchToServerMode || _this25.__options.useHybridMode && _this25.__options.wasmResourceTimeout > -1;
      if (useLoadResourceTimeout) {
        _this25.__wasmResourceTimeoutFn = _this25.__wasmResourceTimeoutFn ? _this25.__wasmResourceTimeoutFn : _this25.__wasmResourceTimer();
      }
      try {
        _this25.__OCREngine = useLoadResourceTimeout ? yield Promise.race([initializeOCREngine, _this25.__wasmResourceTimeoutFn]) : yield Promise.resolve(initializeOCREngine);
        _this25.__OCREngine.onRuntimeInitialized = /*#__PURE__*/function () {
          var _ref27 = _asyncToGenerator(function* (_) {
            void 0;
          });
          return function (_x15) {
            return _ref27.apply(this, arguments);
          };
        }();
        yield _this25.__OCREngine.onRuntimeInitialized();
        _this25.__clearWasmResourceTimeoutTimer();
        _this25.__resourcesLoaded = true;

        // 하이브리드 모드: WASM 로딩 성공
        if (_this25.__options.useHybridMode) {
          _this25.__hybridModeState = 'WASM_LOADED';
          void 0;
        }
        void 0;
      } catch (e) {
        if (e.errorCode === 'SE001') {
          void 0;
          _this25.__isResourceTimeout = true;

          // 타임아웃 발생 시, 저장된 타이머 Promise와 ID를 초기화해야 함
          // 이렇게 하지 않으면 재귀 호출 시 이미 Reject된 Promise를 다시 사용하여 즉시 에러가 발생함
          _this25.__wasmResourceTimeoutFn = null;
          if (_this25.__wasmResourceTimerId) {
            clearTimeout(_this25.__wasmResourceTimerId);
            _this25.__wasmResourceTimerId = null;
          }

          // 하이브리드 모드: 타임아웃 시 백그라운드 로딩
          if (_this25.__options.useHybridMode && _this25.__hybridModeState === 'WASM_LOADING') {
            void 0;
            _this25.__hybridModeState = 'SERVER_WITH_BACKGROUND_LOADING';
            _this25.__continueWasmLoadingInBackground(initializeOCREngine);

            // 여기서 return을 하면 startOCR의 catch 블록으로 넘어가지 않으므로
            // 반드시 throw e를 해야 합니다.
          }
        } else {
          void 0;
        }
        throw e;
      }
    })();
  }
  __loadEncryptResource() {
    var _this26 = this;
    return _asyncToGenerator(function* () {
      var resourceBaseUrl = _this26.__options.resourceBaseUrl;
      _this26.__EncryptModule = new AlcheraAES256SDK(resourceBaseUrl);
    })();
  }

  // wasm에서 이미지를 바로 생성할때 base64 인코딩시 prefix가 없는 경우 넣어줌
  __ocrImageGuard(image) {
    var prefix = 'data:image/jpeg;base64,';
    if (image) {
      return image.indexOf(prefix) === 0 ? image : prefix + image;
    } else {
      return null;
    }
  }
  __startScanWasmImpl(scan, prepare) {
    var _this27 = this;
    return new Promise((resolve, reject) => {
      if (this.__resolveOnCameraStop(scan, resolve, () => this.hideOCRLoadingUI())) return;
      var finish = complete => {
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        if (scan) scan.onStop = null;
        this.__closeCamera();
        complete();
      };
      var scanFrame = /*#__PURE__*/function () {
        var _ref28 = _asyncToGenerator(function* () {
          if (scan !== null && scan !== void 0 && scan.stopped) return;
          var camera = _this27.__duoCamera;
          var frame = camera === null || camera === void 0 ? void 0 : camera.getFrame();
          try {
            var ocrResult = null,
              isDetectedCard = null,
              imgData = null,
              imgDataUrl = null,
              ssaResult = null,
              ssaResultList = [],
              maskInfo = null;

            // await this.__changeStage(IN_PROGRESS.READY);
            if (!_this27.__OCREngine['asm'] || camera && !frame) return;

            // TODO : 설정할수 있게 변경  default 값도 제공
            var _ref29 = [_this27.__resolutionWidth, _this27.__resolutionHeight],
              resolution_w = _ref29[0],
              resolution_h = _ref29[1];
            var _detector$getOCREleme14 = detector.getOCRElements(),
              video = _detector$getOCREleme14.video;
            if (resolution_w === 0 || resolution_h === 0) return;
            if (_this27.__detected) {
              yield _this27.__sleep(100);
              return;
            }
            // console.log('address before ---------', address);
            if (_this27.__address === 0 && !_this27.__pageEnd) {
              var compatible = yield _this27.__isVideoResolutionCompatible(video);
              if (scan !== null && scan !== void 0 && scan.stopped) return;
              if (compatible) {
                var _this27$__getScannerA = _this27.__getScannerAddress(_this27.__ocrType);
                var _this27$__getScannerA2 = _slicedToArray(_this27$__getScannerA, 2);
                _this27.__address = _this27$__getScannerA2[0];
                _this27.__destroyScannerCallback = _this27$__getScannerA2[1];
              }
            }
            if (!_this27.__address || _this27.__pageEnd) {
              yield _this27.__sleep(100);
              return;
            }
            // console.log('address after ---------', address);

            if (_this27.__ocrStatus < _this27.OCR_STATUS.OCR_SUCCESS) {
              // OCR 완료 이전 상태
              // card not detected
              var _yield$_this27$__isCa = yield _this27.__isCardboxDetected(_this27.__address, 0);
              var _yield$_this27$__isCa2 = _slicedToArray(_yield$_this27$__isCa, 3);
              isDetectedCard = _yield$_this27$__isCa2[0];
              imgData = _yield$_this27$__isCa2[1];
              imgDataUrl = _yield$_this27$__isCa2[2];
              if (scan !== null && scan !== void 0 && scan.stopped || camera && camera.getFrame() !== frame) return;
              if (!isDetectedCard) {
                if (_this27.__inProgressStep !== _this27.IN_PROGRESS.READY) {
                  yield _this27.__changeStage(_this27.IN_PROGRESS.CARD_DETECT_FAILED);
                  if (scan !== null && scan !== void 0 && scan.stopped) return;
                }
                if (_this27.__isClickedCaptureButton()) {
                  yield _this27.__changeStage(_this27.IN_PROGRESS.MANUAL_CAPTURE_FAILED, false, imgDataUrl);
                  if (scan !== null && scan !== void 0 && scan.stopped) return;
                  _this27.__blurCaptureButton();
                  _this27.setIgnoreComplete(false); // 필요한가?
                }
                return;
              }

              // card is detected
              yield _this27.__changeStage(_this27.IN_PROGRESS.CARD_DETECT_SUCCESS);
              if (scan !== null && scan !== void 0 && scan.stopped || camera && camera.getFrame() !== frame) return;
              _this27.__setValidation(_this27.__options.useIDNumberValidation);

              // ssa retry 설정이 되어 있으거나, 수동촬영UI를 사용하는 경우, card detect 성공시 이미지 저장
              _this27.__enqueueDetectedCardQueue(imgData);
              if (_this27.__isClickedCaptureButton()) {
                _this27.setIgnoreComplete(true);
                yield _this27.__changeStage(_this27.IN_PROGRESS.MANUAL_CAPTURE_SUCCESS, false, imgDataUrl);
                if (scan !== null && scan !== void 0 && scan.stopped) return;
              }
              ocrResult = yield _this27.__startRecognition(_this27.__address, _this27.__ocrType, _this27.__ssaMode, _this27.__isClickedCaptureButton(), imgData, imgDataUrl, scan);
              if (scan !== null && scan !== void 0 && scan.stopped) return;

              // if (this.__isClickedCaptureButton()) {
              //   this.__blurCaptureButton();
              //   this.setIgnoreComplete(false);        // 필요한가?
              // }
            }
            if (_this27.__ocrStatus >= _this27.OCR_STATUS.OCR_SUCCESS) {
              // ocr 완료 이후 상태

              // failure case
              if (ocrResult === false) {
                throw new OCRError("OCR Status is ".concat(_this27.__ocrStatus, ", but ocrResult is false"), 'WA008'); // prettier-ignore
              }

              // success case
              _this27.__setStyle(video, {
                display: 'none'
              }); // OCR 완료 시점에 camera preview off

              if (_this27.__ssaMode) {
                void 0;
                // 최초 시도
                ssaResult = yield _this27.__startTruth(_this27.__ocrType, _this27.__address, scan);
                if (scan !== null && scan !== void 0 && scan.stopped) return;
                if (ssaResult === null) throw new OCRError('SSA MODE is true. but, ssaResult is null', 'WA009'); // prettier-ignore

                ssaResultList.push(ssaResult);
                if (_this27.__options.ssaMaxRetryCount > 0) {
                  var retryStartDate = new Date();
                  var FAKE = _this27.__options.ssaRetryType === 'FAKE';
                  var REAL = _this27.__options.ssaRetryType === 'REAL';
                  var ENSEMBLE = _this27.__options.ssaRetryType === 'ENSEMBLE';
                  var isCompleted = false; // 비동기 for 문 때문에 break가 안걸리는 이슈로 넣음
                  var _loop = function* _loop(item) {
                    if (isCompleted) {
                      void 0; // prettier-ignore
                      return "break";
                    }
                    // prettier-ignore
                    if (_this27.__ssaRetryCount === _this27.__options.ssaMaxRetryCount) {
                      void 0;
                      return "break";
                    }
                    var execute = /*#__PURE__*/function () {
                      var _ref30 = _asyncToGenerator(function* () {
                        _this27.__ssaRetryCount++;
                        void 0; // prettier-ignore
                        ssaResult = yield _this27.__startTruthRetry(_this27.__ocrType, _this27.__address, item, scan);
                        if (scan !== null && scan !== void 0 && scan.stopped) return;
                        if (ssaResult === null) throw new OCRError('SSA MODE is true. but, ssaResult is null', 'WA009'); // prettier-ignore

                        ssaResultList.push(ssaResult);
                      });
                      return function execute() {
                        return _ref30.apply(this, arguments);
                      };
                    }();
                    if (FAKE) {
                      if (ssaResult.indexOf('REAL') > -1) {
                        yield execute();
                      } else {
                        isCompleted = true;
                      }
                    }
                    if (REAL) {
                      if (ssaResult.indexOf('FAKE') > -1) {
                        yield execute();
                      } else {
                        isCompleted = true;
                      }
                    }
                    if (ENSEMBLE) {
                      yield execute();
                    }
                    if (scan !== null && scan !== void 0 && scan.stopped) return {
                      v: void 0
                    };
                  };
                  for (var item of _this27.__detectedCardQueue) {
                    var _ret = yield* _loop(item);
                    if (_ret === "break") break;
                    if (typeof _ret === "object") return _ret.v;
                  }
                  var retryWorkingTime = new Date() - retryStartDate;
                  void 0; // prettier-ignore
                } else {
                  void 0;
                }
              }
              if (_this27.__options.useMaskInfo) {
                maskInfo = _this27.__getMaskInfo(_this27.__address);
              }
              void 0;
              var _usebOCRWASMParser$pa = usebOCRWASMParser.parseOcrResult(_this27.__ocrType, _this27.__ssaMode, ocrResult, ssaResult, _this27.__ssaRetryCount, ssaResultList, _this27.__options.ssaRetryType, _this27.__options.ssaRetryPivot),
                legacyFormat = _usebOCRWASMParser$pa.legacyFormat,
                newFormat = _usebOCRWASMParser$pa.newFormat;
              var review_result = _objectSpread({
                ocr_type: _this27.__ocrType
              }, newFormat);
              if (!_this27.isCreditCard() && !_this27.isBarcode()) {
                review_result.maskInfo = maskInfo;
                review_result.ssa_mode = _this27.__ssaMode;
              }
              yield _this27.__compressImages(review_result);
              if (scan !== null && scan !== void 0 && scan.stopped) return;
              if (_this27.__options.useLegacyFormat) {
                review_result.ocr_data = legacyFormat;
              }
              yield _this27.__onSuccessProcess(review_result, scan);
              finish(resolve);
            }
          } catch (e) {
            if (scan !== null && scan !== void 0 && scan.stopped) return;
            var errorMessage = 'Card scan error';
            if (e.message) {
              errorMessage += ': ' + e.message;
            }
            void 0;

            // if (e.toString().includes('memory')) {
            //   await this.__recoveryScan();
            //   this.__recovered = true;
            // } else {
            var errorCode = e.errorCode || 'WA001';
            yield _this27.__onFailureProcess(errorCode, e, errorMessage, scan);
            finish(reject);
            // }
          } finally {
            if (!(scan !== null && scan !== void 0 && scan.stopped)) {
              if (_this27.__recovered) {
                _this27.__recovered = false;
                return;
              }
              if (!_this27.__detected && (!camera || _this27.__duoCamera === camera)) {
                _this27.__requestAnimationFrameId = setTimeout(scanFrame, 1); // 재귀
              }
            }
          }
        });
        return function scanFrame() {
          return _ref28.apply(this, arguments);
        };
      }();
      prepare().then(() => {
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        this.__detected = false;
        this.setIgnoreComplete(false);
        this.__setupEncryptMode();
        this.__setupResultKeylist();
        this.__setupImageMode();
        this.__blurCaptureButton();
        this.__address = 0;
        this.__pageEnd = false;
        this.__manualOCRRetryCount = 0;
        this.__ssaRetryCount = 0;

        // 하이브리드 모드: WASM으로 시작하면 무조건 토글 UI 표시
        if (this.__options.useHybridMode && this.__hybridModeState === 'WASM_LOADED') {
          this.__showDelayedToggleButton();
        }
        this.__requestAnimationFrameId = setTimeout(scanFrame, 1); // UI 랜더링 blocking 방지 (setTimeout)
      }).catch(error => {
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        if (scan) scan.onStop = null;
        reject(error);
      });
    });
  }
  __compressImages(review_result, constantNumber) {
    var _this28 = this;
    return _asyncToGenerator(function* () {
      if (_this28.isEncryptMode()) {
        void 0;
        return;
      }
      if (_this28.__options.useCompressImage) {
        var resizeRatio = _this28.__cropImageSizeHeight / _this28.__cropImageSizeWidth;
        var defaultOptions = {
          maxWidth: _this28.__options.useCompressImageMaxWidth,
          maxHeight: _this28.__options.useCompressImageMaxWidth * resizeRatio,
          convertSize: _this28.__options.useCompressImageMaxVolume,
          targetCompressVolume: _this28.__options.useCompressImageMaxVolume // custom option
        };
        if (review_result.ocr_origin_image) {
          review_result.ocr_origin_image = yield _this28.__compressBase64Image(review_result.ocr_origin_image, defaultOptions, constantNumber);
        }
        if (review_result.ocr_masking_image) {
          // masking 이미지는 resize 하면, mask 좌표가 어긋나므로 리사이즈 안하고 압축만 진행
          var maskingImageOptions = {
            quality: defaultOptions.quality,
            targetCompressVolume: defaultOptions.targetCompressVolume
          };
          review_result.ocr_masking_image = yield _this28.__compressBase64Image(review_result.ocr_masking_image, maskingImageOptions, constantNumber);
        }
        if (review_result.ocr_face_image) {
          review_result.ocr_face_image = yield _this28.__compressBase64Image(review_result.ocr_face_image, defaultOptions, constantNumber);
        }
      }
    })();
  }
  __requestGetAPIToken() {
    return new Promise((resolve, reject) => {
      if (!this.__options.authServerInfo) {
        throw new OCRError('ServerOCR credential is empty', 'SE001');
      }
      var credential = this.__options.authServerInfo.credential;
      var baseUrl = this.__options.authServerInfo.baseUrl;
      fetch("".concat(baseUrl, "/sign-in"), {
        body: JSON.stringify(credential),
        method: 'POST'
        // mode: 'cors',
        // credentials: 'include',
      }).then(res => res.json()).then(result => {
        void 0;
        fetch("".concat(baseUrl, "/useb/token"), {
          headers: {
            authorization: "Bearer ".concat(result.token)
          },
          body: null,
          method: 'GET'
        }).then(res => res.json()).then(json => {
          resolve(json.token);
        });
      }).catch(err => {
        reject(err);
      });
    });
  }
  __getOcrServerBaseUrl(ocrType) {
    var __makePathname = pathname => {
      if (!pathname) return pathname;
      return pathname.startsWith('/') ? pathname : "/".concat(pathname);
    };
    var baseUrl = new URL(this.__options.ocrServerBaseUrl);
    if (!baseUrl) throw new Error("'ocrServerBaseUrl' is empty.");
    var origin = baseUrl.origin;
    var pathname = baseUrl.pathname;
    switch (ocrType) {
      case 'idcard':
      case 'idcard-ssa':
      case 'driver':
      case 'driver-ssa':
        pathname += this.isUsebServerOCR() ? 'ocr/idcard-driver' : __makePathname(this.__options.ocrServerUrlIdcardDriver);
        break;
      case 'passport':
      case 'passport-ssa':
        pathname += this.isUsebServerOCR() ? 'ocr/passport' : __makePathname(this.__options.ocrServerUrlPassport);
        break;
      case 'foreign-passport':
      case 'foreign-passport-ssa':
        pathname += this.isUsebServerOCR() ? 'ocr/passport' : __makePathname(this.__options.ocrServerUrlForeignPassport);
        break;
      case 'alien-back':
        pathname += this.isUsebServerOCR() ? 'ocr/alien-back' : __makePathname(this.__options.ocrServerUrlAlienBack);
        break;
      case 'alien':
      case 'alien-ssa':
        pathname += this.isUsebServerOCR() ? 'ocr/alien' : __makePathname(this.__options.ocrServerUrlAlien);
        break;
      case 'veteran':
      case 'veteran-ssa':
        pathname += this.isUsebServerOCR() ? 'ocr/veteran' : __makePathname(this.__options.ocrServerUrlVeteran);
        break;
      case 'credit':
        throw new OCRError('Credit card is not Supported Server OCR type', 'SE005');
      default:
        throw new OCRError("Unsupported OCR type: ".concat(ocrType), 'SE005');
    }
    return origin + pathname;
  }
  __createServerOcrParams(_ref31) {
    var _this29 = this;
    return _asyncToGenerator(function* () {
      var ocrType = _ref31.ocrType,
        ssaMode = _ref31.ssaMode,
        encryptMode = _ref31.encryptMode,
        fakeMode = _ref31.fakeMode,
        imgDataUrl = _ref31.imgDataUrl;
      /**
       * TODO: ServerOCR 방식이 SaaS인지 SDK인지
       * - SaaS이면 quram.useb.co.kr 로 호출
       * - useb token 발급필요
       *
       * - SDK방식이면 고객사에서 설정한 각 도메인으로 호출
       * - useb token 발급 불필요
       */

      if (_this29.isUsebServerOCR()) {
        var apiToken = yield _this29.__requestGetAPIToken();
        var myHeaders = new Headers();
        myHeaders.append('Authorization', "Bearer ".concat(apiToken));
        var param = _objectSpread(_objectSpread(_objectSpread({
          ocrType,
          base64jpg: imgDataUrl
        }, ssaMode ? undefined : {
          ssa_mode: 'false'
        }), encryptMode ? {
          useEncryptMode: 'true'
        } : undefined), fakeMode ? {
          fake_image: 'true'
        } : undefined);
        var payload = JSON.stringify(param);
        var requestOptions = {
          method: 'POST',
          headers: myHeaders,
          body: payload,
          redirect: 'follow'
        };
        return requestOptions;
      } else {
        var _this29$__options$ser, _this29$__options;
        var formData = new FormData();
        formData.append('ocrType', ocrType);
        formData.append('base64jpg', _this29.__removeMimeType(imgDataUrl));
        if (encryptMode) {
          formData.append('useEncryptMode', true);
        }
        if (fakeMode) {
          formData.append('fake_image', true);
        }
        // formData.append('config', 'org_image');
        // formData.append('config', 'portrait');
        // formData.append('config', 'marked_image');
        // formData.append('config', ssaMode ? 'OCRSSA' : 'OCR');
        // formData.append('config', 'no_validation');

        // setiings에서 serverOcrConfigs 가져와서 적용
        var configs = (_this29$__options$ser = (_this29$__options = _this29.__options) === null || _this29$__options === void 0 ? void 0 : _this29$__options.serverOcrConfigs) !== null && _this29$__options$ser !== void 0 ? _this29$__options$ser : [];
        configs.forEach(cfg => {
          formData.append('config', cfg);
        });
        var _requestOptions = {
          method: 'POST',
          body: formData,
          redirect: 'follow'
        };
        return _requestOptions;
      }
    })();
  }
  __requestServerOCR(params, signal) {
    var _this30 = this;
    return _asyncToGenerator(function* () {
      try {
        var baseUrl = _this30.__getOcrServerBaseUrl(params.ocrType);
        var requestOptions = yield _this30.__createServerOcrParams(params);
        if (signal !== null && signal !== void 0 && signal.aborted) return;
        var response = yield fetch(baseUrl, signal ? _objectSpread(_objectSpread({}, requestOptions), {}, {
          signal
        }) : requestOptions);
        var result = yield response.json();
        if (signal !== null && signal !== void 0 && signal.aborted) return;
        void 0;
        return result;
      } catch (error) {
        if (!(signal !== null && signal !== void 0 && signal.aborted)) void 0;
        throw error;
      }
    })();
  }
  __startScanServerImpl(scan) {
    var _this31 = this;
    return new Promise(/*#__PURE__*/function () {
      var _ref32 = _asyncToGenerator(function* (resolve, reject) {
        var _this31$__duoCamera;
        var captureButton = _this31.__captureButton;
        var captureOptions = {
          once: true,
          signal: (_this31$__duoCamera = _this31.__duoCamera) === null || _this31$__duoCamera === void 0 ? void 0 : _this31$__duoCamera.signal
        };
        var finish = error => {
          if (scan !== null && scan !== void 0 && scan.stopped) return;
          if (scan) scan.onStop = null;
          _this31.__closeCamera();
          if (error) reject(error);else resolve();
        };
        var resetCapture = () => {
          _this31.__blurCaptureButton();
          captureButton.addEventListener('click', __onClickCaptureButton, captureOptions);
        };
        var __onClickCaptureButton = /*#__PURE__*/function () {
          var _ref33 = _asyncToGenerator(function* () {
            if (scan !== null && scan !== void 0 && scan.stopped) return;
            var camera = _this31.__duoCamera;
            var frame = camera === null || camera === void 0 ? void 0 : camera.getFrame();
            try {
              if (camera && !frame) {
                resetCapture();
                return;
              }
              if (camera) _this31.__setStyle(captureButton, {
                display: 'none'
              });
              var _detector$getOCREleme15 = detector.getOCRElements(),
                video = _detector$getOCREleme15.video;

              // 블랙화면 방어: video 스트림 상태 검증
              var isVideoBlack = yield _this31.__isVideoBlackOrInvalid(video);
              if (scan !== null && scan !== void 0 && scan.stopped) return;
              if (camera && camera.getFrame() !== frame) {
                resetCapture();
                return;
              }
              if (isVideoBlack) {
                yield _this31.__onFailureProcess('E403', new Error('Camera stream is invalid or black screen detected'), 'Camera stream is unavailable', scan);
                finish();
                return;
              }
              var ocrResult = null;
              // 캔버스에서 이미지를 가져옴
              var _yield = yield _this31.__options.useFakeImage ? _this31.__cropFakeImageFromVideo() : _this31.__cropImageFromVideo(),
                _yield2 = _slicedToArray(_yield, 2),
                originImageDataUrl = _yield2[1];
              if (scan !== null && scan !== void 0 && scan.stopped) return;
              if (camera && !originImageDataUrl) {
                resetCapture();
                return;
              }
              var imgDataUrl = _this31.isEncryptMode() ? _this31.__encryptBase64(_this31.__removeMimeType(originImageDataUrl)) : originImageDataUrl;
              if (1 === true) {
                // server ocr 실패 (발생 가능성 없음)
              } else {
                // server ocr 성공
                yield _this31.__changeStage(_this31.IN_PROGRESS.MANUAL_CAPTURE_SUCCESS, false, imgDataUrl);
                if (scan !== null && scan !== void 0 && scan.stopped) return;
                if (_this31.__options.skipServerModeRequestOCR) {
                  // Server OCR Request를 skip하는 경우 원본이미지만 반환 후 OCR 종료
                  var _review_result = {
                    ocr_type: _this31.__ocrType,
                    ocr_result: null,
                    ocr_origin_image: imgDataUrl
                  };
                  yield _this31.__onSuccessProcess(_review_result, scan);
                  finish();
                  return;
                }
                try {
                  var params = {
                    ocrType: _this31.__ocrType,
                    ssaMode: _this31.__ssaMode,
                    encryptMode: _this31.isEncryptMode(),
                    fakeMode: _this31.__options.useFakeImage,
                    imgDataUrl
                  };
                  ocrResult = yield _this31.__requestServerOCR(params, camera === null || camera === void 0 ? void 0 : camera.signal);
                  if (scan !== null && scan !== void 0 && scan.stopped) return;

                  // failure case
                  if (ocrResult === false) {
                    yield _this31.__changeStage(_this31.IN_PROGRESS.OCR_FAILED);
                  }
                } catch (e) {
                  throw new OCRError("An Error occured in request Server OCR", 'SE001');
                }
                if (scan !== null && scan !== void 0 && scan.stopped) return;

                // ssa 시도?

                // success case
                var _detector$getOCREleme16 = detector.getOCRElements(),
                  _video = _detector$getOCREleme16.video;
                _this31.__setStyle(_video, {
                  display: 'none'
                }); // OCR 완료 시점에 camera preview off

                _this31.__debug("ocrServerPreprocessor result(before) : ", {
                  ocrResult
                });
                try {
                  ocrResult = _this31.__serverOCRPreprocessor(_.cloneDeep(ocrResult));
                } catch (e) {
                  throw new OCRError("An Error occured in Server OCR Preprocessor", 'SE003');
                }
                _this31.__debug("ocrServerPreprocessor result(after) : ", {
                  ocrResult
                });
                var parsedOcrResult;
                try {
                  parsedOcrResult = usebOCRAPIParser.parseOcrResult(_this31.__ocrType, _this31.__ssaMode, ocrResult, _this31.__options.ocrServerParseKeyList);
                } catch (e) {
                  throw new OCRError("An Error occured in Server OCR Parser", 'SE002');
                }
                var _parsedOcrResult = parsedOcrResult,
                  legacyFormat = _parsedOcrResult.legacyFormat,
                  newFormat = _parsedOcrResult.newFormat,
                  base64ImageResult = _parsedOcrResult.base64ImageResult,
                  maskInfo = _parsedOcrResult.maskInfo;
                var review_result = {
                  ocr_type: _this31.__ocrType,
                  ocr_result: newFormat,
                  ocr_origin_image: imgDataUrl,
                  ocr_masking_image: base64ImageResult === null || base64ImageResult === void 0 ? void 0 : base64ImageResult.ocr_masking_image,
                  ocr_face_image: base64ImageResult === null || base64ImageResult === void 0 ? void 0 : base64ImageResult.ocr_face_image
                };
                if (!_this31.isCreditCard() && !_this31.isBarcode()) {
                  review_result.maskInfo = maskInfo;
                  review_result.ssa_mode = _this31.__ssaMode;
                }
                if (_this31.__debugMode) {
                  review_result.ocr_api_response = ocrResult;
                }
                try {
                  yield _this31.__compressImages(review_result, 0.0);
                } catch (e) {
                  throw new OCRError("An Error occured in compressImages", 'SE004');
                }
                if (scan !== null && scan !== void 0 && scan.stopped) return;

                // TODO: 서버 모드일때 암호화 는 어떻게 ? 지우는게 맞는가? js 레벨로하면 메모리에 남음 서버에서 암호화된값을 내려주는 옵션이 있어야함
                // this.encryptResult(review_result);

                if (_this31.__options.useLegacyFormat) {
                  review_result.ocr_data = legacyFormat;
                }
                if (ocrResult.complete === true) {
                  yield _this31.__onSuccessProcess(review_result, scan);
                  finish();
                } else {
                  var _ocrResult3;
                  var resultCode = 'SF001';
                  var resultMessage = "".concat(ocrResult.scanner_type, ":").concat((_ocrResult3 = ocrResult) === null || _ocrResult3 === void 0 ? void 0 : _ocrResult3.result_code);
                  var resultDetail = JSON.stringify(ocrResult);
                  var error = {
                    errorCode: resultCode,
                    message: resultMessage,
                    stack: resultDetail
                  };
                  yield _this31.__onFailureProcess(resultCode, resultDetail, resultMessage, scan); // QURAM Server OCR 에러
                  finish(error);
                }
              }
            } catch (e) {
              if (scan !== null && scan !== void 0 && scan.stopped) return;
              var errorMessage = 'Server OCR Error';
              if (e.message) {
                errorMessage += ': ' + e.message;
              }
              void 0;
              var errorCode = e.errorCode || 'SE001';
              yield _this31.__onFailureProcess(errorCode, e, errorMessage, scan); // QURAM Server OCR 에러
              finish(e);
            }
          });
          return function __onClickCaptureButton() {
            return _ref33.apply(this, arguments);
          };
        }();
        var removeCaptureListener = () => {
          captureButton === null || captureButton === void 0 ? void 0 : captureButton.removeEventListener('click', __onClickCaptureButton);
        };
        if (_this31.__resolveOnCameraStop(scan, resolve, removeCaptureListener)) return;

        // 서버 모드에서는 촬영 이미지를 전송하기 전에 JS 암호화 모듈을 로드한다.
        if (_this31.isEncryptMode()) {
          try {
            yield _this31.__loadEncryptResource();
          } catch (error) {
            finish(error);
            return;
          }
        }
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        _this31.__blurCaptureButton();

        // 하이브리드 모드: Server 모드에서도 WASM이 로드되어 있으면 토글 UI 표시
        if (_this31.__options.useHybridMode && _this31.__hybridModeState === 'WASM_LOADED') {
          _this31.__showDelayedToggleButton();
        }
        captureButton === null || captureButton === void 0 ? void 0 : captureButton.addEventListener('click', __onClickCaptureButton, captureOptions);
      });
      return function (_x16, _x17) {
        return _ref32.apply(this, arguments);
      };
    }());
  }
  __isVideoBlackOrInvalid(video) {
    var _this32 = this;
    return _asyncToGenerator(function* () {
      try {
        // 스트림 자체가 없거나 종료된 경우
        if (!_this32.__stream || !_this32.__stream.active) {
          void 0;
          return true;
        }
        var tracks = _this32.__stream.getVideoTracks();
        // if (!tracks.length || tracks[0].readyState !== 'live') return true;
        if (!tracks.length || tracks[0].readyState !== 'live') {
          void 0;
          return true;
        }

        // video 픽셀 샘플링으로 블랙화면 감지
        var tempCanvas = document.createElement('canvas');
        tempCanvas.width = 16;
        tempCanvas.height = 16;
        var ctx = tempCanvas.getContext('2d');
        ctx.drawImage(video, 0, 0, 16, 16);
        var imageData = ctx.getImageData(0, 0, 16, 16);
        var data = imageData.data;
        var totalBrightness = 0;
        for (var i = 0; i < data.length; i += 4) {
          totalBrightness += (data[i] + data[i + 1] + data[i + 2]) / 3;
        }
        var avgBrightness = totalBrightness / (data.length / 4);

        // 평균 밝기가 5 이하면 블랙화면으로 판단
        void 0;
        return avgBrightness <= 5;
      } catch (e) {
        void 0;
        return true;
      }
    })();
  }
  __enqueueDetectedCardQueue(imgData) {
    // ssa retry 설정이 되어 있으거나, 수동촬영UI를 사용하는 경우, card detect 성공시 이미지 저장
    if (this.__ssaMode && this.__options.ssaMaxRetryCount > 0 || this.__options.useCaptureUI && this.__manualOCRMaxRetryCount > 0) {
      var limitSaveImageCount = Math.max(this.__options.ssaMaxRetryCount, this.__manualOCRMaxRetryCount);
      if (this.__detectedCardQueue.length === limitSaveImageCount) {
        this.__detectedCardQueue.shift();
      }
      this.__detectedCardQueue.push(imgData);
      void 0; // should be removed
    }
  }
  __onSuccessProcess(review_result, scan) {
    var _this33 = this;
    return _asyncToGenerator(function* () {
      var onSuccess = _this33.__onSuccess;
      // 인식 성공 스캔 루프 종료
      if (review_result.ssa_mode) {
        yield _this33.__changeStage(_this33.IN_PROGRESS.OCR_SUCCESS_WITH_SSA);
      } else {
        yield _this33.__changeStage(_this33.IN_PROGRESS.OCR_SUCCESS);
      }
      if (scan !== null && scan !== void 0 && scan.stopped || _this33.__onSuccess !== onSuccess) return;
      var result = {
        api_response: {
          result_code: 'N100',
          result_message: 'OK.'
        },
        result: 'success',
        review_result: review_result
      };
      if (onSuccess) {
        _this33.__onSuccess = null;
        onSuccess(result);
      } else {
        void 0;
      }
    })();
  }
  __onFailureProcess(resultCode, e, errorMessage, scan) {
    var _this34 = this;
    return _asyncToGenerator(function* () {
      var _e$name;
      var onFailure = _this34.__onFailure;
      yield _this34.__changeStage(_this34.IN_PROGRESS.OCR_FAILED);
      if (scan !== null && scan !== void 0 && scan.stopped || _this34.__onFailure !== onFailure) return;
      var errorDetail = '';
      // if (e?.toString()) errorDetail += e.toString() + '\n';
      // if (e?.stack) errorDetail += e.stack + '\n';
      if (e !== null && e !== void 0 && e.stack) {
        errorDetail = e.stack;
      } else if (e !== null && e !== void 0 && e.toString) {
        errorDetail = e.toString();
      }
      var result = {
        api_response: {
          result_code: resultCode,
          result_message: errorMessage
        },
        result: 'failed',
        review_result: {
          ocr_type: _this34.__ocrType,
          ocr_mode: _this34.__isSwitchToServerMode ? 'server' : 'wasm',
          error_name: (_e$name = e === null || e === void 0 ? void 0 : e.name) !== null && _e$name !== void 0 ? _e$name : null,
          error_detail: errorDetail
        }
      };
      if (onFailure) {
        _this34.__onFailure = null;
        onFailure(result);
      } else {
        void 0;
      }
    })();
  }
  __preloadingWasm() {
    var _this35 = this;
    return _asyncToGenerator(function* () {
      if (_this35.isPreloaded()) {
        void 0;
      } else {
        try {
          void 0;
          _this35.showOCRLoadingUI();
          _this35.__preloadingStatus = _this35.PRELOADING_STATUS.STARTED;
          yield _this35.__loadResources();
          _this35.__preloadingStatus = _this35.PRELOADING_STATUS.DONE;
          _this35.__preloaded = true;
          _this35.hideOCRLoadingUI();
          void 0;
        } catch (e) {
          _this35.hideOCRLoadingUI();
          _this35.__restoreResourceInitialize();
          if (e.errorCode === 'SE001' && _this35.__options.useHybridMode) {
            void 0;
          }
          throw e;
        }
      }
    })();
  }
  __setupEncryptMode() {
    if (this.isEncryptMode()) {
      if (this.__options.useEncryptMode) {
        this.__setOverallEncrypt(false);
        this.__setPiiEncrypt(true);
        // TODO: ssa 에 대한 암호화 값 제공은 별도 처리하지 않음
        //       추후 id_truth 와 fd_confidence 값 암호화 요청이 있을 경우 대응
      } else if (this.__options.useEncryptOverallMode) {
        this.__setOverallEncrypt(true);
        this.__setPiiEncrypt(false);
      } else if (this.__options.useEncryptValueMode) {
        this.__setOverallEncrypt(false);
        this.__setPiiEncrypt(false);
      }
    } else {
      this.__setOverallEncrypt(false);
      this.__setPiiEncrypt(false);
    }
  }
  __setupPlainResultKeylist() {
    this.__resultIdcardInfo(this.__options.ocrResultIdcardKeylist);
    this.__resultPassportInfo(this.__options.ocrResultPassportKeylist);
    this.__resultAlienInfo(this.__options.ocrResultAlienKeylist);
    if (this.__ssaMode) {
      this.__resultTruthInfo([...this.__ocrResultTruthKeySet]);
    }
  }
  __setupEncryptResultKeylist() {
    this.__encryptIdcardInfo(this.__options.encryptedOcrResultIdcardKeylist);
    this.__encryptPassportInfo(this.__options.encryptedOcrResultPassportKeylist);
    this.__encryptAlienInfo(this.__options.encryptedOcrResultAlienKeylist);
    if (this.__ssaMode) {
      this.__encryptTruthInfo([...this.__ocrResultTruthKeySet]);
    }
  }
  __setupResultKeylist() {
    this.__setupPlainResultKeylist();
    if (this.isEncryptMode() && !this.__options.useEncryptMode) {
      this.__setupEncryptResultKeylist();
    }
  }
  __setupImageMode() {
    var imgMode;
    if (this.isCreditCard()) {
      imgMode = this.OCR_IMG_MODE.CROPPING;
    } else if (this.__options.useImageCropping) {
      imgMode = this.OCR_IMG_MODE.CROPPING;
    } else if (this.__options.useImageWarping) {
      imgMode = this.OCR_IMG_MODE.WARPING;
    } else {
      imgMode = this.OCR_IMG_MODE.NONE;
    }
    this.__setImageResult(imgMode);
  }
  __setPiiEncrypt(piiEncryptMode) {
    this.__OCREngine.setPiiEncrypt(piiEncryptMode);
  }
  __stringArrayToString(stringArray) {
    var retString = null;
    if (stringArray === '') return stringArray;
    if (stringArray === undefined || stringArray === null || stringArray.length === 0) return retString;
    retString = '';
    for (var i = 0; i < stringArray.length; i++) {
      retString += stringArray[i];
      if (i < stringArray.length - 1) {
        retString += ',';
      }
    }
    return retString;
  }
  __resultIdcardInfo(optIdcard) {
    this.__OCREngine.setIdcardResult(this.__stringArrayToString(optIdcard));
  }
  __resultPassportInfo(optPassport) {
    this.__OCREngine.setPassportResult(this.__stringArrayToString(optPassport));
  }
  __resultAlienInfo(optAlien) {
    this.__OCREngine.setAlienResult(this.__stringArrayToString(optAlien));
  }
  __resultVeteransInfo(optVeterans) {
    this.__OCREngine.setVeteransResult(this.__stringArrayToString(optVeterans));
  }
  __resultTruthInfo(optTruth) {
    this.__OCREngine.setTruthResult(this.__stringArrayToString(optTruth));
  }
  __encryptIdcardInfo(optIdcard) {
    this.__OCREngine.setIdcardEncrypt(this.__stringArrayToString(optIdcard));
  }
  __encryptPassportInfo(optPassport) {
    this.__OCREngine.setPassportEncrypt(this.__stringArrayToString(optPassport));
  }
  __encryptAlienInfo(optAlien) {
    this.__OCREngine.setAlienEncrypt(this.__stringArrayToString(optAlien));
  }
  __encryptTruthInfo(optTruth) {
    this.__OCREngine.setTruthEncrypt(this.__stringArrayToString(optTruth));
  }
  __setOverallEncrypt(val) {
    this.__OCREngine.setOverallEncrypt(val);
  }
  __setImageResult(val) {
    this.__OCREngine.setImageResult(val);
  }

  // TODO : 어디서 사용하는지 확인 필요
  // __setPassportResult(val) {
  //   this.__OCREngine.setPassportResultType(val);
  // }

  // TODO : credit card 에서 사용중이어서 삭제 불가 (wasm 레벨로 변경될 경우 삭제 가능) -- START
  __encryptDetectedBase64(address, mask, ocr_mode) {
    var imgType = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'card';
    if (imgType === 'face') {
      return this.__OCREngine.encryptBase64jpgDetectedPhotoBase64(address);
    }
    return this.__OCREngine.encryptBase64jpgDetectedFrameBase64(address, mask, ocr_mode);
  }

  /**
   * @param {string} inputString 평문 string
   * @returns {string} 암호화된 string
   */
  __encryptBase64(inputString) {
    if (typeof inputString === 'number') inputString = inputString.toString();
    if (inputString === '') return '';
    try {
      return this.__EncryptModule.encrypt(inputString);
    } catch (e) {
      void 0;
    }
  }
  /**
   * @param {string} inputString 암호화된 string
   * @returns {string} 복호화된 string
   */
  __decryptBase64(inputString) {
    if (typeof inputString === 'number') inputString = inputString.toString();
    if (inputString === '') return '';
    try {
      return this.__EncryptModule.decrypt(inputString);
    } catch (e) {
      void 0;
    }
  }
  __getEncryptedSize() {
    return this.__OCREngine.getEncryptedJpgSize();
  }
  __getEncryptedBuffer() {
    return this.__OCREngine.getEncryptedJpgBuffer();
  }
  __getPiiEncryptImageBase64(address, mask, imgMode) {
    var imgType = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'card';
    var encryptDetectedBase64 = this.__encryptDetectedBase64(address, mask, imgMode, imgType);
    if (encryptDetectedBase64 === 1) {
      var jpgSize = this.__getEncryptedSize();
      var jpgPointer = this.__getEncryptedBuffer();
      var encrypted = new Uint8Array(this.__OCREngine.HEAP8.buffer, jpgPointer, jpgSize);
      var textDecoder = new TextDecoder('utf-8');
      return textDecoder.decode(encrypted);
    } else {
      return '';
    }
  }
  __getImageBase64(address, maskMode, imgMode) {
    var _arguments5 = arguments,
      _this36 = this;
    return _asyncToGenerator(function* () {
      var imgType = _arguments5.length > 3 && _arguments5[3] !== undefined ? _arguments5[3] : 'card';
      try {
        if (imgType === 'card') {
          _this36.__OCREngine.encodeJpgDetectedFrameImage(address, maskMode, imgMode);
        } else if (imgType === 'face') {
          _this36.__OCREngine.encodeJpgDetectedPhotoImage(address);
        }
        var jpgSize = _this36.__OCREngine.getEncodedJpgSize();
        var jpgPointer = _this36.__OCREngine.getEncodedJpgBuffer();
        var resultView = new Uint8Array(_this36.__OCREngine.HEAP8.buffer, jpgPointer, jpgSize);
        var result = new Uint8Array(resultView);
        var blob = new Blob([result], {
          type: 'image/jpeg'
        });
        return yield _this36.__blobToBase64(blob);
      } catch (e) {
        void 0;
        throw new OCRError(e, 'WA010');
      } finally {
        _this36.__OCREngine.destroyEncodedJpg();
      }
    })();
  }
  // TODO : credit card 에서 사용중이어서 삭제 불가 (wasm 레벨로 변경될 경우 삭제 가능) -- END

  __startScanWasm(scan) {
    var _this37 = this;
    return _asyncToGenerator(function* () {
      _this37.__debug('wasm_mode');
      yield _this37.__startScanWasmImpl(scan, /*#__PURE__*/_asyncToGenerator(function* () {
        yield _this37.cleanup();
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        var showLoading = _this37.__options.useRequestCameraBeforeModuleLoad;
        if (showLoading) _this37.showOCRLoadingUI();
        yield _this37.preloading();
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        if (showLoading) _this37.hideOCRLoadingUI();
      }));
      void 0;
    })();
  }
  __startScanServer(scan) {
    var _this38 = this;
    return _asyncToGenerator(function* () {
      _this38.__debug('server_mode');
      if (!!_this38.getOCREngine()) yield _this38.cleanup();
      _this38.__options.useCaptureUI = true;
      yield _this38.__startScanServerImpl(scan);
      void 0;
    })();
  }
  __recoveryScan() {
    var _this39 = this;
    return _asyncToGenerator(function* () {
      void 0;
      _this39.__resourcesLoaded = false;
      _this39.stopScan();
      yield _this39.__startScanWasm(_this39.__cameraScan);
    })();
  }
  stopScan() {
    this.__detected = true; // switch to server일때 기존 WASM loop 강제종료
    var _detector$getOCREleme17 = detector.getOCRElements(),
      canvas = _detector$getOCREleme17.canvas,
      rotationCanvas = _detector$getOCREleme17.rotationCanvas;
    for (var surface of [canvas, rotationCanvas]) {
      if (!surface) continue;
      var context = surface.getContext('2d', {
        willReadFrequently: true
      });
      context === null || context === void 0 ? void 0 : context.clearRect(0, 0, surface.width, surface.height);
    }
  }
  stopStream() {
    clearTimeout(this.__requestAnimationFrameId);
    if (this.__duoCamera) {
      if (this.__cameraScan) {
        var _this$__cameraScan$on, _this$__cameraScan;
        this.__cameraScan.stopped = true;
        (_this$__cameraScan$on = (_this$__cameraScan = this.__cameraScan).onStop) === null || _this$__cameraScan$on === void 0 ? void 0 : _this$__cameraScan$on.call(_this$__cameraScan);
      }
      this.__duoCamera.stop();
      this.__duoCamera = null;
      this.__camSetComplete = false;
      this.__isRotated90or270 = false;
      this.__detectedCardQueue = [];
      clearTimeout(this.__throttlingResizeTimer);
      this.__throttlingResizeTimer = null;
    }
    if (this.__stream) {
      this.__stream.stop && this.__stream.stop();
      var tracks = this.__stream.getTracks && this.__stream.getTracks();
      void 0;
      if (tracks && tracks.length) {
        tracks.forEach(track => track.stop());
      }
      this.__stream = null;
    }

    // video 엘리먼트의 GPU 텍스처 해제
    var _detector$getOCREleme18 = detector.getOCRElements(),
      video = _detector$getOCREleme18.video;
    if (video) {
      video.srcObject = null;
      video.removeAttribute('src');
      video.load(); // 디코더/텍스처 버퍼 강제 해제
    }
  }
  __wasmResourceTimer() {
    var _this40 = this;
    return _asyncToGenerator(function* () {
      return new Promise((_, reject) => {
        var useLoadResourceTimeout = _this40.__options.useAutoSwitchToServerMode && _this40.__options.wasmResourceTimeout > -1 || _this40.__options.useHybridMode && _this40.__options.wasmResourceTimeout > -1;
        var wasmResourceTimeout = useLoadResourceTimeout ? _this40.__options.wasmResourceTimeout : _this40.__maxWasmResourceTimeout;
        if (!_this40.__wasmResourceTimerId) {
          _this40.__wasmResourceTimerId = setTimeout(() => {
            reject(new OCRError('[Network Error] Load to WASM Resource failed with timeout', 'SE001'));
          }, wasmResourceTimeout);
        }
      });
    })();
  }

  /** 메모리 allocation free 함수 */
  cleanup() {
    var _this41 = this;
    return _asyncToGenerator(function* () {
      _this41.__destroyScannerAddress();
      _this41.__destroyEncryptedScanResult();
      _this41.__destroyBuffer();
      _this41.__destroyPrevImage();
      _this41.__destroyStringOnWasmHeap();
      _this41.__detectedCardQueue = [];
    })();
  }
  restoreInitialize() {
    var _this$__OCREngine;
    // 정상 엔진이 있으면 리소스 상태를 초기화하지 않음
    if ((_this$__OCREngine = this.__OCREngine) !== null && _this$__OCREngine !== void 0 && _this$__OCREngine.asm) {
      void 0;
      this.__resourcesLoaded = true;
      this.__preloaded = true;
      this.__preloadingStatus = this.PRELOADING_STATUS.DONE;
      return;
    }
    this.__initialized = false;
    this.__restoreResourceInitialize();
  }
  __restoreResourceInitialize() {
    this.__clearWasmResourceTimeoutTimer();
    this.__preloaded = false;
    this.__preloadingStatus = this.PRELOADING_STATUS.NOT_STARTED;
    this.__resourcesLoaded = false;
  }
  __clearWasmResourceTimeoutTimer() {
    if (this.__wasmResourceTimerId) {
      clearTimeout(this.__wasmResourceTimerId);
    }
    this.__wasmResourceTimerId = null;
    this.__wasmResourceTimeoutFn = null;
  }
  __clearCameraPermissionTimeoutTimer() {
    if (this.__cameraPermissionTimeoutTimer) {
      clearTimeout(this.__cameraPermissionTimeoutTimer);
      this.__cameraPermissionTimeoutTimer = null;
    }
  }
  get version() {
    return 'v1.40.11';
  }

  // 기존 동작: 모듈 로드 후 카메라 권한 요청
  __startScanWasmWithCamera(scan) {
    var _this42 = this;
    return _asyncToGenerator(function* () {
      _this42.__debug('wasm_mode');
      yield _this42.__startScanWasmImpl(scan, /*#__PURE__*/_asyncToGenerator(function* () {
        yield _this42.cleanup();
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        yield _this42.preloading();
        if (scan !== null && scan !== void 0 && scan.stopped) return;
        yield _this42.__proceedCameraPermission();
      }));
      void 0;
    })();
  }
  __startScanServerWithCamera(scan) {
    var _this43 = this;
    return _asyncToGenerator(function* () {
      _this43.__debug('server_mode');
      if (!!_this43.getOCREngine()) yield _this43.cleanup();
      _this43.__options.useCaptureUI = true;
      yield _this43.__proceedCameraPermission();
      yield _this43.__startScanServerImpl(scan);
      void 0;
    })();
  }
}
export default UseBOCR;
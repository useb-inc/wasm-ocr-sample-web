function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
/* eslint-disable */
import Compressor from '../lib/compressor.esm.js';

/* global-module */
class ImageUtil {
  constructor() {
    _defineProperty(this, "__imageCompressor", (source, options) => {
      return new Promise((resolve, reject) => {
        var opt = {
          maxWidth: options.maxWidth,
          maxHeight: options.maxHeight,
          convertSize: options.convertSize,
          // 이 용량을 초과하는 이미지는 JPEG 확장자로 변환되며 용량이 90% 수준으로 압축됨.
          quality: options.quality,
          success: function success(compressedImage) {
            resolve(compressedImage);
          },
          error: function error(err) {
            void 0;
            reject(err);
          }
        };
        new Compressor(source, opt);
      });
    });
  }
  compressImage(blobFile, options) {
    var _arguments = arguments,
      _this = this;
    return _asyncToGenerator(function* () {
      var constantNumber = _arguments.length > 2 && _arguments[2] !== undefined ? _arguments[2] : 0.12;
      if (blobFile.size <= options.targetCompressVolume) {
        void 0;
        return blobFile;
      }
      var count = 0;
      var compressedImage;
      var targetCompressionRatio = Math.round(options.targetCompressVolume / blobFile.size * 100) / 100;
      var startQuality = targetCompressionRatio + constantNumber; // 상수값을 더해주는 이유: 과도하게 압축되는 것을 보정하는 수치. (클수록 압축률 떨어지고 이미지 품질은 좋아짐.)
      startQuality = startQuality > 0.8 ? 0.8 : startQuality;
      options.quality = startQuality;
      void 0;
      void 0;
      while (!(((_compressedImage = compressedImage) === null || _compressedImage === void 0 ? void 0 : _compressedImage.size) < options.targetCompressVolume)) {
        var _compressedImage;
        count++;
        compressedImage = yield _this.__imageCompressor(blobFile, options);
        void 0;
        var compressionRatio = Math.round((1 - compressedImage.size / blobFile.size) * 10000) / 100;
        void 0;
        options.quality = Math.round((options.quality - 0.1) * 100) / 100;
      }
      return compressedImage;
    })();
  }
}
export default new ImageUtil();
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list2, totalLength) {
      if (list2.length === 0) return EMPTY_BUFFER;
      if (list2.length === 1) return list2[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list2.length; i++) {
        const buf = list2[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list2, totalLength) {
      if (list2.length === 0) return EMPTY_BUFFER;
      if (list2.length === 1) {
        const buf = list2[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list2.length; i++) {
        const buf = list2[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter2 = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter2;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter2 = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter2(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key2) => {
            let value2 = params[key2];
            if (value2.length > 1) {
              throw new Error(`Parameter "${key2}" must have only a single value`);
            }
            value2 = value2[0];
            if (key2 === "client_max_window_bits") {
              if (value2 !== true) {
                if (!windowBitsRegex.test(value2)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key2}": ${value2}`
                  );
                }
                value2 = +value2;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key2}": ${value2}`
                );
              }
            } else if (key2 === "server_max_window_bits") {
              if (!windowBitsRegex.test(value2)) {
                throw new TypeError(
                  `Invalid value for parameter "${key2}": ${value2}`
                );
              }
              value2 = +value2;
            } else if (key2 === "client_no_context_takeover" || key2 === "server_no_context_takeover") {
              if (value2 !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key2}": ${value2}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key2}"`);
            }
            params[key2] = value2;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key2 = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key2] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key2];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key2 = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key2] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key2];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value2) {
      return hasBlob && typeof value2 === "object" && typeof value2.arrayBuffer === "function" && typeof value2.type === "string" && typeof value2.stream === "function" && (value2[Symbol.toStringTag] === "Blob" || value2[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list2, cb) {
        if (list2.length === 2) {
          this._socket.cork();
          this._socket.write(list2[0]);
          this._socket.write(list2[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list2[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value2 = header.slice(start, end);
            if (mustUnescape) {
              value2 = value2.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value2);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http = __require("http");
    var net = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes: randomBytes7, createHash: createHash4 } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key2 = randomBytes7(16).toString("base64");
      const request = isSecure ? https.request : http.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key2,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key3, value2] of Object.entries(headers)) {
              options.headers[key3.toLowerCase()] = value2;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash4("sha1").update(key2 + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http = __require("http");
    var { Duplex } = __require("stream");
    var { createHash: createHash4 } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http.createServer((req, res) => {
            const body = http.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key2 = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key2 === void 0 || !keyRegex.test(key2)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key2,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key2, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key2, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash4("sha1").update(key2 + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value2 = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value2}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// server/index.ts
import { spawn } from "node:child_process";
import { mkdirSync as mkdirSync3, writeFileSync } from "node:fs";
import { dirname as dirname3, join as join5, resolve } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

// server/backup.ts
import { closeSync, copyFileSync, existsSync, fsyncSync, linkSync, mkdirSync, openSync, readdirSync, renameSync, rmSync, statfsSync, statSync } from "node:fs";
import { copyFile, link } from "node:fs/promises";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
var BACKUP = /^friendmeet-\d{4}-\d{2}-\d{2}-\d{6}\.db$/;
var FILE = /^[\w-]{24}$/;
var DAY = 24 * 36e5;
var KEEP_FREE = 512 * 1024 ** 2;
var DAYS = 7;
var two = (n) => String(n).padStart(2, "0");
var nameFor = (d) => `friendmeet-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}${two(d.getSeconds())}.db`;
var backupsIn = (dir) => existsSync(dir) ? readdirSync(dir).filter((n) => BACKUP.test(n)).sort().reverse() : [];
var mentioned = (db) => db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'files'").get() ? db.prepare("SELECT id FROM files").all().map((f) => f.id).filter((id) => FILE.test(id)) : [];
function check(path) {
  const db = new DatabaseSync(path, { readOnly: true });
  try {
    if (db.prepare("PRAGMA quick_check").get().quick_check !== "ok" || !db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'users'").get()) throw new Error("The backup is damaged");
    return mentioned(db);
  } finally {
    db.close();
  }
}
function spare(names) {
  const days = /* @__PURE__ */ new Map();
  for (const n of names) if (!days.has(n.slice(0, 21))) days.set(n.slice(0, 21), n);
  const keep = /* @__PURE__ */ new Set([...names.slice(0, 3), ...[...days.values()].slice(0, DAYS)]);
  return names.filter((n) => !keep.has(n));
}
async function backUp(db, filesDir, dir, now2 = /* @__PURE__ */ new Date()) {
  const shared = join(dir, "files");
  mkdirSync(shared, { recursive: true });
  const ids = mentioned(db);
  const have = new Set(readdirSync(shared));
  const missing = ids.filter((id) => !have.has(id) && existsSync(join(filesDir, id)));
  const { page_count: pages } = db.prepare("PRAGMA page_count").get();
  const { page_size: page } = db.prepare("PRAGMA page_size").get();
  const disk = statfsSync(dir);
  const sameDrive = statSync(dir).dev === statSync(filesDir).dev;
  const needed = pages * page + (sameDrive ? 0 : missing.reduce((n, id) => n + statSync(join(filesDir, id)).size, 0));
  if (disk.bavail * disk.bsize < needed + KEEP_FREE) throw new Error("The drive for backups is almost full");
  for (const id of missing) {
    const part = join(shared, `${id}.part`);
    rmSync(part, { force: true });
    try {
      await link(join(filesDir, id), part);
    } catch {
      if (!existsSync(join(filesDir, id))) continue;
      await copyFile(join(filesDir, id), part);
    }
    renameSync(part, join(shared, id));
  }
  const name = nameFor(now2);
  const draft = join(dir, `${name}.part`);
  rmSync(draft, { force: true });
  db.prepare("VACUUM INTO ?").run(draft);
  check(draft);
  const f = openSync(draft, "r+");
  fsyncSync(f);
  closeSync(f);
  renameSync(draft, join(dir, name));
  for (const old of spare(backupsIn(dir))) rmSync(join(dir, old), { force: true });
  try {
    const used = new Set(backupsIn(dir).flatMap((n) => check(join(dir, n))));
    for (const id of readdirSync(shared)) if (FILE.test(id) && !used.has(id)) rmSync(join(shared, id), { force: true });
  } catch (err) {
    console.error("Kept every file in the backup folder:", err);
  }
  return name;
}
function restore(from, dbPath2, filesDir) {
  const ids = check(from);
  const fresh = `${dbPath2}.part`;
  copyFileSync(from, fresh);
  check(fresh);
  mkdirSync(filesDir, { recursive: true });
  const shared = join(dirname(from), "files");
  for (const id of ids) {
    if (existsSync(join(filesDir, id)) || !existsSync(join(shared, id))) continue;
    const part = join(filesDir, `${id}.part`);
    rmSync(part, { force: true });
    try {
      linkSync(join(shared, id), part);
    } catch {
      copyFileSync(join(shared, id), part);
    }
    renameSync(part, join(filesDir, id));
  }
  if (existsSync(dbPath2)) {
    const old = new DatabaseSync(dbPath2);
    try {
      old.exec("PRAGMA wal_checkpoint(TRUNCATE); PRAGMA journal_mode = DELETE;");
    } finally {
      old.close();
    }
    const before = join(dirname(dbPath2), "friendmeet-before.db");
    rmSync(before, { force: true });
    renameSync(dbPath2, before);
  }
  for (const end of ["-wal", "-shm"]) rmSync(dbPath2 + end, { force: true });
  renameSync(fresh, dbPath2);
}
function keepBackups(db, filesDir, dir) {
  let problem = null;
  let running = null;
  const now2 = () => running ??= backUp(db, filesDir, dir).then(() => {
    problem = null;
  }, (err) => {
    problem = /almost full/.test(err.message) ? "The drive for backups is almost full." : "Couldn't write to the backup folder. Check that its drive is connected.";
    console.error("BACKUP FAILED", err);
  }).finally(() => {
    running = null;
  });
  const due = () => {
    let last = 0;
    try {
      const [newest] = backupsIn(dir);
      if (newest) last = statSync(join(dir, newest)).mtimeMs;
    } catch {
    }
    if (Date.now() - last > 0.9 * DAY) void now2();
  };
  const first = setTimeout(due, 5e3);
  const timer = setInterval(due, 36e5);
  return { now: async () => {
    await now2();
    return problem;
  }, stop: async () => {
    clearTimeout(first);
    clearInterval(timer);
    await running;
  } };
}

// server/app.ts
import { existsSync as existsSync3, mkdtempSync, readdirSync as readdirSync4, readFileSync as readFileSync3 } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname as dirname2, extname as extname2, join as join4, sep } from "node:path";

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// server/api.ts
import { randomBytes as randomBytes5 } from "node:crypto";

// server/statements.ts
function keepStatements(db, most = 400) {
  const kept = /* @__PURE__ */ new Map();
  return (sql) => {
    let found = kept.get(sql);
    if (found) return found;
    found = db.prepare(sql);
    if (kept.size >= most) kept.delete(kept.keys().next().value);
    kept.set(sql, found);
    return found;
  };
}

// server/auth.ts
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

// server/db.ts
import { DatabaseSync as DatabaseSync2 } from "node:sqlite";
var MIGRATIONS = [`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE COLLATE NOCASE,
    display_name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  CREATE TABLE servers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    owner_id INTEGER NOT NULL REFERENCES users(id),
    created_at INTEGER NOT NULL
  );
  CREATE TABLE members (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('owner','admin','member')),
    joined_at INTEGER NOT NULL,
    PRIMARY KEY (server_id, user_id)
  );
  CREATE INDEX members_user ON members(user_id);
  -- A channel belongs to a server, or is a private conversation (dm_key set).
  CREATE TABLE channels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    server_id INTEGER REFERENCES servers(id) ON DELETE CASCADE,
    dm_key TEXT UNIQUE,
    name TEXT NOT NULL DEFAULT '',
    topic TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL,
    CHECK ((server_id IS NULL) <> (dm_key IS NULL))
  );
  CREATE INDEX channels_server ON channels(server_id);
  CREATE TABLE dm_members (
    channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (channel_id, user_id)
  );
  CREATE INDEX dm_members_user ON dm_members(user_id);
  CREATE TABLE messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
    author_id INTEGER NOT NULL REFERENCES users(id),
    content TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    edited_at INTEGER
  );
  CREATE INDEX messages_channel ON messages(channel_id, id);
  CREATE TABLE invites (
    code TEXT PRIMARY KEY,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    created_by INTEGER NOT NULL REFERENCES users(id),
    expires_at INTEGER NOT NULL
  );
  CREATE TABLE reads (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
    last_id INTEGER NOT NULL,
    PRIMARY KEY (user_id, channel_id)
  );
`, `
  ALTER TABLE users ADD COLUMN email TEXT COLLATE NOCASE;
  ALTER TABLE users ADD COLUMN theme TEXT;
  -- Google's own id for the person. Someone who only uses Google has an empty password_hash.
  ALTER TABLE users ADD COLUMN google_sub TEXT;
  CREATE UNIQUE INDEX users_google ON users(google_sub);
  CREATE UNIQUE INDEX users_email ON users(email);
  -- One row per pair, whoever asked first.
  CREATE TABLE friends (
    low_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    high_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    asked_by INTEGER NOT NULL,
    accepted INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (low_id, high_id),
    CHECK (low_id < high_id)
  );
  CREATE INDEX friends_high ON friends(high_id);
`, `
  ALTER TABLE channels ADD COLUMN kind TEXT NOT NULL DEFAULT 'text' CHECK (kind IN ('text','voice'));
`, `
  ALTER TABLE users ADD COLUMN avatar TEXT;
  ALTER TABLE users ADD COLUMN banner TEXT;
  ALTER TABLE users ADD COLUMN colour INTEGER;
  ALTER TABLE users ADD COLUMN shape INTEGER;
  ALTER TABLE users ADD COLUMN pronouns TEXT NOT NULL DEFAULT '';
  ALTER TABLE users ADD COLUMN status TEXT NOT NULL DEFAULT '';
  ALTER TABLE users ADD COLUMN bio TEXT NOT NULL DEFAULT '';
  -- users.avatar and users.banner hold the id, which changes with every new picture.
  CREATE TABLE pictures (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slot TEXT NOT NULL CHECK (slot IN ('avatar','banner')),
    type TEXT NOT NULL,
    data BLOB NOT NULL,
    UNIQUE (user_id, slot)
  );
`, `
  CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  ALTER TABLE servers ADD COLUMN upload_limit INTEGER;
  ALTER TABLE channels ADD COLUMN look TEXT NOT NULL DEFAULT 'plain';
  ALTER TABLE channels ADD COLUMN bitrate INTEGER NOT NULL DEFAULT 64;
  ALTER TABLE users ADD COLUMN free_until INTEGER;
  ALTER TABLE messages ADD COLUMN everyone INTEGER NOT NULL DEFAULT 0;
  -- Its own table, because the version before this one still has to work if an update is undone.
  CREATE TABLE home_seen (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    at INTEGER NOT NULL,
    PRIMARY KEY (server_id, user_id)
  );
  -- The file itself is on disk, named by its id. message_id is empty until it's sent.
  CREATE TABLE files (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
    message_id INTEGER REFERENCES messages(id) ON DELETE CASCADE,
    name TEXT NOT NULL, type TEXT NOT NULL, size INTEGER NOT NULL, created_at INTEGER NOT NULL
  );
  CREATE INDEX files_message ON files(message_id);
  CREATE INDEX files_channel ON files(channel_id);
  CREATE TABLE hangouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    created_by INTEGER NOT NULL REFERENCES users(id),
    title TEXT NOT NULL, note TEXT NOT NULL DEFAULT '', starts_at INTEGER NOT NULL,
    channel_id INTEGER REFERENCES channels(id) ON DELETE SET NULL
  );
  CREATE INDEX hangouts_server ON hangouts(server_id, starts_at);
  CREATE TABLE answers (
    hangout_id INTEGER NOT NULL REFERENCES hangouts(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    answer TEXT NOT NULL CHECK (answer IN ('in','maybe','out')),
    PRIMARY KEY (hangout_id, user_id)
  );
  CREATE TABLE memories (
    message_id INTEGER PRIMARY KEY REFERENCES messages(id) ON DELETE CASCADE,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    saved_by INTEGER NOT NULL REFERENCES users(id),
    saved_at INTEGER NOT NULL
  );
  CREATE INDEX memories_server ON memories(server_id);
`, `
  CREATE TABLE server_icons (
    server_id INTEGER PRIMARY KEY REFERENCES servers(id) ON DELETE CASCADE,
    -- The picture's id changes with every new one.
    picture TEXT UNIQUE, type TEXT, data BLOB, colour INTEGER, shape INTEGER
  );
`, `
  ALTER TABLE users ADD COLUMN banner_art TEXT;
  ALTER TABLE users ADD COLUMN outline TEXT;
  CREATE TABLE channel_banners (
    channel_id INTEGER PRIMARY KEY REFERENCES channels(id) ON DELETE CASCADE,
    picture TEXT NOT NULL UNIQUE, type TEXT NOT NULL, data BLOB NOT NULL
  );
`, `
  CREATE TABLE songs (
    file_id TEXT PRIMARY KEY REFERENCES files(id) ON DELETE CASCADE,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    title TEXT NOT NULL, seconds REAL NOT NULL,
    added_by INTEGER NOT NULL REFERENCES users(id), added_at INTEGER NOT NULL
  );
  CREATE INDEX songs_server ON songs(server_id);
`, `
  ALTER TABLE users ADD COLUMN outline_art TEXT;
  CREATE TABLE outline_pictures (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    picture TEXT NOT NULL UNIQUE, type TEXT NOT NULL, data BLOB NOT NULL
  );
`, `
  CREATE TABLE blocks (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, blocked_id)
  );
  CREATE TABLE bans (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    banned_by INTEGER NOT NULL REFERENCES users(id), at INTEGER NOT NULL,
    PRIMARY KEY (server_id, user_id)
  );
`, `
  CREATE TABLE notes (message_id INTEGER PRIMARY KEY REFERENCES messages(id) ON DELETE CASCADE);
  CREATE TABLE notes_heard (
    message_id INTEGER NOT NULL REFERENCES notes(message_id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (message_id, user_id)
  );
`, `
  ALTER TABLE users ADD COLUMN join_sound TEXT;
  CREATE TABLE join_sounds (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    sound TEXT NOT NULL UNIQUE, data BLOB NOT NULL
  );
`, `
  CREATE TABLE group_stats (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    kind TEXT NOT NULL, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day INTEGER NOT NULL, n INTEGER NOT NULL,
    PRIMARY KEY (server_id, kind, user_id, day)
  );
  CREATE TABLE quests (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    week INTEGER NOT NULL, kind TEXT NOT NULL, goal INTEGER NOT NULL,
    item TEXT, done_at INTEGER,
    PRIMARY KEY (server_id, week, kind)
  );
  CREATE TABLE unlocked (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item TEXT NOT NULL,
    PRIMARY KEY (user_id, item)
  );
`, `
  CREATE TABLE pets (
    server_id INTEGER PRIMARY KEY REFERENCES servers(id) ON DELETE CASCADE,
    kind TEXT NOT NULL, name TEXT NOT NULL, colour INTEGER NOT NULL, xp INTEGER NOT NULL DEFAULT 0,
    adopted_by INTEGER NOT NULL, born_at INTEGER NOT NULL
  );
  CREATE TABLE pet_treats (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day INTEGER NOT NULL,
    PRIMARY KEY (server_id, user_id)
  );
`, `
  CREATE TABLE capsules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    -- What's inside is messages in a channel that nobody is in.
    channel_id INTEGER NOT NULL UNIQUE REFERENCES channels(id) ON DELETE CASCADE,
    title TEXT NOT NULL, created_by INTEGER NOT NULL, created_at INTEGER NOT NULL,
    opens_at INTEGER NOT NULL, opened_at INTEGER
  );
  CREATE INDEX capsules_server ON capsules(server_id);
`, `
  ALTER TABLE users ADD COLUMN birthday TEXT;
  CREATE TABLE card_notes (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    -- The birthday it's for, so moving a birthday doesn't open a card early.
    day TEXT NOT NULL, author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, note TEXT NOT NULL,
    PRIMARY KEY (server_id, user_id, day, author_id)
  );
  CREATE TABLE birthdays_told (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day TEXT NOT NULL,
    PRIMARY KEY (server_id, user_id, day)
  );
`, `
  CREATE TABLE jokes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    phrase TEXT NOT NULL, story TEXT NOT NULL, added_by INTEGER NOT NULL, added_at INTEGER NOT NULL
  );
  CREATE INDEX jokes_server ON jokes(server_id);
`, `
  CREATE TABLE missed_calls (message_id INTEGER PRIMARY KEY REFERENCES messages(id) ON DELETE CASCADE);
  CREATE TABLE call_songs (
    file_id TEXT PRIMARY KEY REFERENCES files(id) ON DELETE CASCADE,
    title TEXT NOT NULL, seconds REAL NOT NULL, added_by INTEGER NOT NULL, added_at INTEGER NOT NULL
  );
`, `
  CREATE TABLE own_capsules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    channel_id INTEGER NOT NULL UNIQUE REFERENCES channels(id) ON DELETE CASCADE,
    title TEXT NOT NULL, created_at INTEGER NOT NULL, opens_at INTEGER NOT NULL, opened_at INTEGER, seen INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX own_capsules_user ON own_capsules(user_id);
`, `
  CREATE TABLE ideas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    title TEXT NOT NULL, kind TEXT NOT NULL, added_by INTEGER NOT NULL, added_at INTEGER NOT NULL
  );
  CREATE INDEX ideas_server ON ideas(server_id);
  CREATE TABLE idea_answers (
    idea_id INTEGER NOT NULL REFERENCES ideas(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    up INTEGER NOT NULL, at INTEGER NOT NULL,
    PRIMARY KEY (idea_id, user_id)
  );
  CREATE TABLE picks (
    server_id INTEGER PRIMARY KEY REFERENCES servers(id) ON DELETE CASCADE,
    idea_id INTEGER NOT NULL, title TEXT NOT NULL, picked_by INTEGER NOT NULL, at INTEGER NOT NULL, drawn_from TEXT NOT NULL
  );
`, `
  CREATE TABLE matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    game TEXT NOT NULL, at INTEGER NOT NULL, added_by INTEGER NOT NULL
  );
  CREATE INDEX matches_server ON matches(server_id, at);
  CREATE TABLE match_people (
    match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    won INTEGER NOT NULL, PRIMARY KEY (match_id, user_id)
  );
  CREATE TABLE champions_told (server_id INTEGER PRIMARY KEY REFERENCES servers(id) ON DELETE CASCADE, month INTEGER NOT NULL);
`, `
  CREATE TABLE board_strokes (
    channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
    id TEXT NOT NULL, user_id INTEGER NOT NULL, colour TEXT NOT NULL, size INTEGER NOT NULL, points TEXT NOT NULL,
    PRIMARY KEY (channel_id, id)
  );
`, `
  CREATE TABLE places (
    id INTEGER PRIMARY KEY, server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
    title TEXT NOT NULL, note TEXT NOT NULL, lat REAL NOT NULL, lng REAL NOT NULL, been INTEGER NOT NULL, day TEXT, added_by INTEGER NOT NULL
  );
  CREATE INDEX places_server ON places(server_id);
`, `
  CREATE TABLE song_plays (
    server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    title TEXT NOT NULL, day INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (server_id, title, day)
  );
  CREATE TABLE recaps_told (server_id INTEGER PRIMARY KEY REFERENCES servers(id) ON DELETE CASCADE, month INTEGER NOT NULL);
`, `
  CREATE TABLE rooms (
    server_id INTEGER PRIMARY KEY REFERENCES servers(id) ON DELETE CASCADE,
    channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE, wall TEXT NOT NULL, floor TEXT NOT NULL
  );
  CREATE TABLE room_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT, server_id INTEGER NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    kind TEXT NOT NULL, x INTEGER NOT NULL, y INTEGER NOT NULL, flip INTEGER NOT NULL, paint TEXT NOT NULL, file TEXT
  );
  CREATE INDEX room_items_server ON room_items(server_id);
`, `
  CREATE TABLE phones (
    endpoint TEXT PRIMARY KEY, token_hash TEXT NOT NULL REFERENCES sessions(token_hash) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, p256dh TEXT NOT NULL, auth TEXT NOT NULL, added_at INTEGER NOT NULL
  );
  CREATE INDEX phones_user ON phones(user_id);
`, `
  CREATE TABLE recovery_codes (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, code_hash TEXT NOT NULL, made_at INTEGER NOT NULL);
  CREATE TABLE reset_links (code_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
`, `
  UPDATE channels SET bitrate = 128 WHERE bitrate = 64;
`, `
  CREATE TABLE chess_games (
    channel_id INTEGER PRIMARY KEY REFERENCES channels(id) ON DELETE CASCADE,
    white INTEGER REFERENCES users(id) ON DELETE CASCADE, black INTEGER REFERENCES users(id) ON DELETE CASCADE,
    started_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, moves TEXT NOT NULL, ended TEXT NOT NULL, offer TEXT, kept INTEGER NOT NULL
  );
`, `
  CREATE TABLE chess_clocks (channel_id INTEGER PRIMARY KEY REFERENCES chess_games(channel_id) ON DELETE CASCADE, clock TEXT NOT NULL);
`, `
  CREATE TABLE table_games (channel_id INTEGER NOT NULL REFERENCES channels(id) ON DELETE CASCADE, game TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY (channel_id, game));
`];
var USER = "id, username, display_name AS displayName, avatar, banner, colour, shape, pronouns, status, bio, banner_art AS bannerArt, outline, outline_art AS outlineArt, join_sound AS joinSound, birthday, free_until AS freeUntil";
function openDb(path) {
  const db = new DatabaseSync2(path);
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 3000; PRAGMA synchronous = NORMAL; PRAGMA cache_size = -16000; PRAGMA temp_store = MEMORY;");
  const { user_version } = db.prepare("PRAGMA user_version").get();
  for (let v = user_version; v < MIGRATIONS.length; v++) {
    transaction(db, () => db.exec(`${MIGRATIONS[v]}; PRAGMA user_version = ${v + 1};`));
  }
  return db;
}
function transaction(db, fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

// server/auth.ts
var scryptAsync = promisify(scrypt);
var COST = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
var SESSION_MS = 30 * 24 * 3600 * 1e3;
var COOKIE = "fm_session";
async function hashPassword(password) {
  const salt = randomBytes(16);
  const key2 = await scryptAsync(password, salt, 32, COST);
  return `${salt.toString("hex")}:${key2.toString("hex")}`;
}
async function checkPassword(password, saved) {
  const stored = saved || void 0;
  const [salt, key2] = (stored ?? `${"0".repeat(32)}:${"0".repeat(64)}`).split(":");
  const actual = await scryptAsync(password, Buffer.from(salt, "hex"), 32, COST);
  return timingSafeEqual(actual, Buffer.from(key2, "hex")) && stored !== void 0;
}
var hashToken = (token) => createHash("sha256").update(token).digest("hex");
function createSession(db, userId) {
  const token = randomBytes(32).toString("base64url");
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(Date.now());
  db.prepare("INSERT INTO sessions VALUES (?, ?, ?)").run(hashToken(token), userId, Date.now() + SESSION_MS);
  return token;
}
function renewSession(db, token) {
  const soon = Date.now() + SESSION_MS - 24 * 3600 * 1e3;
  return db.prepare("UPDATE sessions SET expires_at = ? WHERE token_hash = ? AND expires_at < ?").run(Date.now() + SESSION_MS, hashToken(token), soon).changes > 0;
}
function readCookie(cookieHeader, wanted) {
  for (const part of (cookieHeader ?? "").split(";")) {
    const [name, value2] = part.trim().split("=");
    if (name === wanted && value2) return value2;
  }
  return null;
}
function userForToken(db, token) {
  if (!token) return null;
  return db.prepare(`SELECT ${USER} FROM users WHERE id = (SELECT user_id FROM sessions WHERE token_hash = ? AND expires_at > ?)`).get(hashToken(token), Date.now()) ?? null;
}

// shared/mentions.ts
var MENTION = /(^|[^\w@.])@([a-z0-9_]+(?:\.+[a-z0-9_]+)*)/gi;
var mentionsIn = (content) => new Set([...content.matchAll(MENTION)].map((m) => m[2].toLowerCase()));
var mentions = (m, username) => m.everyone || mentionsIn(m.content).has(username.toLowerCase());

// server/google.ts
import { createHash as createHash2, randomBytes as randomBytes2 } from "node:crypto";
import { readdirSync as readdirSync2, readFileSync } from "node:fs";
import { join as join2 } from "node:path";
function loadGoogleConfig(dir) {
  const name = readdirSync2(dir).find((f) => /^(client_secret.*|google)\.json$/i.test(f));
  if (!name) return void 0;
  try {
    const { web } = JSON.parse(readFileSync(join2(dir, name), "utf8"));
    if (web?.client_id && web?.client_secret) return { clientId: web.client_id, clientSecret: web.client_secret };
  } catch {
  }
  console.error(`Google sign-in is off: ${name} isn't a "Web application" client file from Google.`);
  return void 0;
}
var AUTH = "https://accounts.google.com/o/oauth2/v2/auth";
var TOKEN = "https://oauth2.googleapis.com/token";
var ISSUERS = ["https://accounts.google.com", "accounts.google.com"];
var TTL = 10 * 6e4;
var sha = (s) => createHash2("sha256").update(s).digest("base64url");
var secret = () => randomBytes2(32).toString("base64url");
var Notes = class {
  #items = /* @__PURE__ */ new Map();
  add(value2) {
    const now2 = Date.now();
    for (const [k, v] of this.#items) if (v.expires < now2 || this.#items.size > 5e3) this.#items.delete(k);
    const key2 = secret();
    this.#items.set(key2, { value: value2, expires: now2 + TTL });
    return key2;
  }
  peek(key2) {
    const item = key2 ? this.#items.get(key2) : void 0;
    return item && item.expires > Date.now() ? item.value : void 0;
  }
  take(key2) {
    const value2 = this.peek(key2);
    if (key2) this.#items.delete(key2);
    return value2;
  }
};
function createGoogle(config, publicUrl) {
  const redirectUri = `${publicUrl}/api/google/callback`;
  const trips = new Notes();
  const forApp = new Notes();
  const newcomers = new Notes();
  return {
    newcomers,
    holdForApp: (profile, next2, challenge) => forApp.add({ profile, next: next2, challenge }),
    collectForApp(code, verifier) {
      const held = forApp.take(code);
      return held && held.challenge === sha(verifier) ? held : void 0;
    },
    /** The state is also kept in a cookie, so only the browser that started can finish. */
    start(next2, linkUserId, app2) {
      const trip = { verifier: secret(), nonce: secret(), next: next2, linkUserId, app: app2 };
      const state = trips.add(trip);
      const query = new URLSearchParams({
        client_id: config.clientId,
        redirect_uri: redirectUri,
        response_type: "code",
        scope: "openid email profile",
        state,
        nonce: trip.nonce,
        code_challenge: sha(trip.verifier),
        code_challenge_method: "S256",
        prompt: "select_account"
      });
      return { state, url: `${config.authUrl ?? AUTH}?${query}` };
    },
    async finish(query, cookieState) {
      const state = query.get("state");
      if (!state || state !== cookieState) return null;
      const trip = trips.take(state);
      const code = query.get("code");
      if (!trip || !code) return null;
      const res = await fetch(config.tokenUrl ?? TOKEN, {
        method: "POST",
        signal: AbortSignal.timeout(1e4),
        body: new URLSearchParams({
          code,
          client_id: config.clientId,
          client_secret: config.clientSecret,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
          code_verifier: trip.verifier
        })
      });
      if (!res.ok) {
        console.error("Google refused the sign-in:", res.status, (await res.text()).slice(0, 300));
        return null;
      }
      const { id_token } = await res.json();
      const claims = JSON.parse(Buffer.from(id_token.split(".")[1], "base64url").toString());
      if (!ISSUERS.includes(claims.iss) || claims.aud !== config.clientId || claims.exp * 1e3 < Date.now() || claims.nonce !== trip.nonce) return null;
      if (!claims.sub || !claims.email || claims.email_verified !== true) return null;
      return { trip, profile: { sub: claims.sub, email: claims.email, name: claims.name ?? "" } };
    }
  };
}

// shared/birthday.ts
var pad = (n) => String(n).padStart(2, "0");
var dateOf = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
function validBirthday(x) {
  const m = typeof x === "string" && /^(\d\d)-(\d\d)$/.exec(x);
  return Boolean(m && Number(m[1]) >= 1 && Number(m[1]) <= 12 && Number(m[2]) >= 1 && Number(m[2]) <= new Date(2024, Number(m[1]), 0).getDate());
}
var on = (birthday, year) => {
  const [m, d] = birthday.split("-").map(Number);
  return new Date(year, m - 1, Math.min(d, new Date(year, m, 0).getDate()));
};
function nextBirthday(birthday, now2 = Date.now()) {
  const today = new Date(new Date(now2).setHours(0, 0, 0, 0));
  let day = on(birthday, today.getFullYear());
  if (day < today) day = on(birthday, today.getFullYear() + 1);
  return { day: dateOf(day), inDays: Math.round((day.getTime() - today.getTime()) / 864e5) };
}

// shared/types.ts
var LOOKS = ["plain", "cinema", "den", "campfire", "space", "beach", "rain"];
var BANNER_ART = ["hills", "waves", "grid", "aurora", "confetti", "clouds", "leaves", "bubbles", "city", "mushrooms", "lava", "sakura", "space", "reef", "arcade", "storm"];
var OUTLINES = ["gold", "sunset", "ocean", "neon", "rainbow", "candy", "stars", "fire", "vines", "cat", "crown", "headphones", "comet", "blossom", "pixel", "disco", "dragon", "halo"];
var EARNED = ["comet", "space", "blossom", "reef", "pixel", "disco", "arcade", "dragon", "storm", "halo"];
var PET_KINDS = ["cat", "bunny", "dragon", "frog", "ghost", "duck"];
var PET_STAGES = [{ name: "Egg", xp: 0 }, { name: "Baby", xp: 20 }, { name: "Youngster", xp: 240 }, { name: "Grown-up", xp: 1200 }, { name: "Legend", xp: 5e3 }];
var petStage = (xp) => PET_STAGES.findLastIndex((s) => xp >= s.xp);
var BITRATES = [32, 64, 96, 128, 256];
var ANSWERS = ["in", "maybe", "out"];
var JOIN_SOUNDS = ["chime", "tada", "levelup", "doorbell", "boing", "airhorn", "spooky", "trombone"];
var REACTIONS = [["\u{1F602}", "Laughing"], ["\u{1F62E}", "Shocked"], ["\u{1F62D}", "Crying"], ["\u2764\uFE0F", "Love it"], ["\u{1F44F}", "Clapping"], ["\u{1F525}", "Fire"], ["\u{1F480}", "Dead"], ["\u{1F44E}", "Boo"]];
var FREE_LIMITS = { min: 5, max: 1440 };
var QUIET_LIMITS = { work: 180, rest: 60, goal: 80 };
var DEFAULT_THEME = { background: "#1b414c", accent: "#ffc75a" };
var LIMITS = { message: 4e3, name: 50, topic: 200, email: 254, passwordMin: 8, passwordMax: 200, page: 50, voice: 10, pronouns: 40, status: 80, bio: 300, picture: 3 * 1024 * 1024, outline: 200 * 1024, sound: 260 * 1024, preview: 4e4, colours: 7, shapes: 6, hangout: 80, files: 10 };
var UPLOAD_SIZES = [10, 25, 50, 100, 250, 500, 1e3, 2e3];

// server/birthdays.ts
var AHEAD = 7;
function addBirthdays({ route: route2, hub, all, one, run: run2, requireRole, memberIds }) {
  const everyone = ["owner", "admin", "member"];
  const withDays = (serverId) => all("SELECT id, birthday FROM users JOIN members ON user_id = id WHERE server_id = ? AND birthday IS NOT NULL", serverId).map((u) => ({ userId: u.id, ...nextBirthday(u.birthday) })).filter((b) => b.inDays <= AHEAD).sort((a, b) => a.inDays - b.inDays);
  route2("PUT", "/servers/:id/cards/:id", ({ user, params, body }) => {
    const [serverId, forId] = params.map(Number);
    requireRole(serverId, user.id, ...everyone);
    if (forId === user.id) throw new HttpError(400, "You can't sign your own card.");
    const due = withDays(serverId).find((b) => b.userId === forId);
    if (!due) throw new HttpError(400, `Cards can be signed from ${AHEAD} days before a birthday.`);
    const note = text(body.note, "Message", LIMITS.bio, 0);
    if (note) run2("INSERT INTO card_notes VALUES (?, ?, ?, ?, ?) ON CONFLICT DO UPDATE SET note = excluded.note", serverId, forId, due.day, user.id, note);
    else run2("DELETE FROM card_notes WHERE server_id = ? AND user_id = ? AND day = ? AND author_id = ?", serverId, forId, due.day, user.id);
    hub.send(memberIds(serverId).filter((id) => id !== forId || due.inDays === 0), { type: "home.changed", serverId });
    return {};
  });
  return {
    /** What one person may know: never that a card for them is being signed. */
    load(serverId, me) {
      const birthdays = withDays(serverId).filter((b) => b.userId !== me || b.inDays === 0).map((b) => {
        if (b.userId === me) return { ...b, signers: [], mine: "" };
        const notes = all("SELECT author_id AS by, note FROM card_notes WHERE server_id = ? AND user_id = ? AND day = ?", serverId, b.userId, b.day);
        return { ...b, signers: notes.map((n) => n.by), mine: notes.find((n) => n.by === me)?.note ?? "" };
      });
      const cards = /* @__PURE__ */ new Map();
      for (const n of all("SELECT day, author_id AS by, note FROM card_notes WHERE server_id = ? AND user_id = ? AND day <= ? ORDER BY day DESC, rowid", serverId, me, dateOf(Date.now()))) {
        const card = cards.get(n.day) ?? { day: n.day, notes: [] };
        card.notes.push({ by: n.by, note: n.note });
        cards.set(n.day, card);
      }
      return { birthdays, cards: [...cards.values()] };
    },
    minute(serverId) {
      for (const b of withDays(serverId)) {
        if (b.inDays || one("SELECT 1 FROM birthdays_told WHERE server_id = ? AND user_id = ? AND day = ?", serverId, b.userId, b.day)) continue;
        run2("INSERT INTO birthdays_told VALUES (?, ?, ?)", serverId, b.userId, b.day);
        const name = one("SELECT display_name AS name FROM users WHERE id = ?", b.userId).name;
        const signed = one("SELECT COUNT(*) AS n FROM card_notes WHERE server_id = ? AND user_id = ? AND day = ?", serverId, b.userId, b.day).n;
        const others = memberIds(serverId).filter((id) => id !== b.userId);
        hub.send(others, { type: "news", news: { serverId, title: `It's ${name}'s birthday`, body: "Say something nice." } });
        hub.send([b.userId], { type: "news", news: { serverId, title: "Happy birthday!", body: signed ? `Your friends signed a card for you.` : "From all of us here." } });
        hub.send([b.userId, ...others], { type: "home.changed", serverId });
      }
    }
  };
}

// server/capsules.ts
var HOUR = 36e5;
var EACH = 10;
var ROW = "id, server_id AS serverId, channel_id AS channelId, title, created_by AS createdBy, created_at AS createdAt, opens_at AS opensAt, opened_at AS openedAt";
var OWN = "id, NULL AS serverId, channel_id AS channelId, title, user_id AS createdBy, created_at AS createdAt, opens_at AS opensAt, opened_at AS openedAt";
function addCapsules({ route: route2, hub, all, one, run: run2, insert, requireRole, memberIds, readMessages, usersById }) {
  const everyone = ["owner", "admin", "member"];
  const peopleOf = (c) => c.serverId === null ? [c.createdBy] : memberIds(c.serverId);
  const changed = (c) => hub.send(peopleOf(c), { type: "home.changed", serverId: c.serverId ?? 0 });
  function find(id, userId) {
    const c = one(`SELECT ${ROW} FROM capsules WHERE id = ?`, id);
    if (!c) throw notFound("time capsule");
    return { ...c, role: requireRole(c.serverId, userId, ...everyone) };
  }
  function findOwn(id, userId) {
    const c = one(`SELECT ${OWN} FROM own_capsules WHERE id = ? AND user_id = ?`, id, userId);
    if (!c) throw notFound("time capsule");
    return { ...c, role: "owner" };
  }
  const date = (value2) => {
    const at = Number(value2);
    if (!Number.isSafeInteger(at) || at < Date.now() + HOUR - 6e4) throw new HttpError(400, "Pick a date at least an hour away.");
    if (at > Date.now() + 20 * 366 * 24 * HOUR) throw new HttpError(400, "Pick a date within the next 20 years.");
    return at;
  };
  const vault = () => insert("INSERT INTO channels (dm_key, name, created_at) VALUES ('capsule:' || hex(randomblob(12)), 'Time capsule', ?)", Date.now());
  const sealed = (c) => {
    if (c.openedAt !== null) throw new HttpError(400, "This capsule is already open.");
  };
  route2("POST", "/servers/:id/capsules", ({ user, params, body }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    if (one("SELECT COUNT(*) AS n FROM capsules WHERE server_id = ? AND opened_at IS NULL", serverId).n >= 20) throw new HttpError(400, "There are already 20 sealed capsules. Wait for one to open.");
    const title = text(body.title, "Name", LIMITS.hangout);
    const opensAt = date(body.opensAt);
    const id = insert("INSERT INTO capsules (server_id, channel_id, title, created_by, created_at, opens_at) VALUES (?, ?, ?, ?, ?, ?)", serverId, vault(), title, user.id, Date.now(), opensAt);
    changed({ serverId, createdBy: user.id });
    return { body: { id } };
  });
  route2("GET", "/me/capsules", ({ user }) => ({
    body: all(`SELECT ${OWN}, seen, (SELECT COUNT(*) FROM messages WHERE channel_id = own_capsules.channel_id) AS mine
      FROM own_capsules WHERE user_id = ? ORDER BY opened_at IS NOT NULL, CASE WHEN opened_at IS NULL THEN opens_at ELSE -opened_at END`, user.id).map(({ channelId, seen, ...c }) => ({ ...c, people: c.mine ? [user.id] : [], unseen: c.openedAt !== null && c.mine > 0 && !seen, via: channelId }))
  }));
  route2("POST", "/me/capsules", ({ user, body }) => {
    if (one("SELECT COUNT(*) AS n FROM own_capsules WHERE user_id = ? AND opened_at IS NULL", user.id).n >= 20) throw new HttpError(400, "You already have 20 sealed capsules. Wait for one to open.");
    const title = text(body.title, "Name", LIMITS.hangout);
    const opensAt = date(body.opensAt);
    const id = insert("INSERT INTO own_capsules (user_id, channel_id, title, created_at, opens_at) VALUES (?, ?, ?, ?, ?)", user.id, vault(), title, Date.now(), opensAt);
    changed({ serverId: null, createdBy: user.id });
    return { body: { id } };
  });
  for (const [path, get] of [["/capsules", find], ["/me/capsules", findOwn]]) {
    route2("POST", `${path}/:id/things`, ({ user, params, body }) => {
      const c = get(Number(params[0]), user.id);
      sealed(c);
      const files = Array.isArray(body.files) ? [...new Set(body.files.map(String))] : [];
      if (files.length > LIMITS.files) throw new HttpError(400, `Put in up to ${LIMITS.files} files at a time.`);
      const content = text(body.content, "Message", LIMITS.message, files.length ? 0 : 1);
      if (one("SELECT COUNT(*) AS n FROM messages WHERE channel_id = ? AND author_id = ?", c.channelId, user.id).n >= EACH) throw new HttpError(400, `You can put up to ${EACH} things in each capsule.`);
      for (const f of files) if (!(c.serverId === null ? one("SELECT 1 FROM files WHERE id = ? AND user_id = ? AND channel_id = ? AND message_id IS NULL", f, user.id, c.channelId) : one("SELECT 1 FROM files JOIN channels ON channels.id = channel_id WHERE files.id = ? AND user_id = ? AND server_id = ? AND message_id IS NULL", f, user.id, c.serverId))) throw new HttpError(400, "One of those files is gone. Add it again.");
      const message = insert("INSERT INTO messages (channel_id, author_id, content, created_at) VALUES (?, ?, ?, ?)", c.channelId, user.id, content, Date.now());
      for (const f of files) run2("UPDATE files SET message_id = ?, channel_id = ? WHERE id = ?", message, c.channelId, f);
      changed(c);
      return {};
    });
    route2("DELETE", `${path}/:id/things`, ({ user, params }) => {
      const c = get(Number(params[0]), user.id);
      sealed(c);
      run2("DELETE FROM messages WHERE channel_id = ? AND author_id = ?", c.channelId, user.id);
      changed(c);
      return {};
    });
    route2("GET", `${path}/:id`, ({ user, params }) => {
      const c = get(Number(params[0]), user.id);
      if (c.openedAt === null) throw new HttpError(403, "It's still sealed.");
      if (c.serverId === null) {
        run2("UPDATE own_capsules SET seen = 1 WHERE id = ?", c.id);
        changed(c);
      }
      const things = readMessages("channel_id = ? ORDER BY id", c.channelId);
      return { body: { things, users: usersById(things.map((m) => m.authorId)) } };
    });
    route2("DELETE", `${path}/:id`, ({ user, params }) => {
      const c = get(Number(params[0]), user.id);
      if (c.createdBy !== user.id && c.role === "member") throw new HttpError(403, "Only the person who started it, or an admin, can remove a capsule.");
      run2("DELETE FROM channels WHERE id = ?", c.channelId);
      changed(c);
      return {};
    });
  }
  function load2(serverId, userId) {
    return all(`SELECT ${ROW},
      (SELECT json_group_array(DISTINCT author_id) FROM messages WHERE channel_id = capsules.channel_id) AS people,
      (SELECT COUNT(*) FROM messages WHERE channel_id = capsules.channel_id AND author_id = ?) AS mine
      FROM capsules WHERE server_id = ? ORDER BY opened_at IS NOT NULL, CASE WHEN opened_at IS NULL THEN opens_at ELSE -opened_at END LIMIT 60`, userId, serverId).map((c) => ({ id: c.id, title: c.title, createdBy: c.createdBy, createdAt: c.createdAt, opensAt: c.opensAt, openedAt: c.openedAt, people: JSON.parse(c.people), mine: c.mine }));
  }
  return {
    load: load2,
    /** Opens what is due. */
    minute() {
      for (const c of all(`SELECT ${ROW} FROM capsules WHERE opened_at IS NULL AND opens_at <= ?`, Date.now())) {
        run2("UPDATE capsules SET opened_at = ? WHERE id = ?", Date.now(), c.id);
        hub.send(peopleOf(c), { type: "news", news: { serverId: c.serverId, tab: "memories", title: "A time capsule opened", body: c.title } });
        changed(c);
      }
      for (const c of all(`SELECT ${OWN} FROM own_capsules WHERE opened_at IS NULL AND opens_at <= ?`, Date.now())) {
        run2("UPDATE own_capsules SET opened_at = ? WHERE id = ?", Date.now(), c.id);
        hub.send([c.createdBy], { type: "news", news: { serverId: 0, title: "Your time capsule opened", body: c.title } });
        changed(c);
      }
    },
    /** Someone adding files to their own capsule, which is the only time anyone may put something straight into one. */
    fills: (channelId, userId) => Boolean(one("SELECT 1 FROM own_capsules WHERE channel_id = ? AND user_id = ? AND opened_at IS NULL", channelId, userId)),
    /** A file from a capsule that has opened, in a group this person is in. */
    openTo: (file, userId) => Boolean(one("SELECT 1 FROM capsules JOIN members USING (server_id) WHERE channel_id = ? AND opened_at IS NOT NULL AND user_id = ?", file.channelId, userId) ?? one("SELECT 1 FROM own_capsules WHERE channel_id = ? AND user_id = ? AND opened_at IS NOT NULL", file.channelId, userId))
  };
}

// server/jokes.ts
var loadJokes = (all, serverId) => all("SELECT id, phrase, story, added_by AS addedBy, added_at AS addedAt FROM jokes WHERE server_id = ? ORDER BY id DESC", serverId);
function addJokes({ route: route2, one, run: run2, insert, requireRole, announceServer }) {
  const everyone = ["owner", "admin", "member"];
  const details = (serverId, body, self = 0) => {
    const phrase = text(body.phrase, "Phrase", 60).replace(/\s+/g, " ");
    if (!/[\p{L}\p{N}]{2}/u.test(phrase)) throw new HttpError(400, "Use a word or a few words.");
    if (one("SELECT 1 FROM jokes WHERE server_id = ? AND phrase = ? COLLATE NOCASE AND id <> ?", serverId, phrase, self)) throw new HttpError(409, "That one is already in the book.");
    return [phrase, text(body.story, "Story", 500)];
  };
  function find(id, userId) {
    const j = one("SELECT server_id AS serverId, added_by AS by FROM jokes WHERE id = ?", id);
    if (!j) throw notFound("inside joke");
    const role = requireRole(j.serverId, userId, ...everyone);
    if (j.by !== userId && role === "member") throw new HttpError(403, "Only the person who added it, or an admin, can change it.");
    return j.serverId;
  }
  route2("POST", "/servers/:id/jokes", ({ user, params, body }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    if (one("SELECT COUNT(*) AS n FROM jokes WHERE server_id = ?", serverId).n >= 200) throw new HttpError(400, "The book is full. It holds 200 inside jokes.");
    const [phrase, story] = details(serverId, body);
    const id = insert("INSERT INTO jokes (server_id, phrase, story, added_by, added_at) VALUES (?, ?, ?, ?, ?)", serverId, phrase, story, user.id, Date.now());
    announceServer(serverId);
    return { body: { id } };
  });
  route2("PATCH", "/jokes/:id", ({ user, params, body }) => {
    const id = Number(params[0]);
    const serverId = find(id, user.id);
    run2("UPDATE jokes SET phrase = ?, story = ? WHERE id = ?", ...details(serverId, body, id), id);
    announceServer(serverId);
    return {};
  });
  route2("DELETE", "/jokes/:id", ({ user, params }) => {
    const serverId = find(Number(params[0]), user.id);
    run2("DELETE FROM jokes WHERE id = ?", Number(params[0]));
    announceServer(serverId);
    return {};
  });
}

// server/calls.ts
function addCalls({ route: route2, hub, one, run: run2, access, usersById }, { voice, limiter, checkTogether, post }) {
  const RING_MS = Number(process.env.FRIENDMEET_RING_MS) || 3e4;
  const rings = /* @__PURE__ */ new Map();
  const isCall = (channelId) => one("SELECT server_id AS id FROM channels WHERE id = ?", channelId)?.id === null;
  const isPrivate = (channelId, userId) => access(channelId, userId).serverId === null;
  const otherIn = (channelId, userId) => usersById(access(channelId, userId).readers).find((u) => u.id !== userId);
  function stop(channelId, missed) {
    const ring2 = rings.get(channelId);
    if (!ring2) return;
    clearTimeout(ring2.timer);
    rings.delete(channelId);
    hub.send([ring2.from, ring2.to], { type: "call.end", channelId });
    if (missed) miss(channelId, ring2.from);
  }
  function miss(channelId, from) {
    post(channelId, usersById([from])[0], "Missed call", (id) => run2("INSERT INTO missed_calls VALUES (?)", id));
  }
  function ring(user, channelId) {
    const other2 = otherIn(channelId, user.id);
    if (rings.has(channelId) || voice.people(channelId).some((p) => p.userId === other2.id)) return;
    limiter.check(`call:${user.id}`, 6, 6e4);
    if (!hub.isOnline(other2.id)) {
      miss(channelId, user.id);
      return voice.end(channelId, `${other2.displayName} isn't here right now. They'll see that you called.`);
    }
    rings.set(channelId, { channelId, from: user.id, to: other2.id, timer: setTimeout(() => {
      stop(channelId, true);
      voice.end(channelId, `${other2.displayName} didn't answer. They'll see that you called.`);
    }, RING_MS) });
    hub.send([user.id, other2.id], { type: "call.ring", ring: { channelId, from: user.id }, users: [user, other2] });
  }
  route2("POST", "/channels/:id/ring", ({ user, params }) => {
    const id = Number(params[0]);
    if (!isPrivate(id, user.id)) throw new HttpError(400, "Calls ring in private conversations.");
    checkTogether(user.id, otherIn(id, user.id));
    if (!voice.people(id).some((p) => p.userId === user.id)) throw new HttpError(403, "Start the call first.");
    ring(user, id);
    return {};
  });
  route2("POST", "/channels/:id/decline", ({ user, params }) => {
    const id = Number(params[0]);
    access(id, user.id);
    if (rings.get(id)?.to !== user.id) return {};
    stop(id, false);
    voice.end(id, `${user.displayName} can't talk right now.`);
    return {};
  });
  return {
    /** Calls ringing for this person, or that they're making. */
    ringing: (userId) => [...rings.values()].filter((r) => r.from === userId || r.to === userId).map(({ channelId, from }) => ({ channelId, from })),
    join(user, ws, channelId, flags, wantsRing) {
      const before = voice.where(user.id, ws);
      try {
        checkTogether(user.id, otherIn(channelId, user.id));
        voice.join(user.id, ws, channelId, flags);
        if (rings.get(channelId)?.to === user.id) stop(channelId, false);
        if (wantsRing) ring(user, channelId);
      } catch (err) {
        const reason = err instanceof HttpError ? err.message : "That call didn't work. Try again.";
        if (voice.where(user.id, ws) === channelId) voice.end(channelId, reason);
        else ws.send(JSON.stringify({ type: "voice.ended", reason }));
      }
      if (before !== void 0 && before !== channelId) this.left(before);
    },
    /** One of two hanging up ends the call. A connection that drops doesn't come through here, so it can come back. */
    left(channelId) {
      if (isCall(channelId)) voice.end(channelId, "");
    },
    /** Everyone has gone, so there's nothing left to answer. */
    emptied: (channelId) => stop(channelId, true),
    close() {
      for (const r of rings.values()) clearTimeout(r.timer);
      rings.clear();
    }
  };
}

// server/tonight.ts
import { randomInt } from "node:crypto";

// shared/tonight.ts
var IDEA_KINDS = { game: "Game", film: "Movie or show", other: "Something else" };
var NIGHT_MS = 12 * 36e5;
var scoreOf = (i) => i.yes.length - 2 * i.no;
function best(ideas) {
  const wanted = ideas.filter((i) => i.yes.length);
  const top = Math.max(...wanted.map(scoreOf));
  return wanted.filter((i) => scoreOf(i) === top);
}

// server/tonight.ts
function addTonight({ route: route2, hub, all, one, run: run2, insert, requireRole, memberIds }) {
  const everyone = ["owner", "admin", "member"];
  const changed = (serverId) => hub.send(memberIds(serverId), { type: "home.changed", serverId });
  const ideas = (serverId, userId) => all(`
    SELECT id, title, kind, added_by AS addedBy,
      (SELECT json_group_array(user_id) FROM idea_answers WHERE idea_id = ideas.id AND up = 1 AND at > ?2) AS yes,
      (SELECT COUNT(*) FROM idea_answers WHERE idea_id = ideas.id AND up = 0 AND at > ?2) AS no,
      (SELECT up FROM idea_answers WHERE idea_id = ideas.id AND user_id = ?3 AND at > ?2) AS mine
    FROM ideas WHERE server_id = ?1 ORDER BY id DESC`, serverId, Date.now() - NIGHT_MS, userId).map((i) => ({ ...i, yes: JSON.parse(i.yes), mine: i.mine === null ? null : Boolean(i.mine) }));
  const pickOf = (serverId) => {
    const p = one('SELECT idea_id AS ideaId, title, picked_by AS "by", at, drawn_from AS "from" FROM picks WHERE server_id = ? AND at > ?', serverId, Date.now() - NIGHT_MS);
    return p ? { ...p, from: JSON.parse(p.from) } : null;
  };
  function find(id, userId) {
    const i = one("SELECT server_id AS serverId, added_by AS addedBy FROM ideas WHERE id = ?", id);
    if (!i) throw notFound("idea");
    return { ...i, role: requireRole(i.serverId, userId, ...everyone) };
  }
  route2("GET", "/servers/:id/tonight", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const body = { ideas: ideas(serverId, user.id), pick: pickOf(serverId) };
    return { body };
  });
  route2("POST", "/servers/:id/ideas", ({ user, params, body }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const title = text(body.title, "Name", LIMITS.hangout);
    if (!Object.hasOwn(IDEA_KINDS, String(body.kind))) throw new HttpError(400, "Pick what kind of idea it is.");
    if (one("SELECT 1 FROM ideas WHERE server_id = ? AND title = ? COLLATE NOCASE", serverId, title)) throw new HttpError(409, `${title} is already on the list.`);
    if (one("SELECT COUNT(*) AS n FROM ideas WHERE server_id = ?", serverId).n >= 100) throw new HttpError(400, "The list is full. It holds 100 ideas.");
    const id = insert("INSERT INTO ideas (server_id, title, kind, added_by, added_at) VALUES (?, ?, ?, ?, ?)", serverId, title, body.kind, user.id, Date.now());
    run2("INSERT INTO idea_answers VALUES (?, ?, 1, ?)", id, user.id, Date.now());
    changed(serverId);
    return { body: { id } };
  });
  route2("PUT", "/ideas/:id/answer", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { serverId } = find(id, user.id);
    if (body.up === null) run2("DELETE FROM idea_answers WHERE idea_id = ? AND user_id = ?", id, user.id);
    else run2("INSERT INTO idea_answers VALUES (?, ?, ?, ?) ON CONFLICT DO UPDATE SET up = excluded.up, at = excluded.at", id, user.id, Number(body.up === true), Date.now());
    changed(serverId);
    return {};
  });
  route2("DELETE", "/ideas/:id", ({ user, params }) => {
    const { serverId, addedBy, role } = find(Number(params[0]), user.id);
    if (addedBy !== user.id && role === "member") throw new HttpError(403, "Only the person who added it, or an admin, can take it off.");
    run2("DELETE FROM ideas WHERE id = ?", Number(params[0]));
    changed(serverId);
    return {};
  });
  route2("POST", "/servers/:id/pick", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const top = best(ideas(serverId, user.id)).slice(0, 12);
    if (!top.length) throw new HttpError(400, "Say what you're up for first.");
    const won = top[randomInt(top.length)];
    const pick3 = { ideaId: won.id, title: won.title, by: user.id, at: Date.now(), from: top.length > 1 ? top.map(({ id, title }) => ({ id, title })) : [] };
    run2("INSERT INTO picks VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO UPDATE SET idea_id = excluded.idea_id, title = excluded.title, picked_by = excluded.picked_by, at = excluded.at, drawn_from = excluded.drawn_from", serverId, won.id, won.title, user.id, pick3.at, JSON.stringify(pick3.from));
    hub.send(memberIds(serverId), { type: "group", serverId, part: "pick", by: user.id, data: pick3 });
    setTimeout(() => hub.send(memberIds(serverId), { type: "news", news: { serverId, tab: "play", title: "Tonight's pick", body: won.title } }), pick3.from.length ? 5500 : 0).unref();
    return { body: pick3 };
  });
}

// shared/scores.ts
var WIN = 3;
function standings(matches) {
  const by = /* @__PURE__ */ new Map();
  for (const m of matches) for (const userId of m.players) {
    const s = by.get(userId) ?? { userId, points: 0, wins: 0, played: 0, place: 0 };
    const won = m.winners.includes(userId);
    s.played++;
    s.wins += Number(won);
    s.points += won ? WIN : 1;
    by.set(userId, s);
  }
  const list2 = [...by.values()].sort((a, b) => b.points - a.points || b.wins - a.wins || a.userId - b.userId);
  list2.forEach((s, i) => {
    const up = list2[i - 1];
    s.place = up && up.points === s.points && up.wins === s.wins ? up.place : i + 1;
  });
  return list2;
}
var monthOf = (now2, shift = 0) => {
  const d = new Date(now2);
  return new Date(d.getFullYear(), d.getMonth() + shift, 1).getTime();
};

// server/scores.ts
var load = (all, serverId, from, to = Number.MAX_SAFE_INTEGER) => all(`
  SELECT id, game, at, added_by AS "by",
    (SELECT json_group_array(user_id) FROM match_people WHERE match_id = matches.id) AS players,
    (SELECT json_group_array(user_id) FROM match_people WHERE match_id = matches.id AND won = 1) AS winners
  FROM matches WHERE server_id = ? AND at >= ? AND at < ? ORDER BY at DESC, id DESC`, serverId, from, to).map((m) => ({ ...m, players: JSON.parse(m.players), winners: JSON.parse(m.winners) }));
function loadChampions(all, serverId) {
  const now2 = Date.now();
  return standings(load(all, serverId, monthOf(now2, -1), monthOf(now2))).filter((s) => s.place === 1 && s.wins > 0).map((s) => s.userId);
}
function addScores({ route: route2, hub, all, one, run: run2, insert, requireRole, memberIds, usersById }) {
  const everyone = ["owner", "admin", "member"];
  const changed = (serverId) => hub.send(memberIds(serverId), { type: "home.changed", serverId });
  route2("GET", "/servers/:id/scores", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const matches = load(all, serverId, monthOf(Date.now()));
    return { body: { matches, games: all("SELECT game FROM matches WHERE server_id = ? GROUP BY game COLLATE NOCASE ORDER BY MAX(at) DESC LIMIT 30", serverId).map((g) => g.game), users: usersById(matches.flatMap((m) => m.players)) } };
  });
  function add(serverId, name, players, winners, by) {
    const game = one("SELECT game FROM matches WHERE server_id = ? AND game = ? COLLATE NOCASE LIMIT 1", serverId, name)?.game ?? name;
    const id = insert("INSERT INTO matches (server_id, game, at, added_by) VALUES (?, ?, ?, ?)", serverId, game, Date.now(), by);
    for (const p of players) run2("INSERT INTO match_people VALUES (?, ?, ?)", id, p, Number(winners.includes(p)));
    changed(serverId);
    return id;
  }
  route2("POST", "/servers/:id/matches", ({ user, params, body }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const here2 = new Set(memberIds(serverId));
    const people = (v) => [...new Set(Array.isArray(v) ? v.map(Number) : [])].filter((id) => here2.has(id));
    const [players, winners] = [people(body.players), people(body.winners)];
    if (players.length < 2) throw new HttpError(400, "Pick at least two people who played.");
    if (!winners.length || winners.some((w) => !players.includes(w))) throw new HttpError(400, "Pick who won.");
    return { body: { id: add(serverId, text(body.game, "Game", 60), players, winners, user.id) } };
  });
  route2("DELETE", "/matches/:id", ({ user, params }) => {
    const id = Number(params[0]);
    const m = one('SELECT server_id AS serverId, added_by AS "by" FROM matches WHERE id = ?', id);
    if (!m) throw notFound("result");
    if (requireRole(m.serverId, user.id, ...everyone) === "member" && m.by !== user.id) throw new HttpError(403, "Only the person who added it, or an admin, can remove it.");
    run2("DELETE FROM matches WHERE id = ?", id);
    changed(m.serverId);
    return {};
  });
  return {
    add,
    /** When a month ends, says who won it, once. Nothing is said about a month with no games. */
    minute(serverId, announce) {
      const month = monthOf(Date.now());
      const told = one("SELECT month FROM champions_told WHERE server_id = ?", serverId)?.month;
      if (told === month) return;
      run2("INSERT INTO champions_told VALUES (?, ?) ON CONFLICT DO UPDATE SET month = excluded.month", serverId, month);
      const won = loadChampions(all, serverId);
      if (told === void 0 || !won.length) return;
      const names = usersById(won).map((u) => u.displayName).join(" and ");
      hub.send(memberIds(serverId), { type: "news", news: { serverId, tab: "play", title: `${names} won last month`, body: won.length > 1 ? "They share the trophy until the next one." : "The trophy is theirs until the next one." } });
      announce(serverId);
    }
  };
}

// shared/board.ts
var BOARD = { width: 1600, height: 900 };
var PAPER = "#fffaf0";
var BOARD_COLOURS = { black: "#26323a", red: "#d8434b", orange: "#e8892b", green: "#2f9a63", blue: "#2b74d1", purple: "#8350c8", pink: "#e0609c", eraser: PAPER };
var BOARD_SIZES = [5, 12, 28];
var MOST_STROKES = 3e3;
var MOST_POINTS = 4e3;
function readStroke(m) {
  const { id, colour: colour2, size, points: points2 } = m;
  if (typeof id !== "string" || !/^[a-z0-9]{6,16}$/.test(id) || typeof colour2 !== "string" || !Object.hasOwn(BOARD_COLOURS, colour2) || !BOARD_SIZES.includes(size)) return null;
  if (!Array.isArray(points2) || points2.length % 2 || points2.length > 400) return null;
  if (!points2.every((n, i) => Number.isInteger(n) && n >= 0 && n <= (i % 2 ? BOARD.height : BOARD.width))) return null;
  return { id, colour: colour2, size, points: points2 };
}

// server/board.ts
function addBoard({ route: route2, hub, all, one, run: run2, access }, inVoice) {
  const open = /* @__PURE__ */ new Map();
  function present(channelId, userId) {
    access(channelId, userId);
    if (!inVoice(channelId).includes(userId)) throw new HttpError(403, "Join the call first.");
  }
  function keep(channelId, s) {
    open.get(channelId)?.delete(s.id);
    if (one("SELECT COUNT(*) AS n FROM board_strokes WHERE channel_id = ?", channelId).n >= MOST_STROKES) return;
    run2("INSERT INTO board_strokes VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING", channelId, s.id, s.by, s.colour, s.size, JSON.stringify(s.points));
  }
  route2("GET", "/channels/:id/board", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user.id);
    const kept = all('SELECT id, user_id AS "by", colour, size, points FROM board_strokes WHERE channel_id = ? ORDER BY rowid', id).map((s) => ({ ...s, points: JSON.parse(s.points) }));
    return { body: [...kept, ...open.get(id)?.values() ?? []] };
  });
  route2("DELETE", "/channels/:id/board", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user.id);
    run2("DELETE FROM board_strokes WHERE channel_id = ?", id);
    open.delete(id);
    hub.send(inVoice(id), { type: "board.wiped", channelId: id, by: user.id });
    return {};
  });
  route2("DELETE", "/channels/:id/board/:code", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user.id);
    if (one('SELECT user_id AS "by" FROM board_strokes WHERE channel_id = ? AND id = ?', id, params[1])?.by !== user.id) throw notFound("line");
    run2("DELETE FROM board_strokes WHERE channel_id = ? AND id = ?", id, params[1]);
    hub.send(inVoice(id), { type: "board.undone", channelId: id, id: params[1] });
    return {};
  });
  return {
    draw(user, channelId, message) {
      present(channelId, user.id);
      const part = readStroke(message);
      if (!part) return;
      const mine = open.get(channelId) ?? /* @__PURE__ */ new Map();
      open.set(channelId, mine);
      const s = mine.get(part.id) ?? { ...part, by: user.id, points: [] };
      if (s.by !== user.id || mine.size > 50) return;
      s.points = [...s.points, ...part.points].slice(0, MOST_POINTS);
      mine.set(s.id, s);
      hub.send(inVoice(channelId).filter((id) => id !== user.id), { type: "board.drew", channelId, stroke: { ...part, by: user.id } });
      if (message.done === true && s.points.length) keep(channelId, s);
    },
    /** When a call empties, lines cut short by someone leaving are kept as far as they got. */
    emptied(channelId) {
      for (const s of [...open.get(channelId)?.values() ?? []]) keep(channelId, s);
      open.delete(channelId);
    }
  };
}

// shared/places.ts
var MAP_LIMITS = { places: 500, photos: 40, title: 80, note: 1e3 };

// server/places.ts
var ROW2 = 'id, server_id AS serverId, channel_id AS channelId, title, note, lat, lng, been, day, added_by AS "by"';
function addPlaces({ route: route2, hub, all, one, run: run2, insert, requireRole, memberIds, readMessages, usersById }) {
  const everyone = ["owner", "admin", "member"];
  const changed = (serverId) => hub.send(memberIds(serverId), { type: "home.changed", serverId });
  function find(id, userId) {
    const p = one(`SELECT ${ROW2} FROM places WHERE id = ?`, id);
    if (!p) throw notFound("place");
    return { ...p, role: requireRole(p.serverId, userId, ...everyone) };
  }
  function findOwn(id, userId) {
    const p = find(id, userId);
    if (p.role === "member" && p.by !== userId) throw new HttpError(403, "Only the person who added it, or an admin, can change it.");
    return p;
  }
  function read2(body) {
    const day = body.day || null;
    if (day !== null && (typeof day !== "string" || !/^\d{4}-\d\d-\d\d$/.test(day) || Number.isNaN(Date.parse(day)))) throw new HttpError(400, "Pick a real date, or leave it empty.");
    return { title: text(body.title, "Name", MAP_LIMITS.title), note: text(body.note ?? "", "Story", MAP_LIMITS.note, 0), been: Number(body.been === true), day };
  }
  function addPhotos(p, userId, list2) {
    const files = Array.isArray(list2) ? [...new Set(list2.map(String))] : [];
    if (files.length > LIMITS.files) throw new HttpError(400, `Add up to ${LIMITS.files} photos at a time.`);
    if (one("SELECT COUNT(*) AS n FROM messages WHERE channel_id = ?", p.channelId).n + files.length > MAP_LIMITS.photos) throw new HttpError(400, `A place can have up to ${MAP_LIMITS.photos} photos.`);
    checkPhotos(p.serverId, userId, files);
    for (const f of files) run2("UPDATE files SET message_id = ?, channel_id = ? WHERE id = ?", insert("INSERT INTO messages (channel_id, author_id, content, created_at) VALUES (?, ?, '', ?)", p.channelId, userId, Date.now()), p.channelId, f);
  }
  function checkPhotos(serverId, userId, files) {
    for (const f of Array.isArray(files) ? files.map(String) : []) {
      const type = one("SELECT files.type FROM files JOIN channels ON channels.id = channel_id WHERE files.id = ? AND user_id = ? AND server_id = ? AND message_id IS NULL", f, userId, serverId)?.type;
      if (!type) throw new HttpError(400, "One of those photos is gone. Add it again.");
      if (!/^(image|video)\//.test(type)) throw new HttpError(400, "Only photos and videos go on the map.");
    }
  }
  route2("GET", "/servers/:id/places", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const photos = /* @__PURE__ */ new Map();
    for (const m of readMessages("channel_id IN (SELECT channel_id FROM places WHERE server_id = ?) ORDER BY id", serverId)) photos.set(m.channelId, [...photos.get(m.channelId) ?? [], ...m.files.map((file) => ({ file, by: m.authorId }))]);
    const places = all(`SELECT ${ROW2} FROM places WHERE server_id = ? ORDER BY COALESCE(day, '') DESC, id DESC`, serverId).map(({ channelId, serverId: _, ...p }) => ({ ...p, been: Boolean(p.been), photos: photos.get(channelId) ?? [] }));
    return { body: { places, users: usersById(places.flatMap((p) => [p.by, ...p.photos.map((x) => x.by)])) } };
  });
  route2("POST", "/servers/:id/places", ({ user, params, body }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const { lat, lng } = body;
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 85.1 || Math.abs(lng) > 180) throw new HttpError(400, "Pick where it is on the map.");
    if (one("SELECT COUNT(*) AS n FROM places WHERE server_id = ?", serverId).n >= MAP_LIMITS.places) throw new HttpError(400, `The map is full at ${MAP_LIMITS.places} places.`);
    const p = read2(body);
    checkPhotos(serverId, user.id, body.files);
    const channelId = insert("INSERT INTO channels (dm_key, name, created_at) VALUES ('place:' || hex(randomblob(12)), 'Place', ?)", Date.now());
    const id = insert("INSERT INTO places (server_id, channel_id, title, note, lat, lng, been, day, added_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", serverId, channelId, p.title, p.note, lat, lng, p.been, p.day, user.id);
    addPhotos({ serverId, channelId }, user.id, body.files);
    changed(serverId);
    return { body: { id } };
  });
  route2("PATCH", "/places/:id", ({ user, params, body }) => {
    const old = findOwn(Number(params[0]), user.id);
    const p = read2(body);
    run2("UPDATE places SET title = ?, note = ?, been = ?, day = ? WHERE id = ?", p.title, p.note, p.been, p.day, old.id);
    changed(old.serverId);
    return {};
  });
  route2("DELETE", "/places/:id", ({ user, params }) => {
    const p = findOwn(Number(params[0]), user.id);
    run2("DELETE FROM channels WHERE id = ?", p.channelId);
    changed(p.serverId);
    return {};
  });
  route2("POST", "/places/:id/photos", ({ user, params, body }) => {
    const p = find(Number(params[0]), user.id);
    addPhotos(p, user.id, body.files);
    changed(p.serverId);
    return {};
  });
  route2("DELETE", "/places/:id/photos/:code", ({ user, params }) => {
    const p = find(Number(params[0]), user.id);
    const m = one('SELECT messages.id, author_id AS "by" FROM messages JOIN files ON message_id = messages.id WHERE files.id = ? AND messages.channel_id = ?', params[1], p.channelId);
    if (!m) throw notFound("photo");
    if (p.role === "member" && m.by !== user.id) throw new HttpError(403, "Only the person who added it, or an admin, can remove it.");
    run2("DELETE FROM messages WHERE id = ?", m.id);
    changed(p.serverId);
    return {};
  });
  return { openTo: (file, userId) => Boolean(one("SELECT 1 FROM places JOIN members USING (server_id) WHERE channel_id = ? AND user_id = ?", file.channelId, userId)) };
}

// server/push.ts
import { createCipheriv, createECDH, createPrivateKey, generateKeyPairSync, hkdfSync, randomBytes as randomBytes3, sign } from "node:crypto";
var SERVICES = [/^fcm\.googleapis\.com$/, /^([\w-]+\.)*push\.apple\.com$/, /^([\w-]+\.)*push\.services\.mozilla\.com$/, /^([\w-]+\.)*notify\.windows\.com$/];
function isService(endpoint, testing = process.env.FRIENDMEET_PUSH_TEST) {
  if (testing && endpoint.startsWith(testing)) return true;
  const url2 = URL.parse(endpoint);
  return Boolean(url2 && url2.protocol === "https:" && !url2.port && !url2.username && SERVICES.some((s) => s.test(url2.hostname)));
}
var KEY = /^[\w-]+$/;
var b64 = (b) => Buffer.from(b).toString("base64url");
function seal(text2, phone, salt = randomBytes3(16), mine) {
  const theirs = Buffer.from(phone.p256dh, "base64url");
  const ecdh = createECDH("prime256v1");
  if (mine) ecdh.setPrivateKey(mine);
  else ecdh.generateKeys();
  const me = ecdh.getPublicKey();
  const first = hkdfSync("sha256", ecdh.computeSecret(theirs), Buffer.from(phone.auth, "base64url"), Buffer.concat([Buffer.from("WebPush: info\0"), theirs, me]), 32);
  const key2 = Buffer.from(hkdfSync("sha256", Buffer.from(first), salt, "Content-Encoding: aes128gcm\0", 16));
  const nonce = Buffer.from(hkdfSync("sha256", Buffer.from(first), salt, "Content-Encoding: nonce\0", 12));
  const cipher = createCipheriv("aes-128-gcm", key2, nonce);
  const body = Buffer.concat([cipher.update(Buffer.concat([Buffer.from(text2), Buffer.from([2])])), cipher.final(), cipher.getAuthTag()]);
  const size = Buffer.alloc(5);
  size.writeUInt32BE(4096);
  size[4] = me.length;
  return Buffer.concat([salt, size, me, body]);
}
function addPush({ route: route2, hub, all, one, run: run2, memberIds }, { address, lookUp = fetch }) {
  function keys() {
    const saved = one("SELECT value FROM settings WHERE key = 'pushKey'")?.value;
    const jwk = saved ? JSON.parse(saved) : generateKeyPairSync("ec", { namedCurve: "prime256v1" }).privateKey.export({ format: "jwk" });
    if (!saved) run2("INSERT INTO settings VALUES ('pushKey', ?)", JSON.stringify(jwk));
    return { open: b64(Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, "base64url"), Buffer.from(jwk.y, "base64url")])), secret: createPrivateKey({ key: jwk, format: "jwk" }) };
  }
  let mine;
  const getKeys = () => mine ??= keys();
  function ticket(endpoint) {
    const { open, secret: secret2 } = getKeys();
    const claims = { aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1e3) + 12 * 3600, sub: address.startsWith("https://") ? address : "https://localhost" };
    const words2 = `${b64(Buffer.from('{"typ":"JWT","alg":"ES256"}'))}.${b64(Buffer.from(JSON.stringify(claims)))}`;
    return `vapid t=${words2}.${b64(sign("sha256", Buffer.from(words2), { key: secret2, dsaEncoding: "ieee-p1363" }))}, k=${open}`;
  }
  route2("GET", "/push", () => ({ body: { key: getKeys().open } }));
  route2("POST", "/push", ({ user, token, body }) => {
    const [endpoint, p256dh, auth] = [body.endpoint, body.p256dh, body.auth].map((x) => String(x ?? ""));
    if (endpoint.length > 1e3 || !isService(endpoint) || !KEY.test(p256dh) || Buffer.from(p256dh, "base64url").length !== 65 || !KEY.test(auth) || Buffer.from(auth, "base64url").length !== 16) throw new HttpError(400, "This browser's notifications aren't supported.");
    try {
      seal("", { p256dh, auth });
    } catch {
      throw new HttpError(400, "This browser's notifications aren't supported.");
    }
    run2("DELETE FROM phones WHERE endpoint = ?", endpoint);
    run2("INSERT INTO phones SELECT ?, token_hash, user_id, ?, ?, ? FROM sessions WHERE token_hash = ?", endpoint, p256dh, auth, Date.now(), hashToken(token));
    run2("DELETE FROM phones WHERE user_id = ? AND endpoint NOT IN (SELECT endpoint FROM phones WHERE user_id = ? ORDER BY added_at DESC LIMIT 10)", user.id, user.id);
    return { body: {} };
  });
  route2("DELETE", "/push", ({ user, body }) => {
    run2("DELETE FROM phones WHERE user_id = ? AND endpoint = ?", user.id, String(body.endpoint ?? ""));
    return { body: {} };
  });
  async function deliver(phone, notice, again = true) {
    try {
      const r = await lookUp(phone.endpoint, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(15e3),
        body: new Uint8Array(seal(JSON.stringify({ ...notice, body: notice.body.slice(0, 300) }), phone)),
        headers: { "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: notice.call ? "30" : "86400", Urgency: "high", Authorization: ticket(phone.endpoint) }
      });
      void r.body?.cancel();
      if (r.status === 404 || r.status === 410) return void run2("DELETE FROM phones WHERE endpoint = ?", phone.endpoint);
      if (r.ok) return;
      if (r.status < 500 && r.status !== 429) return console.warn("A phone notification was refused", r.status);
    } catch (err) {
      if (!again) console.warn("A phone notification was not sent", err.message);
    }
    if (again && !notice.call) setTimeout(() => {
      try {
        void deliver(phone, notice, false);
      } catch {
      }
    }, 5e3).unref();
  }
  function tell3(userId, notice) {
    if (hub.isLooking(userId)) return;
    for (const phone of all("SELECT endpoint, p256dh, auth FROM phones WHERE user_id = ?", userId)) void deliver(phone, notice);
  }
  const words = (text2) => /^https:\/\/static\d?\.klipy\.com\/\S+$/.test(text2) ? "Sent a GIF" : text2;
  const blocks = (me, other2) => Boolean(one("SELECT 1 FROM blocks WHERE user_id = ? AND blocked_id = ?", me, other2));
  const free = new Map(all("SELECT id, free_until AS until FROM users WHERE free_until IS NOT NULL").map((u) => [u.id, u.until]));
  const reminded = /* @__PURE__ */ new Set();
  hub.onSend = (userIds, e) => {
    if (!["message.create", "news", "user.update", "call.ring"].includes(e.type)) return;
    const wasFree = e.type === "user.update" && (free.get(e.user.id) ?? 0) > Date.now();
    if (e.type === "user.update") {
      if (e.user.freeUntil) free.set(e.user.id, e.user.freeUntil);
      else free.delete(e.user.id);
    }
    for (const id of userIds) {
      if (!one("SELECT 1 FROM phones WHERE user_id = ?", id)) continue;
      if (e.type === "message.create") {
        const { message: m, author } = e;
        if (author.id === id || blocks(id, author.id)) continue;
        const server = one("SELECT s.id, s.name FROM servers s JOIN channels c ON c.server_id = s.id WHERE c.id = ?", m.channelId);
        if (server && !mentions(m, one("SELECT username FROM users WHERE id = ?", id).username)) continue;
        const what = words(m.content) || (m.files.length === 1 ? m.files[0].name : `${m.files.length} files`);
        tell3(id, { title: server ? `${author.displayName} mentioned you in ${server.name}` : author.displayName, body: what, path: server ? `/servers/${server.id}/${m.channelId}` : `/messages/${m.channelId}` });
      } else if (e.type === "news") {
        const { serverId, tab = "today", title, body } = e.news;
        tell3(id, { title, body, path: serverId ? `/servers/${serverId}/home${tab === "today" ? "" : `/${tab}`}` : "/capsules" });
      } else if (e.type === "user.update") {
        if (e.user.id !== id && !wasFree && (e.user.freeUntil ?? 0) > Date.now() && one("SELECT 1 FROM friends WHERE low_id = ? AND high_id = ? AND accepted = 1", Math.min(id, e.user.id), Math.max(id, e.user.id))) tell3(id, { title: `${e.user.displayName} is free`, body: "Say hi or start something together.", path: "/friends" });
      } else if (e.type === "call.ring" && e.ring.from !== id && !blocks(id, e.ring.from)) {
        tell3(id, { title: `${e.users.find((u) => u.id === e.ring.from)?.displayName ?? "A friend"} is calling you`, body: "Open FRIENDMEET to answer.", path: `/messages/${e.ring.channelId}`, call: true });
      }
    }
  };
  return {
    /** Hangouts about to start, for people who said they might come. */
    minute() {
      const now2 = Date.now();
      for (const h of all("SELECT h.id, h.server_id AS serverId, h.title, h.starts_at AS startsAt, a.user_id AS userId FROM hangouts h JOIN answers a ON a.hangout_id = h.id WHERE a.answer IN ('in', 'maybe') AND h.starts_at BETWEEN ? AND ? AND a.user_id IN (SELECT user_id FROM phones)", now2, now2 + 15 * 6e4)) {
        const key2 = `${h.id}:${h.startsAt}:${h.userId}`;
        if (reminded.has(key2) || !memberIds(h.serverId).includes(h.userId)) continue;
        reminded.add(key2);
        const left = Math.max(1, Math.round((h.startsAt - now2) / 6e4));
        tell3(h.userId, { title: h.title, body: `Starts in ${left} minute${left === 1 ? "" : "s"}.`, path: `/servers/${h.serverId}/home` });
      }
    }
  };
}

// server/recovery.ts
import { randomBytes as randomBytes4, randomInt as randomInt2 } from "node:crypto";
var LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
var newCode = () => Array.from({ length: 5 }, () => Array.from({ length: 4 }, () => LETTERS[randomInt2(LETTERS.length)]).join("")).join("-");
var tidy = (code) => String(code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
var LINK_MS = 24 * 36e5;
async function newPassword(value2) {
  const password = typeof value2 === "string" ? value2 : "";
  if (password.length < LIMITS.passwordMin || password.length > LIMITS.passwordMax) throw new HttpError(400, `Use a password of at least ${LIMITS.passwordMin} characters.`);
  return hashPassword(password);
}
function addRecovery({ route: route2, hub, one, run: run2 }, db, limiter, { isHost, onThisComputer, changed }) {
  const person = (id) => one("SELECT id, username, display_name AS displayName FROM users WHERE id = ?", id);
  function giveCode(userId) {
    const code = newCode();
    run2("INSERT INTO recovery_codes VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET code_hash = excluded.code_hash, made_at = excluded.made_at", userId, hashToken(tidy(code)), Date.now());
    return code;
  }
  function setPassword(userId, hash) {
    run2("UPDATE users SET password_hash = ? WHERE id = ?", hash, userId);
    run2("DELETE FROM sessions WHERE user_id = ?", userId);
    run2("DELETE FROM reset_links WHERE user_id = ?", userId);
    hub.closeUser(userId);
  }
  route2("POST", "/me/recovery", async ({ user, body }) => {
    limiter.check(`email:${user.id}`, 8, 6e4);
    const { hash } = one("SELECT password_hash AS hash FROM users WHERE id = ?", user.id);
    if (!await checkPassword(typeof body.password === "string" ? body.password.slice(0, LIMITS.passwordMax) : "", hash)) throw new HttpError(403, "That password isn't right.");
    const code = giveCode(user.id);
    changed(user.id);
    return { body: { code } };
  });
  route2("PUT", "/me/password", async ({ user, body, token }) => {
    limiter.check(`email:${user.id}`, 8, 6e4);
    const { hash } = one("SELECT password_hash AS hash FROM users WHERE id = ?", user.id);
    if (!await checkPassword(typeof body.password === "string" ? body.password.slice(0, LIMITS.passwordMax) : "", hash)) throw new HttpError(403, "That password isn't right.");
    const next2 = await newPassword(body.next);
    run2("UPDATE users SET password_hash = ? WHERE id = ?", next2, user.id);
    run2("DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?", user.id, hashToken(token));
    hub.closeUser(user.id, hashToken(token));
    return { body: {} };
  });
  route2("POST", "/reset/code", async ({ body, ip }) => {
    limiter.check(`reset:${ip}`, 10, 6e4);
    const login = typeof body.login === "string" ? body.login.trim().slice(0, LIMITS.email) : "";
    const next2 = await newPassword(body.password);
    const row = one("SELECT u.id FROM users u JOIN recovery_codes r ON r.user_id = u.id WHERE (u.username = ?1 OR u.email = ?1) AND r.code_hash = ?2", login, hashToken(tidy(body.code)));
    if (!row) throw new HttpError(403, "That name and recovery code don't match. Check both and try again.");
    setPassword(row.id, next2);
    return { body: { recovery: giveCode(row.id) }, setToken: createSession(db, row.id) };
  }, true);
  route2("POST", "/users/:id/reset-link", ({ user, params }) => {
    const id = Number(params[0]);
    if (!isHost(user.id) || id === user.id) throw new HttpError(403, "You can't do that.");
    if (!person(id)) throw new HttpError(404, "That person isn't here any more.");
    const code = randomBytes4(24).toString("base64url");
    run2("DELETE FROM reset_links WHERE user_id = ? OR expires_at < ?", id, Date.now());
    run2("INSERT INTO reset_links VALUES (?, ?, ?)", hashToken(code), id, Date.now() + LINK_MS);
    return { body: { code } };
  });
  const linked = (code, ip) => {
    limiter.check(`reset:${ip}`, 30, 6e4);
    const row = one("SELECT user_id AS id FROM reset_links WHERE code_hash = ? AND expires_at > ?", hashToken(code), Date.now());
    if (!row) throw new HttpError(410, "This link has run out or was already used. Ask for a new one.");
    return person(row.id);
  };
  route2("GET", "/reset/:code", ({ params, ip }) => ({ body: linked(params[0], ip) }), true);
  route2("POST", "/reset/:code", async ({ params, body, ip }) => {
    linked(params[0], ip);
    const next2 = await newPassword(body.password);
    const { id } = linked(params[0], ip);
    setPassword(id, next2);
    return { body: { recovery: giveCode(id) }, setToken: createSession(db, id) };
  }, true);
  route2("GET", "/host/who", (r) => {
    if (!onThisComputer(r)) throw new HttpError(403, "You can't do that.");
    const first = one("SELECT MIN(id) AS id FROM users").id;
    return { body: first ? person(first) : {} };
  }, true);
  route2("POST", "/host/reset", async (r) => {
    if (!onThisComputer(r)) throw new HttpError(403, "You can't do that.");
    const id = one("SELECT MIN(id) AS id FROM users").id;
    if (!id) throw new HttpError(404, "There is no account here yet.");
    setPassword(id, await newPassword(r.body.password));
    return { body: { username: person(id).username, recovery: giveCode(id) } };
  }, true);
  return { giveCode, has: (userId) => Boolean(one("SELECT 1 FROM recovery_codes WHERE user_id = ?", userId)) };
}

// server/quiet.ts
var MINUTE = Number(process.env.FRIENDMEET_MINUTE_MS) || 6e4;
function addQuiet({ route: route2, hub, access }, inVoice) {
  const sessions = /* @__PURE__ */ new Map();
  const see = (id) => {
    const s = sessions.get(id);
    return s ? { phase: s.phase, work: s.work, rest: s.rest, round: s.round, left: Math.max(0, s.endsAt - Date.now()), goals: s.goals } : null;
  };
  function begin4(id, s, phase, readers) {
    clearTimeout(s.timer);
    s.phase = phase;
    if (phase === "work") s.round++;
    const ms = (phase === "work" ? s.work : s.rest) * MINUTE;
    s.endsAt = Date.now() + ms;
    s.timer = setTimeout(() => begin4(id, s, phase === "work" ? "rest" : "work", readers), ms);
    s.timer.unref();
    hub.send(readers, { type: "quiet", channelId: id, quiet: see(id) });
  }
  function stop(id, readers) {
    const s = sessions.get(id);
    if (!s) return;
    clearTimeout(s.timer);
    sessions.delete(id);
    hub.send(readers, { type: "quiet", channelId: id, quiet: null });
  }
  function present(id, user) {
    const { readers } = access(id, user.id);
    if (!inVoice(id).includes(user.id)) throw new HttpError(403, "Join the call first.");
    return readers;
  }
  const minutes = (v, most) => {
    const n = Number(v);
    if (!Number.isInteger(n) || n < 1 || n > most) throw new HttpError(400, `Pick between 1 and ${most} minutes.`);
    return n;
  };
  route2("POST", "/channels/:id/quiet", ({ user, params, body }) => {
    const id = Number(params[0]);
    const readers = present(id, user);
    if (sessions.has(id)) throw new HttpError(400, "Quiet company is already on here.");
    const s = { work: minutes(body.work, QUIET_LIMITS.work), rest: minutes(body.rest, QUIET_LIMITS.rest), phase: "work", round: 0, endsAt: 0, goals: {}, timer: setTimeout(() => {
    }, 0) };
    sessions.set(id, s);
    begin4(id, s, "work", readers);
    return {};
  });
  const on2 = (id) => {
    const s = sessions.get(id);
    if (!s) throw new HttpError(404, "Quiet company has ended here.");
    return s;
  };
  route2("POST", "/channels/:id/quiet/skip", ({ user, params, body }) => {
    const id = Number(params[0]);
    const readers = present(id, user);
    const s = on2(id);
    if (body.phase === s.phase && body.round === s.round) begin4(id, s, s.phase === "work" ? "rest" : "work", readers);
    return {};
  });
  route2("PUT", "/channels/:id/quiet/goal", ({ user, params, body }) => {
    const id = Number(params[0]);
    const readers = present(id, user);
    const s = on2(id);
    const goal = text(body.text ?? "", "What you put", QUIET_LIMITS.goal, 0);
    if (goal) s.goals[user.id] = { text: goal, done: body.done === true };
    else delete s.goals[user.id];
    hub.send(readers, { type: "quiet", channelId: id, quiet: see(id) });
    return {};
  });
  route2("DELETE", "/channels/:id/quiet", ({ user, params }) => {
    const id = Number(params[0]);
    stop(id, present(id, user));
    return {};
  });
  return {
    emptied(id, readers) {
      stop(id, readers);
    },
    load: (ids) => Object.fromEntries(ids.flatMap((id) => {
      const q = see(id);
      return q ? [[id, q]] : [];
    }))
  };
}

// shared/recap.ts
var codeOf = (t) => {
  const d = new Date(t);
  return d.getFullYear() * 100 + d.getMonth() + 1;
};
var spanOf = (code) => {
  const [y, m] = [Math.floor(code / 100), code % 100];
  return [new Date(y, m - 1, 1).getTime(), new Date(y, m, 1).getTime()];
};
function giveAwards(scores) {
  const open = Object.entries(scores).map(([kind, list2]) => ({ kind, list: list2.filter((x) => x.n > 0).sort((a, b) => b.n - a.n || a.userId - b.userId) })).filter((x) => x.list.length);
  const lead = ({ list: list2 }) => list2[0].n / (list2[1]?.n ?? 0.5);
  const out = [];
  const has = /* @__PURE__ */ new Set();
  for (const a of open.sort((x, y) => lead(y) - lead(x))) if (!has.has(a.list[0].userId)) {
    has.add(a.list[0].userId);
    out.push({ kind: a.kind, ...a.list[0] });
  }
  return out;
}

// server/recap.ts
var BACK = 24;
var ROOMS = "channel_id IN (SELECT id FROM channels WHERE server_id = ?1) AND created_at >= ?2 AND created_at < ?3";
function addRecap({ route: route2, hub, all, one, run: run2, requireRole, memberIds, readMessages, usersById }) {
  const everyone = ["owner", "admin", "member"];
  const anything = (serverId, [from, to]) => Boolean(one(`SELECT 1 FROM messages WHERE ${ROOMS} UNION SELECT 1 FROM group_stats WHERE server_id = ?1 AND day >= ?2 AND day < ?3 LIMIT 1`, serverId, from, to));
  function recap(serverId, month) {
    const [from, to] = spanOf(month);
    const stat = (kind) => all("SELECT user_id AS userId, SUM(n) AS n FROM group_stats WHERE server_id = ? AND kind = ? AND day >= ? AND day < ? GROUP BY user_id", serverId, kind, from, to);
    const most = (kind) => one("SELECT MAX(n) AS n FROM group_stats WHERE server_id = ? AND kind = ? AND day >= ? AND day < ?", serverId, kind, from, to)?.n ?? 0;
    const total = (list2) => list2.reduce((n, x) => n + x.n, 0);
    const talkers = all(`SELECT author_id AS userId, COUNT(*) AS n FROM messages WHERE ${ROOMS} GROUP BY author_id`, serverId, from, to);
    const voice = stat("voice");
    const songs = all("SELECT title, SUM(n) AS n FROM song_plays WHERE server_id = ? AND day >= ? AND day < ? GROUP BY title ORDER BY n DESC, title", serverId, from, to);
    const picture = "type LIKE 'image/%' AND type <> 'image/gif' AND message_id IS NOT NULL";
    const onWall = all(`SELECT files.id, name, type, size, user_id AS "by" FROM files JOIN memories USING (message_id) WHERE server_id = ? AND saved_at >= ? AND saved_at < ? AND ${picture} ORDER BY saved_at DESC LIMIT 8`, serverId, from, to);
    const shared = onWall.length < 8 ? all(`SELECT id, name, type, size, user_id AS "by" FROM files WHERE ${ROOMS} AND ${picture} ORDER BY created_at DESC LIMIT 16`, serverId, from, to) : [];
    const photos = [...new Map([...onWall, ...shared].map((f) => [f.id, f])).values()].slice(0, 8);
    const played = standings(load(all, serverId, from, to));
    const day = (n) => `${Math.floor(month / 100)}-${String(month % 100).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
    const days = /* @__PURE__ */ new Map();
    for (const m of all(`SELECT created_at AS at FROM messages WHERE ${ROOMS}`, serverId, from, to)) {
      const d = new Date(m.at).setHours(0, 0, 0, 0);
      days.set(d, (days.get(d) ?? 0) + 1);
    }
    const busiest = [...days].sort((a, b) => b[1] - a[1])[0];
    return {
      month,
      messages: total(talkers),
      busiest: busiest && days.size > 1 ? { day: busiest[0], n: busiest[1] } : null,
      voice: total(voice),
      longest: most("call"),
      crowd: most("crowd"),
      songs: songs.slice(0, 3),
      songCount: total(stat("song")),
      watched: total(stat("watch")),
      photos: photos.map(({ by, ...file }) => ({ file, by })),
      moments: readMessages(`id IN (SELECT message_id FROM memories WHERE server_id = ? AND saved_at >= ? AND saved_at < ?) AND content <> '' ORDER BY id DESC LIMIT 4`, serverId, from, to),
      places: all("SELECT id, title FROM places WHERE server_id = ? AND been = 1 AND day >= ? AND day <= ? ORDER BY day", serverId, day(1), day(31)),
      hangouts: all(`SELECT title, starts_at AS at, (SELECT json_group_array(user_id) FROM answers WHERE hangout_id = hangouts.id AND answer = 'in') AS people
        FROM hangouts WHERE server_id = ? AND starts_at >= ? AND starts_at < ? AND starts_at < ? ORDER BY starts_at`, serverId, from, to, Date.now()).map((h) => ({ ...h, people: JSON.parse(h.people) })).filter((h) => h.people.length > 1).slice(0, 6),
      jokes: all("SELECT phrase FROM jokes WHERE server_id = ? AND added_at >= ? AND added_at < ? ORDER BY id LIMIT 6", serverId, from, to).map((j) => j.phrase),
      champions: played.filter((s) => s.place === 1 && s.wins > 0).map((s) => s.userId),
      games: load(all, serverId, from, to).length,
      awards: giveAwards({
        talker: talkers,
        voice,
        dj: stat("song"),
        reactor: stat("react"),
        photos: all(`SELECT user_id AS userId, COUNT(*) AS n FROM files WHERE ${ROOMS} AND ${picture} GROUP BY user_id`, serverId, from, to),
        keeper: all("SELECT saved_by AS userId, COUNT(*) AS n FROM memories WHERE server_id = ? AND saved_at >= ? AND saved_at < ? GROUP BY saved_by", serverId, from, to)
      })
    };
  }
  route2("GET", "/servers/:id/recaps", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    return { body: Array.from({ length: BACK }, (_, i) => codeOf(monthOf(Date.now(), -i))).filter((m) => anything(serverId, spanOf(m))) };
  });
  route2("GET", "/servers/:id/recaps/:id", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    const month = Number(params[1]);
    if (month % 100 < 1 || month % 100 > 12 || month < 202001 || !anything(serverId, spanOf(month))) throw notFound("recap");
    const body = recap(serverId, month);
    return { body: { recap: body, users: usersById([...body.awards.map((a) => a.userId), ...body.champions, ...body.photos.map((p) => p.by), ...body.moments.map((m) => m.authorId), ...body.hangouts.flatMap((h) => h.people)]) } };
  });
  return {
    /** Tells everyone, once, when a month that had something in it ends. */
    minute(serverId) {
      const month = codeOf(Date.now());
      const told = one("SELECT month FROM recaps_told WHERE server_id = ?", serverId)?.month;
      if (told === month) return;
      run2("INSERT INTO recaps_told VALUES (?, ?) ON CONFLICT DO UPDATE SET month = excluded.month", serverId, month);
      const last = monthOf(Date.now(), -1);
      if (told === void 0 || !anything(serverId, spanOf(codeOf(last)))) return;
      hub.send(memberIds(serverId), { type: "news", news: { serverId, tab: "memories", title: `Your ${new Intl.DateTimeFormat("en", { month: "long" }).format(last)} recap is ready`, body: "See what you all got up to." } });
    }
  };
}

// shared/quiz.ts
var QUIZ_KINDS = { who: "Who said it?", photo: "Whose photo?", ending: "How did it end?", when: "When was this?" };
var monthCode = (t) => {
  const d = new Date(t);
  return d.getFullYear() * 100 + d.getMonth() + 1;
};
function shuffle(list2, random) {
  const a = [...list2];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
var fair = (s) => s.length >= 12 && s.length <= 220 && !/https?:|www\.|\|\||```|<@|@\w/.test(s) && s.trim().split(/\s+/).length >= 3;
function makeQuiz(said, snapped, people, kinds, rounds, now2, random = Math.random) {
  const here2 = new Set(people);
  const lines = shuffle([...new Map(said.filter((s) => here2.has(s.by) && fair(s.text)).map((s) => [s.text.trim().toLowerCase(), { ...s, text: s.text.trim() }])).values()], random);
  const photos = shuffle(snapped.filter((p) => here2.has(p.by)), random);
  const among = (right, others) => {
    const options = shuffle([right, ...shuffle([...new Set(others)].filter((o) => o !== right), random).slice(0, 3)], random);
    return { options, answer: options.indexOf(right) };
  };
  const authors = [...new Set(lines.map((l) => l.by))];
  const takers = [...new Set(photos.map((p) => p.by))];
  const months = new Set([...lines, ...photos].map((x) => monthCode(x.at)));
  const split = (s) => {
    const w = s.split(/\s+/);
    if (w.length < 5 || s.includes("\n")) return null;
    const cut = w.length > 8 ? 3 : 2;
    return { start: w.slice(0, -cut).join(" "), end: w.slice(0 - cut).join(" ") };
  };
  const endings = lines.map((l) => split(l.text)?.end).filter((e) => Boolean(e));
  const make = {
    who() {
      if (authors.length < 2) return null;
      const l = lines.pop();
      return l ? { kind: "who", text: l.text, file: null, ...among(l.by, authors.length > 3 ? authors : people), full: l.text, at: l.at, by: l.by } : null;
    },
    photo() {
      if (takers.length < 2) return null;
      const p = photos.pop();
      return p ? { kind: "photo", text: "", file: p.file, ...among(p.by, people), full: "", at: p.at, by: p.by } : null;
    },
    ending() {
      const i = lines.findIndex((l2) => split(l2.text));
      if (i < 0 || new Set(endings).size < 3) return null;
      const [l] = lines.splice(i, 1);
      const { start, end } = split(l.text);
      return { kind: "ending", text: `${start} \u2026`, file: null, ...among(end, endings), full: l.text, at: l.at, by: l.by };
    },
    when() {
      if (months.size < 2) return null;
      const p = photos.length && random() < 0.5 ? photos.pop() : null;
      const l = p ? null : lines.pop();
      if (!p && !l) return null;
      const { at, by } = p ?? l;
      const right = monthCode(at);
      const near = Array.from({ length: 12 }, (_, i) => {
        const d = new Date(now2);
        d.setDate(1);
        d.setMonth(d.getMonth() - i);
        return monthCode(d.getTime());
      });
      return { kind: "when", text: l?.text ?? "", file: p?.file ?? null, ...among(right, near), full: l?.text ?? "", at, by };
    }
  };
  const out = [];
  for (let i = 0, dry = 0; out.length < rounds && dry < kinds.length; i++) {
    const q = make[kinds[i % kinds.length]]();
    if (q && q.options.length > 1) {
      out.push(q);
      dry = 0;
    } else dry++;
  }
  return out;
}
var worth = (left, long) => 100 + Math.round(50 * Math.max(0, left) / long);

// server/quiz.ts
var ASK = Number(process.env.FRIENDMEET_QUIZ_MS) || 2e4;
var REVEAL = ASK * 0.35;
function addQuiz({ route: route2, hub, all, access }, inVoice, keep) {
  const games = /* @__PURE__ */ new Map();
  const see = (g) => ({ ...g.quiz, left: Math.max(0, g.endsAt - Date.now()) });
  const tell3 = (id) => {
    const g = games.get(id);
    hub.send(inVoice(id), { type: "quiz", channelId: id, quiz: g ? see(g) : null });
  };
  const present = (id, user) => {
    const at = access(id, user.id);
    if (!inVoice(id).includes(user.id)) throw new HttpError(403, "Join the call first.");
    return at;
  };
  const find = (id) => {
    const g = games.get(id);
    if (!g) throw notFound("quiz");
    return g;
  };
  function phase(id, g, to, long, then) {
    clearTimeout(g.timer);
    Object.assign(g.quiz, { phase: to, long });
    g.endsAt = Date.now() + long;
    if (long) {
      g.timer = setTimeout(then, long);
      g.timer.unref();
    }
    tell3(id);
  }
  function ask(id, g) {
    const q = g.questions[g.quiz.round];
    g.quiz.round++;
    g.picks.clear();
    Object.assign(g.quiz, { answered: [], reveal: null, question: { kind: q.kind, text: q.text, file: q.file, options: q.options } });
    phase(id, g, "ask", ASK, () => reveal(id, g));
  }
  function reveal(id, g) {
    const { answer, full, at, by } = g.questions[g.quiz.round - 1];
    g.quiz.reveal = { answer, full, at, by, picks: Object.fromEntries(g.picks) };
    phase(id, g, "reveal", REVEAL, () => g.quiz.round < g.quiz.of ? ask(id, g) : finish(id, g));
  }
  function finish(id, g) {
    const scores = Object.entries(g.quiz.scores).map(([who, n]) => ({ who: Number(who), n }));
    const top = Math.max(0, ...scores.map((s) => s.n));
    if (g.serverId !== null && scores.length > 1 && top > 0) {
      try {
        keep(g.serverId, "Group quiz", scores.map((s) => s.who), scores.filter((s) => s.n === top).map((s) => s.who), g.quiz.by);
        g.quiz.kept = true;
      } catch {
      }
    }
    phase(id, g, "done", 0, () => {
    });
  }
  route2("GET", "/channels/:id/quiz", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = games.get(id);
    return { body: { quiz: g ? see(g) : null } };
  });
  route2("POST", "/channels/:id/quiz", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { serverId, readers } = present(id, user);
    const old = games.get(id);
    if (old && old.quiz.phase !== "done") throw new HttpError(400, "A quiz is already going here.");
    const chosen = Array.isArray(body.kinds) ? body.kinds : [];
    const kinds = Object.keys(QUIZ_KINDS).filter((k) => chosen.includes(k));
    if (!kinds.length) throw new HttpError(400, "Pick at least one kind of question.");
    const rounds = Number(body.rounds);
    if (![5, 10, 15].includes(rounds)) throw new HttpError(400, "Pick 5, 10 or 15 questions.");
    const from = serverId === null ? "channel_id = ?" : "channel_id IN (SELECT id FROM channels WHERE server_id = ?)";
    const said = all(`SELECT content AS text, created_at AS at, author_id AS "by" FROM messages WHERE ${from} AND length(content) BETWEEN 12 AND 220 ORDER BY random() LIMIT 400`, serverId ?? id);
    const snapped = all(`SELECT id, created_at AS at, user_id AS "by" FROM files WHERE ${from} AND message_id IS NOT NULL AND type LIKE 'image/%' AND type <> 'image/gif' ORDER BY random() LIMIT 60`, serverId ?? id).map(({ id: file, ...p }) => ({ file: { id: file }, ...p }));
    const questions = makeQuiz(said, snapped, readers, kinds, rounds, Date.now());
    if (questions.length < 3) throw new HttpError(400, "There isn't enough in your chats for this yet. Talk and share photos for a while, or pick more kinds of question.");
    games.set(id, { serverId, questions, picks: /* @__PURE__ */ new Map(), endsAt: 0, quiz: { phase: "wait", by: user.id, round: 0, of: questions.length, left: 0, long: 0, scores: { [user.id]: 0 }, answered: [], question: null, reveal: null, kept: false } });
    tell3(id);
    return {};
  });
  route2("POST", "/channels/:id/quiz/play", ({ user, params, body }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = find(id);
    if (g.quiz.phase !== "done") g.quiz.scores[user.id] ??= 0;
    if (body.start === true && g.quiz.phase === "wait") ask(id, g);
    else tell3(id);
    return {};
  });
  route2("POST", "/channels/:id/quiz/answer", ({ user, params, body }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = find(id);
    const pick3 = Number(body.pick);
    if (g.quiz.phase !== "ask" || body.round !== g.quiz.round) throw new HttpError(400, "Time was up for that one.");
    const q = g.questions[g.quiz.round - 1];
    if (!Number.isInteger(pick3) || pick3 < 0 || pick3 >= q.options.length || g.picks.has(user.id) || !(user.id in g.quiz.scores)) return {};
    g.picks.set(user.id, pick3);
    g.quiz.answered = [...g.picks.keys()];
    if (pick3 === q.answer) g.quiz.scores[user.id] += worth(g.endsAt - Date.now(), ASK);
    const here2 = inVoice(id);
    if (Object.keys(g.quiz.scores).map(Number).filter((p) => here2.includes(p)).every((p) => g.picks.has(p))) reveal(id, g);
    else tell3(id);
    return {};
  });
  function stop(id) {
    clearTimeout(games.get(id)?.timer);
    if (games.delete(id)) tell3(id);
  }
  route2("DELETE", "/channels/:id/quiz", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    stop(id);
    return {};
  });
  return { emptied: stop };
}

// shared/chessRules.ts
var START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
var mFrom = (m) => m & 127;
var mTo = (m) => m >> 7 & 127;
var mPromo = (m) => m >> 14 & 7;
var mFlag = (m) => m >> 17;
var sqName = (s) => "abcdefgh"[s & 7] + (8 - (s >> 4));
var LET = " PNBRQK";
var DIRS = [[], [], [-33, -31, -18, -14, 14, 18, 31, 33], [-17, -15, 15, 17], [-16, -1, 1, 16], [-17, -16, -15, -1, 1, 15, 16, 17], [-17, -16, -15, -1, 1, 15, 16, 17]];
var CASTLE = new Uint8Array(128).fill(15);
CASTLE[0] = 7;
CASTLE[7] = 11;
CASTLE[4] = 3;
CASTLE[112] = 13;
CASTLE[119] = 14;
CASTLE[116] = 12;
var ZA = new Int32Array(2200);
var ZB = new Int32Array(2200);
{
  let s = 2654435769;
  const r = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return s | 0;
  };
  for (let i = 0; i < 2200; i++) {
    ZA[i] = r();
    ZB[i] = r();
  }
}
var Z_TURN = 2048;
var Z_CASTLE = 2049;
var Z_EP = 2065;
var Chess = class {
  b;
  king;
  stack;
  turn;
  cr;
  ep;
  half;
  full;
  ha;
  hb;
  constructor(fen = START) {
    this.b = new Uint8Array(128);
    this.king = [0, 0];
    this.stack = [];
    const [p, t, c, e, h, f] = fen.split(" ");
    let s = 0;
    for (const ch of p) {
      if (ch == "/") s += 8;
      else if (ch > "0" && ch < "9") s += +ch;
      else {
        const k = LET.indexOf(ch.toUpperCase()), col = ch == ch.toUpperCase() ? 0 : 8;
        this.b[s] = k | col;
        if (k == 6) this.king[col >> 3] = s;
        s++;
      }
    }
    this.turn = t == "b" ? 8 : 0;
    this.cr = 0;
    for (const ch of c || "-") this.cr |= { K: 1, Q: 2, k: 4, q: 8 }[ch] || 0;
    this.ep = e && e != "-" ? (8 - Number(e[1])) * 16 + "abcdefgh".indexOf(e[0]) : -1;
    this.half = +h || 0;
    this.full = +f || 1;
    let a = 0, z = 0;
    const x = (i) => {
      a ^= ZA[i];
      z ^= ZB[i];
    };
    for (let i = 0; i < 128; i++) if (!(i & 136) && this.b[i]) x(this.b[i] * 128 + i);
    if (this.turn) x(Z_TURN);
    x(Z_CASTLE + this.cr);
    if (this.ep >= 0) x(Z_EP + (this.ep & 7));
    this.ha = a;
    this.hb = z;
  }
  fen() {
    let o = "";
    for (let r = 0; r < 8; r++) {
      let n = 0;
      for (let f = 0; f < 8; f++) {
        const p = this.b[r * 16 + f];
        if (!p) {
          n++;
          continue;
        }
        if (n) {
          o += n;
          n = 0;
        }
        const l = LET[p & 7];
        o += p & 8 ? l.toLowerCase() : l;
      }
      if (n) o += n;
      if (r < 7) o += "/";
    }
    return `${o} ${this.turn ? "b" : "w"} ${["K", "Q", "k", "q"].filter((_, i) => this.cr >> i & 1).join("") || "-"} ${this.ep < 0 ? "-" : sqName(this.ep)} ${this.half} ${this.full}`;
  }
  attacked(s, by) {
    const b = this.b, d = by ? -16 : 16;
    if (!(s + d + 1 & 136) && b[s + d + 1] == (1 | by) || !(s + d - 1 & 136) && b[s + d - 1] == (1 | by)) return true;
    for (const o of DIRS[2]) if (!(s + o & 136) && b[s + o] == (2 | by)) return true;
    for (const o of DIRS[6]) {
      const diag = o & 1 && o != 1 && o != -1;
      let t = s + o, n = 0;
      while (!(t & 136)) {
        const p = b[t];
        if (p) {
          if ((p & 8) == by) {
            const k = p & 7;
            if (k == 5 || k == (diag ? 3 : 4) || k == 6 && !n) return true;
          }
          break;
        }
        t += o;
        n++;
      }
    }
    return false;
  }
  inCheck() {
    return this.attacked(this.king[this.turn >> 3], this.turn ^ 8);
  }
  gen(caps) {
    const b = this.b, us = this.turn, out = [], up = us ? 16 : -16, last = us ? 7 : 0, home = us ? 1 : 6;
    for (let s = 0; s < 120; s++) {
      if (s & 136) {
        s += 7;
        continue;
      }
      const p = b[s];
      if (!p || (p & 8) != us) continue;
      const k = p & 7;
      if (k == 1) {
        const add = (t2, f) => {
          if (t2 >> 4 == last) for (const q of [5, 2, 4, 3]) out.push(s | t2 << 7 | q << 14);
          else out.push(s | t2 << 7 | f << 17);
        };
        let t = s + up;
        if (!b[t] && (!caps || t >> 4 == last)) {
          add(t, 0);
          if (!caps && s >> 4 == home && !b[t + up]) add(t + up, 3);
        }
        for (const o of [up - 1, up + 1]) {
          t = s + o;
          if (t & 136) continue;
          if (b[t] ? (b[t] & 8) != us : false) add(t, 0);
          else if (t == this.ep) add(t, 1);
        }
      } else {
        const slide = k > 2 && k < 6;
        for (const o of DIRS[k]) {
          let t = s + o;
          while (!(t & 136)) {
            if (b[t]) {
              if ((b[t] & 8) != us) out.push(s | t << 7);
              break;
            }
            if (!caps) out.push(s | t << 7);
            if (!slide) break;
            t += o;
          }
        }
        if (k == 6 && !caps) {
          const c = us ? this.cr >> 2 : this.cr & 3, th = us ^ 8;
          if (c & 1 && !b[s + 1] && !b[s + 2] && !this.attacked(s, th) && !this.attacked(s + 1, th)) out.push(s | s + 2 << 7 | 2 << 17);
          if (c & 2 && !b[s - 1] && !b[s - 2] && !b[s - 3] && !this.attacked(s, th) && !this.attacked(s - 1, th)) out.push(s | s - 2 << 7 | 2 << 17);
        }
      }
    }
    return out;
  }
  // Plays a pseudo-legal move. Returns false, with nothing changed, if it leaves the king attacked.
  make(m) {
    const b = this.b, f = m & 127, t = m >> 7 & 127, q = m >> 14 & 7, g = m >> 17, p = b[f], us = this.turn;
    const cs = g == 1 ? t + (us ? -16 : 16) : t, cap = b[cs];
    this.stack.push({ m, cap, cr: this.cr, ep: this.ep, half: this.half, ha: this.ha, hb: this.hb });
    let a = this.ha, z = this.hb;
    const x = (i) => {
      a ^= ZA[i];
      z ^= ZB[i];
    };
    x(p * 128 + f);
    if (cap) {
      x(cap * 128 + cs);
      b[cs] = 0;
    }
    b[f] = 0;
    b[t] = q ? q | us : p;
    x(b[t] * 128 + t);
    if ((p & 7) == 6) this.king[us >> 3] = t;
    if (g == 2) {
      const r = t > f ? f + 3 : f - 4, n = t > f ? f + 1 : f - 1;
      b[n] = b[r];
      b[r] = 0;
      x(b[n] * 128 + r);
      x(b[n] * 128 + n);
    }
    x(Z_CASTLE + this.cr);
    this.cr &= CASTLE[f] & CASTLE[t];
    x(Z_CASTLE + this.cr);
    if (this.ep >= 0) x(Z_EP + (this.ep & 7));
    this.ep = -1;
    if (g == 3) {
      const e = 1 | us ^ 8;
      if (!(t + 1 & 136) && b[t + 1] == e || !(t - 1 & 136) && b[t - 1] == e) {
        this.ep = (f + t) / 2;
        x(Z_EP + (this.ep & 7));
      }
    }
    this.half = cap || (p & 7) == 1 ? 0 : this.half + 1;
    if (us) this.full++;
    x(Z_TURN);
    this.turn = us ^ 8;
    this.ha = a;
    this.hb = z;
    if (this.attacked(this.king[us >> 3], us ^ 8)) {
      this.undo();
      return false;
    }
    return true;
  }
  undo() {
    const u = this.stack.pop(), m = u.m, f = m & 127, t = m >> 7 & 127, g = m >> 17, b = this.b, us = this.turn ^= 8;
    b[f] = m >> 14 & 7 ? 1 | us : b[t];
    b[t] = 0;
    if (u.cap) b[g == 1 ? t + (us ? -16 : 16) : t] = u.cap;
    if ((b[f] & 7) == 6) this.king[us >> 3] = f;
    if (g == 2) {
      const r = t > f ? f + 3 : f - 4, n = t > f ? f + 1 : f - 1;
      b[r] = b[n];
      b[n] = 0;
    }
    this.cr = u.cr;
    this.ep = u.ep;
    this.half = u.half;
    this.ha = u.ha;
    this.hb = u.hb;
    if (us) this.full--;
    return m;
  }
  legal() {
    return this.gen().filter((m) => this.make(m) && (this.undo(), true));
  }
  // Same placement, turn, castling rights and real en passant chance.
  key() {
    const f = this.fen().split(" ");
    if (this.ep >= 0 && !this.legal().some((m) => mFlag(m) == 1)) f[3] = "-";
    return f.slice(0, 4).join(" ");
  }
  bare() {
    const min = [];
    for (let s = 0; s < 120; s++) {
      if (s & 136) continue;
      const k = this.b[s] & 7;
      if (!k || k == 6) continue;
      if (k != 2 && k != 3) return false;
      min.push([k, (s >> 4) + s & 1]);
    }
    return min.length < 2 || min.every((x) => x[0] == 3 && x[1] == min[0][1]);
  }
  san(m) {
    const f = mFrom(m), t = mTo(m), k = this.b[f] & 7, cap = this.b[t] || mFlag(m) == 1;
    let o;
    if (mFlag(m) == 2) o = t > f ? "O-O" : "O-O-O";
    else if (k == 1) o = (cap ? sqName(f)[0] + "x" : "") + sqName(t) + (mPromo(m) ? "=" + LET[mPromo(m)] : "");
    else {
      const same = this.legal().filter((n) => n != m && mTo(n) == t && (this.b[mFrom(n)] & 7) == k).map(mFrom);
      let d = "";
      if (same.length) {
        const n = sqName(f);
        d = !same.some((s) => (s & 7) == (f & 7)) ? n[0] : !same.some((s) => s >> 4 == f >> 4) ? n[1] : n;
      }
      o = LET[k] + d + (cap ? "x" : "") + sqName(t);
    }
    this.make(m);
    if (this.inCheck()) o += this.legal().length ? "+" : "#";
    this.undo();
    return o;
  }
};

// shared/chess.ts
var other = (side) => side === "white" ? "black" : "white";
function timeUp(moves, side) {
  const theirs = [...look(moves).pieces].filter((p, i) => !(i & 136) && p > 0 && (p & 8) === (side === "white" ? 8 : 0) && (p & 7) !== 6);
  const little = theirs.length === 0 || theirs.length === 1 && ((theirs[0] & 7) === 2 || (theirs[0] & 7) === 3);
  return { winner: little ? null : other(side), why: "time" };
}
function look(moves) {
  const c = new Chess();
  const seen = /* @__PURE__ */ new Map([[c.key(), 1]]);
  let times = 1;
  for (const m of moves) {
    c.make(m);
    const k = c.key();
    times = (seen.get(k) ?? 0) + 1;
    seen.set(k, times);
  }
  const legal = c.legal();
  const turn = c.turn ? "black" : "white";
  const check2 = c.inCheck();
  const ended = !legal.length ? check2 ? { winner: other(turn), why: "mate" } : { winner: null, why: "stalemate" } : c.bare() ? { winner: null, why: "bare" } : times > 2 ? { winner: null, why: "repeated" } : c.half > 99 ? { winner: null, why: "fifty" } : null;
  return { pieces: c.b, turn, legal, check: check2 ? c.king[c.turn >> 3] : -1, ended };
}

// server/chess.ts
function addChess({ route: route2, hub, one, run: run2, access }, inVoice, keep) {
  const going = /* @__PURE__ */ new Map();
  const halt = (id) => {
    clearTimeout(going.get(id)?.timer);
    going.delete(id);
  };
  const turn = (g) => g.moves.length % 2 ? "black" : "white";
  function load2(id) {
    const row = one('SELECT white, black, started_by AS "by", moves, ended, offer, kept FROM chess_games WHERE channel_id = ?', id);
    const kept = one("SELECT clock FROM chess_clocks WHERE channel_id = ?", id);
    const clock = kept ? JSON.parse(kept.clock) : null;
    const g = row ? { ...row, moves: JSON.parse(row.moves), ended: JSON.parse(row.ended), offer: row.offer, kept: row.kept === 1, clock } : null;
    if (g?.clock?.running) {
      const at = going.get(id);
      if (at) g.clock[turn(g)] = Math.max(0, g.clock[turn(g)] - (Date.now() - at.since));
      else Object.assign(g.clock, { running: false, paused: true });
    }
    return g;
  }
  function save(id, g) {
    run2(
      `INSERT INTO chess_games VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO UPDATE SET white = excluded.white, black = excluded.black, started_by = excluded.started_by, moves = excluded.moves, ended = excluded.ended, offer = excluded.offer, kept = excluded.kept`,
      id,
      g.white,
      g.black,
      g.by,
      JSON.stringify(g.moves),
      JSON.stringify(g.ended),
      g.offer,
      Number(g.kept)
    );
    halt(id);
    const c = g.clock;
    if (c) {
      c.running = !c.paused && !g.ended && g.moves.length > 0;
      run2("INSERT INTO chess_clocks VALUES (?, ?) ON CONFLICT DO UPDATE SET clock = excluded.clock", id, JSON.stringify(c));
      if (c.running) going.set(id, { since: Date.now(), timer: setTimeout(() => ranOut(id), c[turn(g)] + 20).unref() });
    } else run2("DELETE FROM chess_clocks WHERE channel_id = ?", id);
    tell3(id, g);
  }
  const tell3 = (id, chess) => hub.send(inVoice(id), { type: "chess", channelId: id, chess });
  function present(id, user) {
    const at = access(id, user.id);
    if (!inVoice(id).includes(user.id)) throw new HttpError(403, "Join the call first.");
    return at;
  }
  const find = (id) => {
    const g = load2(id);
    if (!g) throw notFound("game");
    return g;
  };
  const seat = (g, userId) => g.white === userId ? "white" : g.black === userId ? "black" : null;
  function mine(id, user) {
    const { serverId } = present(id, user);
    const g = find(id);
    const side = seat(g, user.id);
    if (!side) throw new HttpError(403, "You're watching this game.");
    if (g.white === null || g.black === null) throw new HttpError(400, "Nobody has sat down across from you yet.");
    if (g.ended) throw new HttpError(400, "That game is over.");
    return { g, side, serverId };
  }
  function end(g, serverId, ended) {
    g.ended = ended;
    g.offer = null;
    if (serverId === null || !ended.winner || g.moves.length < 2) return;
    try {
      keep(serverId, "Chess", [g.white, g.black], [g[ended.winner]], g[ended.winner]);
      g.kept = true;
    } catch {
    }
  }
  function ranOut(id) {
    const g = load2(id);
    if (!g?.clock?.running || g.ended) return halt(id);
    let serverId = null;
    try {
      ({ serverId } = access(id, g.white));
    } catch {
    }
    end(g, serverId, timeUp(g.moves, turn(g)));
    save(id, g);
  }
  function timed(body) {
    if (body.base === void 0 || body.base === null) return null;
    const [base, add] = [Number(body.base), Number(body.add ?? 0)];
    if (!Number.isInteger(base) || base < 10 || base > 10800) throw new HttpError(400, "Pick from 10 seconds to 180 minutes each.");
    if (!Number.isInteger(add) || add < 0 || add > 180) throw new HttpError(400, "Pick from 0 to 180 added seconds.");
    return fresh({ base, add });
  }
  const fresh = ({ base, add }) => ({ base, add, white: base * 1e3, black: base * 1e3, running: false, paused: false, ask: null });
  route2("GET", "/channels/:id/chess", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    return { body: { chess: load2(id) } };
  });
  route2("POST", "/channels/:id/chess", ({ user, params, body }) => {
    const id = Number(params[0]);
    present(id, user);
    const old = load2(id);
    if (old && !old.ended) throw new HttpError(400, "A game is already going here.");
    const side = body.side === "white" || body.side === "black" ? body.side : Math.random() < 0.5 ? "white" : "black";
    save(id, { white: null, black: null, [side]: user.id, by: user.id, moves: [], ended: null, offer: null, kept: false, clock: timed(body) });
    return {};
  });
  route2("POST", "/channels/:id/chess/sit", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = find(id);
    if (seat(g, user.id)) return {};
    const free = g.white === null ? "white" : g.black === null ? "black" : null;
    if (!free) throw new HttpError(400, "Someone else sat down first. You can watch.");
    save(id, { ...g, [free]: user.id });
    return {};
  });
  route2("POST", "/channels/:id/chess/move", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { g, side, serverId } = mine(id, user);
    const c = g.clock;
    if (c?.paused) throw new HttpError(400, "The clocks are paused.");
    if (c?.running && c[turn(g)] <= 0) {
      ranOut(id);
      return {};
    }
    const now2 = look(g.moves);
    if (now2.turn !== side || body.at !== g.moves.length) throw new HttpError(400, "It isn't your turn.");
    if (!now2.legal.includes(body.move)) throw new HttpError(400, "That piece can't go there.");
    if (c?.running) c[side] += c.add * 1e3;
    if (c) c.ask = null;
    g.moves.push(body.move);
    if (g.offer === other(side)) g.offer = null;
    const { ended } = look(g.moves);
    if (ended) end(g, serverId, ended);
    save(id, g);
    return {};
  });
  route2("POST", "/channels/:id/chess/resign", ({ user, params }) => {
    const id = Number(params[0]);
    const { g, side, serverId } = mine(id, user);
    end(g, serverId, { winner: other(side), why: "resigned" });
    save(id, g);
    return {};
  });
  route2("POST", "/channels/:id/chess/draw", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { g, side, serverId } = mine(id, user);
    if (body.no === true) {
      if (g.offer === other(side)) g.offer = null;
    } else if (g.offer === other(side)) end(g, serverId, { winner: null, why: "agreed" });
    else g.offer = side;
    save(id, g);
    return {};
  });
  route2("POST", "/channels/:id/chess/pause", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { g, side } = mine(id, user);
    const c = g.clock;
    if (!c) throw new HttpError(400, "This game isn't timed.");
    if (body.paused !== c.paused) return {};
    if (c.running && c[turn(g)] <= 0) {
      ranOut(id);
      return {};
    }
    if (body.no === true) c.ask = null;
    else if (c.ask === other(side)) {
      c.paused = !c.paused;
      c.ask = null;
    } else c.ask = side;
    save(id, g);
    return {};
  });
  route2("POST", "/channels/:id/chess/again", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = find(id);
    if (!seat(g, user.id)) throw new HttpError(403, "You're watching this game.");
    if (!g.ended) return {};
    save(id, { white: g.black, black: g.white, by: user.id, moves: [], ended: null, offer: null, kept: false, clock: g.clock ? fresh(g.clock) : null });
    return {};
  });
  route2("DELETE", "/channels/:id/chess", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = find(id);
    const there = inVoice(id);
    if (!g.ended && !seat(g, user.id) && [g.white, g.black].some((p) => p !== null && there.includes(p))) throw new HttpError(403, "Only the two playing can clear the board.");
    halt(id);
    run2("DELETE FROM chess_games WHERE channel_id = ?", id);
    tell3(id, null);
    return {};
  });
  return {
    /** Someone came or went. Nobody loses on time because their call dropped. */
    people(id, here2) {
      if (!going.has(id)) return;
      const g = load2(id);
      if (!g?.clock?.running || here2.includes(g.white) && here2.includes(g.black)) return;
      if (g.clock[turn(g)] <= 0) return ranOut(id);
      Object.assign(g.clock, { paused: true, ask: null });
      save(id, g);
    },
    close() {
      for (const id of [...going.keys()]) halt(id);
    }
  };
}

// shared/breach.ts
var TICKS = 20;
var WIDE = 14;
var TALL = 9;
var HEARTS = 20;
var WAVES = 20;
var MAPS = {
  meadow: { name: "Windmill Meadow", path: [[-1, 1], [4, 1], [4, 5], [1, 5], [1, 7], [8, 7], [8, 2], [11, 2], [11, 6], [14, 6]], blocked: [[6, 3], [13, 0], [0, 3]] },
  spiral: { name: "Snail Hill", path: [[-1, 0], [12, 0], [12, 7], [2, 7], [2, 2], [10, 2], [10, 5], [5, 5]], blocked: [[7, 3], [0, 4], [13, 3]] },
  creek: { name: "Crystal Creek", path: [[2, -1], [2, 6], [5, 6], [5, 2], [8, 2], [8, 6], [11, 6], [11, 1], [14, 1]], blocked: [[0, 1], [3, 8], [9, 0], [13, 7]] }
};
var TOWERS = {
  pip: { name: "Acorn Popper", does: "Quick acorns at the one in front", cost: [50, 55, 120], range: [2.6, 2.9, 3.3], hit: [10, 20, 42], every: 12 },
  kettle: { name: "Boom Kettle", does: "Lobs a blast. Can't reach flyers", cost: [90, 95, 190], range: [3, 3.3, 3.7], hit: [26, 55, 118], every: 36 },
  frost: { name: "Frostbloom", does: "Chills and slows everything near", cost: [70, 75, 150], range: [1.9, 2.2, 2.6], hit: [3, 7, 15], every: 20 },
  owl: { name: "Thunder Owl", does: "Lightning that jumps and ignores armor", cost: [110, 115, 230], range: [2.5, 2.8, 3.1], hit: [19, 40, 86], every: 26 },
  lens: { name: "Sunlens", does: "A beam that grows on the strongest", cost: [140, 150, 300], range: [3.2, 3.5, 4], hit: [0.9, 1.9, 4], every: 1 },
  mill: { name: "Clover Mill", does: "Coins every wave. Doesn't fight", cost: [100, 110, 180], range: [0, 0, 0], hit: [20, 46, 92], every: 0 }
};
var TOWER_NAMES = Object.keys(TOWERS);
var FOES = {
  moss: { name: "Mossling", about: "Round, leafy and a bit lost", hp: 34, speed: 1.1, coins: 4 },
  skitter: { name: "Skitterwind", about: "A wind-up mouse in a hurry", hp: 21, speed: 2, coins: 3 },
  stone: { name: "Grumblestone", about: "Armored, so small hits hardly count", hp: 95, speed: 0.75, coins: 9, armor: 6 },
  puff: { name: "Puffwing", about: "Flies over blasts", hp: 34, speed: 1.3, coins: 5, flies: true },
  jelly: { name: "Wobblewisp", about: "Splits in two", hp: 60, speed: 1, coins: 5, splits: true },
  drop: { name: "Wobbledrop", about: "Half a Wobblewisp", hp: 20, speed: 1.5, coins: 1 },
  bell: { name: "Bellkeeper", about: "Heals its friends", hp: 75, speed: 0.95, coins: 9, heals: true },
  shell: { name: "Brassback", about: "Its shell shrugs off six hits", hp: 60, speed: 0.9, coins: 8, shield: 6 },
  gloam: { name: "Old Gloam", about: "A crystal giant. Five hearts if it gets through", hp: 900, speed: 0.55, coins: 60, armor: 4, hearts: 5 }
};
var PACKS = {
  skitters: { name: "Skitterwinds", foe: "skitter", count: 5, cost: 40, income: 4, from: 2 },
  puffs: { name: "Puffwings", foe: "puff", count: 4, cost: 65, income: 6, from: 4 },
  stones: { name: "Grumblestones", foe: "stone", count: 3, cost: 95, income: 9, from: 6 },
  shells: { name: "Brassbacks", foe: "shell", count: 4, cost: 140, income: 13, from: 8 },
  gloam: { name: "Old Gloam", foe: "gloam", count: 1, cost: 320, income: 26, from: 11 }
};
var PACK_NAMES = Object.keys(PACKS);
var routes = /* @__PURE__ */ new Map();
var key = (x, y) => y * 100 + x;
function route(map) {
  let r = routes.get(map);
  if (r) return r;
  r = { length: 0, tiles: /* @__PURE__ */ new Set(), legs: [] };
  const { path, blocked } = MAPS[map];
  for (let i = 1; i < path.length; i++) {
    const [[x, y], [tx, ty]] = [path[i - 1], path[i]];
    const long = Math.max(tx - x, x - tx, ty - y, y - ty);
    const [dx, dy] = [(tx - x) / long, (ty - y) / long];
    r.legs.push({ from: r.length, x, y, dx, dy, long });
    for (let n = 0; n <= long; n++) r.tiles.add(key(x + dx * n, y + dy * n));
    r.length += long;
  }
  for (const [x, y] of blocked) r.tiles.add(key(x, y));
  routes.set(map, r);
  return r;
}
function spot(map, at) {
  const { legs } = route(map);
  let leg = legs[0];
  for (const l of legs) if (l.from <= at) leg = l;
  const n = Math.min(at - leg.from, leg.long);
  return [leg.x + leg.dx * n, leg.y + leg.dy * n, leg.dx, leg.dy];
}
var canBuild = (m, lane, x, y) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && x < WIDE && y < TALL && !route(m.map).tiles.has(key(x, y)) && !lane.towers.some((t) => t.x === x && t.y === y);
var FIRST = 20 * TICKS;
var BETWEEN = 24 * TICKS;
var START_COINS = 150;
var heartsFor = (mode, people) => mode === "team" ? HEARTS + 10 * (people - 1) : HEARTS;
function begin(mode, map, people) {
  return { mode, map, tick: 0, wave: 0, next: FIRST, ids: 1, over: null, lanes: people.map((who) => ({ who, hearts: heartsFor(mode, people.length), coins: START_COINS, income: 40, towers: [], foes: [], coming: [], shells: [], kills: 0, sent: 0, out: null })) };
}
var might = (wave) => 1 + wave * 0.1 + wave * wave * 0.026;
function waveOf(n) {
  const w = [];
  if (n % 10 === 0) w.push(["gloam", Math.floor(n / 10), 60]);
  const turn = n % 5;
  if (turn === 1 || n < 2) w.push(["moss", 7 + n, 16]);
  if (turn === 2) w.push(["moss", 5 + Math.floor(n / 2), 18], ["skitter", 5 + n, 9]);
  if (turn === 3) w.push(["stone", 2 + Math.floor(n / 2), 30], ["moss", 4 + Math.floor(n / 2), 16]);
  if (turn === 4) w.push(["puff", 5 + Math.floor(n * 0.7), 15]);
  if (turn === 0) w.push(["jelly", 4 + Math.floor(n / 2), 22], ["skitter", n, 8]);
  if (n > 6 && n % 3 === 0) w.push(["bell", 1 + Math.floor(n / 6), 50]);
  if (n > 7 && n % 2 === 0) w.push(["shell", 2 + Math.floor(n / 4), 24]);
  return w;
}
function rival(m, who) {
  if (m.mode !== "versus") return void 0;
  const at = m.lanes.findIndex((l) => l.who === who);
  for (let i = 1; i < m.lanes.length; i++) {
    const l = m.lanes[(at + i) % m.lanes.length];
    if (l.out === null) return l;
  }
  return void 0;
}
var back = (t) => Math.floor(t.spent * 0.7);
function act(m, who, deed) {
  const lane = m.lanes.find((l) => l.who === who);
  if (!lane) return "You're watching this one.";
  if (m.over || lane.out !== null) return "Your island has fallen.";
  if (deed.do === "build") {
    if (!Object.hasOwn(TOWERS, deed.kind)) return "There's no such tower.";
    if (!canBuild(m, lane, deed.x, deed.y)) return "You can't build there.";
    const cost2 = TOWERS[deed.kind].cost[0];
    if (lane.coins < cost2) return "Not enough coins yet.";
    lane.coins -= cost2;
    lane.towers.push({ x: deed.x, y: deed.y, kind: deed.kind, level: 0, ready: m.tick, spent: cost2, on: 0, heat: 0 });
    return null;
  }
  if (deed.do === "send") {
    const pack = Object.hasOwn(PACKS, deed.pack) ? PACKS[deed.pack] : void 0;
    const to = rival(m, who);
    if (!pack || !to) return "There's nobody to send that to.";
    if (m.wave < pack.from) return `Those come from wave ${pack.from}.`;
    if (lane.coins < pack.cost) return "Not enough coins yet.";
    lane.coins -= pack.cost;
    lane.income += pack.income;
    lane.sent += pack.count;
    let tick = m.tick + 10;
    for (const c of to.coming) if (c.sent) tick = Math.max(tick, c.tick + 8);
    for (let i = 0; i < pack.count; i++) to.coming.push({ tick: tick + i * 8, kind: pack.foe, might: might(m.wave), sent: true });
    return null;
  }
  const t = lane.towers.find((v) => v.x === deed.x && v.y === deed.y);
  if (!t) return "There's no tower there.";
  if (deed.do === "sell") {
    lane.coins += back(t);
    lane.towers.splice(lane.towers.indexOf(t), 1);
    return null;
  }
  if (deed.do !== "grow") return "That isn't something you can do.";
  if (t.level > 1) return "That's as big as it gets.";
  const cost = TOWERS[t.kind].cost[t.level + 1];
  if (lane.coins < cost) return "Not enough coins yet.";
  lane.coins -= cost;
  t.spent += cost;
  t.level++;
  return null;
}
function step(m, show = () => {
}) {
  if (m.over) return;
  m.tick++;
  const waiting3 = m.lanes.some((l) => l.out === null && (l.foes.length || l.coming.length));
  if (m.wave > 0 && !waiting3) m.next = Math.min(m.next, m.tick + 4 * TICKS);
  const last = m.mode === "team" && m.wave >= WAVES;
  if (m.tick >= m.next && !last) {
    m.wave++;
    m.next = m.tick + BETWEEN;
    for (const lane of m.lanes) {
      if (lane.out !== null) continue;
      if (m.wave > 1) lane.coins += lane.income + lane.towers.reduce((n, t) => n + (t.kind === "mill" ? TOWERS.mill.hit[t.level] : 0), 0);
      let tick = m.tick;
      for (const [kind, count, gap] of waveOf(m.wave)) for (let i = 0; i < count; i++) {
        lane.coming.push({ tick, kind, might: might(m.wave), sent: false });
        tick += gap;
      }
    }
    show({ lane: -1, type: "wave" });
  }
  m.lanes.forEach((lane, i) => {
    if (lane.out === null) run(m, lane, i, show);
  });
  const left = m.lanes.filter((l) => l.out === null);
  if (m.mode === "team") {
    const hearts = m.lanes.reduce((n, l) => Math.min(n, l.hearts), 9999);
    if (hearts <= 0) m.over = { winners: [] };
    else if (last && !waiting3) m.over = { winners: m.lanes.map((l) => l.who) };
  } else if (m.lanes.length === 1 ? !left.length : left.length < 2) {
    const end = m.tick;
    m.over = { winners: m.lanes.length === 1 ? [] : left.length ? [left[0].who] : m.lanes.filter((l) => l.out === end).map((l) => l.who) };
  }
  if (m.over) show({ lane: -1, type: "over" });
}
function run(m, lane, i, show) {
  const { length } = route(m.map);
  const add = (kind, strength, at, sent) => {
    const k = FOES[kind];
    const hp = k.hp * strength;
    lane.foes.push({ id: m.ids++, kind, hp, max: hp, at, shield: k.shield ?? 0, cold: 0, sent });
  };
  if (lane.coming.length) {
    const later = [];
    for (const c of lane.coming) if (c.tick <= m.tick) add(c.kind, c.might, 0, c.sent);
    else later.push(c);
    lane.coming = later;
  }
  const where = /* @__PURE__ */ new Map();
  for (const f of lane.foes) {
    const k = FOES[f.kind];
    f.at += k.speed / TICKS * (f.cold > m.tick ? 0.55 : 1);
    where.set(f.id, spot(m.map, f.at));
    if (k.heals && m.tick % TICKS === 0) {
      for (const o of lane.foes) if (o !== f && Math.max(o.at - f.at, f.at - o.at) < 2) o.hp = Math.min(o.max, o.hp + o.max * 0.06);
    }
  }
  const through = lane.foes.filter((f) => f.at >= length);
  if (through.length) {
    for (const f of through) {
      const lost2 = FOES[f.kind].hearts ?? 1;
      for (const l of m.mode === "team" ? m.lanes : [lane]) l.hearts = Math.max(0, l.hearts - lost2);
      const [x, y] = where.get(f.id);
      show({ lane: i, type: "breach", to: [x, y], kind: f.kind });
    }
    lane.foes = lane.foes.filter((f) => f.at < length);
  }
  const near = (x, y, range, grounded = false) => lane.foes.filter((f) => {
    if (f.hp <= 0 || grounded && FOES[f.kind].flies) return false;
    const [fx, fy] = where.get(f.id);
    return (fx - x) * (fx - x) + (fy - y) * (fy - y) <= range * range;
  });
  const hurt = (f, hit, pierces = false) => {
    if (f.shield > 0 && hit >= 1) {
      f.shield--;
      return;
    }
    const armor = pierces ? 0 : FOES[f.kind].armor ?? 0;
    f.hp -= Math.max(hit - armor, hit * 0.3);
  };
  for (const s of lane.shells) if (s.tick <= m.tick) {
    for (const f of near(s.x, s.y, 1.15, true)) hurt(f, s.hit);
    show({ lane: i, type: "boom", to: [s.x, s.y] });
  }
  lane.shells = lane.shells.filter((s) => s.tick > m.tick);
  for (const t of lane.towers) {
    if (t.ready > m.tick || t.kind === "mill") continue;
    const k = TOWERS[t.kind];
    const [range, hit] = [k.range[t.level], k.hit[t.level]];
    const close = near(t.x, t.y, range, t.kind === "kettle");
    if (!close.length) {
      t.on = 0;
      t.heat = 0;
      continue;
    }
    const front = close.reduce((a, b) => b.at > a.at ? b : a);
    const at = (f) => {
      const [x, y] = where.get(f.id);
      return [x, y];
    };
    t.ready = m.tick + k.every;
    if (t.kind === "pip") {
      hurt(front, hit);
      show({ lane: i, type: "shot", x: t.x, y: t.y, kind: "pip", foe: front.id, to: at(front) });
    }
    if (t.kind === "kettle") {
      const [x, y] = spot(m.map, Math.min(length, front.at + FOES[front.kind].speed / TICKS * (front.cold > m.tick ? 0.55 : 1) * 14));
      lane.shells.push({ tick: m.tick + 14, x, y, hit });
      show({ lane: i, type: "shot", x: t.x, y: t.y, kind: "kettle", foe: 0, to: [x, y] });
    }
    if (t.kind === "frost") {
      for (const f of close) {
        hurt(f, hit, true);
        f.cold = m.tick + 34;
      }
      show({ lane: i, type: "shot", x: t.x, y: t.y, kind: "frost", foe: 0, to: [t.x, t.y] });
    }
    if (t.kind === "owl") {
      const hitOnes = [front];
      while (hitOnes.length < 3 + t.level) {
        const [x, y] = at(hitOnes[hitOnes.length - 1]);
        const next2 = near(x, y, 1.7).filter((f) => !hitOnes.includes(f));
        if (!next2.length) break;
        hitOnes.push(next2.reduce((a, b) => b.at > a.at ? b : a));
      }
      let now2 = hit;
      for (const f of hitOnes) {
        hurt(f, now2, true);
        now2 *= 0.75;
      }
      show({ lane: i, type: "chain", x: t.x, y: t.y, points: hitOnes.map(at) });
    }
    if (t.kind === "lens") {
      const held = close.find((f) => f.id === t.on);
      const on2 = held ?? close.reduce((a, b) => b.hp > a.hp ? b : a);
      t.heat = held ? Math.min(60, t.heat + 1) : 0;
      t.on = on2.id;
      if (on2.shield > 0) {
        if (m.tick % 8 === 0) on2.shield--;
      } else on2.hp -= hit * (1 + t.heat / 15);
    }
  }
  const gone = lane.foes.filter((f) => f.hp <= 0);
  if (gone.length) {
    lane.foes = lane.foes.filter((f) => f.hp > 0);
    for (const f of gone) {
      const k = FOES[f.kind];
      lane.kills++;
      lane.coins += k.coins;
      const [x, y] = where.get(f.id);
      show({ lane: i, type: "pop", to: [x, y], kind: f.kind, coins: k.coins });
      if (k.splits) for (const d of [0, 0.35]) add("drop", f.max / k.hp, Math.max(0, f.at - d), f.sent);
    }
  }
  if (lane.hearts <= 0 && m.mode === "versus") {
    lane.out = m.tick;
    lane.foes = [];
    lane.coming = [];
    lane.shells = [];
  }
}
function sum(m) {
  let n = m.tick * 31 + m.wave;
  const mix = (v) => {
    n = (n * 33 + Math.floor(v * 1e3)) % 2147483647;
  };
  for (const l of m.lanes) {
    mix(l.coins);
    mix(l.hearts);
    mix(l.income);
    mix(l.towers.length);
    mix(l.foes.length);
    for (const f of l.foes) {
      mix(f.hp);
      mix(f.at);
    }
  }
  return n;
}

// server/breach.ts
var BEAT = 100;
var SPEED = Number(process.env.FRIENDMEET_BREACH_SPEED) || 1;
function addBreach({ route: route2, hub, access }, inVoice, keep) {
  const games = /* @__PURE__ */ new Map();
  const tell3 = (id) => hub.send(inVoice(id), { type: "breach", channelId: id, breach: games.get(id)?.lobby ?? null });
  const present = (id, user) => {
    const at = access(id, user.id);
    if (!inVoice(id).includes(user.id)) throw new HttpError(403, "Join the call first.");
    return at;
  };
  const find = (id) => {
    const g = games.get(id);
    if (!g) throw notFound("game");
    return g;
  };
  function beat(id, g) {
    const m = g.match;
    const due = Math.floor((Date.now() - g.started) * TICKS / 1e3 * SPEED) - m.tick;
    if (due > 40 * SPEED) g.started += (due - 2) * 1e3 / TICKS / SPEED;
    const steps = Math.min(due, 40 * SPEED);
    if (steps < 1) return;
    const from = m.tick;
    for (let i = 0; i < steps && !m.over; i++) step(m);
    const did = g.did;
    g.did = [];
    hub.send(inVoice(id), { type: "breach.beat", channelId: id, from, steps: m.tick - from, did, ...g.beats++ % 50 === 0 && { sum: sum(m) } });
    if (m.over) finish(id, g);
  }
  function finish(id, g) {
    clearInterval(g.timer);
    const { winners } = g.match.over;
    Object.assign(g.lobby, { phase: "done", winners, wave: g.match.wave });
    if (g.serverId !== null && g.lobby.players.length > 1 && winners.length) {
      try {
        keep(g.serverId, "BREACH", g.lobby.players, winners, g.lobby.by);
        g.lobby.kept = true;
      } catch {
      }
    }
    tell3(id);
  }
  route2("GET", "/channels/:id/breach", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = games.get(id);
    return { body: { breach: g?.lobby ?? null, match: g?.match ?? null, seq: g?.seq ?? 0 } };
  });
  route2("POST", "/channels/:id/breach", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { serverId } = present(id, user);
    const old = games.get(id);
    if (old && old.lobby.phase !== "done") throw new HttpError(400, "A game is already going here.");
    if (body.mode !== "versus" && body.mode !== "team") throw new HttpError(400, "Pick how you want to play.");
    if (typeof body.map !== "string" || !Object.hasOwn(MAPS, body.map)) throw new HttpError(400, "Pick an island.");
    games.set(id, { serverId, match: null, seq: 0, did: [], started: 0, beats: 0, lobby: { phase: "wait", by: user.id, mode: body.mode, map: body.map, players: [user.id], winners: [], wave: 0, kept: false } });
    tell3(id);
    return {};
  });
  route2("POST", "/channels/:id/breach/join", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const { lobby } = find(id);
    if (lobby.phase !== "wait") throw new HttpError(400, "It already started. You can watch, and play the next one.");
    if (!lobby.players.includes(user.id)) lobby.players.push(user.id);
    tell3(id);
    return {};
  });
  route2("POST", "/channels/:id/breach/start", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = find(id);
    if (!g.lobby.players.includes(user.id)) throw new HttpError(403, "Join in first.");
    if (g.lobby.phase !== "wait") return {};
    const here2 = inVoice(id);
    g.lobby.players = g.lobby.players.filter((p) => here2.includes(p));
    g.lobby.phase = "play";
    g.match = begin(g.lobby.mode, g.lobby.map, g.lobby.players);
    g.started = Date.now();
    g.timer = setInterval(() => beat(id, g), BEAT);
    g.timer.unref();
    tell3(id);
    return {};
  });
  route2("POST", "/channels/:id/breach/do", ({ user, params, body }) => {
    const id = Number(params[0]);
    present(id, user);
    const g = find(id);
    if (!g.match) throw new HttpError(400, "It hasn't started yet.");
    const deed = { do: body.do, ...typeof body.kind === "string" && { kind: body.kind }, ...typeof body.pack === "string" && { pack: body.pack }, ...Number.isInteger(body.x) && { x: body.x }, ...Number.isInteger(body.y) && { y: body.y } };
    const why = act(g.match, user.id, deed);
    if (why) throw new HttpError(400, why);
    g.did.push([++g.seq, user.id, deed]);
    return {};
  });
  function stop(id) {
    clearInterval(games.get(id)?.timer);
    if (games.delete(id)) tell3(id);
  }
  route2("DELETE", "/channels/:id/breach", ({ user, params }) => {
    const id = Number(params[0]);
    present(id, user);
    const { lobby } = find(id);
    const here2 = inVoice(id);
    if (lobby.phase === "play" && !lobby.players.includes(user.id) && lobby.players.some((p) => here2.includes(p))) throw new HttpError(403, "Only someone playing can end it.");
    stop(id);
    return {};
  });
  return { emptied: stop, close() {
    for (const g of games.values()) clearInterval(g.timer);
  } };
}

// shared/pile.ts
var HUES = { coral: { name: "Coral", shape: "triangle" }, honey: { name: "Honey", shape: "sun" }, fern: { name: "Fern", shape: "leaf" }, tide: { name: "Tide", shape: "drop" } };
var HAND = 7;
var SIGNS = { gift: "Gift", hop: "Hop", turn: "Turn around", two: "Take two", any: "Any color", four: "Any color, take four" };
var CARDS = (() => {
  const all = [];
  for (const hue of Object.keys(HUES)) {
    all.push({ hue, sign: "gift" });
    for (let i = 0; i < 2; i++) for (const sign2 of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "hop", "turn", "two"]) all.push({ hue, sign: sign2 });
  }
  for (let i = 0; i < 4; i++) all.push({ hue: null, sign: "any" }, { hue: null, sign: "four" });
  return all.map((c, id) => ({ ...c, id }));
})();
var cardName = (id) => {
  const c = CARDS[id];
  const sign2 = SIGNS[c.sign] ?? c.sign;
  return c.hue ? `${HUES[c.hue].name} ${SIGNS[c.sign] ? sign2.toLowerCase() : sign2}` : sign2;
};
var points = (id) => {
  const c = CARDS[id];
  return c.hue === null ? 50 : SIGNS[c.sign] ? 20 : Number(c.sign);
};
var shuffle2 = (l, rand) => {
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
};
var tell = (g, who, text2, card) => {
  g.news.push({ n: ++g.n, who, text: text2.replace("<who>", `<${who}>`), ...card !== void 0 && { card } });
  if (g.news.length > 30) g.news.shift();
};
function begin2(ids, { goal, stack }, rand) {
  const g = { hands: shuffle2([...ids], rand).map((id) => ({ id, cards: [], called: false, score: 0, out: false })), turn: 0, way: 1, draw: [], pile: [], hue: "coral", owed: 0, drew: null, quiet: null, stack, goal, round: 0, rest: null, news: [], n: 0, winners: null };
  deal(g, rand);
  return g;
}
function deal(g, rand) {
  g.draw = shuffle2(CARDS.map((c) => c.id), rand);
  for (const h of g.hands) {
    h.cards = h.out ? [] : g.draw.splice(-HAND);
    h.called = false;
  }
  const first = g.draw.findLastIndex((id) => CARDS[id].hue !== null && !SIGNS[CARDS[id].sign]);
  g.pile = g.draw.splice(first, 1);
  Object.assign(g, { hue: CARDS[g.pile[0]].hue, owed: 0, drew: null, quiet: null, rest: null, way: 1, round: g.round + 1 });
  g.turn = (g.round - 1) % g.hands.length;
  while (g.hands[g.turn].out) g.turn = (g.turn + 1) % g.hands.length;
  tell(g, now(g).id, "<who> starts");
}
var now = (g) => g.hands[g.turn];
var handOf = (g, id) => g.hands.find((h) => h.id === id);
function fits(g, id) {
  const c = CARDS[id];
  const t = CARDS[g.pile[g.pile.length - 1]];
  if (g.drew !== null && g.drew !== id) return false;
  if (g.owed) return g.stack && c.sign === t.sign;
  return c.hue === null || c.hue === g.hue || c.sign === t.sign;
}
var waiting = (g) => g.winners ? [] : g.rest ? [g.rest.who] : [now(g).id];
function take(g, h, count, rand) {
  for (let i = 0; i < count; i++) {
    if (!g.draw.length) {
      g.draw = shuffle2(g.pile.splice(0, g.pile.length - 1), rand);
      if (!g.draw.length) return;
    }
    h.cards.push(g.draw.pop());
  }
  h.called = false;
}
function after(g, at) {
  do
    at = (at + g.way + g.hands.length) % g.hands.length;
  while (g.hands[at].out);
  return at;
}
function pass(g, steps = 1) {
  g.drew = null;
  for (let i = 0; i < steps; i++) g.turn = after(g, g.turn);
}
function act2(g, who, d, rand) {
  const h = handOf(g, who);
  if (!h) return "You're watching this game.";
  if (g.winners) return "That game is over.";
  if (h.out) return "You're out of this one.";
  if (d.do === "quit") {
    leave(g, h, rand);
    return null;
  }
  if (g.rest) {
    if (d.do !== "next") return "The next round has to start first.";
    deal(g, rand);
    return null;
  }
  if (d.do === "catch") {
    if (g.quiet === null || g.quiet !== d.who) return "Too late, or they said it after all.";
    if (d.who === who) return "You can't catch yourself.";
    g.quiet = null;
    take(g, handOf(g, d.who), 2, rand);
    tell(g, who, `<who> caught <${d.who}> with one card. Two more for them`);
    return null;
  }
  if (d.do === "call") {
    if (g.quiet === who) {
      g.quiet = null;
      h.called = true;
      tell(g, who, "<who> has one card left!");
      return null;
    }
    if (h.cards.length !== 2 || now(g) !== h) return "Say it when you play your second to last card.";
    h.called = true;
    return null;
  }
  if (now(g) !== h) return "It isn't your turn.";
  if (d.do === "draw") {
    if (g.drew !== null) return "You've already taken a card.";
    g.quiet = null;
    if (g.owed) {
      const n = g.owed;
      g.owed = 0;
      take(g, h, n, rand);
      tell(g, who, `<who> took ${n} cards`);
      pass(g);
      return null;
    }
    const before = h.cards.length;
    take(g, h, 1, rand);
    tell(g, who, h.cards.length > before ? "<who> took a card" : "<who> had no card to take");
    const got = h.cards[h.cards.length - 1];
    if (h.cards.length > before && fits(g, got)) g.drew = got;
    else pass(g);
    return null;
  }
  if (d.do === "keep") {
    if (g.drew === null) return "Take a card first.";
    tell(g, who, "<who> kept it");
    pass(g);
    return null;
  }
  if (d.do !== "play") return "You can't do that now.";
  const at = h.cards.indexOf(d.card);
  if (at < 0) return "You don't have that card.";
  if (!fits(g, d.card)) return g.owed ? `Take the ${g.owed} cards${g.stack ? ", or add the same kind of card" : ""}.` : "That card doesn't match.";
  const c = CARDS[d.card];
  if (c.hue === null && !Object.hasOwn(HUES, d.hue ?? "")) return "Pick a color.";
  const called = h.called || d.call === true;
  g.quiet = null;
  h.cards.splice(at, 1);
  g.pile.push(d.card);
  g.hue = c.hue ?? d.hue;
  tell(g, who, `<who> played ${cardName(d.card)}${c.hue ? "" : `, and picked ${HUES[g.hue].name}`}`, d.card);
  if (!h.cards.length) {
    win(g, h);
    return null;
  }
  h.called = false;
  if (c.sign === "gift" && h.cards.length > 1) {
    const to = g.hands[after(g, g.turn)];
    to.cards.push(...h.cards.splice(Math.floor(rand() * h.cards.length), 1));
    to.called = false;
    tell(g, who, `<who> gave <${to.id}> a card`);
  }
  if (h.cards.length === 1) {
    if (called) {
      h.called = true;
      tell(g, who, "<who> has one card left!");
    } else g.quiet = who;
  }
  const two2 = g.hands.filter((o) => !o.out).length === 2;
  if (c.sign === "turn") g.way = g.way === 1 ? -1 : 1;
  if (c.sign === "two") g.owed += 2;
  if (c.sign === "four") g.owed += 4;
  pass(g, c.sign === "hop" || c.sign === "turn" && two2 ? 2 : 1);
  return null;
}
function win(g, h) {
  const n = g.hands.reduce((sum2, o) => sum2 + o.cards.reduce((s, id) => s + points(id), 0), 0);
  h.score += n;
  Object.assign(g, { owed: 0, quiet: null, drew: null });
  if (h.score >= g.goal) {
    g.winners = [h.id];
    tell(g, h.id, g.goal ? `<who> wins with ${h.score} points` : "<who> is out of cards and wins");
    return;
  }
  g.rest = { who: h.id, points: n };
  tell(g, h.id, `<who> won the round and ${n} points`);
}
function leave(g, h, rand) {
  const was = now(g) === h;
  g.pile.unshift(...h.cards);
  Object.assign(h, { cards: [], called: false, out: true });
  tell(g, h.id, "<who> left the game");
  if (g.quiet === h.id) g.quiet = null;
  const left = g.hands.filter((o) => !o.out);
  if (left.length === 1) {
    g.winners = [left[0].id];
    g.rest = null;
    tell(g, left[0].id, "<who> is the last one here");
    return;
  }
  if (g.rest?.who === h.id) {
    deal(g, rand);
    return;
  }
  if (was && !g.rest) pass(g);
}
var view = (g, who) => ({ ...g, draw: Array(g.draw.length).fill(-1), pile: g.pile.slice(-8), drew: g.drew !== null && now(g).id !== who ? -1 : g.drew, hands: g.hands.map((h) => h.id === who || g.rest || g.winners ? h : { ...h, cards: h.cards.map(() => -1) }) });
function auto(g, who, rand, standIn = false) {
  if (g.rest) return { do: "next" };
  const h = handOf(g, who);
  if (g.quiet !== null && g.quiet !== who && (standIn || rand() < 0.5)) return { do: "catch", who: g.quiet };
  const can = h.cards.filter((id) => fits(g, id));
  if (!can.length) return { do: g.drew !== null ? "keep" : "draw" };
  const rest2 = Object.keys(HUES).map((hue) => [hue, h.cards.filter((id) => CARDS[id].hue === hue).length]).sort((a, b) => b[1] - a[1]);
  const danger = g.hands[after(g, g.hands.indexOf(h))].cards.length <= 2;
  const like = (id) => {
    const c = CARDS[id];
    const many = rest2.find(([hue]) => hue === c.hue)?.[1] ?? 0;
    return (c.hue === null ? danger ? 30 : -20 : many) + (SIGNS[c.sign] && c.hue ? danger ? 25 : 3 : 0) + points(id) / 20 + rand();
  };
  const card = [...can].sort((a, b) => like(b) - like(a))[0];
  return { do: "play", card, hue: rest2[0][0], call: h.cards.length === 2 && (standIn || rand() < 0.75) };
}

// shared/town.ts
var SIZE = 32;
var START2 = 1200;
var GATE = 200;
var WAY_OUT = 50;
var FOG = 8;
var MAX_LEVEL = 4;
var DISTRICTS = {
  kite: { name: "Kite Steps", build: 50 },
  tea: { name: "Teahouse Hill", build: 50 },
  rope: { name: "Ropemakers", build: 100 },
  moon: { name: "Moonbridge", build: 100 },
  glass: { name: "Glassblowers", build: 150 },
  crown: { name: "High Lanterns", build: 200 }
};
var plot = (name, of, price) => ({ name, kind: "plot", of, price });
var ferry = (name) => ({ name, kind: "ferry", price: 180 });
var works = (name) => ({ name, kind: "works", price: 140 });
var bottle = { name: "Message in a Bottle", kind: "bottle" };
var SPOTS = [
  { name: "Harbor Gate", kind: "gate" },
  plot("Paper Kite Alley", "kite", 60),
  bottle,
  plot("Gull Stairs", "kite", 60),
  ferry("Otter Ferry"),
  plot("Ribbon Yard", "kite", 80),
  plot("Mint Terrace", "tea", 100),
  { name: "Harbor Toll", kind: "toll", cost: 100 },
  { name: "Fogbank", kind: "fog" },
  plot("Kettle Court", "tea", 100),
  plot("Plum Gardens", "tea", 120),
  works("The Lighthouse"),
  ferry("Heron Ferry"),
  plot("Knot Lane", "rope", 140),
  bottle,
  plot("Tarred Row", "rope", 150),
  { name: "Warm Benches", kind: "rest" },
  plot("Anchor Square", "rope", 160),
  plot("Silver Arch", "moon", 180),
  plot("Tidewatch", "moon", 200),
  ferry("Seal Ferry"),
  plot("Crescent Quay", "moon", 220),
  works("The Bell Tower"),
  plot("Ember Street", "glass", 240),
  { name: "The Fog Rolls In", kind: "lost" },
  plot("Prism Passage", "glass", 260),
  plot("Bluebottle Row", "glass", 280),
  bottle,
  ferry("Whale Ferry"),
  plot("Candle Heights", "crown", 300),
  plot("Goldleaf Walk", "crown", 320),
  plot("Thousand Lantern Hill", "crown", 380)
];
var TIMES = [1, 5, 13, 26, 40];
var TIDE = 15;
var LATER = 30;
var tide = (g) => Math.max(0, g.round - TIDE) * 10;
var isLand = (at) => "price" in SPOTS[at];
var priceOf = (at) => {
  const s = SPOTS[at];
  return "price" in s ? s.price : 0;
};
var spotsOf = (of) => SPOTS.flatMap((s, i) => s.kind === "plot" && s.of === of ? [i] : []);
var alike = (at) => {
  const s = SPOTS[at];
  return s.kind === "plot" ? spotsOf(s.of) : SPOTS.flatMap((o, i) => o.kind === s.kind ? [i] : []);
};
var baseRent = (at) => Math.round(priceOf(at) * 0.08);
var rents = (at) => TIMES.map((t) => baseRent(at) * t);
var buildCost = (at) => {
  const s = SPOTS[at];
  return s.kind === "plot" ? DISTRICTS[s.of].build : 0;
};
var pawnFor = (at) => priceOf(at) / 2;
var redeemFor = (at) => Math.ceil(priceOf(at) * 0.55);
var NOTES = [
  { text: "Your paper boat wins the regatta. Collect 100.", cash: 100 },
  { text: "An old friend pays back a favor. Collect 50.", cash: 50 },
  { text: "You find a pearl in your soup. Collect 150.", cash: 150 },
  { text: "Your soup stall sells out. Collect 80.", cash: 80 },
  { text: "A seagull steals your hat. Pay 20 for a new one.", cash: -20 },
  { text: "Your lanterns need new oil. Pay 60.", cash: -60 },
  { text: "You bring the whole dock pastries. Pay 100.", cash: -100 },
  { text: "It's your birthday. Everyone gives you 25.", each: 25 },
  { text: "You lost a bet about the tide. Give everyone 15.", each: -15 },
  { text: "Storm damage. Pay 25 for each house and 90 for each lantern hall.", repair: [25, 90] },
  { text: "Follow the festival to Harbor Gate.", to: 0 },
  { text: "Someone is waiting for you on Thousand Lantern Hill.", to: 31 },
  { text: "The Otter Ferry is about to leave. Hurry aboard.", to: 4 },
  { text: "You forgot your umbrella. Go back three spots.", back: 3 },
  { text: "A fog lamp. Keep it, and use it to leave Fogbank for free.", pass: true },
  { text: "The fog comes in fast. Go to Fogbank.", lost: true }
];
var deal2 = (rand) => {
  const d = NOTES.map((_, i) => i);
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
};
function begin3(ids, rounds, rand) {
  const order = [...ids];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const g = {
    players: order.map((id, i) => ({ id, cash: START2 + i * LATER, at: 0, fog: 0, passes: 0, out: false })),
    turn: 0,
    phase: "roll",
    dice: null,
    doubles: 0,
    owners: SPOTS.map(() => null),
    levels: SPOTS.map(() => 0),
    pawned: SPOTS.map(() => false),
    auction: null,
    owe: null,
    trade: null,
    offers: 0,
    round: 1,
    rounds,
    notes: deal2(rand),
    note: null,
    news: [],
    n: 0,
    winners: null
  };
  tell2(g, order[0], "<who> goes first");
  return g;
}
var tell2 = (g, who, text2, at) => {
  g.news.push({ n: ++g.n, who, text: text2.replace("<who>", `<${who}>`), ...at !== void 0 && { at } });
  if (g.news.length > 40) g.news.shift();
};
var active = (g) => g.players[g.turn];
var playerOf = (g, id) => g.players.find((p) => p.id === id);
var whole = (g, at) => {
  const s = SPOTS[at];
  return s.kind === "plot" && g.owners[at] !== null && spotsOf(s.of).every((i) => g.owners[i] === g.owners[at]);
};
var rentAt = (g, at, dice = 7) => Math.round(dryRent(g, at, dice) * (100 + tide(g)) / 100);
function dryRent(g, at, dice) {
  const owner = g.owners[at];
  if (owner === null || g.pawned[at]) return 0;
  const s = SPOTS[at];
  const held = alike(at).filter((i) => g.owners[i] === owner).length;
  if (s.kind === "ferry") return 25 * 2 ** (held - 1);
  if (s.kind === "works") return dice * (held === 2 ? 10 : 4);
  return g.levels[at] ? rents(at)[g.levels[at]] : baseRent(at) * (whole(g, at) ? 2 : 1);
}
var worth2 = (g, id) => (playerOf(g, id)?.cash ?? 0) + SPOTS.reduce((n, _, i) => n + (g.owners[i] === id ? (g.pawned[i] ? pawnFor(i) : priceOf(i)) + g.levels[i] * buildCost(i) : 0), 0);
var raisable = (g, id) => (playerOf(g, id)?.cash ?? 0) + SPOTS.reduce((n, _, i) => n + (g.owners[i] === id ? (g.pawned[i] ? 0 : pawnFor(i)) + g.levels[i] * buildCost(i) / 2 : 0), 0);
function waiting2(g) {
  if (g.winners) return [];
  if (g.trade) return [g.trade.to];
  if (g.auction) {
    const a = g.auction;
    return g.players.filter((p) => !p.out && p.id !== a.by && !a.out.includes(p.id)).map((p) => p.id);
  }
  return [active(g).id];
}
function act3(g, who, d, rand) {
  const p = playerOf(g, who);
  if (!p) return "You're watching this game.";
  if (g.winners) return "That game is over.";
  if (p.out) return "You're out of this one.";
  const mine = active(g).id === who;
  if (d.do === "quit") {
    leave2(g, p, mine && g.owe ? g.owe.to : null);
    return null;
  }
  if (d.do === "yes" || d.do === "no") {
    const t = g.trade;
    if (!t || t.to !== who && (t.from !== who || d.do === "yes")) return "That offer is gone.";
    g.trade = null;
    if (d.do === "no") {
      tell2(g, who, t.to === who ? `<who> turned down <${t.from}>'s trade` : "<who> took the trade back");
      return null;
    }
    const why = tradable(g, t);
    if (why) return why;
    const from = playerOf(g, t.from);
    from.cash -= t.cash;
    p.cash += t.cash;
    for (const i of t.give) g.owners[i] = t.to;
    for (const i of t.take) g.owners[i] = t.from;
    tell2(g, who, `<who> and <${t.from}> made a trade`);
    return null;
  }
  if (g.auction) {
    const a = g.auction;
    if (a.out.includes(who)) return "You've already passed on this one.";
    if (d.do === "bid") {
      if (!Number.isInteger(d.n) || d.n < a.bid + 10) return `Bid at least ${a.bid + 10}.`;
      if (d.n > p.cash) return "You don't have that much.";
      if (a.by === who) return "Yours is already the highest bid.";
      Object.assign(a, { bid: d.n, by: who });
      tell2(g, who, `<who> bid ${d.n}`, a.at);
    } else if (d.do === "out") {
      if (a.by === who) return "Yours is the highest bid.";
      a.out.push(who);
    } else return "Finish the auction first.";
    hammer(g);
    return null;
  }
  if (!mine) return "It isn't your turn.";
  if (d.do === "offer") {
    const t = { from: who, to: d.to, give: [...new Set(d.give)], take: [...new Set(d.take)], cash: d.cash };
    if (g.trade) return "Wait for the answer to your last offer.";
    if (g.phase === "buy") return "Decide about this spot first.";
    if (g.offers >= 5) return "That's enough offers for one turn.";
    const why = tradable(g, t);
    if (why) return why;
    g.trade = t;
    g.offers++;
    tell2(g, who, `<who> offered <${d.to}> a trade`);
    return null;
  }
  if (g.trade) return "Wait for the answer to your offer, or take it back.";
  switch (d.do) {
    case "roll":
    case "pay":
    case "lamp": {
      if (g.phase !== "roll") return "You've already rolled.";
      if (d.do !== "roll") {
        if (!p.fog) return "You aren't in the fog.";
        if (d.do === "lamp") {
          if (!p.passes) return "You don't have a fog lamp.";
          p.passes--;
          tell2(g, who, "<who> lit a fog lamp and left Fogbank");
        } else {
          if (p.cash < WAY_OUT) return "You don't have enough.";
          p.cash -= WAY_OUT;
          tell2(g, who, `<who> paid ${WAY_OUT} to be rowed out of Fogbank`);
        }
        p.fog = 0;
      }
      const dice = [1 + Math.floor(rand() * 6), 1 + Math.floor(rand() * 6)];
      g.dice = dice;
      const double = dice[0] === dice[1];
      if (p.fog) {
        if (!double && --p.fog) {
          tell2(g, who, `<who> rolled ${dice.join(" and ")}, and is still in the fog`);
          g.phase = "end";
          return null;
        }
        if (!double) {
          tell2(g, who, `<who> found the way out of Fogbank for ${WAY_OUT}`);
          p.fog = 0;
          if (charge(g, p, WAY_OUT, null, "the way out of Fogbank")) walk(g, p, dice[0] + dice[1], rand);
          return null;
        }
        p.fog = 0;
        g.doubles = 0;
        tell2(g, who, "<who> rolled doubles and left Fogbank");
        walk(g, p, dice[0] + dice[1], rand);
        return null;
      }
      g.doubles = double ? g.doubles + 1 : 0;
      if (g.doubles === 3) {
        tell2(g, who, "<who> rolled doubles three times and got lost");
        lost(g, p);
        return null;
      }
      walk(g, p, dice[0] + dice[1], rand);
      return null;
    }
    case "buy": {
      if (g.phase !== "buy") return "There's nothing to buy here.";
      if (p.cash < priceOf(p.at)) return "You don't have enough. You can pawn something, or let it go to auction.";
      p.cash -= priceOf(p.at);
      g.owners[p.at] = who;
      tell2(g, who, `<who> bought ${SPOTS[p.at].name} for ${priceOf(p.at)}`, p.at);
      rest(g);
      return null;
    }
    case "skip":
      if (g.phase !== "buy") return "There's nothing to buy here.";
      g.phase = "auction";
      g.auction = { at: p.at, bid: 0, by: null, out: [] };
      tell2(g, who, `${SPOTS[p.at].name} goes to auction`, p.at);
      hammer(g);
      return null;
    case "build":
    case "sell":
    case "pawn":
    case "redeem": {
      const at = d.at;
      if (!Number.isInteger(at) || !isLand(at) || g.owners[at] !== who) return "That isn't yours.";
      const why = canDo(g, d.do, at);
      if (why) return why;
      const cost = buildCost(at);
      if (d.do === "build") {
        p.cash -= cost;
        g.levels[at]++;
        tell2(g, who, g.levels[at] === MAX_LEVEL ? `<who> put up a lantern hall on ${SPOTS[at].name}` : `<who> built a house on ${SPOTS[at].name}`, at);
      }
      if (d.do === "sell") {
        p.cash += cost / 2;
        g.levels[at]--;
        tell2(g, who, `<who> sold a building on ${SPOTS[at].name}`, at);
      }
      if (d.do === "pawn") {
        p.cash += pawnFor(at);
        g.pawned[at] = true;
        tell2(g, who, `<who> pawned ${SPOTS[at].name}`, at);
      }
      if (d.do === "redeem") {
        p.cash -= redeemFor(at);
        g.pawned[at] = false;
        tell2(g, who, `<who> bought back ${SPOTS[at].name}`, at);
      }
      return null;
    }
    case "settle": {
      const o = g.owe;
      if (!o) return "You don't owe anything.";
      if (p.cash < o.amount) return `You still need ${o.amount - p.cash}. Sell, pawn or trade something.`;
      pay(g, p, o.amount, o.to);
      tell2(g, who, `<who> paid what they owed`);
      g.owe = null;
      rest(g);
      return null;
    }
    case "end":
      if (g.phase !== "end") return g.phase === "roll" ? "Roll first." : "Finish this first.";
      next(g);
      return null;
    default:
      return "You can't do that now.";
  }
}
function canDo(g, what, at) {
  const p = playerOf(g, g.owners[at]);
  const row = alike(at);
  const level = g.levels[at];
  if (what === "build") {
    if (SPOTS[at].kind !== "plot") return "Nothing can be built here.";
    if (g.phase !== "roll" && g.phase !== "end") return "Finish this first.";
    if (!whole(g, at)) return "You need the whole district first.";
    if (row.some((i) => g.pawned[i])) return "Buy back what you pawned in this district first.";
    if (level === MAX_LEVEL) return "It's full.";
    if (row.some((i) => g.levels[i] < level)) return "Build evenly: the others in this district come first.";
    return p.cash < buildCost(at) ? "You don't have enough." : null;
  }
  if (what === "sell") return !level ? "There's nothing built here." : row.some((i) => g.levels[i] > level) ? "Sell evenly: the taller ones in this district go first." : null;
  if (what === "pawn") return g.pawned[at] ? "It's already pawned." : SPOTS[at].kind === "plot" && row.some((i) => g.levels[i]) ? "Sell the buildings in this district first." : null;
  return !g.pawned[at] ? "It isn't pawned." : p.cash < redeemFor(at) ? "You don't have enough." : null;
}
function tradable(g, t) {
  const [from, to] = [playerOf(g, t.from), playerOf(g, t.to)];
  if (!from || !to || from === to || from.out || to.out) return "Pick someone who is still playing.";
  if (!Number.isInteger(t.cash) || Math.abs(t.cash) > 1e5) return "Pick a whole amount of money.";
  if (!t.give.length && !t.take.length) return "Add at least one place to the trade.";
  for (const [list2, who] of [[t.give, t.from], [t.take, t.to]]) for (const i of list2) {
    if (!Number.isInteger(i) || !(i >= 0 && i < SIZE) || g.owners[i] !== who) return "Someone no longer owns part of that.";
    if (SPOTS[i].kind === "plot" && alike(i).some((o) => g.levels[o])) return "Sell the buildings in that district before trading it.";
  }
  if (t.cash > from.cash || -t.cash > to.cash) return "There isn't enough money for that.";
  return null;
}
function hammer(g) {
  const a = g.auction;
  for (const p of g.players) if (!p.out && p.id !== a.by && p.cash < a.bid + 10 && !a.out.includes(p.id)) a.out.push(p.id);
  if (waiting2(g).length) return;
  g.auction = null;
  if (a.by === null) tell2(g, active(g).id, `Nobody wanted ${SPOTS[a.at].name}`, a.at);
  else {
    playerOf(g, a.by).cash -= a.bid;
    g.owners[a.at] = a.by;
    tell2(g, a.by, `<who> won ${SPOTS[a.at].name} for ${a.bid}`, a.at);
  }
  rest(g);
}
var pay = (g, p, n, to) => {
  p.cash -= n;
  const them = to === null ? null : playerOf(g, to);
  if (them) them.cash += n;
};
function charge(g, p, amount, to, why) {
  if (p.cash >= amount) {
    pay(g, p, amount, to);
    return true;
  }
  g.owe = { to, amount, why };
  g.phase = "owe";
  tell2(g, p.id, `<who> owes ${amount} and is short of money`);
  return false;
}
function rest(g) {
  g.phase = g.doubles && !active(g).fog ? "roll" : "end";
}
function lost(g, p) {
  p.at = FOG;
  p.fog = 3;
  g.doubles = 0;
  g.phase = "end";
}
function walk(g, p, steps, rand) {
  go(g, p, (p.at + steps + SIZE) % SIZE, steps > 0 && p.at + steps >= SIZE, rand);
}
function go(g, p, at, past, rand) {
  p.at = at;
  if (past) {
    p.cash += GATE;
    tell2(g, p.id, `<who> passed Harbor Gate and collected ${GATE}`);
  }
  const s = SPOTS[at];
  if (s.kind === "lost") {
    tell2(g, p.id, "<who> got lost in the fog", at);
    return lost(g, p);
  }
  if (s.kind === "toll") {
    tell2(g, p.id, `<who> paid the harbor toll of ${s.cost}`, at);
    if (charge(g, p, s.cost, null, "the harbor toll")) rest(g);
    return;
  }
  if (s.kind === "bottle") return read(g, p, rand);
  if (!isLand(at)) {
    tell2(g, p.id, `<who> stopped at ${s.name}`, at);
    return rest(g);
  }
  const owner = g.owners[at];
  if (owner === null) {
    tell2(g, p.id, `<who> landed on ${s.name}`, at);
    g.phase = "buy";
    return;
  }
  const rent = owner === p.id ? 0 : rentAt(g, at, (g.dice?.[0] ?? 3) + (g.dice?.[1] ?? 4));
  if (!rent) {
    tell2(g, p.id, owner === p.id ? `<who> is home at ${s.name}` : `<who> stays at ${s.name} for free, it's pawned`, at);
    return rest(g);
  }
  if (charge(g, p, rent, owner, `rent for ${s.name}`)) {
    tell2(g, p.id, `<who> paid <${owner}> ${rent} for ${s.name}`, at);
    rest(g);
  }
}
function read(g, p, rand) {
  if (!g.notes.length) g.notes = deal2(rand);
  const c = NOTES[g.notes.pop()];
  tell2(g, p.id, "<who> opened a bottle", p.at);
  g.note = { n: g.n, text: c.text, who: p.id };
  if ("cash" in c) {
    if (c.cash > 0) p.cash += c.cash;
    else if (!charge(g, p, -c.cash, null, "the message in the bottle")) return;
    return rest(g);
  }
  if ("each" in c) {
    const others = g.players.filter((o) => !o.out && o !== p);
    if (c.each > 0) {
      for (const o of others) {
        const n = Math.min(o.cash, c.each);
        o.cash -= n;
        p.cash += n;
      }
    } else {
      const n = Math.min(-c.each, Math.floor(p.cash / others.length));
      for (const o of others) {
        o.cash += n;
        p.cash -= n;
      }
    }
    return rest(g);
  }
  if ("repair" in c) {
    const n = g.levels.reduce((sum2, l, i) => sum2 + (g.owners[i] === p.id ? l === MAX_LEVEL ? c.repair[1] : l * c.repair[0] : 0), 0);
    if (charge(g, p, n, null, "storm damage")) rest(g);
    return;
  }
  if ("to" in c) return go(g, p, c.to, c.to <= p.at, rand);
  if ("back" in c) return walk(g, p, -c.back, rand);
  if ("pass" in c) {
    p.passes++;
    return rest(g);
  }
  lost(g, p);
}
function next(g) {
  g.offers = 0;
  g.doubles = 0;
  g.dice = null;
  g.owe = null;
  g.trade = null;
  g.phase = "roll";
  do {
    g.turn = (g.turn + 1) % g.players.length;
    if (!g.turn && ++g.round === TIDE + 1 && (g.rounds ?? 99) > TIDE) tell2(g, active(g).id, "The tide is coming in. Landing on places costs more every round from now on");
  } while (active(g).out);
  if (g.rounds !== null && g.round > g.rounds) {
    g.round = g.rounds;
    const all = g.players.filter((p) => !p.out).map((p) => [p.id, worth2(g, p.id)]);
    const most = Math.max(...all.map(([, n]) => n));
    g.winners = all.filter(([, n]) => n === most).map(([id]) => id);
    tell2(g, g.winners[0], `The last round is over, and ${g.winners.map((w) => `<${w}>`).join(" and ")} ${g.winners.length > 1 ? "are" : "is"} the richest`);
  }
}
function leave2(g, p, to) {
  const them = to === null ? null : playerOf(g, to);
  const was = active(g) === p;
  SPOTS.forEach((_, i) => {
    if (g.owners[i] !== p.id) return;
    p.cash += g.levels[i] * buildCost(i) / 2;
    g.levels[i] = 0;
    g.owners[i] = to;
    if (!them) g.pawned[i] = false;
  });
  if (them) {
    them.cash += p.cash;
    them.passes += p.passes;
  }
  Object.assign(p, { cash: 0, out: true, fog: 0, passes: 0 });
  tell2(g, p.id, them ? `<who> is out, and <${to}> takes over everything they had` : "<who> is out");
  if (g.trade && (g.trade.from === p.id || g.trade.to === p.id)) g.trade = null;
  const left = g.players.filter((o) => !o.out);
  if (left.length === 1) {
    g.winners = [left[0].id];
    g.auction = null;
    g.owe = null;
    tell2(g, left[0].id, "<who> owns the town");
    return;
  }
  if (was) {
    g.auction = null;
    next(g);
  } else if (g.auction) {
    if (g.auction.by === p.id) Object.assign(g.auction, { by: null, bid: 0, out: [] });
    hammer(g);
  }
}
function value(g, who, at) {
  const row = alike(at);
  const others = row.filter((i) => i !== at);
  const held = others.filter((i) => g.owners[i] === who).length;
  const price = g.pawned[at] ? pawnFor(at) : priceOf(at);
  if (SPOTS[at].kind !== "plot") return price * (1 + held * 0.2);
  if (held === others.length) return price * 2.4 + 60;
  const rival2 = others.every((i) => g.owners[i] !== null && g.owners[i] !== who && g.owners[i] === g.owners[others[0]]);
  return price * (rival2 ? 1.6 : held ? 1.3 : 1);
}
function auto2(g, who, rand, standIn = false) {
  const p = playerOf(g, who);
  const t = g.trade;
  if (t?.to === who) {
    if (standIn) return { do: "no" };
    const gain = t.give.reduce((n, i) => n + value(g, who, i), 0) + t.cash;
    const loss = t.take.reduce((n, i) => n + Math.max(value(g, who, i), value(g, t.from, i) * 0.8), 0);
    return { do: gain > loss * 1.05 ? "yes" : "no" };
  }
  if (g.auction) {
    const bid = g.auction.bid + 10;
    return bid <= Math.min(value(g, who, g.auction.at) * 0.95, p.cash - 60) ? { do: "bid", n: bid } : { do: "out" };
  }
  const mine = SPOTS.flatMap((_, i) => g.owners[i] === who ? [i] : []);
  if (g.phase === "owe") {
    if (p.cash >= g.owe.amount) return { do: "settle" };
    if (raisable(g, who) < g.owe.amount) return { do: "quit" };
    const pawn = mine.filter((i) => !canDo(g, "pawn", i)).sort((a, b) => Number(whole(g, a)) - Number(whole(g, b)) || priceOf(a) - priceOf(b))[0];
    if (pawn !== void 0) return { do: "pawn", at: pawn };
    const sell = mine.find((i) => !canDo(g, "sell", i));
    return sell === void 0 ? { do: "quit" } : { do: "sell", at: sell };
  }
  if (g.phase === "buy") return { do: p.cash - priceOf(p.at) >= (value(g, who, p.at) > priceOf(p.at) * 1.2 ? 0 : 60) ? "buy" : "skip" };
  if (g.phase === "roll") {
    if (!p.fog) return { do: "roll" };
    const early = g.owners.some((o, i) => o === null && isLand(i));
    return early && p.passes ? { do: "lamp" } : early && p.cash > 300 ? { do: "pay" } : { do: "roll" };
  }
  const spare2 = p.cash - 200;
  const back2 = mine.find((i) => g.pawned[i] && redeemFor(i) <= spare2);
  if (back2 !== void 0) return { do: "redeem", at: back2 };
  const build = mine.filter((i) => buildCost(i) && buildCost(i) <= spare2 && !canDo(g, "build", i)).sort((a, b) => priceOf(b) - priceOf(a))[0];
  if (build !== void 0) return { do: "build", at: build };
  if (!standIn && !g.offers && rand() < 0.35) {
    for (const area of Object.keys(DISTRICTS)) {
      const row = spotsOf(area);
      const gap = row.filter((i) => g.owners[i] !== who);
      const to = g.owners[gap[0]];
      if (gap.length !== 1 || to === null || to === void 0) continue;
      const need = Math.max(value(g, to, gap[0]), value(g, who, gap[0]) * 0.8) * 1.1;
      const spareLand = mine.find((i) => {
        const s = SPOTS[i];
        return s.kind === "plot" && s.of !== area && !whole(g, i) && spotsOf(s.of).filter((o) => g.owners[o] === to).length === 2;
      });
      const cash = Math.ceil((need - (spareLand === void 0 ? 0 : value(g, to, spareLand) * 0.9)) / 10) * 10;
      const offer = { from: who, to, give: spareLand === void 0 ? [] : [spareLand], take: [gap[0]], cash: Math.max(0, cash) };
      if (offer.cash <= p.cash - 80 && !tradable(g, offer)) return { do: "offer", to, give: offer.give, take: offer.take, cash: offer.cash };
    }
  }
  return { do: "end" };
}

// shared/tables.ts
var BOTS = ["Biscuit", "Captain Moss", "Pickle", "Aunt Lantern", "Noodle", "Old Salt", "Button"];
var list = (v) => Array.isArray(v) ? v.slice(0, 40).map(Number) : [];
var TOWN = {
  title: "Lanternport",
  min: 2,
  max: 6,
  options: { rounds: [0, 15, 25] },
  begin: (players, o, rand) => begin3(players, o.rounds || null, rand),
  act: (s, who, d, rand) => {
    const raw = d;
    return act3(s, who, { do: String(raw.do), n: Number(raw.n), at: Number(raw.at), to: Number(raw.to), give: list(raw.give), take: list(raw.take), cash: Number(raw.cash ?? 0) }, rand);
  },
  waiting: waiting2,
  winners: (s) => s.winners,
  auto: auto2,
  view: (s) => ({ ...s, notes: [] }),
  patience: (s) => s.auction ? 30 : s.trade ? 60 : 120
};
var CARDS2 = {
  title: "Prism Pile",
  min: 2,
  max: 8,
  options: { goal: [0, 200, 500], stack: [1, 0] },
  begin: (players, o, rand) => begin2(players, { goal: o.goal, stack: o.stack === 1 }, rand),
  act: (s, who, d, rand) => {
    const raw = d;
    return act2(s, who, { do: String(raw.do), card: Number(raw.card), who: Number(raw.who), hue: typeof raw.hue === "string" ? raw.hue : void 0, call: raw.call === true }, rand);
  },
  waiting,
  winners: (s) => s.winners,
  auto,
  view,
  patience: (s) => s.rest ? 20 : 45,
  pace: 1800
};
var RULES = { town: TOWN, cards: CARDS2 };

// server/tables.ts
var AWAY = 2e4;
var PACE = Number(process.env.FRIENDMEET_TABLE_PACE) || 1;
function addTables({ route: route2, hub, one, run: run2, all, access }, inVoice, keep) {
  const timers = /* @__PURE__ */ new Map();
  const key2 = (id, game) => `${id} ${game}`;
  const rand = Math.random;
  const there = /* @__PURE__ */ new Map();
  function load2(id, game) {
    const row = one("SELECT data FROM table_games WHERE channel_id = ? AND game = ?", id, game);
    return row ? JSON.parse(row.data) : null;
  }
  function save(id, t) {
    run2("INSERT INTO table_games VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET data = excluded.data", id, t.game, JSON.stringify(t));
    plan(id, t);
    tell3(id, t.game, t);
  }
  const waiting3 = (t) => t.state ? RULES[t.game].waiting(t.state) : [];
  function seen(id, t, who) {
    const ends = timers.get(key2(id, t.game))?.ends;
    const wait = waiting3(t);
    return { ...t, state: t.state && RULES[t.game].view(t.state, who), wait, left: ends && wait.some((w) => w > 0) ? Math.max(0, ends - Date.now()) : null };
  }
  function tell3(id, game, t) {
    for (const who of inVoice(id)) hub.send([who], { type: "table", channelId: id, game, table: t && seen(id, t, who) });
  }
  function halt(id, game) {
    clearTimeout(timers.get(key2(id, game))?.timer);
    timers.delete(key2(id, game));
  }
  function plan(id, t) {
    halt(id, t.game);
    const here2 = inVoice(id);
    const wait = waiting3(t);
    if (!wait.length || !t.players.some((p) => here2.includes(p))) return;
    const due = wait.map((who) => [who, (who < 0 ? RULES[t.game].pace ?? 1100 : here2.includes(who) ? RULES[t.game].patience(t.state) * 1e3 : AWAY) / PACE]).sort((a, b) => a[1] - b[1])[0];
    timers.set(key2(id, t.game), { ends: Date.now() + due[1], timer: setTimeout(() => step2(id, t.game, due[0]), due[1]).unref() });
  }
  function step2(id, game, who) {
    const t = load2(id, game);
    if (!t?.state || !waiting3(t).includes(who)) return;
    const why = RULES[game].act(t.state, who, RULES[game].auto(t.state, who, rand, who > 0), rand);
    if (why) {
      console.warn(`${RULES[game].title}: the computer tried something that isn't allowed: ${why}`);
      return;
    }
    done(id, t);
  }
  function done(id, t) {
    const winners = RULES[t.game].winners(t.state);
    const people = t.players.filter((p) => p > 0);
    if (winners && !t.kept && people.length > 1 && winners.some((w) => w > 0)) {
      try {
        const { serverId } = access(id, t.by);
        if (serverId !== null) {
          keep(serverId, RULES[t.game].title, people, winners.filter((w) => w > 0), t.by);
          t.kept = true;
        }
      } catch {
      }
    }
    save(id, t);
  }
  function open(params, user) {
    const [id, game] = [Number(params[0]), params[1]];
    access(id, user.id);
    if (!Object.hasOwn(RULES, game)) throw notFound("game");
    if (!inVoice(id).includes(user.id)) throw new HttpError(403, "Join the call first.");
    return { id, game };
  }
  const find = (id, game) => {
    const t = load2(id, game);
    if (!t) throw notFound("game");
    return t;
  };
  const over = (t) => t.state !== null && RULES[t.game].winners(t.state) !== null;
  function lobby(t) {
    if (t.state) throw new HttpError(400, "It already started. You can watch, and play the next one.");
    return t;
  }
  function seated(t, user) {
    if (!t.players.includes(user.id)) throw new HttpError(403, "Join in first.");
    return t;
  }
  route2("GET", "/channels/:id/tables/:code", ({ user, params }) => {
    const { id, game } = open(params, user);
    const t = load2(id, game);
    if (t && !timers.has(key2(id, game))) plan(id, t);
    return { body: { table: t && seen(id, t, user.id) } };
  });
  route2("POST", "/channels/:id/tables/:code", ({ user, params }) => {
    const { id, game } = open(params, user);
    const old = load2(id, game);
    if (old && !over(old)) throw new HttpError(400, "A game is already going here.");
    save(id, { game, by: user.id, players: [user.id], options: old?.options ?? Object.fromEntries(Object.entries(RULES[game].options).map(([k, v]) => [k, v[0]])), state: null, kept: false });
    return {};
  });
  route2("POST", "/channels/:id/tables/:code/join", ({ user, params }) => {
    const { id, game } = open(params, user);
    const t = lobby(find(id, game));
    if (t.players.includes(user.id)) return {};
    if (t.players.length >= RULES[game].max) {
      const bot = t.players.findIndex((p) => p < 0);
      if (bot < 0) throw new HttpError(400, "Every seat is taken. You can watch.");
      t.players.splice(bot, 1);
    }
    t.players.push(user.id);
    save(id, t);
    return {};
  });
  route2("POST", "/channels/:id/tables/:code/leave", ({ user, params }) => {
    const { id, game } = open(params, user);
    const t = lobby(find(id, game));
    t.players = t.players.filter((p) => p !== user.id);
    const next2 = t.players.find((p) => p > 0);
    if (next2 === void 0) {
      clear(id, game);
      return {};
    }
    if (t.by === user.id) t.by = next2;
    save(id, t);
    return {};
  });
  route2("POST", "/channels/:id/tables/:code/set", ({ user, params, body }) => {
    const { id, game } = open(params, user);
    const t = seated(lobby(find(id, game)), user);
    if (body.bots !== void 0) {
      const people = t.players.filter((p) => p > 0);
      const n = Math.max(0, Math.min(Number(body.bots) | 0, RULES[game].max - people.length, BOTS.length));
      t.players = [...people, ...Array.from({ length: n }, (_, i) => -i - 1)];
    }
    for (const [k, allowed] of Object.entries(RULES[game].options)) if (body[k] !== void 0) {
      if (!allowed.includes(body[k])) throw new HttpError(400, "Pick one of the choices.");
      t.options[k] = body[k];
    }
    save(id, t);
    return {};
  });
  route2("POST", "/channels/:id/tables/:code/start", ({ user, params }) => {
    const { id, game } = open(params, user);
    const t = seated(find(id, game), user);
    if (t.state) return {};
    const here2 = inVoice(id);
    const players = t.players.filter((p) => p < 0 || here2.includes(p));
    if (players.length < RULES[game].min) throw new HttpError(400, "You need one more player. Add a computer player if nobody else is here.");
    save(id, { ...t, players, state: RULES[game].begin(players, t.options, rand) });
    return {};
  });
  route2("POST", "/channels/:id/tables/:code/do", ({ user, params, body }) => {
    const { id, game } = open(params, user);
    const t = find(id, game);
    if (!t.state) throw new HttpError(400, "It hasn't started yet.");
    const why = RULES[game].act(t.state, user.id, body, rand);
    if (why) throw new HttpError(400, why);
    done(id, t);
    return {};
  });
  function clear(id, game) {
    halt(id, game);
    run2("DELETE FROM table_games WHERE channel_id = ? AND game = ?", id, game);
    tell3(id, game, null);
  }
  route2("DELETE", "/channels/:id/tables/:code", ({ user, params }) => {
    const { id, game } = open(params, user);
    const t = find(id, game);
    const here2 = inVoice(id);
    if (!over(t) && !t.players.includes(user.id) && t.players.some((p) => here2.includes(p))) throw new HttpError(403, "Only someone playing can end it.");
    clear(id, game);
    return {};
  });
  return {
    /** Someone came or went, so who the game waits for changes. */
    people(id) {
      const now2 = inVoice(id).sort().join();
      if (now2 === there.get(id)) return;
      if (now2) there.set(id, now2);
      else there.delete(id);
      for (const { data } of all("SELECT data FROM table_games WHERE channel_id = ?", id)) {
        const t = JSON.parse(data);
        plan(id, t);
        if (t.state) tell3(id, t.game, t);
      }
    },
    close() {
      for (const { timer } of timers.values()) clearTimeout(timer);
      timers.clear();
    }
  };
}

// shared/room.ts
var ROOM = { width: 1600, height: 900, edge: 590 };
var FURNITURE = {
  sofa: { name: "Sofa", place: "floor", w: 440, h: 200, seats: [[-120, -132], [0, -132], [120, -132]] },
  armchair: { name: "Armchair", place: "floor", w: 220, h: 200, seats: [[0, -128]] },
  beanbag: { name: "Beanbag", place: "floor", w: 190, h: 130, seats: [[0, -112]] },
  bed: { name: "Bunk", place: "floor", w: 420, h: 360, seats: [[-70, -130], [70, -330]] },
  stool: { name: "Stool", place: "floor", w: 110, h: 130, seats: [[0, -172]] },
  table: { name: "Table", place: "floor", w: 380, h: 150, seats: [] },
  coffee: { name: "Coffee table", place: "floor", w: 280, h: 90, seats: [] },
  desk: { name: "Gaming desk", place: "floor", w: 380, h: 270, seats: [] },
  tv: { name: "TV", place: "floor", w: 380, h: 320, seats: [] },
  arcade: { name: "Arcade machine", place: "floor", w: 180, h: 380, seats: [] },
  shelf: { name: "Bookshelf", place: "floor", w: 240, h: 400, seats: [] },
  lamp: { name: "Floor lamp", place: "floor", w: 130, h: 400, seats: [] },
  plant: { name: "Big plant", place: "floor", w: 180, h: 290, seats: [] },
  fridge: { name: "Mini fridge", place: "floor", w: 150, h: 230, seats: [] },
  fire: { name: "Fireplace", place: "floor", w: 340, h: 300, seats: [] },
  rug: { name: "Round rug", place: "rug", w: 620, h: 150, seats: [] },
  carpet: { name: "Striped rug", place: "rug", w: 640, h: 150, seats: [] },
  window: { name: "Window", place: "wall", w: 300, h: 260, seats: [] },
  poster: { name: "Photo", place: "wall", w: 200, h: 200, seats: [] },
  lights: { name: "String lights", place: "wall", w: 560, h: 90, seats: [] },
  neon: { name: "Neon heart", place: "wall", w: 170, h: 150, seats: [] },
  clock: { name: "Clock", place: "wall", w: 120, h: 120, seats: [] },
  ledge: { name: "Wall shelf", place: "wall", w: 260, h: 110, seats: [] },
  cactus: { name: "Cactus", place: "small", w: 60, h: 90, seats: [] },
  pizza: { name: "Pizza", place: "small", w: 130, h: 40, seats: [] },
  player: { name: "Record player", place: "small", w: 140, h: 80, seats: [] },
  mugs: { name: "Mugs", place: "small", w: 90, h: 46, seats: [] },
  candle: { name: "Candles", place: "small", w: 80, h: 70, seats: [] }
};
var PAINTS = { amber: "#e9a93c", coral: "#e2725b", rose: "#d9698a", plum: "#8a5fb0", sky: "#4f8fc9", teal: "#3b9c92", moss: "#7c9a4a", cream: "#e9dcc3", wood: "#9a6a43", slate: "#56657a", ink: "#2b3040" };
var WALLS = { dusk: "#3a4a6b", sage: "#7d9a84", clay: "#b9705a", lilac: "#8f82b8", honey: "#d9a95b", berry: "#7d3f5c", night: "#252b42", shell: "#d8cfc2" };
var FLOORS = ["boards", "tiles", "carpet"];
var MOST_ITEMS = 80;
function settle(kind, x, y) {
  const { place, h } = FURNITURE[kind];
  const [top, bottom] = place === "wall" ? [h + 10, ROOM.edge - 20] : place === "small" ? [120, 890] : place === "rug" ? [ROOM.edge + 110, 895] : [ROOM.edge + 40, 890];
  return { x: Math.round(Math.min(ROOM.width - 40, Math.max(40, x))), y: Math.round(Math.min(bottom, Math.max(top, y))) };
}
var STARTER = [
  { kind: "window", x: 290, y: 400, flip: false, paint: "cream" },
  { kind: "lights", x: 1e3, y: 130, flip: false, paint: "amber" },
  { kind: "poster", x: 860, y: 370, flip: false, paint: "wood" },
  { kind: "poster", x: 1080, y: 400, flip: false, paint: "wood" },
  { kind: "rug", x: 800, y: 860, flip: false, paint: "teal" },
  { kind: "sofa", x: 760, y: 740, flip: false, paint: "coral" },
  { kind: "armchair", x: 1160, y: 790, flip: true, paint: "amber" },
  { kind: "beanbag", x: 400, y: 850, flip: false, paint: "plum" },
  { kind: "lamp", x: 505, y: 690, flip: false, paint: "cream" },
  { kind: "coffee", x: 800, y: 870, flip: false, paint: "wood" },
  { kind: "plant", x: 120, y: 700, flip: false, paint: "moss" },
  { kind: "arcade", x: 1430, y: 700, flip: false, paint: "sky" },
  { kind: "pizza", x: 800, y: 790, flip: false, paint: "cream" }
];

// server/room.ts
function addRoom({ route: route2, hub, all, one, run: run2, insert, requireRole, memberIds }) {
  const everyone = ["owner", "admin", "member"];
  const seats = /* @__PURE__ */ new Map();
  const load2 = (serverId) => {
    const room = one("SELECT wall, floor FROM rooms WHERE server_id = ?", serverId);
    return { ...room, items: all("SELECT id, kind, x, y, flip, paint, file FROM room_items WHERE server_id = ? ORDER BY id", serverId).filter((i) => Object.hasOwn(FURNITURE, i.kind)).map((i) => ({ ...i, flip: Boolean(i.flip) })), seats: seats.get(serverId) ?? {} };
  };
  const tell3 = (serverId, by, data) => hub.send(memberIds(serverId), { type: "group", serverId, part: "room", by, data });
  function open(id, userId) {
    const serverId = Number(id);
    requireRole(serverId, userId, ...everyone);
    if (!one("SELECT 1 FROM rooms WHERE server_id = ?", serverId)) {
      const channelId = insert("INSERT INTO channels (dm_key, name, created_at) VALUES ('room:' || hex(randomblob(12)), 'Room', ?)", Date.now());
      run2("INSERT INTO rooms VALUES (?, ?, 'dusk', 'boards')", serverId, channelId);
      for (const s of STARTER) insert("INSERT INTO room_items (server_id, kind, x, y, flip, paint) VALUES (?, ?, ?, ?, ?, ?)", serverId, s.kind, s.x, s.y, Number(s.flip), s.paint);
    }
    return serverId;
  }
  function read2(kind, body) {
    const [x, y] = [Number(body.x), Number(body.y)];
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw new HttpError(400, "Put it somewhere in the room.");
    if (typeof body.paint !== "string" || !Object.hasOwn(PAINTS, body.paint)) throw new HttpError(400, "Pick one of the colors shown.");
    return { ...settle(kind, x, y), flip: Number(body.flip === true), paint: body.paint };
  }
  const see = (id) => {
    const i = one("SELECT id, kind, x, y, flip, paint, file FROM room_items WHERE id = ?", id);
    return { ...i, flip: Boolean(i.flip) };
  };
  route2("GET", "/servers/:id/room", ({ user, params }) => ({ body: load2(open(params[0], user.id)) }));
  route2("PATCH", "/servers/:id/room", ({ user, params, body }) => {
    const serverId = open(params[0], user.id);
    if (typeof body.wall !== "string" || !Object.hasOwn(WALLS, body.wall) || !FLOORS.includes(body.floor)) throw new HttpError(400, "Pick one of the walls and floors shown.");
    run2("UPDATE rooms SET wall = ?, floor = ? WHERE server_id = ?", body.wall, String(body.floor), serverId);
    tell3(serverId, user.id, { wall: body.wall, floor: body.floor });
    return {};
  });
  route2("POST", "/servers/:id/room/items", ({ user, params, body }) => {
    const serverId = open(params[0], user.id);
    if (typeof body.kind !== "string" || !Object.hasOwn(FURNITURE, body.kind)) throw new HttpError(400, "Pick something from the shelf.");
    if (one("SELECT COUNT(*) AS n FROM room_items WHERE server_id = ?", serverId).n >= MOST_ITEMS) throw new HttpError(400, `The room is full at ${MOST_ITEMS} things. Take something out first.`);
    const kind = body.kind;
    const { x, y, flip, paint } = read2(kind, body);
    const item = see(insert("INSERT INTO room_items (server_id, kind, x, y, flip, paint) VALUES (?, ?, ?, ?, ?, ?)", serverId, kind, x, y, flip, paint));
    tell3(serverId, user.id, { item });
    return { body: item };
  });
  function find(id, userId) {
    const i = one("SELECT id, kind, file, server_id AS serverId FROM room_items WHERE id = ?", Number(id));
    if (!i) throw notFound("thing");
    requireRole(i.serverId, userId, ...everyone);
    return i;
  }
  const clear = (i) => {
    if (i.file) run2("DELETE FROM messages WHERE id = (SELECT message_id FROM files WHERE id = ?) AND channel_id = (SELECT channel_id FROM rooms WHERE server_id = ?)", i.file, i.serverId);
  };
  route2("PATCH", "/room-items/:id", ({ user, params, body }) => {
    const i = find(params[0], user.id);
    const { x, y, flip, paint } = read2(i.kind, body);
    run2("UPDATE room_items SET x = ?, y = ?, flip = ?, paint = ? WHERE id = ?", x, y, flip, paint, i.id);
    tell3(i.serverId, user.id, { item: see(i.id) });
    return {};
  });
  route2("PUT", "/room-items/:id/photo", ({ user, params, body }) => {
    const i = find(params[0], user.id);
    if (i.kind !== "poster") throw new HttpError(400, "Only frames hold photos.");
    const f = one('SELECT files.type, message_id AS messageId, user_id AS "by" FROM files JOIN channels ON channels.id = channel_id WHERE files.id = ? AND server_id = ?', String(body.file), i.serverId);
    if (!f || f.messageId === null && f.by !== user.id) throw new HttpError(400, "That photo is gone. Pick another.");
    if (!f.type.startsWith("image/")) throw new HttpError(400, "Only photos fit in a frame.");
    clear(i);
    if (f.messageId === null) {
      const vault = one("SELECT channel_id AS id FROM rooms WHERE server_id = ?", i.serverId).id;
      run2("UPDATE files SET message_id = ?, channel_id = ? WHERE id = ?", insert("INSERT INTO messages (channel_id, author_id, content, created_at) VALUES (?, ?, '', ?)", vault, user.id, Date.now()), vault, String(body.file));
    }
    run2("UPDATE room_items SET file = ? WHERE id = ?", String(body.file), i.id);
    tell3(i.serverId, user.id, { item: see(i.id) });
    return {};
  });
  route2("DELETE", "/room-items/:id", ({ user, params }) => {
    const i = find(params[0], user.id);
    clear(i);
    run2("DELETE FROM room_items WHERE id = ?", i.id);
    tell3(i.serverId, user.id, { gone: i.id });
    return {};
  });
  route2("PUT", "/servers/:id/room/seat", ({ user, params, body }) => {
    const serverId = open(params[0], user.id);
    const mine = { ...seats.get(serverId) };
    if (body.seat === null) delete mine[user.id];
    else if (typeof body.seat === "string" && /^\d{1,15}:\d$/.test(body.seat)) {
      if (Object.entries(mine).some(([who, s]) => s === body.seat && Number(who) !== user.id && hub.isOnline(Number(who)))) throw new HttpError(409, "Someone is sitting there.");
      mine[user.id] = body.seat;
    } else throw new HttpError(400, "Pick a seat.");
    seats.set(serverId, mine);
    tell3(serverId, user.id, { seats: mine });
    return {};
  });
  return { openTo: (file, userId) => Boolean(one("SELECT 1 FROM rooms JOIN members USING (server_id) WHERE channel_id = ? AND user_id = ?", file.channelId, userId)) };
}

// server/notes.ts
var KEPT_MS = 14 * 864e5;
function addNotes({ route: route2, all, one, run: run2, access, readMessages }, inVoice) {
  route2("PUT", "/messages/:id/note", ({ user, params }) => {
    const message = readMessages("id = ?", Number(params[0]))[0];
    if (!message || message.authorId !== user.id) throw notFound("message");
    access(message.channelId, user.id);
    if (!one("SELECT 1 FROM channels WHERE id = ? AND kind = 'voice'", message.channelId)) throw new HttpError(400, "Voice notes wait for people in voice channels.");
    if (message.files.length !== 1 || !message.files[0].type.startsWith("audio/")) throw new HttpError(400, "That isn't a recording.");
    run2("INSERT INTO notes VALUES (?) ON CONFLICT DO NOTHING", message.id);
    for (const id of /* @__PURE__ */ new Set([user.id, ...inVoice(message.channelId)])) run2("INSERT INTO notes_heard VALUES (?, ?) ON CONFLICT DO NOTHING", message.id, id);
    return {};
  });
  route2("GET", "/channels/:id/notes", ({ user, params }) => {
    const id = Number(params[0]);
    access(id, user.id);
    return { body: readMessages(`channel_id = ? AND created_at > ? AND id IN (SELECT message_id FROM notes) AND id NOT IN (SELECT message_id FROM notes_heard WHERE user_id = ?)
      AND author_id NOT IN (SELECT blocked_id FROM blocks WHERE user_id = ?) AND created_at > COALESCE((SELECT joined_at FROM members WHERE user_id = ? AND server_id = (SELECT server_id FROM channels WHERE id = ?)), 0) ORDER BY id LIMIT 20`, id, Date.now() - KEPT_MS, user.id, user.id, user.id, id) };
  });
  route2("POST", "/messages/:id/heard", ({ user, params }) => {
    const found = all("SELECT channel_id AS channelId FROM messages JOIN notes ON message_id = id WHERE id = ?", Number(params[0]))[0];
    if (!found) throw notFound("voice note");
    access(found.channelId, user.id);
    run2("INSERT INTO notes_heard VALUES (?, ?) ON CONFLICT DO NOTHING", Number(params[0]), user.id);
    return {};
  });
}

// server/pet.ts
var TREAT = 10;
var loadPet = (one, serverId) => one("SELECT kind, name, colour, xp, adopted_by AS adoptedBy, born_at AS bornAt FROM pets WHERE server_id = ?", serverId) ?? null;
function addPet({ route: route2, hub, all, one, run: run2, requireRole, memberIds, announceServer }, check2) {
  const today = () => (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0);
  const everyone = ["owner", "admin", "member"];
  function grow(serverId, by) {
    const pet = loadPet(one, serverId);
    if (!pet || by <= 0) return;
    run2("UPDATE pets SET xp = xp + ? WHERE server_id = ?", by, serverId);
    const stage = petStage(pet.xp + by);
    if (stage === petStage(pet.xp)) return hub.send(memberIds(serverId), { type: "group", serverId, part: "pet.xp", by: 0, data: pet.xp + by });
    announceServer(serverId);
    const [title, body] = stage === 1 ? ["Your egg hatched", `Say hi to ${pet.name}.`] : [`${pet.name} grew up`, `${pet.name} is now a ${PET_STAGES[stage].name.toLowerCase()}. Time together did that.`];
    hub.send(memberIds(serverId), { type: "news", news: { serverId, title, body } });
  }
  route2("PUT", "/servers/:id/pet", ({ user, params, body }) => {
    const serverId = Number(params[0]);
    const role = requireRole(serverId, user.id, ...everyone);
    const now2 = loadPet(one, serverId);
    if (now2 && role === "member" && now2.adoptedBy !== user.id) throw new HttpError(403, "Only the person who adopted the pet, or an admin, can change it.");
    if (!PET_KINDS.includes(body.kind)) throw new HttpError(400, "Pick a kind of pet.");
    const colour2 = Number(body.colour);
    if (!Number.isInteger(colour2) || colour2 < 0 || colour2 >= LIMITS.colours) throw new HttpError(400, "Pick a color.");
    run2("INSERT INTO pets (server_id, kind, name, colour, adopted_by, born_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO UPDATE SET kind = excluded.kind, name = excluded.name, colour = excluded.colour", serverId, body.kind, text(body.name, "Name", 24), colour2, user.id, Date.now());
    announceServer(serverId);
    return {};
  });
  route2("POST", "/servers/:id/pet/treat", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    if (!loadPet(one, serverId)) throw new HttpError(404, "There is no pet here yet.");
    if (one("SELECT 1 FROM pet_treats WHERE server_id = ? AND user_id = ? AND day = ?", serverId, user.id, today())) throw new HttpError(400, "You've given your treat for today. Come back tomorrow.");
    run2("INSERT INTO pet_treats VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET day = excluded.day", serverId, user.id, today());
    hub.send(memberIds(serverId), { type: "group", serverId, part: "pet.treat", by: user.id });
    grow(serverId, TREAT);
    return {};
  });
  route2("POST", "/servers/:id/pet/pat", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...everyone);
    check2(`pat:${user.id}`, 30, 1e4);
    hub.send(memberIds(serverId), { type: "group", serverId, part: "pet.pat", by: user.id });
    return {};
  });
  return {
    /** Everyone in a call, and everyone who wrote something, in the last minute. */
    minute(serverId, inCalls) {
      const wrote = one("SELECT COUNT(DISTINCT author_id) AS n FROM messages WHERE created_at > ? AND channel_id IN (SELECT id FROM channels WHERE server_id = ?)", Date.now() - 6e4, serverId).n;
      grow(serverId, inCalls + wrote);
    },
    treated: (serverId, userId) => all("SELECT 1 FROM pet_treats WHERE server_id = ? AND user_id = ? AND day = ?", serverId, userId, today()).length > 0
  };
}

// server/quests.ts
function weekOf(now2 = Date.now()) {
  const d = new Date(now2);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  return d.getTime();
}
var TEXT = "channel_id IN (SELECT id FROM channels WHERE server_id = ?1) AND created_at >= ?2";
var POOL = {
  talk: { title: (g) => `Send ${g} messages`, goal: (m) => m * 40, sql: `SELECT COUNT(*) AS n FROM messages WHERE ${TEXT}` },
  voice: { title: (g) => `Spend ${g / 60} hours in voice, added up across everyone`, goal: (m) => m * 120, sql: "SELECT SUM(n) AS n FROM group_stats WHERE server_id = ?1 AND kind = 'voice' AND day >= ?2" },
  wall: { title: (g) => `Save ${g} memories to the wall`, goal: (m) => m + 1, sql: "SELECT COUNT(*) AS n FROM memories WHERE server_id = ?1 AND saved_at >= ?2" },
  photos: { title: (g) => `Share ${g} photos or videos`, goal: (m) => m * 2, sql: `SELECT COUNT(*) AS n FROM files WHERE message_id IS NOT NULL AND type <> 'image/gif' AND (type LIKE 'image/%' OR type LIKE 'video/%') AND ${TEXT}` },
  notes: { title: (g) => `Leave ${g} voice notes for each other`, goal: (m) => m, sql: `SELECT COUNT(*) AS n FROM messages JOIN notes ON message_id = id WHERE ${TEXT}` },
  hangout: { title: (g) => `Plan a hangout that ${g} people are in for`, goal: (m) => Math.min(m, 4), sql: "SELECT MAX(n) AS n FROM (SELECT COUNT(*) AS n FROM answers JOIN hangouts ON id = hangout_id WHERE server_id = ?1 AND starts_at >= ?2 AND answer = 'in' GROUP BY hangout_id)" },
  everyone: { title: (g) => `Hear from ${g} different people`, goal: (m) => Math.max(2, Math.ceil(m * 0.75)), sql: `SELECT COUNT(DISTINCT author_id) AS n FROM messages WHERE ${TEXT}` },
  watch: { title: (g) => `Watch ${g} videos together`, goal: () => 3, sql: "SELECT SUM(n) AS n FROM group_stats WHERE server_id = ?1 AND kind = 'watch' AND day >= ?2" },
  song: { title: (g) => `Play ${g} songs with the music bot`, goal: (m) => m * 5, sql: "SELECT SUM(n) AS n FROM group_stats WHERE server_id = ?1 AND kind = 'song' AND day >= ?2" },
  react: { title: (g) => `Send ${g} reactions in voice`, goal: (m) => m * 20, sql: "SELECT SUM(n) AS n FROM group_stats WHERE server_id = ?1 AND kind = 'react' AND day >= ?2" },
  crowd: { title: (g) => `Get ${g} people into one voice channel`, goal: (m) => Math.min(m, 5), sql: "SELECT MAX(n) AS n FROM group_stats WHERE server_id = ?1 AND kind = 'crowd' AND day >= ?2" }
};
var EACH_WEEK = 3;
function pick(serverId, week) {
  let seed = serverId * 7919 + Math.round(week / 6048e5) * 104729 >>> 0;
  const left = Object.keys(POOL);
  return Array.from({ length: EACH_WEEK }, () => {
    seed = Math.imul(seed ^ seed >>> 15, 2246822519) + 3266489917 >>> 0;
    return left.splice(seed % left.length, 1)[0];
  });
}
function addQuests({ hub, all, one, run: run2, memberIds }) {
  const day = () => (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0);
  function count(serverId, kind, userId, n = 1) {
    run2(`INSERT INTO group_stats VALUES (?, ?, ?, ?, ?) ON CONFLICT DO UPDATE SET n = ${kind === "crowd" || kind === "call" ? "MAX(n, excluded.n)" : "n + excluded.n"}`, serverId, kind, userId, day(), n);
  }
  const has = (userId, item) => Boolean(one("SELECT 1 FROM unlocked WHERE user_id = ? AND item = ?", userId, item));
  function quests(serverId) {
    const week = weekOf();
    const people = memberIds(serverId);
    const m = Math.min(8, Math.max(2, people.length));
    for (const kind of pick(serverId, week)) run2("INSERT INTO quests (server_id, week, kind, goal) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING", serverId, week, kind, POOL[kind].goal(m));
    const list2 = all("SELECT kind, goal, item, done_at AS doneAt FROM quests WHERE server_id = ? AND week = ? ORDER BY rowid", serverId, week).filter((q) => POOL[q.kind]);
    const won = new Set(all("SELECT item FROM quests WHERE server_id = ? AND item IS NOT NULL", serverId).map((q) => q.item));
    const next2 = EARNED.filter((e) => !won.has(e));
    return list2.map((q) => {
      const title = POOL[q.kind].title(q.goal);
      if (q.doneAt !== null) return { title, done: q.goal, goal: q.goal, soFar: "Finished", item: q.item, finished: true };
      const done = one(POOL[q.kind].sql, serverId, week)?.n ?? 0;
      const item = next2.shift() ?? null;
      if (done < q.goal) return { title, done, goal: q.goal, soFar: soFar(q.kind, done, q.goal), item, finished: false };
      run2("UPDATE quests SET item = ?, done_at = ? WHERE server_id = ? AND week = ? AND kind = ?", item, Date.now(), serverId, week, q.kind);
      if (item) for (const id of people) {
        run2("INSERT INTO unlocked VALUES (?, ?) ON CONFLICT DO NOTHING", id, item);
        hub.send([id], { type: "unlocked", item });
      }
      hub.send(people, { type: "news", news: { serverId, tab: "play", title: "Quest finished", body: title, item } });
      hub.send(people, { type: "home.changed", serverId });
      return { title, done: q.goal, goal: q.goal, soFar: "Finished", item, finished: true };
    });
  }
  return { count, quests, has };
}
var soFar = (kind, done, goal) => kind === "voice" ? `${done < 60 ? `${done} minutes` : `${Math.floor(done / 6) / 10} hours`} of ${goal / 60} hours` : `${done} of ${goal}`;

// server/together.ts
var EVERYONE = ["owner", "admin", "member"];
var LINGER_MS = 4 * 36e5;
var loadHangouts = (all, serverId) => all(`
  SELECT id, server_id AS serverId, title, note, starts_at AS startsAt, channel_id AS channelId, created_by AS createdBy,
    (SELECT json_group_object(user_id, answer) FROM answers WHERE hangout_id = hangouts.id) AS answers
  FROM hangouts WHERE server_id = ? AND starts_at > ? ORDER BY starts_at, id`, serverId, Date.now() - LINGER_MS).map((h) => ({ ...h, answers: JSON.parse(h.answers) }));
function addTogether({ route: route2, hub, all, one, run: run2, insert, requireRole, memberIds, announceServer, announceUser, access, readMessages, unreadMentions, usersById }, quests, treated, capsules, birthdays) {
  const details = (serverId, body) => {
    const startsAt = Number(body.startsAt);
    if (!Number.isSafeInteger(startsAt) || startsAt < Date.now() - 6e4) throw new HttpError(400, "Pick a time that is still to come.");
    if (startsAt > Date.now() + 366 * 864e5) throw new HttpError(400, "Pick a time within the next year.");
    const channelId = Number(body.channelId) || null;
    if (channelId && !one("SELECT 1 FROM channels WHERE id = ? AND server_id = ? AND kind = 'voice'", channelId, serverId)) throw notFound("voice channel");
    return [text(body.title, "Title", LIMITS.hangout), text(body.note, "Details", LIMITS.topic, 0), startsAt, channelId];
  };
  const answer = (hangoutId, userId, value2) => run2("INSERT INTO answers VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET answer = excluded.answer", hangoutId, userId, value2);
  function find(id, userId, change = false) {
    const h = one("SELECT server_id AS serverId, created_by AS createdBy FROM hangouts WHERE id = ?", id);
    if (!h) throw notFound("hangout");
    requireRole(h.serverId, userId, ...change && h.createdBy !== userId ? ["owner", "admin"] : EVERYONE);
    return h.serverId;
  }
  route2("POST", "/servers/:id/hangouts", ({ user, params, body }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...EVERYONE);
    if (loadHangouts(all, serverId).length >= 50) throw new HttpError(400, "There are already 50 hangouts planned. Cancel one first.");
    const id = insert("INSERT INTO hangouts (server_id, created_by, title, note, starts_at, channel_id) VALUES (?, ?, ?, ?, ?, ?)", serverId, user.id, ...details(serverId, body));
    answer(id, user.id, "in");
    announceServer(serverId);
    return { body: { id } };
  });
  route2("PATCH", "/hangouts/:id", ({ user, params, body }) => {
    const id = Number(params[0]);
    const serverId = find(id, user.id, true);
    run2("UPDATE hangouts SET title = ?, note = ?, starts_at = ?, channel_id = ? WHERE id = ?", ...details(serverId, body), id);
    announceServer(serverId);
    return {};
  });
  route2("DELETE", "/hangouts/:id", ({ user, params }) => {
    const serverId = find(Number(params[0]), user.id, true);
    run2("DELETE FROM hangouts WHERE id = ?", Number(params[0]));
    announceServer(serverId);
    return {};
  });
  route2("PUT", "/hangouts/:id/answer", ({ user, params, body }) => {
    const serverId = find(Number(params[0]), user.id);
    if (!ANSWERS.includes(body.answer)) throw new HttpError(400, "Pick in, maybe or can't.");
    answer(Number(params[0]), user.id, body.answer);
    announceServer(serverId);
    return {};
  });
  route2("PUT", "/me/free", ({ user, body }) => {
    const minutes = Number(body.minutes);
    if (minutes !== 0 && !(Number.isInteger(minutes) && minutes >= FREE_LIMITS.min && minutes <= FREE_LIMITS.max)) throw new HttpError(400, "Pick between 5 minutes and 24 hours.");
    run2("UPDATE users SET free_until = ? WHERE id = ?", minutes ? Date.now() + minutes * 6e4 : null, user.id);
    return { body: announceUser(user.id) };
  });
  const wallChanged = (serverId, messageId) => {
    const ids = memberIds(serverId);
    hub.send(ids, { type: "message.update", message: readMessages("id = ?", messageId)[0] });
    hub.send(ids, { type: "home.changed", serverId });
  };
  function onWall(messageId, userId) {
    const message = readMessages("id = ?", messageId)[0];
    if (!message) throw notFound("message");
    const { serverId, role } = access(message.channelId, userId);
    if (serverId === null) throw new HttpError(400, "Private messages stay private, so they can't go on a memory wall.");
    return { serverId, role };
  }
  route2("PUT", "/messages/:id/memory", ({ user, params }) => {
    const id = Number(params[0]);
    const { serverId } = onWall(id, user.id);
    run2("INSERT INTO memories VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING", id, serverId, user.id, Date.now());
    wallChanged(serverId, id);
    return {};
  });
  route2("DELETE", "/messages/:id/memory", ({ user, params }) => {
    const id = Number(params[0]);
    const { serverId, role } = onWall(id, user.id);
    const saved = one("SELECT saved_by AS by FROM memories WHERE message_id = ?", id);
    if (saved && saved.by !== user.id && role === "member") throw new HttpError(403, "Only the person who saved it, or an admin, can take it down.");
    run2("DELETE FROM memories WHERE message_id = ?", id);
    wallChanged(serverId, id);
    return {};
  });
  route2("GET", "/servers/:id/home", ({ user, params }) => {
    const serverId = Number(params[0]);
    requireRole(serverId, user.id, ...EVERYONE);
    const unread = `author_id <> ? AND channel_id IN (SELECT id FROM channels WHERE server_id = ?) AND id > COALESCE((SELECT last_id FROM reads WHERE user_id = ? AND channel_id = messages.channel_id), 0)`;
    const channels = all(`SELECT channel_id AS channelId, COUNT(*) AS count, json_group_array(DISTINCT author_id) AS people FROM messages WHERE ${unread} GROUP BY channel_id`, user.id, serverId, user.id).map((c) => ({ ...c, people: JSON.parse(c.people) }));
    const mentions2 = unreadMentions(user, serverId).slice(0, 10);
    const saved = new Map(all("SELECT message_id AS id, saved_by AS savedBy, saved_at AS savedAt FROM memories WHERE server_id = ? ORDER BY saved_at DESC LIMIT 300", serverId).map((m) => [m.id, m]));
    const memories = readMessages("id IN (SELECT value FROM json_each(?))", JSON.stringify([...saved.keys()])).map((message) => {
      const { savedBy, savedAt } = saved.get(message.id);
      return { message, savedBy, savedAt };
    }).sort((a, b) => b.savedAt - a.savedAt);
    const seenAt = one("SELECT at FROM home_seen WHERE server_id = ? AND user_id = ?", serverId, user.id)?.at ?? 0;
    const home = { quests: quests(serverId), treated: treated(serverId, user.id), capsules: capsules(serverId, user.id), ...birthdays(serverId, user.id), channels, mentions: mentions2, memories, seenAt, users: usersById([...channels.flatMap((c) => c.people), ...[...mentions2, ...memories.map((m) => m.message)].map((m) => m.authorId), ...memories.map((m) => m.savedBy)]) };
    return { body: home };
  });
  route2("POST", "/servers/:id/seen", ({ user, params }) => {
    requireRole(Number(params[0]), user.id, ...EVERYONE);
    run2("INSERT INTO home_seen VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET at = excluded.at", Number(params[0]), user.id, Date.now());
    return {};
  });
}

// shared/links.ts
function songLink(text2) {
  const url2 = URL.parse(text2.trim());
  if (!url2 || !["https:", "http:"].includes(url2.protocol)) return "That isn't a link. It should start with https://";
  const host2 = url2.hostname.replace(/^(www|m|music)\.(?=youtube\.com$|soundcloud\.com$)/, "");
  const parts = url2.pathname.split("/").filter(Boolean);
  if (host2 === "youtube.com" || host2 === "youtu.be") {
    const id = host2 === "youtu.be" ? parts[0] : parts[0] === "watch" ? url2.searchParams.get("v") : ["shorts", "live", "embed"].includes(parts[0]) ? parts[1] : null;
    return id && /^[\w-]{11}$/.test(id) ? { site: "youtube", id } : "Use a link to one YouTube video.";
  }
  if (host2 === "soundcloud.com") return parts.length === 2 && parts.every((p) => /^[\w-]+$/.test(p)) && parts[1] !== "sets" ? { site: "soundcloud", id: parts.join("/") } : "Use a link to one song on SoundCloud.";
  if (host2 === "on.soundcloud.com") return "Open that link, then copy the song's full address from SoundCloud.";
  if (/(^|\.)spotify\.(com|link)$/.test(host2)) return "Spotify doesn't let bots play its songs to a group. Send the link in the chat and choose Listen together instead.";
  if (host2 === "music.apple.com") return "Apple Music doesn't let bots play its songs to a group. Try the same song from YouTube or SoundCloud.";
  return "The bot plays links from YouTube and SoundCloud. For a music file, download it and choose Add songs.";
}
var addressOf = (l) => l.site === "youtube" ? `https://www.youtube.com/watch?v=${l.id}` : `https://soundcloud.com/${l.id}`;

// server/music.ts
var QUEUE = 200;
var MusicBot = class {
  #rooms = /* @__PURE__ */ new Map();
  #changed;
  #next = 1;
  constructor(changed) {
    this.#changed = changed;
  }
  #place(p) {
    return p.position + (p.since === null ? 0 : Date.now() - p.since);
  }
  state(channelId) {
    const p = this.#rooms.get(channelId);
    return p ? { queue: p.queue, playing: p.since !== null, position: this.#place(p) } : null;
  }
  #tell(channelId) {
    const p = this.#rooms.get(channelId);
    clearTimeout(p?.timer);
    if (p && p.since !== null && p.queue[0].song.seconds) {
      p.timer = setTimeout(() => this.next(channelId), Math.max(0, p.queue[0].song.seconds * 1e3 - this.#place(p)) + 300);
      p.timer.unref();
    }
    this.#changed(channelId, this.state(channelId));
  }
  /** Returns whether there was room. */
  add(channelId, song, by, watch = false) {
    const p = this.#rooms.get(channelId) ?? { queue: [], position: 0, since: Date.now() };
    if (p.queue.length >= QUEUE) return false;
    p.queue = [...p.queue, { key: this.#next++, song, by, ...watch && { watch } }];
    this.#rooms.set(channelId, p);
    this.#tell(channelId);
    return true;
  }
  #start(channelId, queue) {
    const p = this.#rooms.get(channelId);
    if (!queue.length) return this.stop(channelId);
    Object.assign(p, { queue, position: 0, since: Date.now() });
    this.#tell(channelId);
  }
  next(channelId) {
    const p = this.#rooms.get(channelId);
    if (p) this.#start(channelId, p.queue.slice(1));
  }
  /** Someone's player found out how long a link is. The first one counts. */
  length(channelId, key2, seconds) {
    const p = this.#rooms.get(channelId);
    if (!p || p.queue[0].key !== key2 || p.queue[0].song.seconds || !(seconds > 0 && seconds < 86400)) return;
    p.queue = [{ ...p.queue[0], song: { ...p.queue[0].song, seconds } }, ...p.queue.slice(1)];
    this.#tell(channelId);
  }
  /** Someone's player reached the end. Only needed when the length isn't known. */
  ended(channelId, key2) {
    const p = this.#rooms.get(channelId);
    if (p && p.since !== null && p.queue[0].key === key2 && !p.queue[0].song.seconds && this.#place(p) > 5e3) this.next(channelId);
  }
  pause(channelId) {
    const p = this.#rooms.get(channelId);
    if (!p || p.since === null) return;
    Object.assign(p, { position: this.#place(p), since: null });
    this.#tell(channelId);
  }
  resume(channelId) {
    const p = this.#rooms.get(channelId);
    if (!p || p.since !== null) return;
    p.since = Date.now();
    this.#tell(channelId);
  }
  seek(channelId, key2, seconds) {
    const p = this.#rooms.get(channelId);
    if (!p || p.queue[0].key !== key2 || !(seconds >= 0 && seconds < (p.queue[0].song.seconds || 86400))) return;
    Object.assign(p, { position: seconds * 1e3, since: p.since === null ? null : Date.now() });
    this.#tell(channelId);
  }
  remove(channelId, gone) {
    const p = this.#rooms.get(channelId);
    if (!p?.queue.some(gone)) return;
    const queue = p.queue.filter((e) => !gone(e));
    if (gone(p.queue[0])) return this.#start(channelId, queue);
    p.queue = queue;
    this.#tell(channelId);
  }
  /** Takes songs that were deleted out of every room. */
  prune(exists) {
    for (const id of [...this.#rooms.keys()]) this.remove(id, (e) => !exists(e.song.id));
  }
  stop(channelId) {
    const p = this.#rooms.get(channelId);
    if (!p) return;
    clearTimeout(p.timer);
    this.#rooms.delete(channelId);
    this.#changed(channelId, null);
  }
};

// server/voice.ts
var Voice = class {
  #rooms = /* @__PURE__ */ new Map();
  #changed;
  constructor(changed) {
    this.#changed = changed;
  }
  rooms() {
    return [...this.#rooms.keys()];
  }
  people(channelId) {
    return [...this.#rooms.get(channelId)?.values() ?? []].map((s) => s.person);
  }
  #find(userId) {
    for (const [channelId, room] of this.#rooms) {
      const seat = room.get(userId);
      if (seat) return { channelId, room, seat };
    }
  }
  #send(ws, event) {
    if (ws.readyState === ws.OPEN) ws.send(JSON.stringify(event));
  }
  join(userId, ws, channelId, flags) {
    const before = this.#find(userId);
    if (before) {
      this.#drop(userId);
      if (before.seat.ws !== ws) this.#send(before.seat.ws, { type: "voice.ended", reason: "You joined voice in another window." });
    }
    const room = this.#rooms.get(channelId) ?? /* @__PURE__ */ new Map();
    if (room.size >= LIMITS.voice) return this.#send(ws, { type: "voice.ended", reason: `This voice channel is full. It holds ${LIMITS.voice} people.` });
    const others = this.people(channelId).map((p) => p.userId);
    this.#rooms.set(channelId, room.set(userId, { ws, person: { userId, ...flags } }));
    this.#changed(channelId, this.people(channelId));
    this.#send(ws, { type: "voice.joined", channelId, others });
  }
  #drop(userId) {
    const at = this.#find(userId);
    if (!at) return;
    at.room.delete(userId);
    if (!at.room.size) this.#rooms.delete(at.channelId);
    this.#changed(at.channelId, this.people(at.channelId));
  }
  /** Ignored when the person is connected from a different window. */
  leave(userId, ws) {
    if (this.#find(userId)?.seat.ws === ws) this.#drop(userId);
  }
  setState(userId, ws, flags) {
    const at = this.#find(userId);
    if (at?.seat.ws !== ws) return;
    Object.assign(at.seat.person, flags);
    if (!flags.screen) delete at.seat.preview;
    this.#changed(at.channelId, this.people(at.channelId));
  }
  /** Keeps the latest small picture of a shared screen. Returns where it belongs, or undefined if it isn't wanted. */
  setPreview(userId, ws, picture) {
    const at = this.#find(userId);
    if (at?.seat.ws !== ws || !at.seat.person.screen) return;
    if (typeof picture !== "string" || picture.length > LIMITS.preview || !/^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(picture)) return;
    at.seat.preview = picture;
    return at.channelId;
  }
  previews(channelId) {
    return [...this.#rooms.get(channelId)?.entries() ?? []].flatMap(([id, s]) => s.preview ? [[id, s.preview]] : []);
  }
  signal(from, ws, to, data) {
    const at = this.#find(from);
    const target = at?.seat.ws === ws && at.room.get(to);
    if (target) this.#send(target.ws, { type: "voice.signal", from, data });
  }
  where(userId, ws) {
    const at = this.#find(userId);
    return at?.seat.ws === ws ? at.channelId : void 0;
  }
  /** Ends it for everyone there. */
  end(channelId, reason) {
    for (const [userId, { ws }] of [...this.#rooms.get(channelId) ?? []]) {
      this.#drop(userId);
      this.#send(ws, { type: "voice.ended", reason });
    }
  }
  /** Removes anyone who can no longer be in the channel they're in. */
  prune(allowed) {
    for (const [channelId, room] of [...this.#rooms]) for (const [userId, { ws }] of [...room]) {
      if (allowed(channelId, userId)) continue;
      this.#drop(userId);
      this.#send(ws, { type: "voice.ended", reason: "That call is no longer available to you." });
    }
  }
};

// server/api.ts
var HttpError = class extends Error {
  status;
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
var notFound = (what) => new HttpError(404, `That ${what} doesn't exist, or you can't see it.`);
var forbidden = () => new HttpError(403, "You don't have permission to do that here.");
var MESSAGE = `id, channel_id AS channelId, author_id AS authorId, content, created_at AS createdAt, edited_at AS editedAt, everyone,
  EXISTS (SELECT 1 FROM memories WHERE message_id = messages.id) AS saved,
  EXISTS (SELECT 1 FROM missed_calls WHERE message_id = messages.id) AS missed,
  (SELECT json_group_array(json_object('id', f.id, 'name', f.name, 'type', f.type, 'size', f.size)) FROM (SELECT * FROM files WHERE message_id = messages.id ORDER BY rowid) f) AS files`;
var INVITE_MS = 7 * 24 * 3600 * 1e3;
function text(value2, label, max, min = 1) {
  const s = typeof value2 === "string" ? value2.trim() : "";
  if (s.length < min) throw new HttpError(400, `${label} can't be empty.`);
  if (s.length > max) throw new HttpError(400, `${label} can be at most ${max} characters.`);
  return s;
}
function newUsername(value2) {
  const s = text(value2, "Username", 30);
  if (!/^[a-z0-9_.]{2,30}$/i.test(s)) throw new HttpError(400, "Usernames are 2 to 30 letters, numbers, dots or underscores.");
  return s;
}
function emailAddress(value2) {
  const s = text(value2, "Email", LIMITS.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw new HttpError(400, "That doesn't look like an email address. Check it and try again.");
  return s;
}
function colour(value2) {
  if (typeof value2 !== "string" || !/^#[0-9a-f]{6}$/i.test(value2)) throw new HttpError(400, "Pick a colour for the background and the accent.");
  return value2.toLowerCase();
}
function readPicture(value2) {
  const [, base64] = typeof value2 === "string" && /^data:image\/[a-z]+;base64,([A-Za-z0-9+/]+=*)$/.exec(value2) || [];
  const data = Buffer.from(base64 ?? "", "base64");
  const start = data.toString("latin1", 0, 12);
  const type = start.startsWith("\x89PNG\r\n\n") ? "image/png" : start.startsWith("\xFF\xD8\xFF") ? "image/jpeg" : /^GIF8[79]a/.test(start) ? "image/gif" : /^RIFF.{4}WEBP$/s.test(start) ? "image/webp" : null;
  if (!type) throw new HttpError(400, "That picture couldn't be read. Use a PNG, JPG, WebP or GIF.");
  if (data.length > LIMITS.picture) throw new HttpError(413, `Pictures can be up to ${LIMITS.picture / 1024 / 1024} MB.`);
  return { type, data };
}
function readSound(value2) {
  const [, base64] = /^data:audio\/wav;base64,([A-Za-z0-9+/]+=*)$/.exec(value2) ?? [];
  const data = Buffer.from(base64 ?? "", "base64");
  if (data.length < 44 || !/^RIFF.{4}WAVEfmt $/s.test(data.toString("latin1", 0, 16))) throw new HttpError(400, "That sound couldn't be read. Pick another file.");
  if (data.length > LIMITS.sound) throw new HttpError(413, "Join sounds can be up to 5 seconds long.");
  return data;
}
function choice(value2, count) {
  if (value2 === null) return null;
  if (!Number.isInteger(value2) || value2 < 0 || value2 >= count) throw new HttpError(400, "Pick one of the colors and shapes shown.");
  return value2;
}
function oneOf(value2, list2) {
  if (value2 !== null && !list2.includes(value2)) throw new HttpError(400, "Pick one of those shown.");
  return value2;
}
function lookOf(value2) {
  if (!LOOKS.includes(value2)) throw new HttpError(400, "Pick one of the room looks shown.");
  return value2;
}
function channelName(value2, kind = "text") {
  const name = text(value2, "Channel name", LIMITS.name);
  if (kind === "voice") return name;
  const s = name.toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "");
  if (!s) throw new HttpError(400, "Channel names need at least one letter or number.");
  return s;
}
var Limiter = class {
  #hits = /* @__PURE__ */ new Map();
  check(key2, max, windowMs) {
    const now2 = Date.now();
    const recent = (this.#hits.get(key2) ?? []).filter((t) => t > now2 - windowMs);
    if (recent.length >= max) throw new HttpError(429, "You're doing that too fast. Wait a moment and try again.");
    recent.push(now2);
    this.#hits.set(key2, recent);
    if (this.#hits.size > 1e4) {
      for (const [k, v] of this.#hits) if (v[v.length - 1] < now2 - 36e5) this.#hits.delete(k);
    }
  }
};
var GOOGLE_STATE = "fm_google_state";
var GOOGLE_NEW = "fm_google_new";
function createApi(db, hub, { google, signUpsPerHour = 20, shareUrl = null, address = "", pushWith, appKey, build = "", sweep = () => {
}, backupNow, lookUp = fetch, iceServers = [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }] } = {}) {
  const limiter = new Limiter();
  const voice = new Voice((channelId, people) => {
    const row = one("SELECT server_id AS serverId FROM channels WHERE id = ?", channelId);
    if (row) hub.send(row.serverId === null ? loadDm(channelId).userIds : memberIds(row.serverId), { type: "voice.room", channelId, people });
    chess.people(channelId, people.map((p) => p.userId));
    tables.people(channelId);
    if (!people.length) {
      bot.stop(channelId);
      calls.emptied(channelId);
      board.emptied(channelId);
      quiz.emptied(channelId);
      breach.emptied(channelId);
      quiet.emptied(channelId, !row ? [] : row.serverId === null ? loadDm(channelId).userIds : memberIds(row.serverId));
    }
  });
  const bot = new MusicBot((channelId, music) => {
    const row = one("SELECT server_id AS serverId FROM channels WHERE id = ?", channelId);
    if (row) hub.send(row.serverId === null ? loadDm(channelId).userIds : memberIds(row.serverId), { type: "voice.music", channelId, music });
  });
  const SONG = "file_id AS id, title, seconds, size, added_by AS addedBy";
  const songById = (id) => one(`SELECT ${SONG}, server_id AS serverId, channel_id AS channelId FROM songs JOIN files ON id = file_id WHERE file_id = ?1
    UNION ALL SELECT ${SONG}, NULL, channel_id FROM call_songs JOIN files ON id = file_id WHERE file_id = ?1`, id);
  const pruneVoice = () => voice.prune((channelId, userId) => {
    try {
      const { serverId, readers } = access(channelId, userId);
      return serverId !== null || !readers.some((r) => apart(r, userId));
    } catch {
      return false;
    }
  });
  const prepared = keepStatements(db);
  const all = (sql, ...args) => prepared(sql).all(...args);
  const one = (sql, ...args) => prepared(sql).get(...args);
  const run2 = (sql, ...args) => prepared(sql).run(...args);
  const insert = (sql, ...args) => Number(run2(sql, ...args).lastInsertRowid);
  const readMessages = (where, ...args) => all(`SELECT ${MESSAGE} FROM messages WHERE ${where}`, ...args).map((m) => ({ ...m, files: JSON.parse(m.files), saved: Boolean(m.saved), everyone: Boolean(m.everyone), missed: Boolean(m.missed) }));
  const usersById = (ids) => all(`SELECT ${USER} FROM users WHERE id IN (SELECT value FROM json_each(?))`, JSON.stringify([...new Set(ids)]));
  const uploadCap = () => Number(one("SELECT value FROM settings WHERE key = 'uploadCap'")?.value ?? 100);
  const gifKey = () => one("SELECT value FROM settings WHERE key = 'gifKey'")?.value ?? null;
  const isHost = (userId) => one("SELECT MIN(id) AS id FROM users").id === userId;
  const roleIn = (serverId, userId) => one("SELECT role FROM members WHERE server_id = ? AND user_id = ?", serverId, userId)?.role;
  const memberIds = (serverId) => all("SELECT user_id AS id FROM members WHERE server_id = ?", serverId).map((r) => r.id);
  const serverUsers = (serverId) => all(`SELECT ${USER} FROM users WHERE id IN (SELECT user_id FROM members WHERE server_id = ?)`, serverId);
  function loadServer(id) {
    const row = one(`
      SELECT id, name, owner_id AS ownerId, upload_limit AS uploadLimit, picture AS icon, colour, shape
      FROM servers LEFT JOIN server_icons ON server_id = id WHERE id = ?`, id);
    return {
      ...row,
      uploadLimit: Math.min(row.uploadLimit ?? Infinity, uploadCap()),
      hangouts: loadHangouts(all, id),
      pet: loadPet(one, id),
      jokes: loadJokes(all, id),
      champions: loadChampions(all, id),
      channels: all("SELECT id, server_id AS serverId, name, topic, kind, look, bitrate, picture AS banner FROM channels LEFT JOIN channel_banners ON channel_id = id WHERE server_id = ? ORDER BY id", id),
      members: all("SELECT user_id AS userId, role FROM members WHERE server_id = ? ORDER BY joined_at, user_id", id)
    };
  }
  function loadDm(id) {
    return {
      id,
      userIds: all("SELECT user_id AS id FROM dm_members WHERE channel_id = ?", id).map((r) => r.id),
      lastMessageId: one("SELECT MAX(id) AS id FROM messages WHERE channel_id = ?", id)?.id ?? 0
    };
  }
  function audienceOf(userId) {
    return all(`
      SELECT user_id AS id FROM members WHERE server_id IN (SELECT server_id FROM members WHERE user_id = ?1)
      UNION SELECT user_id FROM dm_members WHERE channel_id IN (SELECT channel_id FROM dm_members WHERE user_id = ?1)
      UNION SELECT IIF(low_id = ?1, high_id, low_id) FROM friends WHERE accepted = 1 AND (low_id = ?1 OR high_id = ?1)
      UNION SELECT ?1`, userId).map((r) => r.id);
  }
  const pair = (a, b) => [Math.min(a, b), Math.max(a, b)];
  const friendship = (a, b) => one("SELECT asked_by AS askedBy, accepted FROM friends WHERE low_id = ? AND high_id = ?", ...pair(a, b));
  const friendsOf = (userId) => all(`
    SELECT IIF(low_id = ?1, high_id, low_id) AS userId, CASE WHEN accepted THEN 'friends' WHEN asked_by = ?1 THEN 'outgoing' ELSE 'incoming' END AS status
    FROM friends WHERE low_id = ?1 OR high_id = ?1`, userId);
  const sharesServer = (a, b) => Boolean(one("SELECT 1 FROM members x JOIN members y ON y.server_id = x.server_id WHERE x.user_id = ? AND y.user_id = ?", a, b));
  const blockedBy = (userId) => all("SELECT blocked_id AS id FROM blocks WHERE user_id = ?", userId).map((r) => r.id);
  const apart = (a, b) => Boolean(one("SELECT 1 FROM blocks WHERE (user_id = ?1 AND blocked_id = ?2) OR (user_id = ?2 AND blocked_id = ?1)", a, b));
  function checkTogether(me, other2) {
    if (!apart(me, other2.id)) return;
    throw new HttpError(403, blockedBy(me).includes(other2.id) ? `You blocked ${other2.displayName}. Unblock them first.` : `${other2.displayName} isn't taking messages or requests from you right now.`);
  }
  function accountOf(userId) {
    const row = one("SELECT email, theme, google_sub IS NOT NULL AS google, password_hash <> '' AS hasPassword FROM users WHERE id = ?", userId);
    return { host: isHost(userId), email: row.email, google: Boolean(row.google), hasPassword: Boolean(row.hasPassword), recovery: recovery.has(userId), theme: row.theme ? JSON.parse(row.theme) : DEFAULT_THEME };
  }
  const findUser = (value2) => {
    const username = text(value2, "Name", LIMITS.name).replace(/^@/, "");
    const user = one(`SELECT ${USER} FROM users WHERE username = ?`, username);
    if (user) return user;
    const named = all(`SELECT ${USER} FROM users WHERE display_name = ? COLLATE NOCASE LIMIT 2`, username);
    if (named.length > 1) throw new HttpError(409, `More than one person is called "${username}". Ask for their username.`);
    if (!named.length) throw new HttpError(404, `No one here is called "${username}". They need an account on the same FRIENDMEET as you.`);
    return named[0];
  };
  function access(channelId, userId) {
    const row = one("SELECT server_id AS serverId FROM channels WHERE id = ?", channelId);
    if (!row) throw notFound("channel");
    if (row.serverId !== null) {
      const role = roleIn(row.serverId, userId);
      if (!role) throw notFound("channel");
      return { serverId: row.serverId, role, readers: memberIds(row.serverId) };
    }
    const readers = loadDm(channelId).userIds;
    if (!readers.includes(userId)) throw notFound("channel");
    return { serverId: null, role: "member", readers };
  }
  function requireRole(serverId, userId, ...allowed) {
    const role = roleIn(serverId, userId);
    if (!role) throw notFound("server");
    if (!allowed.includes(role)) throw forbidden();
    return role;
  }
  const kindOf = (channelId) => one("SELECT kind FROM channels WHERE id = ?", channelId)?.kind;
  function serverOfChannel(channelId, userId) {
    const { serverId } = access(channelId, userId);
    if (serverId === null) throw forbidden();
    requireRole(serverId, userId, "owner", "admin");
    return serverId;
  }
  function findInvite(code) {
    const row = one(`
      SELECT s.id AS serverId, s.name, (SELECT COUNT(*) FROM members WHERE server_id = s.id) AS members
      FROM invites i JOIN servers s ON s.id = i.server_id WHERE i.code = ? AND i.expires_at > ?`, code, Date.now());
    if (!row) throw new HttpError(404, "That invite has expired or was typed wrong. Ask for a new one.");
    return row;
  }
  function announceServer(id) {
    const server = loadServer(id);
    const users = serverUsers(id);
    const ids = users.map((u) => u.id);
    hub.send(ids, { type: "server.upsert", server, users, online: ids.filter((u) => hub.isOnline(u)) });
    return server;
  }
  function announceDm(id, to) {
    const dm = loadDm(id);
    const users = dm.userIds.map((u) => one(`SELECT ${USER} FROM users WHERE id = ?`, u));
    hub.send(to, { type: "dm.upsert", dm, users, online: dm.userIds.filter((u) => hub.isOnline(u)) });
    return { dm, users };
  }
  function announceFriends(a, b) {
    for (const [me, other2] of [[a, b], [b, a]]) {
      const friend = friendsOf(me).find((f) => f.userId === other2);
      const user = one(`SELECT ${USER} FROM users WHERE id = ?`, other2);
      hub.send([me], { type: "friend.upsert", friend, user, online: friend.status === "friends" && hub.isOnline(other2) });
    }
  }
  const markRead = (userId, channelId, messageId) => run2(`
    INSERT INTO reads VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET last_id = MAX(last_id, excluded.last_id)`, userId, channelId, messageId);
  const unreadMentions = (user, serverId) => readMessages(`author_id <> ?1 AND author_id NOT IN (SELECT blocked_id FROM blocks WHERE user_id = ?1) AND (everyone OR instr(lower(content), ?2))
    AND channel_id IN (SELECT c.id FROM channels c JOIN members m ON m.server_id = c.server_id WHERE m.user_id = ?1 AND (?3 = 0 OR c.server_id = ?3))
    AND id > COALESCE((SELECT last_id FROM reads WHERE user_id = ?1 AND channel_id = messages.channel_id), 0) ORDER BY id DESC LIMIT 500`, user.id, `@${user.username.toLowerCase()}`, serverId ?? 0).filter((m) => mentions(m, user.username));
  function bootstrap(me) {
    const audience = audienceOf(me.id);
    const friends = friendsOf(me.id);
    const blocked = blockedBy(me.id);
    const unread = all(`
      SELECT m.channel_id AS id, COUNT(*) AS n FROM messages m
      LEFT JOIN reads r ON r.channel_id = m.channel_id AND r.user_id = ?1
      WHERE m.author_id <> ?1 AND m.author_id NOT IN (SELECT blocked_id FROM blocks WHERE user_id = ?1) AND m.id > COALESCE(r.last_id, 0) AND m.channel_id IN (
        SELECT c.id FROM channels c JOIN members mm ON mm.server_id = c.server_id WHERE mm.user_id = ?1
        UNION SELECT channel_id FROM dm_members WHERE user_id = ?1)
      GROUP BY m.channel_id`, me.id);
    const mentioned2 = {};
    for (const m of unreadMentions(me)) mentioned2[m.channelId] = (mentioned2[m.channelId] ?? 0) + 1;
    const rooms = all("SELECT c.id FROM channels c JOIN members m ON m.server_id = c.server_id WHERE m.user_id = ?1 AND c.kind = 'voice' UNION SELECT channel_id FROM dm_members WHERE user_id = ?1", me.id);
    return {
      me,
      friends,
      blocked,
      mentioned: mentioned2,
      account: accountOf(me.id),
      users: all(`SELECT ${USER} FROM users WHERE id IN (SELECT value FROM json_each(?))`, JSON.stringify([...audience, ...friends.map((f) => f.userId), ...blocked])),
      servers: all("SELECT server_id AS id FROM members WHERE user_id = ? ORDER BY joined_at, server_id", me.id).map((r) => loadServer(r.id)),
      dms: all("SELECT channel_id AS id FROM dm_members WHERE user_id = ?", me.id).map((r) => loadDm(r.id)),
      unread: Object.fromEntries(unread.map((u) => [u.id, u.n])),
      online: audience.filter((id) => hub.isOnline(id)),
      quiet: quiet.load(rooms.map((c) => c.id)),
      music: Object.fromEntries(rooms.flatMap((c) => {
        const m = bot.state(c.id);
        return m ? [[c.id, m]] : [];
      })),
      previews: Object.fromEntries(rooms.flatMap((c) => voice.previews(c.id))),
      voice: Object.fromEntries(rooms.map((c) => [c.id, voice.people(c.id)]).filter(([, p]) => p.length)),
      ringing: calls.ringing(me.id),
      iceServers,
      shareUrl,
      build,
      uploadCap: uploadCap(),
      gifKey: gifKey(),
      unlocked: all("SELECT item FROM unlocked WHERE user_id = ?", me.id).map((u) => u.item)
    };
  }
  const routes2 = [];
  const route2 = (method, path, handle, open = false) => routes2.push({ method, pattern: new RegExp(`^/api${path.replace(/:id/g, "(\\d{1,15})").replace(/:code/g, "([\\w-]{1,50})")}$`), handle, open });
  const recovery = addRecovery({ route: route2, hub, one, run: run2 }, db, limiter, { isHost, onThisComputer: (r) => Boolean(appKey) && !r.remote && r.appKey === appKey, changed: (id) => hub.send([id], { type: "account.update", account: accountOf(id) }) });
  const checkInvited = (remote, code) => {
    if (remote && !one("SELECT 1 FROM invites WHERE code = ? AND expires_at > ?", String(code ?? ""), Date.now())) throw new HttpError(403, "You need an invite link from a friend to create an account.");
  };
  const checkFree = (username) => {
    if (one("SELECT 1 FROM users WHERE username = ?", username)) throw new HttpError(409, "That username is taken. Try another.");
  };
  route2("GET", "/sign-in-options", ({ remote }) => ({ body: { google: Boolean(google), inviteOnly: remote } }), true);
  route2("POST", "/register", async ({ body, ip, remote }) => {
    checkInvited(remote, body.invite);
    limiter.check(`register:${ip}`, signUpsPerHour, 36e5);
    const username = newUsername(body.username);
    const email = emailAddress(body.email);
    const displayName = text(body.displayName || username, "Display name", LIMITS.name);
    const hash = await newPassword(body.password);
    checkFree(username);
    if (one("SELECT 1 FROM users WHERE email = ?", email)) throw new HttpError(409, "That email already has an account. Sign in instead.");
    const id = insert("INSERT INTO users (username, display_name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)", username, displayName, email, hash, Date.now());
    return { body: { recovery: recovery.giveCode(id) }, setToken: createSession(db, id) };
  }, true);
  async function byPassword(body, ip) {
    const login = typeof body.login === "string" ? body.login.trim().slice(0, LIMITS.email) : "";
    limiter.check(`login:${ip}`, 30, 6e4);
    limiter.check(`login:${ip}:${login.toLowerCase()}`, 8, 6e4);
    const row = one("SELECT id, password_hash AS hash, google_sub AS google FROM users WHERE username = ?1 OR email = ?1", login);
    const password = typeof body.password === "string" ? body.password.slice(0, LIMITS.passwordMax) : "";
    if (!await checkPassword(password, row?.hash)) throw new HttpError(401, "That sign-in and password don't match an account.");
    return row;
  }
  route2("POST", "/login", async ({ body, ip }) => ({ body: {}, setToken: createSession(db, (await byPassword(body, ip)).id) }), true);
  const phoneCodes = new Notes();
  const newestCode = /* @__PURE__ */ new Map();
  route2("POST", "/phone-code", ({ user }) => {
    limiter.check(`phone:${user.id}`, 20, 6e4);
    phoneCodes.take(newestCode.get(user.id) ?? null);
    const code = phoneCodes.add(user.id);
    newestCode.set(user.id, code);
    return { body: { code } };
  });
  const whose = (code, ip) => {
    limiter.check(`phone-code:${ip}`, 30, 6e4);
    const id = phoneCodes.peek(code);
    const person = id && one("SELECT id, username, display_name AS displayName FROM users WHERE id = ?", id);
    if (!person) throw new HttpError(410, "This code has run out or was already used. Show a new one on your computer and scan that.");
    return person;
  };
  route2("GET", "/phone-code/:code", ({ params, ip }) => ({ body: whose(params[0], ip) }), true);
  route2("POST", "/phone-code/:code", ({ params, ip }) => {
    const { id } = whose(params[0], ip);
    phoneCodes.take(params[0]);
    return { body: {}, setToken: createSession(db, id) };
  }, true);
  route2("POST", "/logout", ({ user, token }) => {
    run2("DELETE FROM sessions WHERE token_hash = ?", hashToken(token));
    hub.closeSession(user.id, hashToken(token));
    return { body: {}, setToken: null };
  });
  if (google) {
    let settle3 = function(profile, next2, linkUserId) {
      const known = one("SELECT id FROM users WHERE google_sub = ?", profile.sub);
      if (linkUserId !== null) {
        if (known && known.id !== linkUserId) return { problem: "linked-elsewhere" };
        run2("UPDATE users SET google_sub = ? WHERE id = ?", profile.sub, linkUserId);
        hub.send([linkUserId], { type: "account.update", account: accountOf(linkUserId) });
        return { next: "/" };
      }
      if (known) return { next: next2, token: createSession(db, known.id) };
      return { next: "/finish", newcomer: google.newcomers.add({ ...profile, next: next2, existing: Boolean(one("SELECT 1 FROM users WHERE email = ?", profile.email)) }) };
    };
    var settle2 = settle3;
    const failed = (reason) => ({ redirect: `/?problem=${reason}`, setCookie: { name: GOOGLE_STATE, value: "" } });
    route2("GET", "/google/start", ({ user, query, ip }) => {
      limiter.check(`google:${ip}`, 60, 6e4);
      const invite = query.get("invite") ?? "";
      const app2 = query.get("app") ?? "";
      const { state, url: url2 } = google.start(/^[\w-]{1,40}$/.test(invite) ? `/invite/${invite}` : "/", query.has("link") && user ? user.id : null, /^[\w-]{43}$/.test(app2) ? app2 : null);
      return { redirect: url2, setCookie: { name: GOOGLE_STATE, value: state } };
    }, true);
    route2("GET", "/google/callback", async ({ user, query, cookie }) => {
      if (query.get("error")) return failed("cancelled");
      const done = await google.finish(query, cookie(GOOGLE_STATE)).catch((err) => {
        console.error(err);
        return null;
      });
      if (!done) return failed("google");
      const clear = { name: GOOGLE_STATE, value: "" };
      const { profile, trip } = done;
      if (trip.app) return { redirect: `/open-app/${google.holdForApp(profile, trip.next, trip.app)}`, setCookie: clear };
      if (trip.linkUserId !== null && user?.id !== trip.linkUserId) return failed("google");
      const r = settle3(profile, trip.next, trip.linkUserId);
      if ("problem" in r) return failed(r.problem);
      return { redirect: r.next, setToken: r.token, setCookie: r.newcomer ? { name: GOOGLE_NEW, value: r.newcomer } : clear };
    }, true);
    route2("POST", "/google/collect", ({ user, body, ip }) => {
      limiter.check(`google:${ip}`, 60, 6e4);
      const held = google.collectForApp(String(body.code), String(body.verifier));
      if (!held) throw new HttpError(410, "That took too long. Sign in with Google again.");
      const r = settle3(held.profile, held.next, user?.id ?? null);
      if ("problem" in r) return { body: { next: `/?problem=${r.problem}` } };
      return { body: { next: r.next }, setToken: r.token, setCookie: r.newcomer ? { name: GOOGLE_NEW, value: r.newcomer } : void 0 };
    }, true);
    const newcomer = (cookie) => {
      const found = google.newcomers.peek(cookie(GOOGLE_NEW));
      if (!found) throw new HttpError(410, "That took too long. Sign in with Google again.");
      return found;
    };
    route2("GET", "/google/new", ({ cookie }) => {
      const { name, email, existing } = newcomer(cookie);
      return { body: { name: name.slice(0, LIMITS.name), email, existing: Boolean(existing) } };
    }, true);
    route2("POST", "/google/link", async ({ cookie, body, ip }) => {
      const { sub, next: next2 } = newcomer(cookie);
      const row = await byPassword(body, ip);
      if (row.google && row.google !== sub) throw new HttpError(409, "That account is already connected to a different Google account.");
      if (one("SELECT 1 FROM users WHERE google_sub = ? AND id <> ?", sub, row.id)) throw new HttpError(409, "That Google account is already connected to someone else here.");
      run2("UPDATE users SET google_sub = ? WHERE id = ?", sub, row.id);
      google.newcomers.take(cookie(GOOGLE_NEW));
      hub.send([row.id], { type: "account.update", account: accountOf(row.id) });
      return { body: { next: next2 }, setToken: createSession(db, row.id), setCookie: { name: GOOGLE_NEW, value: "" } };
    }, true);
    route2("POST", "/google/new", ({ cookie, body, ip, remote }) => {
      const { sub, email, next: next2 } = newcomer(cookie);
      checkInvited(remote, next2.split("/")[2]);
      const username = newUsername(body.username);
      const displayName = text(body.displayName || username, "Display name", LIMITS.name);
      checkFree(username);
      if (one("SELECT 1 FROM users WHERE google_sub = ? OR email = ?", sub, email)) throw new HttpError(409, "That Google account is already signed up. Sign in again.");
      limiter.check(`register:${ip}`, signUpsPerHour, 36e5);
      const id = insert("INSERT INTO users (username, display_name, email, google_sub, password_hash, created_at) VALUES (?, ?, ?, ?, '', ?)", username, displayName, email, sub, Date.now());
      google.newcomers.take(cookie(GOOGLE_NEW));
      return { body: { next: next2 }, setToken: createSession(db, id), setCookie: { name: GOOGLE_NEW, value: "" } };
    }, true);
  }
  route2("GET", "/bootstrap", ({ user, token }) => ({ body: bootstrap(user), setToken: renewSession(db, token) ? token : void 0 }));
  route2("PATCH", "/me", ({ user, body }) => {
    limiter.check(`profile:${user.id}`, 20, 6e4);
    if (body.displayName === void 0) body.displayName = user.displayName;
    saveProfile(user.id, body);
    return { body: announceUser(user.id) };
  });
  function announceUser(id) {
    const updated = one(`SELECT ${USER} FROM users WHERE id = ?`, id);
    hub.send(audienceOf(id), { type: "user.update", user: updated });
    return updated;
  }
  function saveProfile(userId, body) {
    const changes = {};
    if (body.displayName !== void 0) changes.display_name = text(body.displayName, "Display name", LIMITS.name);
    if (body.pronouns !== void 0) changes.pronouns = text(body.pronouns, "Pronouns", LIMITS.pronouns, 0);
    if (body.status !== void 0) changes.status = text(body.status, "Status", LIMITS.status, 0);
    if (body.bio !== void 0) changes.bio = text(body.bio, "About you", LIMITS.bio, 0);
    if (body.birthday !== void 0) {
      if (body.birthday !== null && !validBirthday(body.birthday)) throw new HttpError(400, "Pick a real month and day.");
      changes.birthday = body.birthday;
    }
    if (body.colour !== void 0) changes.colour = choice(body.colour, LIMITS.colours);
    if (body.shape !== void 0) changes.shape = choice(body.shape, LIMITS.shapes);
    if (body.outline !== void 0) changes.outline = oneOf(body.outline, OUTLINES);
    if (body.bannerArt !== void 0) changes.banner_art = oneOf(body.bannerArt, BANNER_ART);
    const sound = typeof body.joinSound === "string" && body.joinSound.startsWith("data:") ? readSound(body.joinSound) : null;
    if (sound) changes.join_sound = randomBytes5(12).toString("base64url");
    else if (body.joinSound !== void 0) changes.join_sound = oneOf(body.joinSound, JOIN_SOUNDS);
    for (const item of [changes.outline, changes.banner_art]) if (EARNED.includes(item) && !has(userId, item)) throw new HttpError(403, "Finish a group quest to unlock that one.");
    const drawn = body.outlineArt === void 0 ? void 0 : body.outlineArt === null ? null : readPicture(body.outlineArt);
    if (drawn && drawn.data.length > LIMITS.outline) throw new HttpError(413, `Outlines can be up to ${LIMITS.outline / 1024} KB.`);
    if (drawn) changes.outline = null;
    const undraw = drawn !== void 0 || Boolean(changes.outline);
    if (undraw) changes.outline_art = drawn ? randomBytes5(12).toString("base64url") : null;
    if (changes.banner_art) body = { ...body, banner: null };
    else if (body.banner) changes.banner_art = null;
    const pictures = ["avatar", "banner"].filter((slot) => body[slot] !== void 0).map((slot) => ({ slot, picture: body[slot] === null ? null : readPicture(body[slot]) }));
    transaction(db, () => {
      for (const { slot, picture } of pictures) {
        run2("DELETE FROM pictures WHERE user_id = ? AND slot = ?", userId, slot);
        changes[slot] = picture && randomBytes5(12).toString("base64url");
        if (picture) db.prepare("INSERT INTO pictures VALUES (?, ?, ?, ?, ?)").run(changes[slot], userId, slot, picture.type, picture.data);
      }
      if (changes.join_sound !== void 0) run2("DELETE FROM join_sounds WHERE user_id = ?", userId);
      if (sound) db.prepare("INSERT INTO join_sounds VALUES (?, ?, ?)").run(userId, changes.join_sound, sound);
      if (undraw) run2("DELETE FROM outline_pictures WHERE user_id = ?", userId);
      if (drawn) db.prepare("INSERT INTO outline_pictures VALUES (?, ?, ?, ?)").run(userId, changes.outline_art, drawn.type, drawn.data);
      const columns = Object.keys(changes);
      if (columns.length) run2(`UPDATE users SET ${columns.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`, ...Object.values(changes), userId);
    });
  }
  route2("GET", "/pictures/:code", ({ params }) => {
    const file = one("SELECT type, data FROM pictures WHERE id = ?", params[0]) ?? one("SELECT type, data FROM server_icons WHERE picture = ?", params[0]) ?? one("SELECT type, data FROM channel_banners WHERE picture = ?", params[0]) ?? one("SELECT type, data FROM outline_pictures WHERE picture = ?", params[0]);
    if (!file) throw notFound("picture");
    return { file };
  });
  route2("GET", "/sounds/:code", ({ params }) => {
    const found = one("SELECT data FROM join_sounds WHERE sound = ?", params[0]);
    if (!found) throw notFound("sound");
    return { file: { type: "audio/wav", data: found.data } };
  });
  route2("PUT", "/me/theme", ({ user, body }) => {
    run2("UPDATE users SET theme = ? WHERE id = ?", JSON.stringify({ background: colour(body.background), accent: colour(body.accent) }), user.id);
    hub.send([user.id], { type: "account.update", account: accountOf(user.id) });
    return { body: {} };
  });
  route2("PUT", "/me/email", async ({ user, body }) => {
    limiter.check(`email:${user.id}`, 8, 6e4);
    const email = emailAddress(body.email);
    const { hash } = one("SELECT password_hash AS hash FROM users WHERE id = ?", user.id);
    if (!await checkPassword(typeof body.password === "string" ? body.password.slice(0, LIMITS.passwordMax) : "", hash)) throw new HttpError(403, "That password isn't right.");
    if (one("SELECT 1 FROM users WHERE email = ? AND id <> ?", email, user.id)) throw new HttpError(409, "Another account already uses that email.");
    run2("UPDATE users SET email = ? WHERE id = ?", email, user.id);
    hub.send([user.id], { type: "account.update", account: accountOf(user.id) });
    return { body: {} };
  });
  route2("POST", "/friends", ({ user, body }) => {
    limiter.check(`friend:${user.id}`, 20, 6e4);
    const other2 = findUser(body.username);
    if (other2.id === user.id) throw new HttpError(400, "That's you. Enter a friend's username.");
    checkTogether(user.id, other2);
    const existing = friendship(user.id, other2.id);
    if (existing?.accepted) throw new HttpError(409, `You and ${other2.displayName} are already friends.`);
    if (existing?.askedBy === user.id) throw new HttpError(409, `You've already asked ${other2.displayName}. They need to accept.`);
    if (existing) run2("UPDATE friends SET accepted = 1 WHERE low_id = ? AND high_id = ?", ...pair(user.id, other2.id));
    else run2("INSERT INTO friends (low_id, high_id, asked_by) VALUES (?, ?, ?)", ...pair(user.id, other2.id), user.id);
    announceFriends(user.id, other2.id);
    return { body: { displayName: other2.displayName, friends: Boolean(existing) } };
  });
  route2("POST", "/friends/:id/accept", ({ user, params }) => {
    const other2 = Number(params[0]);
    const existing = friendship(user.id, other2);
    if (!existing || existing.askedBy === user.id) throw notFound("friend request");
    run2("UPDATE friends SET accepted = 1 WHERE low_id = ? AND high_id = ?", ...pair(user.id, other2));
    announceFriends(user.id, other2);
    return { body: {} };
  });
  route2("DELETE", "/friends/:id", ({ user, params }) => {
    const other2 = Number(params[0]);
    run2("DELETE FROM friends WHERE low_id = ? AND high_id = ?", ...pair(user.id, other2));
    hub.send([user.id], { type: "friend.remove", userId: other2 });
    hub.send([other2], { type: "friend.remove", userId: user.id });
    return { body: {} };
  });
  route2("PUT", "/blocks/:id", ({ user, params }) => {
    const other2 = Number(params[0]);
    if (other2 === user.id) throw new HttpError(400, "You can't block yourself.");
    if (!one("SELECT 1 FROM users WHERE id = ?", other2)) throw notFound("person");
    transaction(db, () => {
      run2("INSERT INTO blocks VALUES (?, ?) ON CONFLICT DO NOTHING", user.id, other2);
      run2("DELETE FROM friends WHERE low_id = ? AND high_id = ?", ...pair(user.id, other2));
    });
    hub.send([user.id], { type: "friend.remove", userId: other2 });
    hub.send([other2], { type: "friend.remove", userId: user.id });
    hub.send([user.id], { type: "blocked", blocked: blockedBy(user.id) });
    pruneVoice();
    return {};
  });
  route2("DELETE", "/blocks/:id", ({ user, params }) => {
    run2("DELETE FROM blocks WHERE user_id = ? AND blocked_id = ?", user.id, Number(params[0]));
    hub.send([user.id], { type: "blocked", blocked: blockedBy(user.id) });
    return {};
  });
  route2("POST", "/servers", ({ user, body }) => {
    const name = text(body.name, "Server name", LIMITS.name);
    limiter.check(`server:${user.id}`, 20, 36e5);
    const id = transaction(db, () => {
      const serverId = insert("INSERT INTO servers (name, owner_id, created_at) VALUES (?, ?, ?)", name, user.id, Date.now());
      run2("INSERT INTO members VALUES (?, ?, ?, ?)", serverId, user.id, "owner", Date.now());
      run2("INSERT INTO channels (server_id, name, created_at) VALUES (?, ?, ?)", serverId, "general", Date.now());
      run2("INSERT INTO channels (server_id, name, kind, bitrate, created_at) VALUES (?, 'Lounge', 'voice', 128, ?)", serverId, Date.now());
      return serverId;
    });
    return { body: announceServer(id) };
  });
  route2("PATCH", "/servers/:id", ({ user, params, body }) => {
    const id = Number(params[0]);
    requireRole(id, user.id, "owner", "admin");
    const name = text(body.name, "Server name", LIMITS.name);
    const shape = body.shape === void 0 ? void 0 : choice(body.shape, LIMITS.shapes);
    const colour2 = body.colour === void 0 ? void 0 : choice(body.colour, LIMITS.colours);
    const picture = body.icon === void 0 ? void 0 : body.icon === null ? null : readPicture(body.icon);
    if (body.uploadLimit !== void 0) {
      const limit = Number(body.uploadLimit);
      if (!UPLOAD_SIZES.includes(limit) || limit > uploadCap()) throw new HttpError(400, `Uploads here can be up to ${uploadCap()} MB.`);
      run2("UPDATE servers SET upload_limit = ? WHERE id = ?", limit, id);
    }
    transaction(db, () => {
      run2("UPDATE servers SET name = ? WHERE id = ?", name, id);
      run2("INSERT OR IGNORE INTO server_icons (server_id) VALUES (?)", id);
      if (shape !== void 0) run2("UPDATE server_icons SET shape = ? WHERE server_id = ?", shape, id);
      if (colour2 !== void 0) run2("UPDATE server_icons SET colour = ? WHERE server_id = ?", colour2, id);
      if (picture !== void 0) db.prepare("UPDATE server_icons SET picture = ?, type = ?, data = ? WHERE server_id = ?").run(picture && randomBytes5(12).toString("base64url"), picture && picture.type, picture && picture.data, id);
    });
    return { body: announceServer(id) };
  });
  route2("DELETE", "/servers/:id", ({ user, params }) => {
    const id = Number(params[0]);
    requireRole(id, user.id, "owner");
    const ids = memberIds(id);
    run2("DELETE FROM channels WHERE id IN (SELECT channel_id FROM capsules WHERE server_id = ? UNION SELECT channel_id FROM places WHERE server_id = ? UNION SELECT channel_id FROM rooms WHERE server_id = ?)", id, id, id);
    run2("DELETE FROM servers WHERE id = ?", id);
    sweep();
    pruneVoice();
    hub.send(ids, { type: "server.remove", id });
    return { body: {} };
  });
  route2("PATCH", "/servers/:id/members/:id", ({ user, params, body }) => {
    const [id, target] = params.map(Number);
    requireRole(id, user.id, "owner");
    if (body.role !== "admin" && body.role !== "member") throw new HttpError(400, "Pick admin or member.");
    const current = roleIn(id, target);
    if (!current) throw notFound("member");
    if (current === "owner") throw new HttpError(400, "The owner's role can't be changed.");
    run2("UPDATE members SET role = ? WHERE server_id = ? AND user_id = ?", body.role, id, target);
    return { body: announceServer(id) };
  });
  route2("DELETE", "/servers/:id/members/:id", ({ user, params }) => {
    const [id, target] = params.map(Number);
    const mine = requireRole(id, user.id, "owner", "admin", "member");
    const theirs = roleIn(id, target);
    if (!theirs) throw notFound("member");
    if (theirs === "owner") throw new HttpError(400, "The owner can't leave. Delete the server instead.");
    if (target !== user.id && mine !== "owner" && !(mine === "admin" && theirs === "member")) throw forbidden();
    takeOut(id, target);
    return { body: {} };
  });
  function takeOut(id, target) {
    run2("DELETE FROM members WHERE server_id = ? AND user_id = ?", id, target);
    hub.send([target], { type: "server.remove", id });
    pruneVoice();
    announceServer(id);
  }
  route2("GET", "/servers/:id/bans", ({ user, params }) => {
    const id = Number(params[0]);
    requireRole(id, user.id, "owner", "admin");
    return { body: usersById(all("SELECT user_id AS id FROM bans WHERE server_id = ?", id).map((b) => b.id)) };
  });
  route2("PUT", "/servers/:id/bans/:id", ({ user, params }) => {
    const [id, target] = params.map(Number);
    const mine = requireRole(id, user.id, "owner", "admin");
    const theirs = roleIn(id, target);
    if (!theirs) throw notFound("member");
    if (target === user.id || theirs === "owner" || mine === "admin" && theirs === "admin") throw forbidden();
    transaction(db, () => {
      run2("INSERT INTO bans VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING", id, target, user.id, Date.now());
      run2("DELETE FROM invites WHERE server_id = ? AND created_by = ?", id, target);
    });
    takeOut(id, target);
    return {};
  });
  route2("DELETE", "/servers/:id/bans/:id", ({ user, params }) => {
    const [id, target] = params.map(Number);
    requireRole(id, user.id, "owner", "admin");
    run2("DELETE FROM bans WHERE server_id = ? AND user_id = ?", id, target);
    return {};
  });
  route2("POST", "/servers/:id/invites", ({ user, params }) => {
    const id = Number(params[0]);
    requireRole(id, user.id, "owner", "admin", "member");
    limiter.check(`invite:${user.id}`, 30, 36e5);
    const code = randomBytes5(9).toString("base64url");
    run2("DELETE FROM invites WHERE expires_at < ?", Date.now());
    run2("INSERT INTO invites VALUES (?, ?, ?, ?)", code, id, user.id, Date.now() + INVITE_MS);
    return { body: { code, expiresAt: Date.now() + INVITE_MS } };
  });
  route2("GET", "/invites/:code", ({ params }) => {
    const { name, members } = findInvite(params[0]);
    return { body: { name, members } };
  }, true);
  route2("POST", "/invites/:code/join", ({ user, params }) => {
    const { serverId } = findInvite(params[0]);
    if (roleIn(serverId, user.id)) return { body: loadServer(serverId) };
    return { body: joinServer(user.id, serverId) };
  });
  function joinServer(userId, serverId) {
    if (one("SELECT 1 FROM bans WHERE server_id = ? AND user_id = ?", serverId, userId)) throw new HttpError(403, "You can't join this server. An admin there has banned you.");
    transaction(db, () => {
      run2("INSERT INTO members VALUES (?, ?, ?, ?)", serverId, userId, "member", Date.now());
      run2(`INSERT INTO reads SELECT ?1, c.id, (SELECT MAX(id) FROM messages WHERE channel_id = c.id) FROM channels c
        WHERE c.server_id = ?2 AND EXISTS (SELECT 1 FROM messages WHERE channel_id = c.id)
        ON CONFLICT DO UPDATE SET last_id = excluded.last_id`, userId, serverId);
    });
    return announceServer(serverId);
  }
  route2("POST", "/account/export", ({ user, ...r }) => {
    if (!appKey || r.remote || r.appKey !== appKey) throw forbidden();
    const { hash } = one("SELECT password_hash AS hash FROM users WHERE id = ?", user.id);
    const { email, theme } = accountOf(user.id);
    const { colour: color, shape, pronouns, status, bio, outline, bannerArt } = user;
    const pictures = all("SELECT slot, type, data FROM pictures WHERE user_id = ?1 AND length(data) < 300000 UNION ALL SELECT 'outlineArt', type, data FROM outline_pictures WHERE user_id = ?1", user.id).map((p) => [p.slot, `data:${p.type};base64,${Buffer.from(p.data).toString("base64")}`]);
    return { body: { username: user.username, displayName: user.displayName, email, theme, passwordHash: hash, profile: { colour: color, shape, pronouns, status, bio, outline, bannerArt, ...Object.fromEntries(pictures) } } };
  });
  route2("POST", "/account/import", ({ body, ip }) => {
    limiter.check(`register:${ip}`, signUpsPerHour, 36e5);
    const { serverId } = findInvite(String(body.invite ?? ""));
    const username = newUsername(body.username);
    const displayName = text(body.displayName, "Display name", LIMITS.name);
    const email = body.email ? emailAddress(body.email) : null;
    const passwordHash = String(body.passwordHash);
    if (!/^[0-9a-f]{32}:[0-9a-f]{64}$/.test(passwordHash)) throw new HttpError(400, "That account can't be brought along.");
    const given = body.theme ?? DEFAULT_THEME;
    const theme = JSON.stringify({ background: colour(given.background), accent: colour(given.accent) });
    checkFree(username);
    if (email && one("SELECT 1 FROM users WHERE email = ?", email)) throw new HttpError(409, "That email already has an account here.");
    const id = insert("INSERT INTO users (username, display_name, email, theme, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)", username, displayName, email, theme, passwordHash, Date.now());
    try {
      saveProfile(id, { ...body.profile, displayName });
    } catch (err) {
      console.error("Could not bring the profile along", err);
    }
    joinServer(id, serverId);
    return { body: { serverId }, setToken: createSession(db, id) };
  }, true);
  route2("POST", "/servers/:id/channels", ({ user, params, body }) => {
    const id = Number(params[0]);
    requireRole(id, user.id, "owner", "admin");
    const kind = body.kind === "voice" ? "voice" : "text";
    const channelId = insert(
      "INSERT INTO channels (server_id, name, topic, kind, look, bitrate, created_at) VALUES (?, ?, ?, ?, ?, 128, ?)",
      id,
      channelName(body.name, kind),
      text(body.topic, "Topic", LIMITS.topic, 0),
      kind,
      lookOf(body.look ?? "plain"),
      Date.now()
    );
    announceServer(id);
    return { body: { id: channelId } };
  });
  route2("PATCH", "/channels/:id", ({ user, params, body }) => {
    const id = Number(params[0]);
    const serverId = serverOfChannel(id, user.id);
    if (body.banner !== void 0) {
      if (kindOf(id) !== "voice") throw new HttpError(400, "Only voice channels have banners.");
      const picture = body.banner === null ? null : readPicture(body.banner);
      run2("DELETE FROM channel_banners WHERE channel_id = ?", id);
      if (picture) db.prepare("INSERT INTO channel_banners VALUES (?, ?, ?, ?)").run(id, randomBytes5(12).toString("base64url"), picture.type, picture.data);
    }
    if (body.look !== void 0) run2("UPDATE channels SET look = ? WHERE id = ?", lookOf(body.look), id);
    if (body.bitrate !== void 0) {
      if (!BITRATES.includes(Number(body.bitrate))) throw new HttpError(400, "Pick one of the sound qualities shown.");
      run2("UPDATE channels SET bitrate = ? WHERE id = ?", Number(body.bitrate), id);
    }
    run2("UPDATE channels SET name = ?, topic = ? WHERE id = ?", channelName(body.name, kindOf(id)), text(body.topic, "Topic", LIMITS.topic, 0), id);
    return { body: announceServer(serverId) };
  });
  route2("DELETE", "/channels/:id", ({ user, params }) => {
    const id = Number(params[0]);
    const serverId = serverOfChannel(id, user.id);
    if (kindOf(id) === "text" && one("SELECT COUNT(*) AS n FROM channels WHERE server_id = ? AND kind = 'text'", serverId).n < 2) throw new HttpError(400, "A server needs at least one text channel.");
    run2("DELETE FROM channels WHERE id = ?", id);
    bot.stop(id);
    bot.prune((song) => song.includes(":") || Boolean(songById(song)));
    sweep();
    pruneVoice();
    return { body: announceServer(serverId) };
  });
  route2("POST", "/dms", ({ user, body }) => {
    limiter.check(`dm:${user.id}`, 30, 6e4);
    const other2 = findUser(body.username);
    if (other2.id === user.id) throw new HttpError(400, "That's you. Enter a friend's username.");
    const key2 = [user.id, other2.id].sort((a, b) => a - b).join(":");
    const existing = one("SELECT id FROM channels WHERE dm_key = ?", key2);
    if (!existing) checkTogether(user.id, other2);
    if (!existing && !friendship(user.id, other2.id)?.accepted && !sharesServer(user.id, other2.id)) throw new HttpError(403, `Add ${other2.displayName} as a friend first.`);
    const id = existing?.id ?? transaction(db, () => {
      const channelId = insert("INSERT INTO channels (dm_key, created_at) VALUES (?, ?)", key2, Date.now());
      for (const u of [user.id, other2.id]) run2("INSERT INTO dm_members VALUES (?, ?)", channelId, u);
      return channelId;
    });
    return { body: announceDm(id, [user.id]) };
  });
  function post(id, author, content, after2 = () => {
  }, everyone = false) {
    const { serverId, readers } = access(id, author.id);
    const first = serverId === null && loadDm(id).lastMessageId === 0;
    const messageId = insert("INSERT INTO messages (channel_id, author_id, content, everyone, created_at) VALUES (?, ?, ?, ?, ?)", id, author.id, content, Number(everyone), Date.now());
    after2(messageId);
    markRead(author.id, id, messageId);
    const message = readMessages("id = ?", messageId)[0];
    if (first) announceDm(id, readers);
    hub.send(readers, { type: "message.create", message, author });
    return message;
  }
  route2("GET", "/channels/:id/messages", ({ user, params, query }) => {
    const id = Number(params[0]);
    access(id, user.id);
    const before = Number(query.get("before")) || Number.MAX_SAFE_INTEGER;
    const messages = readMessages("channel_id = ? AND id < ? ORDER BY id DESC LIMIT ?", id, before, LIMITS.page + 1);
    const hasMore = messages.length > LIMITS.page;
    const page = messages.slice(0, LIMITS.page).reverse();
    const authors = usersById(page.map((m) => m.authorId));
    return { body: { messages: page, hasMore, users: authors } };
  });
  route2("POST", "/channels/:id/messages", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { serverId, role, readers } = access(id, user.id);
    if (serverId === null) {
      for (const u of usersById(readers)) if (u.id !== user.id) checkTogether(user.id, u);
    }
    const files = Array.isArray(body.files) ? [...new Set(body.files.map(String))] : [];
    if (files.length > LIMITS.files) throw new HttpError(400, `Send up to ${LIMITS.files} files at a time.`);
    const content = text(body.content, "Message", LIMITS.message, files.length ? 0 : 1);
    limiter.check(`message:${user.id}`, 10, 5e3);
    for (const f of files) if (!one("SELECT 1 FROM files WHERE id = ? AND user_id = ? AND channel_id = ? AND message_id IS NULL", f, user.id, id)) throw new HttpError(400, "One of those files is gone. Add it again.");
    return { body: post(id, user, content, (messageId) => {
      for (const f of files) run2("UPDATE files SET message_id = ? WHERE id = ?", messageId, f);
    }, serverId !== null && role !== "member" && mentionsIn(content).has("everyone")) };
  });
  route2("PATCH", "/messages/:id", ({ user, params, body }) => {
    const id = Number(params[0]);
    const message = readMessages("id = ?", id)[0];
    if (!message) throw notFound("message");
    const { readers } = access(message.channelId, user.id);
    if (message.authorId !== user.id || message.missed) throw forbidden();
    run2("UPDATE messages SET content = ?, edited_at = ? WHERE id = ?", text(body.content, "Message", LIMITS.message, message.files.length ? 0 : 1), Date.now(), id);
    const updated = readMessages("id = ?", id)[0];
    hub.send(readers, { type: "message.update", message: updated });
    return { body: updated };
  });
  route2("DELETE", "/messages/:id", ({ user, params }) => {
    const id = Number(params[0]);
    const message = readMessages("id = ?", id)[0];
    if (!message) throw notFound("message");
    const { readers, role, serverId } = access(message.channelId, user.id);
    if (message.authorId !== user.id && role === "member") throw forbidden();
    run2("DELETE FROM messages WHERE id = ?", id);
    if (message.files.length) sweep();
    if (message.saved) hub.send(readers, { type: "home.changed", serverId });
    hub.send(readers, { type: "message.delete", channelId: message.channelId, id });
    return { body: {} };
  });
  route2("POST", "/channels/:id/read", ({ user, params }) => {
    const id = Number(params[0]);
    access(id, user.id);
    markRead(user.id, id, one("SELECT MAX(id) AS id FROM messages WHERE channel_id = ?", id)?.id ?? 0);
    hub.send([user.id], { type: "read", channelId: id });
    return { body: {} };
  });
  async function titleOf(link2) {
    const site = link2.site === "youtube" ? "YouTube" : "SoundCloud";
    let res;
    try {
      res = await lookUp(`${link2.site === "youtube" ? "https://www.youtube.com/oembed" : "https://soundcloud.com/oembed"}?format=json&url=${encodeURIComponent(addressOf(link2))}`, { signal: AbortSignal.timeout(6e3), redirect: "error" });
    } catch {
      return `${site} link`;
    }
    if ([400, 401, 403, 404].includes(res.status)) throw new HttpError(400, `${site} doesn't let that one play here. It may be private, or its owner may not allow it.`);
    const { title } = await res.json().catch(() => ({}));
    return typeof title === "string" && title.trim() ? title.trim().slice(0, 200) : `${site} link`;
  }
  route2("GET", "/servers/:id/songs", ({ user, params }) => {
    const id = Number(params[0]);
    requireRole(id, user.id, "owner", "admin", "member");
    return { body: all(`SELECT ${SONG} FROM songs JOIN files ON id = file_id WHERE server_id = ? ORDER BY title COLLATE NOCASE`, id) };
  });
  route2("GET", "/channels/:id/songs", ({ user, params }) => {
    const id = Number(params[0]);
    if (access(id, user.id).serverId !== null) throw notFound("conversation");
    return { body: all(`SELECT ${SONG} FROM call_songs JOIN files ON id = file_id WHERE channel_id = ? ORDER BY title COLLATE NOCASE`, id) };
  });
  route2("POST", "/channels/:id/songs", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { serverId } = access(id, user.id);
    if (serverId !== null && kindOf(id) !== "voice") throw new HttpError(400, "The music bot only plays in voice channels.");
    const file = one("SELECT id, name, type, size FROM files WHERE id = ? AND user_id = ? AND channel_id = ? AND message_id IS NULL", String(body.file), user.id, id);
    if (!file) throw new HttpError(400, "That song is gone. Add it again.");
    const seconds = Number(body.seconds);
    if (!file.type.startsWith("audio/") || !(seconds > 0 && seconds < 86400)) throw new HttpError(400, "The bot can't play that file. Try an MP3, FLAC, WAV, OGG or M4A file.");
    const title = file.name.replace(/\.[^.]+$/, "") || file.name;
    if (serverId === null) run2("INSERT INTO call_songs (file_id, title, seconds, added_by, added_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT DO NOTHING", file.id, title, seconds, user.id, Date.now());
    else run2("INSERT INTO songs (file_id, server_id, title, seconds, added_by, added_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING", file.id, serverId, title, seconds, user.id, Date.now());
    const { serverId: _, channelId: __, ...song } = songById(file.id);
    return { body: song };
  });
  route2("DELETE", "/songs/:code", ({ user, params }) => {
    const song = songById(params[0]);
    if (!song) throw notFound("song");
    const { role } = access(song.channelId, user.id);
    if (song.addedBy !== user.id && role === "member") throw forbidden();
    run2("DELETE FROM files WHERE id = ?", song.id);
    bot.prune((id) => id !== song.id);
    sweep();
    return { body: {} };
  });
  route2("POST", "/channels/:id/music", async ({ user, params, body }) => {
    const id = Number(params[0]);
    const { serverId } = access(id, user.id);
    if (!voice.people(id).some((p) => p.userId === user.id)) throw new HttpError(403, "Join the voice channel first.");
    limiter.check(`music:${user.id}`, 30, 1e4);
    if (body.do === "add" && body.link !== void 0) {
      const link2 = songLink(text(body.link, "Link", 500));
      if (typeof link2 === "string") throw new HttpError(400, link2);
      const watching = body.watch === true;
      if (watching && link2.site !== "youtube") throw new HttpError(400, "Watching together works with YouTube videos. For SoundCloud, use Play music.");
      const title = await titleOf(link2);
      if (!voice.people(id).some((p) => p.userId === user.id)) return { body: {} };
      if (!bot.add(id, { id: `${link2.site}:${link2.id}`, link: link2, title, seconds: 0, size: 0, addedBy: user.id }, user.id, watching)) throw new HttpError(400, "The queue is full. Wait for a few songs to finish.");
    } else if (body.do === "add") {
      const found = songById(String(body.song));
      if (!found || found.serverId !== serverId || serverId === null && found.channelId !== id) throw notFound("song");
      const { serverId: _, channelId: __, ...song } = found;
      if (!bot.add(id, song, user.id)) throw new HttpError(400, "The queue is full. Wait for a few songs to finish.");
    }
    if (body.do === "add" && serverId !== null) count(serverId, body.watch === true ? "watch" : "song", user.id);
    const added = body.do === "add" && body.watch !== true && serverId !== null && bot.state(id)?.queue.at(-1)?.song.title;
    if (added) run2("INSERT INTO song_plays VALUES (?, ?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1", serverId, added, (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0));
    if (body.do === "length") bot.length(id, body.key, Number(body.seconds));
    if (body.do === "ended") bot.ended(id, body.key);
    if (body.do === "pause") bot.pause(id);
    if (body.do === "resume") bot.resume(id);
    if (body.do === "seek") bot.seek(id, body.key, Number(body.seconds));
    if (body.do === "next") bot.next(id);
    if (body.do === "stop") bot.stop(id);
    if (body.do === "remove") bot.remove(id, (e) => e.key === body.key);
    return { body: {} };
  });
  route2("POST", "/channels/:id/react", ({ user, params, body }) => {
    const id = Number(params[0]);
    const { serverId } = access(id, user.id);
    const people = voice.people(id).map((p) => p.userId);
    if (!people.includes(user.id)) throw new HttpError(403, "Join the voice channel first.");
    if (!REACTIONS.some(([e]) => e === body.emoji)) throw new HttpError(400, "Pick one of the reactions.");
    limiter.check(`react:${user.id}`, 20, 5e3);
    if (serverId !== null) count(serverId, "react", user.id);
    hub.send(people, { type: "voice.react", userId: user.id, emoji: String(body.emoji) });
    return {};
  });
  route2("GET", "/me/gifs", ({ user }) => ({
    body: all(`
      SELECT id, name, type, size, channel_id AS channelId, MAX(created_at) AS at FROM files
      WHERE user_id = ? AND type = 'image/gif' AND message_id IS NOT NULL GROUP BY name, size ORDER BY at DESC LIMIT 60`, user.id).filter((f) => {
      try {
        access(f.channelId, user.id);
        return true;
      } catch {
        return false;
      }
    }).map(({ id, name, type, size }) => ({ id, name, type, size }))
  }));
  route2("PUT", "/host/gifs", ({ user, body }) => {
    if (!isHost(user.id)) throw forbidden();
    const key2 = text(body.key, "Key", 200, 0);
    if (!/^[\w-]*$/.test(key2)) throw new HttpError(400, "That doesn't look like a KLIPY key. Copy it again.");
    if (key2) run2("INSERT INTO settings VALUES ('gifKey', ?) ON CONFLICT DO UPDATE SET value = excluded.value", key2);
    else run2("DELETE FROM settings WHERE key = 'gifKey'");
    hub.send(all("SELECT id FROM users").map((u) => u.id), { type: "gifs", key: key2 || null });
    return {};
  });
  route2("POST", "/host/backup", async (r) => {
    if (!backupNow || !appKey || r.remote || r.appKey !== appKey) throw forbidden();
    return { body: { problem: await backupNow() } };
  }, true);
  route2("PUT", "/host/limits", ({ user, body }) => {
    if (!isHost(user.id)) throw forbidden();
    const cap = Number(body.uploadCap);
    if (!UPLOAD_SIZES.includes(cap)) throw new HttpError(400, "Pick one of the sizes shown.");
    run2("INSERT INTO settings VALUES ('uploadCap', ?) ON CONFLICT DO UPDATE SET value = excluded.value", String(cap));
    hub.send(all("SELECT id FROM users").map((u) => u.id), { type: "limits", uploadCap: cap });
    for (const s of all("SELECT id FROM servers")) announceServer(s.id);
    return {};
  });
  const tools = { route: route2, hub, all, one, run: run2, insert, requireRole, memberIds, announceServer, announceUser, access, readMessages, unreadMentions, usersById };
  const inVoice = (channelId) => voice.people(channelId).map((p) => p.userId);
  const { count, quests, has } = addQuests(tools);
  const pet = addPet(tools, (key2, max, ms) => limiter.check(key2, max, ms));
  const capsules = addCapsules(tools);
  const birthdays = addBirthdays(tools);
  addTogether(tools, quests, pet.treated, capsules.load, birthdays.load);
  addNotes(tools, inVoice);
  addJokes(tools);
  addTonight(tools);
  const scores = addScores(tools);
  const recap = addRecap(tools);
  const going = /* @__PURE__ */ new Map();
  const board = addBoard(tools, inVoice);
  const places = addPlaces(tools);
  const room = addRoom(tools);
  const push = addPush(tools, { address, lookUp: pushWith });
  const quiet = addQuiet(tools, inVoice);
  const quiz = addQuiz(tools, inVoice, scores.add);
  const chess = addChess(tools, inVoice, scores.add);
  const breach = addBreach(tools, inVoice, scores.add);
  const tables = addTables(tools, inVoice, scores.add);
  const calls = addCalls(tools, { voice, limiter, checkTogether, post });
  return {
    audienceOf,
    voice,
    /** Once a minute: counts time spent together and looks at how quests are going. */
    minute() {
      capsules.minute();
      push.minute();
      const together = {};
      for (const id of going.keys()) if (inVoice(id).length < 2) going.delete(id);
      for (const channelId of voice.rooms()) {
        const people = inVoice(channelId);
        const serverId = one("SELECT server_id AS id FROM channels WHERE id = ?", channelId)?.id;
        if (!serverId || people.length < 2) continue;
        together[serverId] = (together[serverId] ?? 0) + people.length;
        for (const id of people) count(serverId, "voice", id);
        count(serverId, "crowd", people[0], people.length);
        going.set(channelId, (going.get(channelId) ?? 0) + 1);
        count(serverId, "call", people[0], going.get(channelId));
      }
      for (const { id } of all("SELECT id FROM servers")) if (memberIds(id).some((m) => hub.isOnline(m))) {
        birthdays.minute(id);
        scores.minute(id, announceServer);
        recap.minute(id);
        quests(id);
        pet.minute(id, together[id] ?? 0);
      }
    },
    /** Checks someone may upload here. Returns the biggest size, in bytes. */
    allowUpload(user, channelId) {
      const serverId = capsules.fills(channelId, user.id) ? null : access(channelId, user.id).serverId;
      limiter.check(`upload:${user.id}`, 60, 6e4);
      return (serverId === null ? uploadCap() : loadServer(serverId).uploadLimit) * 1024 * 1024;
    },
    /** A file this person can see: one sent where they can read, or their own that isn't sent yet. */
    /** Only whoever sent a file may add to it. */
    ownFile(user, id) {
      if (!one("SELECT 1 FROM files WHERE id = ? AND user_id = ?", id, user.id)) throw notFound("file");
    },
    findFile(user, id) {
      const file = one("SELECT id, name, type, size, channel_id AS channelId, user_id AS userId, message_id AS messageId FROM files WHERE id = ?", id);
      if (!file || file.messageId === null && file.userId !== user.id && !songById(id)) throw notFound("file");
      if (!capsules.openTo(file, user.id) && !places.openTo(file, user.id) && !room.openTo(file, user.id)) access(file.channelId, user.id);
      return file;
    },
    joinVoice(user, ws, channelId, flags, ring) {
      if (access(channelId, user.id).serverId === null) return calls.join(user, ws, channelId, flags, ring);
      if (kindOf(channelId) !== "voice") return;
      const before = voice.where(user.id, ws);
      voice.join(user.id, ws, channelId, flags);
      if (before !== void 0) calls.left(before);
    },
    leaveVoice(user, ws) {
      const before = voice.where(user.id, ws);
      voice.leave(user.id, ws);
      if (before !== void 0) calls.left(before);
    },
    close() {
      calls.close();
      breach.close();
      chess.close();
      tables.close();
    },
    drawOnBoard: board.draw,
    showPreview(user, ws, picture) {
      const channelId = voice.setPreview(user.id, ws, picture);
      if (channelId !== void 0) hub.send(access(channelId, user.id).readers.filter((r) => r !== user.id), { type: "voice.preview", userId: user.id, picture });
    },
    typing(user, channelId) {
      const { readers } = access(channelId, user.id);
      hub.send(readers.filter((r) => r !== user.id && !apart(r, user.id)), { type: "typing", channelId, userId: user.id });
    },
    async handle(method, path, req) {
      for (const r of routes2) {
        const match = r.method === method && r.pattern.exec(path);
        if (!match) continue;
        if (!r.open && !req.user) throw new HttpError(401, "Sign in to continue.");
        return r.handle({ ...req, user: req.user, params: match.slice(1) });
      }
      throw new HttpError(404, "Not found.");
    }
  };
}

// server/files.ts
import { randomBytes as randomBytes6 } from "node:crypto";
import { createReadStream, createWriteStream, existsSync as existsSync2, mkdirSync as mkdirSync2, readdirSync as readdirSync3, readFileSync as readFileSync2, renameSync as renameSync2, rmSync as rmSync2, statfsSync as statfsSync2 } from "node:fs";
import { writeFile } from "node:fs/promises";
import { extname, join as join3 } from "node:path";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
var TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".flac": "audio/flac",
  ".opus": "audio/ogg",
  ".aac": "audio/aac",
  ".weba": "audio/webm"
};
var KEEP_FREE2 = 1024 ** 3;
var UNSENT_MS = 24 * 36e5;
var SMALL_MOST = 6e5;
var smallType = (d) => d.subarray(0, 4).toString("latin1") === "RIFF" && d.subarray(8, 12).toString("latin1") === "WEBP" ? "image/webp" : d[0] === 255 && d[1] === 216 && d[2] === 255 ? "image/jpeg" : null;
var TooLarge = class extends Error {
};
var NoRoom = class extends Error {
};
var Files = class {
  #db;
  #dir;
  constructor(db, dir) {
    this.#db = db;
    this.#dir = dir;
    mkdirSync2(dir, { recursive: true });
    for (const name of readdirSync3(dir)) if (name.endsWith(".part")) rmSync2(join3(dir, name), { force: true });
    this.sweep();
  }
  /** Streams to disk, so a big file never has to fit in memory. */
  async receive(req, name, max, channelId, userId) {
    const size = Number(req.headers["content-length"] ?? 0);
    if (size > max) throw new TooLarge();
    const disk = statfsSync2(this.#dir);
    if (disk.bavail * disk.bsize < size + KEEP_FREE2) throw new NoRoom();
    const id = randomBytes6(18).toString("base64url");
    const part = join3(this.#dir, `${id}.part`);
    let got = 0;
    try {
      await pipeline(req, new Transform({ transform(chunk, _e, done) {
        got += chunk.length;
        done(got > max ? new TooLarge() : null, chunk);
      } }), createWriteStream(part));
    } catch (err) {
      rmSync2(part, { force: true });
      throw err;
    }
    const clean = name.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\\/:*?"<>|]/g, "_").slice(-120) || "file";
    const type = TYPES[extname(clean).toLowerCase()] ?? "application/octet-stream";
    renameSync2(part, join3(this.#dir, id));
    this.#db.prepare("INSERT INTO files (id, user_id, channel_id, name, type, size, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)").run(id, userId, channelId, clean, type, got, Date.now());
    return { id, name: clean, type, size: got };
  }
  /** A smaller copy of a photo, made by the app that sent it. It's only for showing in lists, so losing it costs nothing. */
  async keepSmall(req, id) {
    const chunks = [];
    let got = 0;
    for await (const c of req) {
      got += c.length;
      if (got > SMALL_MOST) throw new TooLarge();
      chunks.push(c);
    }
    const data = Buffer.concat(chunks);
    if (!smallType(data)) return false;
    await writeFile(join3(this.#dir, `${id}.small`), data);
    return true;
  }
  send(req, res, file, headers, small = false) {
    if (small && file.type.startsWith("image/")) {
      const copy = join3(this.#dir, `${file.id}.small`);
      const data = existsSync2(copy) ? readFileSync2(copy) : null;
      const type = data && smallType(data);
      if (type) return void res.writeHead(200, { ...headers, "Content-Type": type, "Cache-Control": "private, max-age=31536000, immutable", "Content-Length": data.length }).end(data);
    }
    const known = file.type !== "application/octet-stream";
    const all = {
      ...headers,
      "Content-Type": file.type,
      "Cache-Control": "private, max-age=31536000, immutable",
      "Accept-Ranges": "bytes",
      "Content-Disposition": `${known ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(file.name).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`
    };
    const path = join3(this.#dir, file.id);
    if (!existsSync2(path)) return void res.writeHead(404, headers).end();
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
    let start = 0;
    let end = file.size - 1;
    if (range && (range[1] || range[2])) {
      if (range[1]) {
        start = Number(range[1]);
        if (range[2]) end = Math.min(end, Number(range[2]));
      } else start = Math.max(0, file.size - Number(range[2]));
      if (start > end) return void res.writeHead(416, { ...headers, "Content-Range": `bytes */${file.size}` }).end();
      all["Content-Range"] = `bytes ${start}-${end}/${file.size}`;
    }
    res.writeHead(all["Content-Range"] ? 206 : 200, { ...all, "Content-Length": end - start + 1 });
    if (!file.size) return void res.end();
    pipeline(createReadStream(path, { start, end }), res).catch(() => {
    });
  }
  /** Deletes what no message or song list uses any more, and uploads that were never sent. */
  sweep() {
    this.#db.prepare("DELETE FROM files WHERE message_id IS NULL AND created_at < ? AND id NOT IN (SELECT file_id FROM songs UNION SELECT file_id FROM call_songs)").run(Date.now() - UNSENT_MS);
    const used = new Set(this.#db.prepare("SELECT id FROM files").all().map((f) => f.id));
    for (const name of readdirSync3(this.#dir)) if (!name.endsWith(".part") && !used.has(name.replace(/\.small$/, ""))) rmSync2(join3(this.#dir, name), { force: true });
  }
};

// server/hub.ts
var Hub = class {
  #sockets = /* @__PURE__ */ new Map();
  /** Returns true when this is the user's first open connection. */
  add(userId, ws, tokenHash) {
    const mine = this.#sockets.get(userId) ?? /* @__PURE__ */ new Map();
    this.#sockets.set(userId, mine.set(ws, tokenHash));
    return mine.size === 1;
  }
  /** Returns true when that was the user's last open connection. */
  remove(userId, ws) {
    const mine = this.#sockets.get(userId);
    if (!mine?.delete(ws) || mine.size) return false;
    this.#sockets.delete(userId);
    return true;
  }
  #looking = /* @__PURE__ */ new WeakSet();
  /** Hears everything that goes out, for phones that aren't connected. */
  onSend;
  setLooking(ws, on2) {
    if (on2) this.#looking.add(ws);
    else this.#looking.delete(ws);
  }
  isLooking(userId) {
    return [...this.#sockets.get(userId)?.keys() ?? []].some((ws) => ws.readyState === ws.OPEN && this.#looking.has(ws));
  }
  isOnline(userId) {
    return this.#sockets.has(userId);
  }
  send(userIds, event) {
    const data = JSON.stringify(event);
    const people = new Set(userIds);
    for (const id of people) {
      for (const ws of this.#sockets.get(id)?.keys() ?? []) if (ws.readyState === ws.OPEN) ws.send(data);
    }
    try {
      this.onSend?.(people, event);
    } catch (err) {
      console.error(err);
    }
  }
  /** Disconnects every window this person has open, or all but one sign-in. */
  closeUser(userId, except) {
    for (const [ws, hash] of this.#sockets.get(userId) ?? []) if (hash !== except) ws.close(4001, "Signed out");
  }
  /** Disconnects every window that was signed in with this session. */
  closeSession(userId, tokenHash) {
    for (const [ws, hash] of this.#sockets.get(userId) ?? []) if (hash === tokenHash) ws.close(4001, "Signed out");
  }
};

// server/squeeze.ts
import { createHash as createHash3 } from "node:crypto";
import { promisify as promisify2 } from "node:util";
import { brotliCompress, constants, gzip } from "node:zlib";
var brotli = promisify2(brotliCompress);
var zip = promisify2(gzip);
var WORTH_IT = /\.(html|js|css|svg|txt|webmanifest|wasm)$/;
var takes = (accept, kind) => (accept ?? "").split(",").some((a) => a.trim() === kind || a.trim().startsWith(`${kind};`) && !/q=0(\.0*)?$/.test(a.trim()));
var served = (data) => ({ data, tag: `"${createHash3("sha256").update(data).digest("base64url").slice(0, 20)}"` });
function pick2(file, accept) {
  if (file.br && takes(accept, "br")) return { data: file.br, kind: "br" };
  if (file.gzip && takes(accept, "gzip")) return { data: file.gzip, kind: "gzip" };
  return { data: file.data };
}
async function squeeze(files, stopped) {
  for (const [name, file] of files) {
    if (stopped()) return;
    if (!WORTH_IT.test(name) || file.data.length < 1024) continue;
    const br = await brotli(file.data, { params: { [constants.BROTLI_PARAM_QUALITY]: 9, [constants.BROTLI_PARAM_SIZE_HINT]: file.data.length } });
    const gz = await zip(file.data, { level: 7 });
    if (br.length < file.data.length * 0.9) file.br = br;
    if (gz.length < file.data.length * 0.9) file.gzip = gz;
  }
}
async function squeezeAnswer(text2, accept) {
  if (text2.length < 2048) return { data: text2 };
  if (takes(accept, "br")) return { data: await brotli(text2, { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } }), kind: "br" };
  if (takes(accept, "gzip")) return { data: await zip(text2), kind: "gzip" };
  return { data: text2 };
}

// server/app.ts
var TYPES2 = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".wasm": "application/wasm",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json"
};
var SECURITY = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self' https://api.klipy.com; frame-src https://www.youtube-nocookie.com https://open.spotify.com https://embed.music.apple.com https://w.soundcloud.com; img-src 'self' data: blob: fm-wallpaper: https://static.klipy.com https://static1.klipy.com https://static2.klipy.com; media-src 'self' blob: fm-wallpaper:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin"
};
var MAX_BODY = 64 * 1024;
var maxBody = (method, path, user) => (path === "/api/me" || /^\/api\/(servers|channels)\/\d+$/.test(path)) && method === "PATCH" && user ? LIMITS.picture * 3 : path === "/api/account/import" ? 1024 * 1024 : MAX_BODY;
async function readBody(req, max) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > max) throw new HttpError(413, "That is too large to send.");
    chunks.push(chunk);
  }
  if (!size) return {};
  try {
    const value2 = JSON.parse(Buffer.concat(chunks).toString());
    if (value2 && typeof value2 === "object" && !Array.isArray(value2)) return value2;
  } catch {
  }
  throw new HttpError(400, "The request was not valid JSON.");
}
var viaTunnel = (req) => Boolean(req.headers["x-forwarded-for"]) && /^(::ffff:)?127\.|^::1$/.test(req.socket.remoteAddress ?? "");
function sameOrigin(req) {
  if (!req.headers.origin) return true;
  try {
    const { host: host2 } = new URL(req.headers.origin);
    return host2 === req.headers.host || viaTunnel(req) && host2 === req.headers["x-forwarded-host"];
  } catch {
    return false;
  }
}
function createApp({ dbPath: dbPath2, publicDir, secureCookies = false, publicUrl = "http://localhost:4310", google, signUpsPerHour, iceServers, shareUrl, appKey, lookUp, backupDir: backupDir2 }) {
  const db = openDb(dbPath2);
  const hub = new Hub();
  const filesDir = dbPath2 === ":memory:" ? mkdtempSync(join4(tmpdir(), "fm-files-")) : join4(dirname2(dbPath2), "files");
  const uploads = new Files(db, filesDir);
  const sweeping = setInterval(() => uploads.sweep(), 36e5);
  const backups = backupDir2 ? keepBackups(db, filesDir, backupDir2) : null;
  const makeCookie = (name, value2, seconds, secure) => `${name}=${value2}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${value2 ? seconds : 0}${secure ? "; Secure" : ""}`;
  const files = /* @__PURE__ */ new Map();
  if (publicDir && existsSync3(publicDir)) {
    for (const entry of readdirSync4(publicDir, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const full = join4(entry.parentPath, entry.name);
      files.set(full.slice(publicDir.length).split(sep).join("/"), served(readFileSync3(full)));
    }
  }
  const build = files.get("/index.html")?.tag ?? "";
  const api = createApi(db, hub, { google: google && createGoogle(google, publicUrl), signUpsPerHour, iceServers, shareUrl, address: publicUrl, appKey, lookUp, backupNow: backups?.now, build, sweep: () => uploads.sweep() });
  let closing = false;
  const squeezing = setTimeout(() => void squeeze(files, () => closing).catch((err) => console.error(err)), 1500);
  function serveFile(path, req, res) {
    const name = files.has(path) ? path : extname2(path) ? null : "/index.html";
    const file = name && files.get(name);
    if (!name || !file) {
      res.writeHead(404, SECURITY).end("Not found");
      return;
    }
    const headers = { ...SECURITY, "Content-Type": TYPES2[extname2(name)] ?? "application/octet-stream", ETag: `W/${file.tag}`, Vary: "Accept-Encoding", "Cache-Control": name.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache" };
    if (req.headers["if-none-match"] === headers.ETag) {
      res.writeHead(304, headers).end();
      return;
    }
    const { data, kind } = pick2(file, req.headers["accept-encoding"]);
    res.writeHead(200, { ...headers, ...kind && { "Content-Encoding": kind }, "Content-Length": data.length }).end(req.method === "HEAD" ? void 0 : data);
  }
  const server = createServer({ requestTimeout: 0 }, async (req, res) => {
    const url2 = URL.parse(req.url ?? "/", "http://local");
    if (!url2) return void res.writeHead(400).end();
    if (!url2.pathname.startsWith("/api/")) return serveFile(url2.pathname, req, res);
    if (url2.pathname === "/api/google/start" && req.headers.host !== new URL(publicUrl).host) {
      res.writeHead(302, { Location: publicUrl + req.url }).end();
      return;
    }
    const headers = { ...SECURITY, "Content-Type": "application/json", "Cache-Control": "no-store" };
    let status = 200;
    let body;
    try {
      const method = req.method ?? "GET";
      const remote = viaTunnel(req);
      if (method !== "GET" && !sameOrigin(req)) throw new HttpError(403, "That request came from another site.");
      const token = readCookie(req.headers.cookie, COOKIE);
      const user = userForToken(db, token);
      const upload = method === "POST" && /^\/api\/channels\/(\d{1,15})\/files$/.exec(url2.pathname);
      const wanted = method === "GET" && /^\/api\/files\/([\w-]{24})$/.exec(url2.pathname);
      const small = method === "POST" && /^\/api\/files\/([\w-]{24})\/small$/.exec(url2.pathname);
      if ((upload || wanted || small) && !user) throw new HttpError(401, "Sign in to continue.");
      if (wanted) return uploads.send(req, res, api.findFile(user, wanted[1]), SECURITY, url2.searchParams.has("small"));
      if (small) {
        api.ownFile(user, small[1]);
        const kept = await uploads.keepSmall(req, small[1]).catch((err) => {
          if (err instanceof TooLarge) throw new HttpError(413, "That is too large to send.");
          throw err;
        });
        if (!kept) throw new HttpError(400, "That isn't a picture.");
        return void res.writeHead(200, headers).end("{}");
      }
      if (upload) {
        const max = api.allowUpload(user, Number(upload[1]));
        const file = await uploads.receive(req, url2.searchParams.get("name") ?? "", max, Number(upload[1]), user.id).catch((err) => {
          if (err instanceof TooLarge) throw new HttpError(413, `Files here can be up to ${max / 1024 / 1024} MB.`);
          if (err instanceof NoRoom) throw new HttpError(507, "The computer running this FRIENDMEET is almost full, so nothing more can be uploaded.");
          throw err;
        });
        return void res.writeHead(200, headers).end(JSON.stringify(file));
      }
      const result = await api.handle(method, url2.pathname, {
        appKey: req.headers["x-friendmeet-app"]?.toString(),
        token,
        cookie: (name) => readCookie(req.headers.cookie, name),
        user,
        remote,
        ip: remote ? String(req.headers["x-forwarded-for"]).split(",").pop().trim() : req.socket.remoteAddress ?? "",
        query: url2.searchParams,
        body: method === "GET" ? {} : await readBody(req, maxBody(method, url2.pathname, user))
      });
      if (result.file) {
        res.writeHead(200, { ...SECURITY, "Content-Type": result.file.type, "Cache-Control": "private, max-age=31536000, immutable" }).end(result.file.data);
        return;
      }
      body = result.body ?? {};
      const cookies = [];
      const secure = secureCookies || remote && req.headers["x-forwarded-proto"] === "https";
      if (result.setToken !== void 0) cookies.push(makeCookie(COOKIE, result.setToken ?? "", SESSION_MS / 1e3, secure));
      if (result.setCookie) cookies.push(makeCookie(result.setCookie.name, result.setCookie.value, 600, secure));
      if (cookies.length) headers["Set-Cookie"] = cookies;
      if (result.redirect) {
        status = 302;
        headers.Location = result.redirect;
      }
    } catch (err) {
      status = err instanceof HttpError ? err.status : 500;
      body = { error: err instanceof HttpError ? err.message : "Something went wrong on the server. Try again." };
      if (status === 500) console.error(err);
      if (status === 413) headers.Connection = "close";
    }
    const text2 = JSON.stringify(body);
    const { data, kind } = viaTunnel(req) ? await squeezeAnswer(text2, req.headers["accept-encoding"]).catch(() => ({ data: text2, kind: void 0 })) : { data: text2, kind: void 0 };
    if (kind) headers["Content-Encoding"] = kind;
    res.writeHead(status, headers).end(data);
  });
  const wss = new import_websocket_server.default({ noServer: true, maxPayload: 64 * 1024 });
  const alive = /* @__PURE__ */ new WeakSet();
  server.on("upgrade", (req, socket, head) => {
    socket.on("error", () => socket.destroy());
    const token = readCookie(req.headers.cookie, COOKIE);
    const user = userForToken(db, token);
    if (req.url !== "/ws" || !sameOrigin(req) || !user) return void socket.end("HTTP/1.1 401 Unauthorized\r\n\r\n");
    wss.handleUpgrade(req, socket, head, (ws) => {
      alive.add(ws);
      if (hub.add(user.id, ws, hashToken(token))) hub.send(api.audienceOf(user.id), { type: "presence", userId: user.id, online: true });
      const limiter = new Limiter();
      ws.on("pong", () => alive.add(ws));
      ws.on("error", () => ws.terminate());
      ws.on("message", (data) => {
        try {
          const msg = JSON.parse(String(data));
          const channelId = Number.isSafeInteger(msg.channelId) ? msg.channelId : 0;
          if (msg.type === "typing") {
            limiter.check("typing", 5, 2e3);
            return api.typing(user, channelId);
          }
          if (msg.type === "looking") {
            limiter.check("looking", 60, 6e4);
            return hub.setLooking(ws, msg.on === true);
          }
          if (msg.type === "voice.preview") {
            limiter.check("preview", 4, 1e4);
            return api.showPreview(user, ws, msg.picture);
          }
          if (msg.type === "board.draw") {
            limiter.check("board", 400, 1e4);
            return api.drawOnBoard(user, channelId, msg);
          }
          limiter.check("voice", 1e3, 1e4);
          const flags = { muted: msg.muted === true, deafened: msg.deafened === true, camera: msg.camera === true, screen: msg.screen === true, clips: msg.clips === true };
          if (msg.type === "voice.join") api.joinVoice(user, ws, channelId, flags, msg.ring === true);
          if (msg.type === "voice.leave") api.leaveVoice(user, ws);
          if (msg.type === "voice.state") api.voice.setState(user.id, ws, flags);
          if (msg.type === "voice.signal") api.voice.signal(user.id, ws, msg.to, msg.data);
        } catch {
        }
      });
      ws.on("close", () => {
        if (!closing) api.voice.leave(user.id, ws);
        if (hub.remove(user.id, ws) && !closing) hub.send(api.audienceOf(user.id), { type: "presence", userId: user.id, online: false });
      });
    });
  });
  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!alive.delete(ws)) ws.terminate();
      else ws.ping();
    }
  }, 3e4);
  const minutes = setInterval(() => {
    try {
      api.minute();
    } catch (err) {
      console.error(err);
    }
  }, Number(process.env.FRIENDMEET_MINUTE_MS) || 6e4);
  return {
    server,
    async close() {
      closing = true;
      api.close();
      clearTimeout(squeezing);
      clearInterval(heartbeat);
      clearInterval(sweeping);
      clearInterval(minutes);
      await backups?.stop();
      const gone = Promise.all([...wss.clients].map((ws) => new Promise((done) => {
        ws.once("close", done);
        ws.terminate();
      })));
      await gone;
      await new Promise((done) => {
        server.close(done);
        server.closeAllConnections();
      });
      db.close();
    }
  };
}

// server/index.ts
var here = dirname3(fileURLToPath(import.meta.url));
var dataDir = resolve(process.env.DATA_DIR ?? "data");
var port = Number(process.env.PORT ?? 4310);
var host = process.env.HOST ?? "127.0.0.1";
var url = `http://localhost:${port}`;
var openBrowser = () => {
  if (process.env.OPEN_BROWSER === "1") spawn("explorer.exe", [url], { stdio: "ignore", detached: true }).on("error", () => {
  }).unref();
};
mkdirSync3(dataDir, { recursive: true });
if (process.argv.includes("--setup-google")) {
  const input = createInterface({ input: process.stdin });
  const lines = input[Symbol.asyncIterator]();
  const ask = async (question) => {
    process.stdout.write(question);
    return String((await lines.next()).value ?? "").trim();
  };
  const client_id = await ask("Paste the Client ID, then press Enter: ");
  const client_secret = await ask("Paste the Client secret, then press Enter: ");
  input.close();
  if (!client_id.endsWith(".apps.googleusercontent.com") || !client_secret) {
    console.log("\nThat doesn't look right. The Client ID ends in .apps.googleusercontent.com. Nothing was saved.");
    process.exit(1);
  }
  writeFileSync(join5(dataDir, "google.json"), JSON.stringify({ web: { client_id, client_secret } }), { mode: 384 });
  console.log("\nSaved. Close FRIENDMEET if it is open, then start it again.");
  process.exit(0);
}
var dbPath = join5(dataDir, "friendmeet.db");
var backupDir = process.env.BACKUP_DIR || join5(dataDir, "backups");
if (process.env.RESTORE_FROM) {
  try {
    restore(process.env.RESTORE_FROM, dbPath, join5(dataDir, "files"));
    console.log("RESTORE DONE");
  } catch (err) {
    console.error("RESTORE FAILED", err);
  }
}
var app = createApp({
  backupDir,
  dbPath,
  publicDir: process.env.PUBLIC_DIR ?? join5(here, "public"),
  publicUrl: process.env.PUBLIC_URL ?? process.env.SHARE_URL ?? url,
  appKey: process.env.APP_KEY,
  shareUrl: process.env.SHARE_URL ?? null,
  google: loadGoogleConfig(dataDir),
  iceServers: process.env.ICE_SERVERS ? JSON.parse(process.env.ICE_SERVERS) : void 0,
  secureCookies: process.env.SECURE_COOKIES === "1"
});
app.server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`FRIENDMEET is already running, or something else is using port ${port}.`);
    openBrowser();
  } else console.error(err);
  setTimeout(() => process.exit(1), 500);
});
app.server.listen(port, host, () => {
  console.log(`FRIENDMEET is running at ${url}`);
  openBrowser();
});
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => app.close().then(() => process.exit(0)));

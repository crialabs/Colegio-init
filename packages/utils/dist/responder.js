"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpStatus = void 0;
exports.jsonResponse = jsonResponse;
exports.HttpStatus = {
    200: 'The request was successful',
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable',
};
/**
 * Creates a new JSON response with the given message, payload, and status code.
 *
 * @template T - The type of the payload.
 * @param {string | undefined} [message] - The message to include in the response.
 * @param {T[] | T | undefined} [payload] - The payload to include in the response. Can be an array of objects or a single object.
 * @param {number} [status=200] - The HTTP status code to include in the response.
 * @returns {Object<T>} A new Response object with a JSON body.
 */
function jsonResponse(message, payload, status) {
    if (message === void 0) { message = undefined; }
    if (payload === void 0) { payload = undefined; }
    if (status === void 0) { status = 200; }
    var msg = message || exports.HttpStatus[status];
    var data = Array.isArray(payload) ? { data: __spreadArray([], payload, true) } : __assign({}, payload);
    return __assign({ status_code: status, message: msg }, data);
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeIdFromString = exports.generateTypeId = void 0;
var pure_uuid_1 = require("pure-uuid");
var typeid_js_1 = require("typeid-js");
var generateTypeId = function (prefix) {
    var id = new pure_uuid_1.default(1).toString();
    var generated = prefix ? typeid_js_1.TypeID.fromUUID(prefix, id) : (0, typeid_js_1.typeid)();
    var tid = generated.toString();
    return { id: id, tid: tid };
};
exports.generateTypeId = generateTypeId;
var typeIdFromString = function (tid) {
    return typeid_js_1.TypeID.fromString(tid);
};
exports.typeIdFromString = typeIdFromString;

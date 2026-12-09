/* IE7 compatibility shims */
(function (w) {
    if (!w.JSON) {
        w.JSON = {
            parse: function (text) {
                return eval('(' + String(text).replace(/^\uFEFF/, '') + ')');
            },
            stringify: function (value) { return '' + value; }
        };
    }
    if (!Object.keys) {
        Object.keys = function (obj) {
            var keys = [], k;
            for (k in obj) {
                if (Object.prototype.hasOwnProperty.call(obj, k)) keys.push(k);
            }
            return keys;
        };
    }
    if (!Array.prototype.map) {
        Array.prototype.map = function (fn, thisArg) {
            var out = [], i;
            for (i = 0; i < this.length; i++) out[i] = fn.call(thisArg, this[i], i, this);
            return out;
        };
    }
    if (!Array.prototype.indexOf) {
        Array.prototype.indexOf = function (item, from) {
            var i = from || 0;
            for (; i < this.length; i++) if (this[i] === item) return i;
            return -1;
        };
    }
    if (!Array.prototype.forEach) {
        Array.prototype.forEach = function (fn, thisArg) {
            for (var i = 0; i < this.length; i++) fn.call(thisArg, this[i], i, this);
        };
    }
    if (!String.prototype.trim) {
        String.prototype.trim = function () {
            return this.replace(/^\s+|\s+$/g, '');
        };
    }
})(this);

var fs = require("fs"),
	window = require("jsdom").jsdom().createWindow();

window.WebSocket = require("ws");
window.EventSource = require("eventsource");
function guardEmit(emit) {
	return function (type) {
		if (type === "error") {
			var hasListeners = typeof this.listeners === "function" && this.listeners("error").length > 0;
			if (!hasListeners) {
				if (typeof this.onerror === "function") this.onerror(arguments[1]);
				return true;
			}
		}
		return emit.apply(this, arguments);
	};
}
if (window.WebSocket && window.WebSocket.prototype && typeof window.WebSocket.prototype.emit === "function") {
	window.WebSocket.prototype.emit = guardEmit(window.WebSocket.prototype.emit);
}
if (window.EventSource && window.EventSource.prototype && typeof window.EventSource.prototype.emit === "function") {
	window.EventSource.prototype.emit = guardEmit(window.EventSource.prototype.emit);
}
window.eval(fs.readFileSync(__dirname + "/atmosphere.js", "utf-8"));

module.exports = window.atmosphere;
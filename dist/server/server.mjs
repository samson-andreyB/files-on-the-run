import { Server, registerRoomDefinitions } from "colyseus";
import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
// \0virtual:colyseus-server-entry
var __dirname = dirname(fileURLToPath(import.meta.url));
var clientDir = join(__dirname, "../client");
var entry = await import("./assets/app.config-ChNcphrW.js");
var server = entry.server ?? entry.default?.server;
var rooms = entry.rooms ?? entry.default?.rooms;
if (server) {
	await server["_onTransportReady"];
	if (server.transport.getExpressApp) {
		const userExpress = server.options.express;
		server.options.express = async (app) => {
			await userExpress?.(app);
			app.use(express.static(clientDir));
			app.get("*all", (req, res) => res.sendFile(join(clientDir, "index.html")));
		};
	}
	server.listen(Number(process.env.PORT) || 2567);
} else if (rooms) {
	const gameServer = new Server();
	registerRoomDefinitions(rooms);
	gameServer.listen(Number(process.env.PORT) || 2567);
} else throw new Error("[colyseus] Server entry should export `server = defineServer(...)` or `rooms`.");
export {};

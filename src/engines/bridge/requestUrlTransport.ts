import { requestUrl } from "obsidian";
import { makeRequestUrlTransport, type BridgeTransport } from "./readMe";

/**
 * The Android bridge transport, bound to Obsidian's native request layer so
 * WebView CORS policy cannot hide loopback responses from the plugin.
 */
export const readMeRequestUrlTransport: BridgeTransport = makeRequestUrlTransport(requestUrl);

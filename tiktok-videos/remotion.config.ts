/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { existsSync } from "node:fs";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// Solo en el servidor donde se hicieron: usa el Chromium que ya trae. En tu computadora Remotion baja el suyo.
const localChromium = "/opt/pw-browsers/chromium_headless_shell";
if (existsSync(localChromium)) {
  Config.setBrowserExecutable(localChromium);
}

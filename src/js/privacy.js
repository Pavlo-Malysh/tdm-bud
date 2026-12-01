import '@fontsource-variable/manrope';

import { initContactTracking } from "./analytics.js";
import { captureAttribution } from "./attribution.js";

captureAttribution();
initContactTracking();

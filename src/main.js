import { initContactTracking } from "./js/analytics.js";
import { captureAttribution } from "./js/attribution.js";

// Першим ділом — до будь-якої навігації по якорях, яка може змінити URL
captureAttribution();

import '@fontsource-variable/manrope';

import "./js/handler.js";
import "./js/swiper-reviews.js";
import "./js/form.js";

// import "./js/projects-api.js";
import "./js/render-function.js";

initContactTracking();

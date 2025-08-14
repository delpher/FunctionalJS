import {runApplication} from './functional.js';
import {counterApp} from "./counterApp.js";
import {counterAppUi as canvasUi} from "./ui/canvas/counterAppUi.js";
import {counterAppUi as htmlUi} from "./ui/html/counterAppUi.js";
import {counterAppUi as debugUi} from "./ui/debug/counterAppUi.js";


runApplication(debugUi(document.querySelector('#debug_app'), counterApp));
runApplication(canvasUi(document.querySelector('#canvas_app'), counterApp));
runApplication(htmlUi(document.querySelector('#html_app'), counterApp));

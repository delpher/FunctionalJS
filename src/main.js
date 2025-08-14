import {runApplication} from './functional.js';
import {counterApp} from "./counterApp.js";
import {counterAppUi} from "./ui/canvas/counterAppUi.js";
//import {counterAppUi} from "./ui/html/counterAppUi.js";

runApplication(counterApp(counterAppUi()));
import counterAppTemplate from "./template.html?raw";
import {text, button, animationFrame} from "./utils.js";
import {eventSource, attachConsumer} from "../../functional.js";

export const counterAppUi = () => {
    document.querySelector('#app').innerHTML = counterAppTemplate;

    const increment = button('#increment'),
        decrement = button('#decrement'),
        counter = text('#counter_display'),
        updateTriggers = [
            eventSource(animationFrame, 'frame'),
            eventSource(increment.click, 'increment'),
            eventSource(decrement.click, 'decrement')
        ],
        render = (on, state) => {
            counter.setText(`${state.counter} (frame: ${state.frame})`);
            state.counter > 0 ? decrement.enable() : decrement.disable();
        };

    return appConfig => ({
        ...appConfig,
        updateTriggers,
        update: attachConsumer(appConfig.update, render)
    });
}

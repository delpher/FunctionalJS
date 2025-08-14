import counterAppTemplate from "./template.html?raw";
import {text, button, animationFrame} from "./utils.js";
import {eventSource, attachConsumer} from "../../functional.js";

export const counterAppUi = (target, counterApp) => {
    target.innerHTML = counterAppTemplate;

    const increment = button(target, '#increment'),
        decrement = button(target, '#decrement'),
        counter = text(target, '#counter_display'),
        updateTriggers = [
            eventSource(animationFrame, 'frame'),
            eventSource(increment.click, 'increment'),
            eventSource(decrement.click, 'decrement')
        ],
        render = (on, state) => {
            counter.setText(`${state.counter} (frame: ${state.frame})`);
            state.counter > 0 ? decrement.enable() : decrement.disable();
        };

    return {
        ...counterApp,
        updateTriggers,
        update: attachConsumer(counterApp.update, render)
    };
}

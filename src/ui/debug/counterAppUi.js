import counterAppTemplate from "./template.html?raw";
import {eventSource, attachConsumer} from "../../functional.js";

export const counterAppUi = (target, counterApp) => {
    target.innerHTML = counterAppTemplate;

    const increment = target.querySelector('#emit_increment'),
        decrement = target.querySelector('#emit_decrement'),
        frame = target.querySelector('#emit_frame'),
        output = target.querySelector('#state_output');

    increment.addEventListener('click', () => incrementHandler());
    decrement.addEventListener('click', () => decrementHandler());
    frame.addEventListener('click', () => frameHandler());

    let frameHandler, incrementHandler, decrementHandler;

    const updateTriggers = [
        eventSource(h => frameHandler = h, 'frame'),
        eventSource(h => incrementHandler = h, 'increment'),
        eventSource(h => decrementHandler = h, 'decrement')
    ]

    const render = (on, state) =>
        output.innerText = JSON.stringify(state, null, 4);

    return {
        ...counterApp,
        updateTriggers,
        update: attachConsumer(counterApp.update, render)
    };
}

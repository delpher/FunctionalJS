import counterAppTemplate from "./template.html?raw";
import {animationFrame, button, text} from "./utils.js";
import {eventSource, attachConsumer} from "../../functional.js";

export const counterAppUi = () => {
    document.querySelector('#app').innerHTML = counterAppTemplate;
    const canvas = document.getElementById("counter-app-display");
    const ctx = canvas.getContext("2d");

    ctx.font = "16px Tahoma, Geneva, Verdana, sans-serif";

    const increment = button(canvas, ctx, 10, 50, 20, 20, '+');
    const decrement = button(canvas, ctx, 40, 50, 20, 20, '-');
    const counter = text(ctx, 10, 10);

    const updateTriggers = [
        eventSource(animationFrame, 'frame'),
        eventSource(increment.click, 'increment'),
        eventSource(increment.mouseup, 'increment_mouseup'),
        eventSource(increment.mousedown, 'increment_mousedown'),
        eventSource(decrement.mouseup, 'decrement_mouseup'),
        eventSource(decrement.mousedown, 'decrement_mousedown'),
        eventSource(decrement.click, 'decrement')
    ];

    const render = (on, state) => {
        ctx.beginPath();
        ctx.rect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'black';
        ctx.fill();
        counter.render(`${state.counter} (frame: ${state.frame})`);

        on({
            'increment_mouseup': increment.release,
            'increment_mousedown': increment.press,
        });
        increment.render();

        state.counter > 0 ? decrement.enable() : decrement.disable();
        on({
            'decrement_mouseup': decrement.release,
            'decrement_mousedown': decrement.press,
        });
        decrement.render();
    };

    return appConfig => ({
        ...appConfig,
        updateTriggers,
        update: attachConsumer(appConfig.update, render)
    });
}

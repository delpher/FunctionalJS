export function text(target, selector) {
    return {
        setText: text => target.querySelector(selector).innerText = text
    };
}

export function button(target, selector) {
    const button= target.querySelector(selector);
    return {
        click: handler => button.addEventListener('click', handler),
        enable: () => button.disabled = false,
        disable: () => button.disabled = true,
    };
}

export function animationFrame(handler) {
    (function run() {
        handler();
        requestAnimationFrame(run);
    })();
}
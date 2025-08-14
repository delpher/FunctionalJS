export function text(selector) {
    return {
        setText: text => document.querySelector(selector).innerText = text
    };
}

export function button(selector) {
    const button= document.querySelector(selector);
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
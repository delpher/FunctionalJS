const style = {
    activeColor: 'lime',
    activeBackground: 'darkgreen',
    disabledColor: 'darkgrey',
    disabledBackground: 'grey'
}

export function text(ctx, x, y) {
    return {
        render: text => {
            ctx.fillStyle = style.activeColor;
            ctx.textBaseline = 'top';
            ctx.textAlign = 'left';
            ctx.fillText(text, x, y)
        }
    };
}

export function button(canvas, ctx, x, y, width, height, text) {
    let disabled = false;
    let down = false;

    const isInsideButton = e => e.offsetX >= x && e.offsetX <= x + width &&
        e.offsetY >= y && e.offsetY <= y + height;

    return {
        click: handler => canvas.addEventListener('click', e => isInsideButton(e) && handler()),
        mousedown: handler => canvas.addEventListener('mousedown', e => isInsideButton(e) && handler()),
        mouseup: handler => canvas.addEventListener('mouseup', e => isInsideButton(e) && handler()),
        render: () => {
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';

            ctx.beginPath();
            ctx.rect(x, y, width, height);
            ctx.fillStyle = disabled ? style.disabledBackground : down ? style.activeBackground : 'black';
            ctx.fill();
            ctx.strokeStyle = disabled ? style.disabledColor : style.activeColor;
            ctx.stroke();

            ctx.fillStyle = disabled ? style.disabledColor : style.activeColor;
            ctx.fillText(text, x + width / 2, y + height / 2);
        },
        press: () => down = true,
        release: () => down = false,
        enable: () => disabled = false,
        disable: () => disabled = true,
    };
}

export function animationFrame(handler) {
    (function run() {
        handler();
        requestAnimationFrame(run);
    })();
}
export function counterApp(uiFactory) {
    return uiFactory({
        initialState: {
            counter: 0,
            frame: 0
        },
        update: (on, state) => ({
            counter: on({
                'increment': c => c + 1,
                'decrement': c => c > 0 ? c - 1 : c
            }, state.counter),
            frame: on({
                'frame': f => f + 1
            }, state.frame)
        })
    });
}
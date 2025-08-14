export const eventSource = (source, action) => root => source(() => root.advance({action}));

export const attachConsumer = (source, consumer) => (on, state) => {
    const newState = source(on, state);
    consumer(on, newState);
    return newState;
}

const makeReactor = event =>
    (updaters, currentState) => updaters[event.action]
        ? getUpdater(updaters, event.action)(currentState)
        : currentState;

const getUpdater = (updaters, action) => {
    const updaterOrNewState = updaters[action];
    if (typeof updaterOrNewState === 'function') return updaterOrNewState;
    return () => updaterOrNewState;
}

export function runApplication(appConfig) {

    const root = {
        state: appConfig.initialState,
        advance: event => root.state = appConfig.update(makeReactor(event), root.state)
    };

    root.advance({action: 'start'});
    (appConfig.updateTriggers ?? []).forEach(e => e(root));
}
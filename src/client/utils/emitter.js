let button;
let listeners = [];

export const emitter = {
  setHeaderButtonAttr(component) {
    button = component;
    emitChange();
  },
  subscribe(listener) {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getSnapshot() {
    return button;
  }
};

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

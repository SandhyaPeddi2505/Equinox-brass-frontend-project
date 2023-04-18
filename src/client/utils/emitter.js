


// This is an example of a third-party store
// that you might need to integrate with React.

// If your app is fully built with React,
// we recommend using React state instead.

let nextId = 0;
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

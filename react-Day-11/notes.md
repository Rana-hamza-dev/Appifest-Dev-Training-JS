### What is the Virtual DOM and why does React use it?

The Virtual DOM is a lightweight JavaScript representation of the actual browser DOM.

React uses it to keep track of UI changes. When a component's output changes, React compares the new Virtual DOM with the previous one through a process called reconciliation. It then updates the necessary parts of the actual DOM instead of unnecessarily rebuilding the entire page.

This makes UI updates more efficient and helps developers manage dynamic interfaces.
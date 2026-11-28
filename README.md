# Nano Store Solid

<img align="right" width="92" height="92" title="Nano Stores logo"
     src="https://nanostores.github.io/nanostores/logo.svg">

Solid integration for **[Nano Stores]**, a tiny state manager
with many atomic tree-shakable stores.

* **Small.** Less than 1 KB. Zero dependencies.
* **Fast.** With small atomic and derived stores, you do not need to call
  the selector function for all components on every store change.
* **Tree Shakable.** The chunk contains only stores used by components
  in the chunk.
* Was designed to move logic from components to stores.
* It has good **TypeScript** support.

[Nano Stores]: https://github.com/nanostores/nanostores/

## Installation

```bash
npm install nanostores @nanostores/solid
```

This version requires Solid 2. For Solid 1, install `@nanostores/solid@1`.

## Usage:

```ts
// store.ts
import { atom } from 'nanostores';

export const $counter = atom(0);

export const increase = () => {
  $counter.set($counter.get() + 1);
}
```

```tsx
import { useStore } from '@nanostores/solid';
import { $counter, increase } from './store';

function Counter() {
  const count = useStore($counter);
  return <h1>{count()} around here ...</h1>;
}

function Controls() {
  return <button onClick={increase}>one up</button>;
}
```

## Object and array values

For object and array values, `useStore` applies updates with Solid’s
`reconcile()`, so only the parts that changed re-render. Values you `set()`
are not mutated.

Items in array stores are matched by their `id` property. Pass `key` to
match them by another property:

```tsx
const todos = useStore($todos, { key: 'todoId' });
```

## Testing

Solid 2 applies updates asynchronously. In tests, call `flush()` from
`solid-js` after changing a store and before checking the DOM:

```ts
import { flush } from 'solid-js';

$counter.set(1);
flush();
expect(screen.getByRole('heading')).toHaveTextContent('1');
```

## Migrating from Solid 1

* Updates reach the DOM asynchronously (see [Testing](#testing)).
* The second argument of `useStore` only accepts `key`. The `merge` option
  of Solid 1’s `ReconcileOptions` no longer exists.

## License

MIT

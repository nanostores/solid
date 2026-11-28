import type { Store, StoreValue } from 'nanostores'
import type { Accessor } from 'solid-js'
import { createStore, onCleanup, reconcile } from 'solid-js'

interface UseStoreOptions {
  /** Key used to match array items during reconciliation (default `"id"`). */
  key?: string
}

/**
 * Subscribes to store changes and gets store’s value.
 *
 * @param store Store instance.
 * @returns Store value.
 */
export function useStore<SomeStore extends Store, Value extends StoreValue<SomeStore>>(
  store: SomeStore,
  options: UseStoreOptions = {},
): Accessor<Value> {
  const key = options.key ?? 'id'

  // `listen` activates the store (https://github.com/nanostores/solid/issues/19)
  // without calling back synchronously: Solid 2 forbids writing reactive state
  // while the component is being created.
  const unlisten = store.listen(newValue => {
    // Specify the key for reconciliation to match items in array store.
    setState(reconcile({ value: newValue }, key))
  })

  const [state, setState] = createStore({
    value: store.get(),
  })

  onCleanup(() => unlisten())

  return () => state.value
}

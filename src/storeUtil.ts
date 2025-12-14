import {type Context, createContext, useContext, useState} from "react";
import {atom, createStore, type PrimitiveAtom, useAtom} from "jotai";

type BrandedAtom<T, Brand> = PrimitiveAtom<T> & {
  readonly __atomBrand: Brand;
};

type BrandedContext<Brand> = Context<ReturnType<typeof createStore> | null> & {
  readonly __contextBrand: Brand;
};

export function createComponentStore<Brand>() {
  const context = createContext<ReturnType<typeof createStore> | null>(null) as unknown as BrandedContext<Brand>;

  type AtomType<T> = BrandedAtom<T, Brand>;

  function createAtom<T>(initialValue: T): AtomType<T> {
    return atom(initialValue) as unknown as AtomType<T>;
  }

  function useAtomHook<T>(anAtom: AtomType<T>) {
    const store = useContext(context);
    if (!store) {
      throw new Error("Context store is not available");
    }
    return useAtom<T>(anAtom, {store});
  }

  function useStore() {
    return useState(() => createStore())[0];
  }

  return {
    ContextProvider: context.Provider,
    createAtom,
    useAtom: useAtomHook,
    useStore,
  };
}

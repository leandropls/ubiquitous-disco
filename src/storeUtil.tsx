import {type Context, createContext, useContext, useState} from "react";
import {createStore, type PrimitiveAtom, useAtom} from "jotai";

export function useComponentStore() {
  return useState(() => createStore())[0];
}

export function useContextAtom<T>(
  context: Context<ReturnType<typeof createStore> | null>,
  anAtom: PrimitiveAtom<T>,
) {
  const store = useContext(context);
  if (!store) {
    throw new Error("Context store is not available");
  }
  return useAtom<T>(anAtom, {store});
}

export function createComponentContext() {
  return createContext<ReturnType<typeof createStore> | null>(null);
}

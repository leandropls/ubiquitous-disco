import {atom, type PrimitiveAtom, useAtom} from "jotai";
import {createContext, useContext} from "react";
import type {createStore} from "jotai";

export const firstAtom = atom(0);
export const secondAtom = atom(0);

export const AppContext = createContext<ReturnType<typeof createStore> | null>(null);

export function useAppAtom<T>(anAtom: PrimitiveAtom<T>) {
  const store = useContext(AppContext);
  if (!store) throw new Error("useAppAtom must be used within <App>");
  return useAtom<T>(anAtom, { store });
}
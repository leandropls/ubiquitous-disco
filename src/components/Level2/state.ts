import {atom, type PrimitiveAtom, useAtom} from "jotai";
import {createContext, useContext} from "react";
import type {createStore} from "jotai";

export const thirdAtom = atom(0);

export const Level2Context = createContext<ReturnType<typeof createStore> | null>(null);

export function useLevel2Atom<T>(anAtom: PrimitiveAtom<T>) {
  const store = useContext(Level2Context);
  if (!store) throw new Error("useLevel2Atom must be used within <Level2>");
  return useAtom<T>(anAtom, { store });
}
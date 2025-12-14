import {atom, type PrimitiveAtom} from "jotai";
import {createComponentContext, useContextAtom} from "../../storeUtil.tsx";

export const thirdAtom = atom(0);

export const Level2Context = createComponentContext();

export function useLevel2Atom<T>(anAtom: PrimitiveAtom<T>) {
  return useContextAtom(Level2Context, anAtom);
}
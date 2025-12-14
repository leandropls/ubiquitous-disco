import {atom} from "jotai";
import {createComponentContext} from "../../storeUtil.tsx";

export const firstAtom = atom(0);
export const secondAtom = atom(0);

export const AppContext = createComponentContext();


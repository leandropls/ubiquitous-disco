import {createComponentStore} from "../../storeUtil.ts";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare const LEVEL2_BRAND: unique symbol;

const {ContextProvider, createAtom, useAtom, useStore} = createComponentStore<typeof LEVEL2_BRAND>();

export const thirdAtom = createAtom(0);

export {
  ContextProvider as Level2ContextProvider,
  useAtom as useLevel2Atom,
  useStore as useLevel2Store,
};
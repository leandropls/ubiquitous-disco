import {createComponentStore} from "../../storeUtil.ts";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare const APP_BRAND: unique symbol;

const {createAtom, useAtom, useStore, ContextProvider} = createComponentStore<typeof APP_BRAND>();

export const firstAtom = createAtom(0);
export const secondAtom = createAtom(0);

export {
  ContextProvider as AppContextProvider,
  useAtom as useAppAtom,
  useStore as useAppStore,
};


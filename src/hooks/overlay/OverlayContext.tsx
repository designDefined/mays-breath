import { createContext, useContext } from "react";

type OverlayContextValue = {
  close: () => void;
  closeAfter: (ms: number) => void;
  isClosing: boolean;
};

export const OverlayContext = createContext<OverlayContextValue>({
  close: () => null,
  closeAfter: () => null,
  isClosing: false,
});

export const useOverlayContext = () => {
  return useContext(OverlayContext);
};

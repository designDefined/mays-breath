import { type ReactNode, useCallback, useReducer } from "react";
import { createPortal } from "react-dom";

import { useDelay } from "../delay/useDelay";
import { OverlayContext } from "./OverlayContext";

type OverlayOption<Context> = {
  at?: Element | DocumentFragment;
  onOpen?: (context: Context) => void;
  onClose?: (context: Context) => void;
  onUpdate?: (context: Context, prevContext: Context) => void;
};

type OverlayState<Context> =
  | {
      isOpen: true;
      context: Context;
    }
  | {
      isOpen: false;
      context?: undefined;
    };

type OverlayAction<Context> =
  | [0, Context] // open
  | [1] // close
  | [2, Context]; // update context

export const useOverlay = <Context = undefined,>({ at, onOpen, onClose, onUpdate }: OverlayOption<Context> = {}) => {
  const { delay, isDelaying } = useDelay();
  const [{ isOpen, context }, dispatch] = useReducer(
    (prev: OverlayState<Context>, [code, context]: OverlayAction<Context>): OverlayState<Context> => {
      if (code === 2) {
        if (!prev.isOpen) return prev;
        onUpdate?.(context, prev.context);
        return { ...prev, context };
      }

      if (code === 1) {
        if (!prev.isOpen) return prev;
        onClose?.(prev.context);
        return { isOpen: false };
      }

      if (prev.isOpen) return prev;
      onOpen?.(context);
      return { isOpen: true, context };
    },
    { isOpen: false },
  );

  const open = useCallback((...context: Context extends undefined ? never[] : [Context]) => {
    dispatch([0, context[0]]);
  }, []);
  const close = useCallback(() => {
    dispatch([1]);
  }, []);
  const closeAfter = useCallback(
    (ms: number) => {
      delay(() => {
        if (!isDelaying) dispatch([1]);
      }, ms);
    },
    [delay, isDelaying],
  );
  const update = useCallback((context: Context) => {
    dispatch([2, context]);
  }, []);
  const overlay = useCallback(
    (input: ReactNode | ((ctx: Context) => ReactNode)) => {
      if (!isOpen) return undefined;
      const target = typeof input === "function" ? input(context) : input;
      return createPortal(
        <OverlayContext value={{ close, closeAfter, isClosing: isDelaying }}>{target}</OverlayContext>,
        at ?? document.body,
      );
    },
    [isOpen, context, close, closeAfter, isDelaying, at],
  );

  return {
    overlay,
    open,
    close,
    update,
    isOpen,
    context,
    isClosing: isDelaying,
  };
};

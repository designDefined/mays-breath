import { useCallback, useReducer } from "react";

type Timeout = ReturnType<typeof setTimeout>;

type DelayState =
  | {
      timer: Timeout;
      callback: () => void;
    }
  | {
      timer?: undefined;
      callback?: undefined;
    };

type DelayAction =
  | [0, () => void, Timeout] // set timer
  | [1] // flush
  | [2]; // cancel

const delayReducer = (prev: DelayState, [code, callback, timeout]: DelayAction) => {
  if (prev.timer) clearTimeout(prev.timer);
  switch (code) {
    case 0:
      return { timer: timeout, callback };
    case 1:
      prev.callback?.();
      return {};
    case 2:
      return {};
  }
};

export const useDelay = () => {
  const [{ timer }, dispatch] = useReducer(delayReducer, {});

  const delay = useCallback(
    (callback: () => void, ms: number) => {
      const timeout = setTimeout(() => {
        dispatch([1]);
      }, ms);
      dispatch([0, callback, timeout]);
    },
    [dispatch],
  );
  const flush = useCallback(() => {
    dispatch([1]);
  }, [dispatch]);
  const abort = useCallback(() => {
    dispatch([2]);
  }, [dispatch]);

  return {
    isDelaying: !!timer,
    delay,
    flush,
    abort,
  };
};

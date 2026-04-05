import { useOverlayContext } from "../../hooks/overlay/OverlayContext";
import type { PropsOf } from "../../types/PropsOf";
import { bindCSS } from "../../utils/bindCSS";
import styles from "./Overlay.module.scss";
const cx = bindCSS(styles);

type OverlayProps = PropsOf<"div">;

export const Overlay = ({ children, className, ...props }: OverlayProps) => {
  const { close } = useOverlayContext();
  return (
    <div className={cx("Overlay", className)} onClick={close} {...props}>
      {children}
    </div>
  );
};

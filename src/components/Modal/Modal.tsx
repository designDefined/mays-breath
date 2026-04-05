import type { PropsOf } from "../../types/PropsOf";
import { bindCSS } from "../../utils/bindCSS";
import styles from "./Modal.module.scss";

const cx = bindCSS(styles);

type ModalProps = PropsOf<"article">;

export const Modal = ({ children, className, ...props }: ModalProps) => {
  return (
    <article className={cx("Modal", className)} {...props}>
      {children}
    </article>
  );
};

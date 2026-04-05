import { type JSX } from "react";

type DeprecatedTagNames = "big" | "center" | "keygen" | "menuitem" | "noindex" | "param";
type TagNames = Exclude<keyof JSX.IntrinsicElements & keyof HTMLElementTagNameMap, DeprecatedTagNames>;

export type PropsOf<T extends TagNames> = JSX.IntrinsicElements[T];

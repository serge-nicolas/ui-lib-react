import { Direction } from "./direction.ts";

import { Stack } from "@/components/templates/stack/index.tsx";

export type ContainerProps = {
  className?: string;
  children: React.ReactNode;
  direction?: Direction;
  withScroll?: boolean;
  withScrollBar?: boolean;
};

export { Direction };

export const Container = (props: ContainerProps) => {
  if (props.direction === Direction.STACKED) {
    return <Stack className={props.className || ""}>{props.children}</Stack>;
  }

  const baseClass = "flex w-full overflow-hidden ";
  const scrollClass = props.withScroll
    ? "overflow-x-auto"
    : "overflow-x-hidden";
  const directionClass =
    props.direction === Direction.HORIZONTAL ? "flex-row" : "flex-col";

  const withScrollBarClass = props.withScrollBar ? "" : "no-scrollbar";

  return (
    <div
      className={`${baseClass} ${scrollClass} ${directionClass} ${withScrollBarClass} ${props.className || ""}`}
    >
      {props.children}
    </div>
  );
};

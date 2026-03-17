import React, { ReactNode } from "react";

export type CollapsibleProps = {
  title: ReactNode;
  children: ReactNode;
  startExpanded?: boolean;
  className?: string;
};

export const Collapsible = ({
  className,
  title,
  children,
  startExpanded = true,
}: CollapsibleProps) => {
  const [isExpanded, setIsExpanded] = React.useState(startExpanded);

  const ref = React.useRef<HTMLDivElement>(null);

  const [height, setHeight] = React.useState<number | undefined>(300);

  const handleToggle = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsExpanded(!isExpanded);
    if (ref.current) setHeight(ref.current.clientHeight);
  };

  const classes = `${className} list-group-item ${isExpanded ? "is-expanded" : null} `;
  const currentHeight = isExpanded ? height : 0;
  return (
    <div className={classes}>
      <div
        className={"flex flex-row place-content-center bg-gray-200 px-2"}
        onClick={handleToggle}
      >
        {title}
        <div
          className={
            "ml-auto font-bold text-xl text-center cursor-pointer " +
            (isExpanded ? "rotate-90" : "")
          }
        >
          {">"}
        </div>
      </div>
      <div
        className={"overflow-y-hidden"}
        style={{ height: currentHeight + "px" }}
      >
        <div ref={ref}>{children}</div>
      </div>
    </div>
  );
};

export default Collapsible;

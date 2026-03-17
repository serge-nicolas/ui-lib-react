import "./stack.css";

export type StackProps = {
  children: React.ReactNode;
  className?: string;
};

export const Stack = (props: StackProps) => {
  return (
    <div className={"w-full h-full stack " + (props.className || "")}>
      {props.children}
    </div>
  );
};

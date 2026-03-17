export type ButtonProps = {
  label: string | React.ReactNode;
  onClick: () => void;
  className?: string;
  size: "compact" | "normal" | "large";
};

export const Button = (props: ButtonProps) => {
  return (
    <button
      className={`cursor-pointer ${props.className} ${props.size}`}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
};

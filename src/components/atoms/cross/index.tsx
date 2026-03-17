import { faXmark as icon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export type CrossIconProps = {
  size?: string;
  color?: string;
  onClick?: () => void;
  className?: string;
};

export const CrossIcon = (props: CrossIconProps) => {
  return (
    <div
      className={`cursor-pointer ${props.size} ${props.className} ${props.color}`}
      onClick={props.onClick}
    >
      <FontAwesomeIcon icon={icon} />
    </div>
  );
};

import { Stack } from "../stack/index.tsx";

import { ScrollDecoration } from "@/components/atoms/scroll/index.tsx";

export const ScrollDecorationBox = (props: {
  title: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={props.className}>
      <Stack>
        <ScrollDecoration />
        <div className="w-full h-full text-2xl flex items-center justify-center -mt-1">
          {props.title}
        </div>
      </Stack>
    </div>
  );
};

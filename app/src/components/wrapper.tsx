import React from "react";

interface Props {
  children: React.ReactNode;
}

export const Wrapper: React.FC<Props> = ({ children }) => {
  return <div className="m-auto w-[1200px]">{children}</div>;
};

import React from "react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
}
{
  /* TODO: Добавить user в props */
}
export const Header: React.FC<Props> = ({ className }) => {
  return (
    <header
      className={cn(
        "flex items-center bg-card justify-between px-10 py-4",
        className,
      )}
    >
      <span className="text-2xl text-purple font-bold">MonoPlay</span>
      <div className="flex items-center gap-2 ">
        <div className="flex gap-2 items-center rounded-full bg-card2 py-1 px-2 border border-b2 hover:cursor-pointer">
          <img
            className="w-7 rounded-full"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAPAIBz_0FXhr48kyNvOuR2hQKajMU9LTl9A&s"
            alt="avatar"
          />
          <p className="text-sm">Субо2006</p>
        </div>
        <Button variant="outline" size="lg" className="text-t2">
          Выйти
        </Button>
      </div>
    </header>
  );
};

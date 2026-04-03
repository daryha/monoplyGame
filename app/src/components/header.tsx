import React from "react";

interface Props {
  className?: string;
}

export const Header: React.FC<Props> = ({ className }) => {
  return (
    <div className={className}>
      <div className="flex justify-between items-center px-10 py-2 bg-card">
        <span className="text-2xl text-purple font-bold">MonoPlay</span>
        <div className="flex items-center gap-2 ">
          <div className="flex gap-2 items-center rounded-full bg-card2 py-1 px-2 border border-b2">
            <img
              className="w-8 rounded-full"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAPAIBz_0FXhr48kyNvOuR2hQKajMU9LTl9A&s"
              alt="avatar"
            />
            <p>Субо2006</p>
          </div>
          <button className="">Выйти</button>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import Navbar from "./Navbar";
import Cards from "./Cards";

const MainLayout = () => {
  const cardsData = [
    {
      title: "Total Application",
      number: "6",
      color: "border-blue-500",
    },
    {
      title: "Interviews",
      number: "2",
      color: "border-orange-500",
    },
    {
      title: "Offers",
      number: "9",
      color: "border-green-500",
    },
    {
      title: "Rejected",
      number: "1",
      color: "border-pink-500",
    },
  ];

  return (
    <div className="w-full">
      <Navbar />
      <div className="px-5 mt-3">
        <div className="">
          <h2 className="text-2xl font-semibold">Dashboard</h2>
          <p>Overview of your job application</p>
        </div>
        <div className="flex flex-wrap justify-center mt-5 gap-4">
          {cardsData.map((card) => {
            return (
              <Cards
                key={card.title}
                title={card.title}
                number={card.number}
                color={card.color}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;

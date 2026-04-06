import React from "react";

const Cards = ({ title, number, color }) => {
  return (
    <div className={`border-l-4 rounded-xl ${color}`}>
      <div className="border-amber-50 w-60 px-8 py-5 rounded-xl shadow-2xl">
        {/* <h3>Total Application</h3> */}
        <h2 className="text-xl">{title}</h2>
        {/* <p>6</p> */}
        <p className="text-md">{number}</p>
      </div>
    </div>
  );
};

export default Cards;

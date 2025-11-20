import React from "react";

const CarCard = ({ car }) => {

  const imageFor = () => {
    if (!car) return "/images/car-blur.png";
    const b = (car.brand || "").toLowerCase();
    const m = (car.model || "").toLowerCase();
    if (b.includes("toyota") && m.includes("sedan")) return "/images/toyota_sedan.svg";
    if (b.includes("toyota") && m.includes("sport")) return "/images/toyota_sport.svg";
    if (b.includes("mercedes") && m.includes("sport")) return "/images/mercedes_sport.svg";
    if (b.includes("mercedes") && m.includes("van")) return "/images/mercedes_van.svg";
    if (b.includes("porsche")) return "/images/porsche_suv.svg";
    return "/images/car-blur.png";
  };

  if (!car) return null;

  return (
    <li className="car-card flex flex-col w-full md:w-1/3 p-4">
      <div className="card-inner bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="car-image h-40 bg-gray-100 flex items-center justify-center">
          <img
            src={car.image ? car.image : imageFor()}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-bold">{car.brand}</h3>
              <p className="text-sm text-gray-500">{car.model}</p>
            </div>

            <div className="text-right">
              <p className="text-xl font-extrabold text-[#6e37ff]">${car.pricePerDay}</p>
              <p className="text-xs text-gray-400">per day</p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-6 text-gray-700">
            <span className="flex items-center gap-2">
              <img src="/images/transm.svg" alt="transmission" className="w-6 h-6" />
              <span className="text-sm">{car.transmission}</span>
            </span>

            <span className="flex items-center gap-2">
              <img src="/images/fuel.svg" alt="fuel" className="w-6 h-6" />
              <span className="text-sm">{car.fuel}</span>
            </span>

            <span className="flex items-center gap-2">
              <img src="/images/air_cond.svg" alt="air" className="w-6 h-6" />
              <span className="text-sm">Air Conditioner</span>
            </span>
          </div>

          <div className="mt-6">
            <button className="w-full py-3 rounded-xl bg-[#6e37ff] text-white font-semibold">
              View Details
            </button>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CarCard;

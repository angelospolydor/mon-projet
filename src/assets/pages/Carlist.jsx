import React from "react";
import Header from "../components/Header";
import CarCard from "../components/CarCard";
import cars from "../../../data/cars.json";

const Carlist = () => {
  return (
    <div className="container mx-auto flex flex-col px-6 lg:px-20">
      <Header />
      <section className="py-12">
        <h2 className="text-4xl font-extrabold mb-8">Choose the car that suits you</h2>

        <ul className="cars-grid flex flex-wrap -mx-4">
          {cars && cars.length ? (
            cars.map((car) => <CarCard key={car.id} car={car} />)
          ) : (
            <p>No cars available.</p>
          )}
        </ul>
      </section>
    </div>
  );
};

export default Carlist;

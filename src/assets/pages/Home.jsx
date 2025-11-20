import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Hero from "../components/Hero";
import CarCard from "../components/CarCard";
import cars from "../../../data/cars.json";

const Home = () => {
  // nombre de voitures à afficher sur la page d'accueil
  const previewCars = cars && cars.length ? cars.slice(0, 6) : [];

  return (
    <div className="container mx-auto flex flex-col">

      <Header />

      <div className="hero flex border-box items-center h-150 bg-primary ml-20 mr-20 mt-8 rounded-3xl">
        <Hero />
      </div>

      <div className="box-icone border-box flex justify-center gap-10 ml-20 mr-20 mb-15 mt-15">
        <div className="icone flex flex-col gap-5">
          <div className="box-content flex flex-col justify-center items-center gap-5 text-center">
            <img className="w-16 h-16" src="/images/location.svg" alt="icone de localisation" />
            <p className="font-bold text-center text-2xl">Availibity</p>
          </div>
          <p className="text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>

        <div className="icone flex flex-col gap-5">
          <div className="box-content flex flex-col justify-center items-center gap-5 text-center">
            <img className="w-16 h-16" src="/images/car-i.svg" alt="icone de comfort" />
            <p className="font-bold text-center text-2xl">Comfort</p>
          </div>
          <p className="text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>

        <div className="icone flex flex-col gap-5">
          <div className="box-content flex flex-col justify-center items-center gap-5 text-center">
            <img className="w-16 h-16" src="/images/pocket.svg" alt="icone de portefeuil" />
            <p className="font-bold text-center text-2xl">Saving</p>
          </div>
          <p className="text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
      </div>

      <div className="box-detail flex justify-center items-center gap-25 ml-20 mr-20 mb-15 mt-15 border-box">

        <div className="box-picture w-1/2 flex">
          <img src="images/img_home.png" alt="image floue accueil" />
        </div>

        <div className="box-list w-1/2">
          <ul className="flex flex-col gap-7">

            {[1,2,3,4].map((num) => (
              <li key={num}>
                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-10">
                    <span className="text-center text-xl bg-primary p-3 rounded-full w-[50px] h-[50px] text-white">
                      {num}
                    </span>
                    <h5 className="font-bold text-2xl">Texte en gras</h5>
                  </div>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
              </li>
            ))}

          </ul>
        </div>

      </div>

      {/* --LISTE DES VOITURES (dynamique)--*/}
      <section className="px-6 lg:px-20 py-16">

        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-extrabold">Choose the car that suits you</h2>

          <Link
            to="/Carlist"
            className="text-lg font-semibold text-gray-700 hover:text-[#6e37ff]"
          >
            View All →
          </Link>
        </div>

        <ul className="cars-grid flex flex-wrap -mx-4">
          {previewCars.length ? (
            previewCars.map((car) => <CarCard key={car.id} car={car} />)
          ) : (
            <p>Aucune voiture disponible pour le moment.</p>
          )}
        </ul>

      </section>

    </div>
  );
};

export default Home;

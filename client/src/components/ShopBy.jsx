import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HorSlider from "./HorSlider.jsx";

const BrandCardNew = ({ brand }) => {
  const { src, name, to } = brand;
  const navigate = useNavigate();

  return (
      <div className="relative w-[340px] h-[340px] mx-2 mb-6 hover:text-white">
        <div className="absolute w-full flex justify-center items-center top-4  ">
          <p className="logo font-semibold z-50 ">{name}</p>
        </div>
        <img
            src={src}
            alt={name}
            className="w-full h-full object-cover"
        />
        <button
            onClick={() => navigate(to)}
            className="absolute inset-0 flex items-center justify-center
                             bg-gray-800 text-white opacity-0 hover:opacity-80 transition-opacity duration-200"
        >
          Explore →
        </button>
      </div>
  );
};

const ShopBy = ({ filter, title, staticProducts }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await axios.get(
            `${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`
        );
        if (isMounted) {
          setProducts(res.data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error(`Error while fetching products: ${err.message}`);
          setError(err);
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [filter, staticProducts]);

  const isBrands = staticProducts && Array.isArray(staticProducts) && staticProducts.length > 0 && staticProducts[0].src && staticProducts[0].to;

  return (
      <>
        {isBrands ? (
            <div className="mt-10 mb-2 text-2xl">
              <p className="overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-10 mx-auto relative scroll-container">{title}</p>
              {loading && <p>Loading...</p>}
              {error && <p>Error while fetching: {error.message}</p>}
              <div className="flex flex-wrap justify-center">
                {staticProducts.map((brand, index) => (
                    <BrandCardNew
                        brand={brand}
                        key={brand.name || brand.to || index}
                    />
                ))}
              </div>
            </div>
        ) : (
            <>
              <div className="mt-10 mb-2 text-2xl">{title}</div>
              <div className="overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-10 mx-auto relative scroll-container">
                {loading && <p>Loading...</p>}
                {error && <p>Error while fetching: {error.message}</p>}
                <div className="flex flex-nowrap space-x-4">
                  {(Array.isArray(products) ? products : []).map((elem) => (
                      <HorSlider
                          product={elem}
                          key={elem._id || elem.id}
                          className="inline-block"
                          home={true}
                      />
                  ))}
                </div>
              </div>
            </>
        )}
      </>
  );
};

export default ShopBy;

import React from "react";
import Carousel from "../components/Carousel.jsx";
import ShopBy from "../components/ShopBy.jsx";
import GenInfo, { Brands } from "../components/GenInfo.jsx";

const Home = () => {
    return (
        <div className="max-w-screen-xl xs:w-[95vw] xs:max-w-[95vw] md:w-full mx-auto ">
            <Carousel />
            <GenInfo />
            <Brands />
            <div className="md:w-full md:max-w-full xs:mx-2  sm:mx-auto ">
                <div className="prose prose-2xl">
                    <ShopBy title="Best Sellers" filter="bestSellers" staticProducts={[
                        { src: "/GenInfo/adidas.jpg", name: "Adidas", to: "/search/adidas" },
                        { src: "/GenInfo/nike.png", name: "Nike", to: "/search/nike" },
                        { src: "/GenInfo/skechers.jpg", name: "Skechers", to: "/search/skechers" },
                        { src: "/GenInfo/puma.jpg", name: "Puma", to: "/search/puma" },
                    ]} />
                </div>
                <div className="prose prose-2xl">
                    <ShopBy title="Top Rated" filter="topRated" />
                </div>
            </div>
        </div>
    );
};

export default Home;

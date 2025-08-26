import React from "react";
import Hero from "../components/Layout/Hero";
import GenderCollectionSection from "../components/Products/GenderCollectionSection";
import NewArrivals from "../components/Products/NewArrivals";
import ProductDetails from "../components/Products/ProductDetails";
import ProductGrid from "../components/Products/ProductGrid";
import FeatureCollection from "../components/Products/FeatureCollection";
import FeatureSection from "../components/Products/FeatureSection";

const placeholderProducts = [
  {
    _id: 1,
    name: "product 1",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=1", altText: "product 1" },
    ],
  },
  {
    _id: 2,
    name: "product 2",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=2", altText: "product 2" },
    ],
  },
  {
    _id: 3,
    name: "product 3",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=3", altText: "product 3" },
    ],
  },
  {
    _id: 4,
    name: "product 4",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=4", altText: "product 4" },
    ],
  },
  {
    _id: 5,
    name: "product 4",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=4", altText: "product 4" },
    ],
  },
  {
    _id: 6,
    name: "product 4",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=4", altText: "product 4" },
    ],
  },
  {
    _id: 7,
    name: "product 4",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=4", altText: "product 4" },
    ],
  },
  {
    _id: 8,
    name: "product 4",
    price: 100,
    images: [
      { url: "https://picsum.photos/500/500?random=4", altText: "product 4" },
    ],
  },
];

const Home = () => {
  return (
    <div className="flex flex-col gap-8">
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />

      {/* Best seller */}
      <h2 className="text-3xl text-center font-bold mb-4">Best Seller</h2>
      <ProductDetails />
      <div className="container mx-auto">
        <h2 className="text-3xl text-center font-bold mb-4">
          Top Wears for Women
        </h2>
        <ProductGrid products={placeholderProducts} />
        <FeatureCollection />
        <FeatureSection />
      </div>
    </div>
  );
};

export default Home;

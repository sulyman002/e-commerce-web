import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSideBar from "../components/Products/FilterSideBar";
import SortOptions from "../components/Products/SortOptions";
import ProductGrid from "../components/Products/ProductGrid";

const CollectionPage = () => {
  const [products, setProducts] = useState([]);
  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function toggleSidebar() {
    setIsSidebarOpen(!isSidebarOpen);
  }

  function handleClickOut(event) {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsSidebarOpen(false);
    }
  }

  useEffect(() => {
    // Add Event Listener for click
    document.addEventListener("mousedown", handleClickOut);
    // Clean the event Listener

    return () => {
      document.removeEventListener("mousedown", handleClickOut);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const fetchProducts = [
        {
          _id: 1,
          name: "product 1",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=1",
              altText: "product 1",
            },
          ],
        },
        {
          _id: 2,
          name: "product 2",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=2",
              altText: "product 2",
            },
          ],
        },
        {
          _id: 3,
          name: "product 3",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=3",
              altText: "product 3",
            },
          ],
        },
        {
          _id: 4,
          name: "product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=4",
              altText: "product 4",
            },
          ],
        },
        {
          _id: 5,
          name: "product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=4",
              altText: "product 4",
            },
          ],
        },
        {
          _id: 6,
          name: "product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=4",
              altText: "product 4",
            },
          ],
        },
        {
          _id: 7,
          name: "product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=4",
              altText: "product 4",
            },
          ],
        },
        {
          _id: 8,
          name: "product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=4",
              altText: "product 4",
            },
          ],
        },
      ];
      setProducts(fetchProducts);
    }, 1000);
  }, []);

  // function

  //   setTimeout(() => {

  //     setProducts(fetchProducts);
  //   }, []);
  return (
    <div className="flex flex-col lg:flex-row">
      {/* Mobile button filter */}
  
        <button
          onClick={toggleSidebar}
          className="lg:hidden border border-gray-300 p-2 flex justify-center items-center"
        >
          <FaFilter className="mr-2 " /> Filters
        </button>
        {/* Filter sideBar */}
        <div
          ref={sidebarRef}
          className={`${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0 `}
        >
          <FilterSideBar />
        </div>
        <div className="flex-grow p-4">
          <h2 className="text-2xl uppercase mb-4">All Collection</h2>
          {/* Sort Options */}
          <SortOptions />
          {/* Product Grid */}
          <ProductGrid products={products} />
        </div>

    </div>
  );
};

export default CollectionPage;

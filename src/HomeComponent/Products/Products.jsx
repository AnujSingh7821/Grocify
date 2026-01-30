import React, { useState } from "react";
import Headings from "../Headings/Headings";
import productlist from "../ProductList/ProductList";
import Cards from "../Cards/Cards";
import { Link } from "react-router-dom";

function Products() {
  const categories = ["All", "Fruits", "Vegatables", "Dairy", "SeaFood"];

  const [activeTab, setActiveTab] = useState("All");

let filteredItems= activeTab==='All'
?productlist : productlist.filter(item=>item.category===activeTab);


  const rendercards=filteredItems.slice(0, 8).map(product=>{
    return(

        <Cards image={product.image} name={product.name} price={product.price}  />

    )})

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Headings highlight="Our" heading="Products" />

        {/* tabs */}

        <div className="flex flex-wrap gap-3 justify-center mt-10">
          {categories.map((category) => {
            return (
              <button
                key={category}
                className={`px-5 py-2 text-lg rounded-lg cursor-pointer
                    ${
                      activeTab === category
                        ? "bg-linear-to-b from-orange-400 to-orange-500 text-white"
                        : "bg-zinc-200"
                    }`}
                onClick={() => setActiveTab(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product-Listing */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-9 mt-20">
            {rendercards}
        </div>

        <div className="mx-auto mt-15 w-fit">
            <Link to='/all-products' className="bg-linear-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer">View All</Link>
        </div>


      </div>
    </section>
  );
}

export default Products;

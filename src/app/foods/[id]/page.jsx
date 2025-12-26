import React from "react";
import { resolve } from "styled-jsx/css";

export async function generateStaticParams() {
  return [{ id: "52903" }, { id: "52840" }];
}

const getSignleFood = async (id) => {
  const res = await fetch(
    ` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`
  );
  const data = await res.json();
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return data.details;
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const res = await fetch(
    ` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`
  );
  const {details} = await res.json();

  return {
    title: details.title
  }
}

const FoodDetails = async ({ params }) => {
  const { id } = await params;
  const food = await getSignleFood(id);
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <img
          src={food.foodImg}
          alt={food.title}
          className="w-full h-80 object-cover rounded-xl shadow"
        />

        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{food.title}</h1>
          <p className="text-gray-500 mb-3">{food.category}</p>

          <p className="text-green-600 text-xl font-semibold mb-4">
            {food.price} BDT
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            {food.description}
          </p>

          <div className="flex gap-4">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition">
              Add to Cart
            </button>
            <button className="border border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-lg transition">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;

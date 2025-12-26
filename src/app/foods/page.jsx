import CardItems from "@/components/CardItems";
import FoodCard from "@/components/cards/FoodCard";
import InputSearch from "@/components/InputSearch";
import React from "react";

export const metadata = {
  title: "All Foods",
  description: "Best fastfood in tangail",
};

const getAllFoods = async (search) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`,
    {
      next: { revalidate: 10 },
    }
  );
  const data = await res.json();
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return data.foods;
};

const Foods = async ({ searchParams }) => {
  const { search = "" } = await searchParams;
  console.log(search);
  const foods = await getAllFoods(search);
  return (
    <div>
      <h1 className="text-4xl text-center font-bold mt-5">All Foods</h1>
      <h2 className="font-semibold p-3">
        Total <span className="text-amber-500">{foods.length}</span> Foods Found
      </h2>
      <div>
        <InputSearch></InputSearch>
      </div>
      <div className="flex gap-5">
        <div className="flex-1 grid my-5 grid-cols-3 gap-5">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food}></FoodCard>
          ))}
        </div>
        <div className="w-[250px] border-2 roundend-xl border-red-500 p-2">
          <h1 className="text-3xl font-bold">Card Items</h1>
          <hr />
          <CardItems></CardItems>
        </div>
      </div>
    </div>
  );
};

export default Foods;

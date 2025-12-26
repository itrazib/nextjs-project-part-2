import Link from "next/link";
import CartButton from "../CartButton";
import Image from "next/image";

const FoodCard = ({ food }) => {
  return (
    <div className="border rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow">
      <img
        src={food.foodImg}
        alt={food.title}
        className="h-32 w-full object-cover rounded-md mb-4"
      />

      {/* <Image
      src={food.foodImg}
        alt={food.title}
        className="h-32 w-full object-cover rounded-md mb-4"
        width={150}
        height={250}
      /> */}
      <h2 className="text-lg font-semibold mb-1">{food.title}</h2>
      <p className="text-gray-500 mb-2">{food.category}</p>
      <p className="text-green-600 font-bold mb-4">{food.price} BDT</p>

      <CartButton food={food}></CartButton>
      <Link href={`/foods/${food.id}`}>
        <button className=" bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded transition">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default FoodCard;

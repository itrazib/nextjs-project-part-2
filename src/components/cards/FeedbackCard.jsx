
import React from "react";

const FeedbackCard = ({ feedback }) => {
  const { _id, message, date } = feedback;

  // const handleDelete = async (id) => {
  //   try {
  //     const res = await fetch(`http://localhost:3000/api/feedback/${id}`, {
  //       method: "DELETE",
  //     });
  //     const data = await res.json()
  //     console.log(data)
  //   } catch (err) {
  //     console.log("errod", err);
  //   }
  // };

  return (
    <div className="border rounded-xl p-4 shadow-sm bg-white">
      <p className="text-gray-700 mb-2">{message}</p>

      <p className="text-xs text-gray-400 mb-4">
        {new Date(date).toLocaleString()}
      </p>

      <div className="flex gap-3">
        <button
          
          className="px-4 py-1 rounded-full text-sm bg-blue-500 text-white hover:bg-blue-600"
        >
          Update
        </button>

        <button
          // onClick={() => handleDelete(_id)}
          className="px-4 py-1 rounded-full text-sm bg-red-500 text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default FeedbackCard;

"use client";

import { useRouter } from "next/navigation";
import React from "react";

const FeedbackForm = ({ postFeedback }) => {

  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = e.target.message.value;

    const data = await postFeedback(message)

    // try {
    //   const res = await fetch("http://localhost:3000/api/feedback", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({ message }),
    //   });

    //   const data = await res.json();

      if (data.insertedId) {
        alert("Success");
        router.push("/feedback")
        e.target.reset();
      }
    // } catch (error) {
    //   console.error(error);
    //   alert("Something went wrong");
    // }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-xl p-4 bg-white shadow-sm"
    >
      <h2 className="text-lg font-semibold mb-3">Add Feedback</h2>

      <textarea
        name="message"
        required
        placeholder="Write your feedback..."
        className="w-full border rounded-lg p-2 mb-3 outline-none"
        rows="4"
      ></textarea>

      <button
        type="submit"
        className="px-6 py-2 bg-green-500 text-white rounded-full hover:bg-green-600"
      >
        Submit
      </button>
    </form>
  );
};

export default FeedbackForm;

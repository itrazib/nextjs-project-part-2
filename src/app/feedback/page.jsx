import FeedbackCard from "@/components/cards/FeedbackCard";
import Link from "next/link";
import React from "react";
// import { connect } from "../../lib/dbConnect";
import { feedbacks } from "@/action/server/feedback";

// const getFeedback = async() => {
//     const res = await fetch("http://localhost:3000/api/feedback/",{
//         cache:'force-cache',
//         next:{revalidate: 60}
//     })
//     const data = await res.json();
//     return data;
// }

const Feedbackpage = async () => {
  // const feedbacks = await getFeedback()



  return (
    <div>
      <h1 className="text-3xl mt-3 font-semibold">
        {feedbacks.length} feedbacks found
      </h1>
      <div className="my-3">
        <Link className="btn btn-primary font-bold" href={"/feedback/add"}>
          Add Feedback
        </Link>
      </div>

      <div className="my-5 space-y-5">
        {feedbacks.map((feedback) => (
          <FeedbackCard key={feedback._id} feedback={feedback}></FeedbackCard>
        ))}
      </div>
    </div>
  );
};

export default Feedbackpage;

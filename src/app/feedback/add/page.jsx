
import FeedbackForm from "@/components/forms/FeedbackForm";
import React from "react";
import {  postFeedback } from "@/action/server/feedback";

const AddFeedback = () => {

  return (
    <div className="my-5">
      <FeedbackForm postFeedback={postFeedback}></FeedbackForm>
    </div>
  );
};

export default AddFeedback;

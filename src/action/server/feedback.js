

const { connect } = require("@/lib/dbConnect");

export const postFeedback = async (message) => {
    "use server";
  const result = await connect("feedbacks").insertOne({
    message,
    date: new Date(),
  });

  return {
    acknowledged: result.acknowledged,
    insertedId: result.insertedId.toString(), // ✅ string
  };
};

 export const feedbacks = await connect("feedbacks").find().toArray();

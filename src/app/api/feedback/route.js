import { connect } from "@/lib/dbConnect";
import { revalidatePath } from "next/cache";

const feedbackCollection = connect("feedbacks");
export async function GET() {
  const result = await feedbackCollection.find().toArray();
  return Response.json(result);
}

export async function POST(req) {
  const { message } = await req.json();

  if (!message || typeof message !== "string") {
    return Response.json({
      status: 400,
      message: "please send a message",
    });
  }

  const newFeedback = { message, date: new Date().toISOString() };
  const result = await feedbackCollection.insertOne(newFeedback);
  revalidatePath("/feedback");

  return Response.json(result);
}

// export async function PATCH(req) {
//     const {id, message} = await req.json()

//       if (!message || typeof message !== "string") {
//     return Response.json({
//       status:400,
//      message:"please send a message"
//     });
//   }

//   const query = {id: id}

//     const update = {
//         $set: message
//     }
//   return Response.json(query,update);
// }

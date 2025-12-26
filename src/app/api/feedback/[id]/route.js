import { connect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

const feedbackCollection = connect("feedbacks");

export async function GET(req, { params }) {
  const { id } = await params;

  const query = { _id: new ObjectId(id) };

  if (id.length != 24) {
    return Response.json({
      status: 400,
      message: "Please provide valid id",
    });
  }

  const result = await feedbackCollection.findOne(query);

  return Response.json(result);
}
export async function DELETE(req, { params }) {
  const { id } = await params;

  const query = { _id: new ObjectId(id) };

  if (id.length != 24) {
    return Response.json({
      status: 400,
      message: "Please provide valid id",
    });
  }

  const result = await feedbackCollection.deleteOne(query);
  revalidatePath("/feedback");

  return Response.json(result);
}
export async function PATCH(req, { params }) {
  const { id } = await params;
  const { message } = await req.json();

  if (!message || typeof message !== "string") {
    return Response.json({
      status: 400,
      message: "please send a message",
    });
  }

  if (id.length != 24) {
    return Response.json({
      status: 400,
      message: "Please provide valid id",
    });
  }

  const query = { _id: new ObjectId(id) };

  const updateData = {
    $set: {
      message,
    },
  };

  const result = await feedbackCollection.updateOne(query, updateData);

  return Response.json(result);
}

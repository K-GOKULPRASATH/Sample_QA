/**
 * Atlas Function: rejectPost
 * 
 * Rejects a post and sets it to 'rejected' status.
 * Only callable by users with 'super_admin' role.
 * 
 * @param {string} postId - The ObjectId of the post to reject
 * @param {string} reason - Reason for rejection
 * @returns {object} - Updated post document
 */

exports = async function rejectPost(postId, reason) {
  // Get the current user
  const user = context.user;
  
  // Check if user is authenticated
  if (!user.id) {
    throw new Error("User must be authenticated");
  }
  
  // Get the users collection to check role
  const mongodb = context.services.get("mongodb-atlas");
  const usersCollection = mongodb.db("quantum_aerospace").collection("users");
  
  const currentUser = await usersCollection.findOne({ auth_id: user.id });
  
  // Verify user is super_admin
  if (!currentUser || currentUser.role !== "super_admin") {
    throw new Error("Only super_admin users can reject posts");
  }
  
  // Get the posts collection
  const postsCollection = mongodb.db("quantum_aerospace").collection("posts");
  
  // Convert postId string to ObjectId
  const { BSON } = context.services.get("mongodb-atlas");
  const postObjectId = BSON.ObjectId(postId);
  
  // Update the post
  const result = await postsCollection.findOneAndUpdate(
    { _id: postObjectId },
    {
      $set: {
        status: "rejected",
        rejection_reason: reason || "Post does not meet publication standards",
        approved_by: currentUser._id
      }
    },
    { returnDocument: "after" }
  );
  
  if (!result) {
    throw new Error("Post not found");
  }
  
  // Create notification for post author
  const notificationsCollection = mongodb.db("quantum_aerospace").collection("notifications");
  await notificationsCollection.insertOne({
    type: "post_rejected",
    post_id: postObjectId,
    user_id: result.author_id,
    message: `Your post "${result.title}" has been rejected. Reason: ${reason}`,
    created_at: new Date(),
    is_read: false
  });
  
  return result;
};

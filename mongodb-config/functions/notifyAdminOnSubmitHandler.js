/**
 * Atlas Trigger Function: notifyAdminOnSubmitHandler
 * 
 * Automatically called when a post status changes to 'pending'.
 * Creates notifications for all super_admin users.
 * 
 * @param {object} changeEvent - The MongoDB change event
 */

exports = async function notifyAdminOnSubmitHandler(changeEvent) {
  const mongodb = context.services.get("mongodb-atlas");
  const db = mongodb.db("quantum_aerospace");
  
  // Get the updated post document
  const post = changeEvent.fullDocument;
  
  if (!post || post.status !== "pending") {
    return;
  }
  
  // Find all super_admin users
  const usersCollection = db.collection("users");
  const admins = await usersCollection.find({ role: "super_admin" }).toArray();
  
  // Get author information
  const author = await usersCollection.findOne({ _id: post.author_id });
  
  // Create notifications for each admin
  const notificationsCollection = db.collection("notifications");
  
  const notifications = admins.map(admin => ({
    type: "post_submitted",
    post_id: post._id,
    user_id: admin._id,
    message: `${author ? author.name : "A crew member"} submitted a new post: "${post.title}" for approval`,
    created_at: new Date(),
    is_read: false
  }));
  
  if (notifications.length > 0) {
    await notificationsCollection.insertMany(notifications);
  }
  
  console.log(`Created ${notifications.length} notifications for post ${post._id}`);
};

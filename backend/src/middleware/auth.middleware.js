import { clerkClient, getAuth } from "@clerk/express";

export const protectRoute = async (req, res, next) => {
  const { userId } = getAuth(req);
  if (!userId) return res.status(401).json({ message: "Unauthorized" });
  next();
};

export const requireAdmin = async (req, res, next) => {
  try {
    const { userId } = getAuth(req);
    const currentUser = await clerkClient.users.getUser(userId);
    const isAdmin = process.env.ADMIN_EMAIL === currentUser.emailAddresses[0].emailAddress;
    if (!isAdmin) return res.status(403).json({ message: "Admin only" });
    next();
  } catch {
    res.status(403).json({ message: "Admin check failed" });
  }
};

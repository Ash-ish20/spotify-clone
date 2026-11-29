import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadToCloudinary = async (file, resourceType = "auto") => {
  const response = await cloudinary.uploader.upload(file, { resource_type: resourceType });
  return response.secure_url;
};

export const deleteFromCloudinary = async (url, resourceType = "image") => {
  const publicId = url.split("/").pop().split(".")[0];
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};

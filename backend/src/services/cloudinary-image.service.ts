import { cloudinary } from "../config/cloudinary.js";

type ImagePurpose = "profile" | "product" | "blog";

interface UploadedImage {
  publicId: string;
  url: string;
}

export async function uploadImage(
  buffer: Buffer,
  purpose: ImagePurpose,
): Promise<UploadedImage> {
  const uploaded = await new Promise<{ public_id: string }>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder:
          purpose === "profile"
            ? "zayra/admin"
            : purpose === "blog"
              ? "zayra/blog"
              : "zayra/products",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result) {
          reject(new Error("Cloudinary returned no upload result"));
          return;
        }

        resolve({ public_id: result.public_id });
      },
    );

    stream.end(buffer);
  });

  const profileTransform = purpose === "profile";
  const url = cloudinary.url(uploaded.public_id, {
    secure: true,
    fetch_format: "auto",
    quality: "auto",
    width: profileTransform ? 320 : 1200,
    ...(profileTransform
      ? { height: 320, crop: "thumb", gravity: "face" }
      : { crop: "limit" }),
  });

  return { publicId: uploaded.public_id, url };
}

export async function deleteImage(publicId: string): Promise<void> {
  const result = await cloudinary.uploader.destroy(publicId);
  if (result.result !== "ok" && result.result !== "not found") {
    throw new Error(`Cloudinary could not delete image ${publicId}`);
  }
}

import { v2 as cloudinary } from "cloudinary";

const CLOUDINARY_FOLDER = "Mern-Project";

const uploadFile = async (files) => {
    const uploadedFiles=[];
  for (const file of files) {     // For multiple file uploaded we use array and access it using loop
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream( // upload file as a buffer
          {
            folder: CLOUDINARY_FOLDER,
          },
          (error, data) => {
            if (error) return reject(error);

            resolve(data);
          }
        )
        .end(file.buffer);
    });
    uploadedFiles.push(result);
  }
  return uploadedFiles;
};

export default uploadFile;

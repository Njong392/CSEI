const {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const multer = require("multer");
const path = require("path");

// Configuration for AWS S3 Client (v3)
const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// Document type mapping for organized folder structure
const getDocumentFolder = (req, fieldName = null) => {
  // Check route path first
  if (req.route && req.route.path) {
    if (req.route.path.includes("upload-engagement-letter")) {
      return "documents/loans/engagement-letters";
    } else if (req.route.path.includes("upload-national-id")) {
      return "documents/prospects/national-id-cards";
    } else if (req.route.path.includes("upload-admission-fees")) {
      return "documents/prospects/admission-fees";
    } else if(req.route.path.includes("upload-profile-picture")){
      return "documents/members/profile-pictures";
    }
  }

  // Fallback to field name if available
  if (fieldName) {
    switch (fieldName) {
      case "engagementLetter":
        return "documents/loans/engagement-letters";
      case "nationalIdDocument":
        return "documents/prospects/national-id-cards";
      case "admissionFeesDocument":
        return "documents/prospects/admission-fees";
      case "profilePicture":
        return "documents/members/profile-pictures";
      default:
        return "documents/misc";
    }
  }

  // Default fallback
  return "documents/misc";
};

// Custom storage engine for multer with AWS SDK v3
const s3Storage = {
  _handleFile: async (req, file, cb) => {
    try {
      // Generate unique filename
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const fileExtension = path.extname(file.originalname);
      const sanitizedOriginalName = file.originalname
        .replace(/[^a-zA-Z0-9.-]/g, "_")
        .substring(0, 50); // Limit length

      // Determine folder based on route or field name
      const folder = getDocumentFolder(req, file.fieldname);

      // Create organized filename: folder/YYYY-MM/uniqueId_originalName.ext
      const currentDate = new Date();
      const yearMonth = `${currentDate.getFullYear()}-${String(
        currentDate.getMonth() + 1
      ).padStart(2, "0")}`;
      const fileName = `${folder}/${yearMonth}/${uniqueSuffix}_${sanitizedOriginalName}`;
      console.log(fileName)

      // Chunks array to store file data
      const chunks = [];

      // Collect file data
      file.stream.on("data", (chunk) => {
        chunks.push(chunk);
      });

      file.stream.on("end", async () => {
        try {
          // Combine chunks into buffer
          const buffer = Buffer.concat(chunks);

          // Upload to S3
          const uploadParams = {
            Bucket: process.env.S3_BUCKET_NAME,
            Key: fileName,
            Body: buffer,
            ContentType: file.mimetype,
            ContentDisposition: "inline",
            Metadata: {
              originalName: file.originalname,
              uploadedBy: req.user?.memberId || "system",
              uploadDate: new Date().toISOString(),
              documentType: folder.split("/").pop(), // e.g., "engagement-letters"
              fileSize: buffer.length.toString(),
            },
            // Add tags for better organization and lifecycle management
            Tagging: `DocumentType=${folder.split("/").pop()}&UploadDate=${
              currentDate.toISOString().split("T")[0]
            }&UploadedBy=${req.user?.memberId || "system"}`,
          };

          const command = new PutObjectCommand(uploadParams);
          await s3Client.send(command);

          // Construct file URL
          const fileUrl = `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;

          cb(null, {
            bucket: process.env.S3_BUCKET_NAME,
            key: fileName,
            location: fileUrl,
            originalname: file.originalname,
            mimetype: file.mimetype,
            size: buffer.length,
            folder: folder,
            uploadDate: new Date().toISOString(),
          });
        } catch (uploadError) {
          console.error("S3 Upload Error:", uploadError);
          cb(uploadError);
        }
      });

      file.stream.on("error", (error) => {
        console.error("File Stream Error:", error);
        cb(error);
      });
    } catch (error) {
      console.error("Storage Handler Error:", error);
      cb(error);
    }
  },

  _removeFile: async (req, file, cb) => {
    try {
      if (file.key) {
        const deleteParams = {
          Bucket: process.env.S3_BUCKET_NAME,
          Key: file.key,
        };

        const command = new DeleteObjectCommand(deleteParams);
        await s3Client.send(command);
        console.log(`File deleted from S3: ${file.key}`);
      }
      cb(null);
    } catch (error) {
      console.error("File Deletion Error:", error);
      cb(error);
    }
  },
};

// Configure multer with custom S3 storage for engagement letter/id cards/admission fees
const upload = multer({
  storage: s3Storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: function (req, file, cb) {
    // Allow only PDF, DOC, DOCX files
    const allowedMimes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Invalid file type. Only PDF, DOC, and DOCX files are allowed."
        )
      );
    }
  },
});

// Configure multer with custom S3 storage for profile pictures
const profilePictureUpload = multer({
  storage: s3Storage,
  limits: {fileSize: 5 * 1024 * 1024}, // 5MB limit for profile pictures
  fileFilter: function (req, file, cb) {
    const allowedMimes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if(allowedMimes.includes(file.mimetype)){
      cb(null, true)
    } else {
      cb(new Error("Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed"))
    }
  }
})

// Middleware for single file upload
const uploadSingle = upload.single("engagementLetter");
const uploadNationalId = upload.single("nationalIdDocument");
const uploadAdmissionFees = upload.single("admissionFeesDocument");
const uploadProfilePicture = profilePictureUpload.single("profilePicture");

// Function to generate presigned URL for file access
const generatePresignedUrl = async (fileKey, expiresIn = 3600) => {
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: fileKey,
    });

    const signedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: expiresIn, // URL expires in seconds (default 1 hour)
    });

    return signedUrl;
  } catch (error) {
    console.error("Error generating presigned URL:", error);
    throw error;
  }
};

// Function to delete file from S3
const deleteFile = async (fileKey) => {
  try {
    const deleteParams = {
      Bucket: process.env.S3_BUCKET_NAME,
      Key: fileKey,
    };

    const command = new DeleteObjectCommand(deleteParams);
    await s3Client.send(command);
    console.log(`File successfully deleted: ${fileKey}`);
    return true;
  } catch (error) {
    console.error("Error deleting file from S3:", error);
    return false;
  }
};

// Function to check if file exists
const fileExists = async (fileKey) => {
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: fileKey,
    });

    await s3Client.send(command);
    return true;
  } catch (error) {
    if (error.name === "NoSuchKey") {
      return false;
    }
    throw error;
  }
};


// Function to get organized file listing by document type
const listFilesByType = async (documentType, yearMonth = null) => {
  try {
    const { ListObjectsV2Command } = require("@aws-sdk/client-s3");

    let prefix = `documents/${documentType}`;
    if (yearMonth) {
      prefix += `/${yearMonth}`;
    }

    const command = new ListObjectsV2Command({
      Bucket: process.env.S3_BUCKET_NAME,
      Prefix: prefix,
    });

    const response = await s3Client.send(command);
    return response.Contents || [];
  } catch (error) {
    console.error("Error listing files:", error);
    throw error;
  }
};

module.exports = {
  uploadSingle,
  uploadNationalId,
  uploadAdmissionFees,
  uploadProfilePicture,
  generatePresignedUrl,
  deleteFile,
  fileExists,
  listFilesByType,
  s3Client,
};

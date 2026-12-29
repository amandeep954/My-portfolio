import path from "path";
import fs from "fs";

export async function uploadFile(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }

    const file = req.file;
    const { category, oldUrl } = req.body;
    const cleanOriginalName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");

    let subDir = "uploads";
    let fileName = cleanOriginalName;
    if (category === "resume" || file.mimetype === "application/pdf") {
      subDir = "resume";
      fileName = "Aman_Deep_Resume.pdf";
    } else if (category === "profile") {
      subDir = "profile";
    } else if (category === "project") {
      subDir = "projects";
    }

    const targetDir = path.join(process.cwd(), "public", "uploads", subDir);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Remove previous local upload if different
    if (oldUrl && oldUrl.includes("/uploads/")) {
      try {
        const relOld = oldUrl.split("/uploads/")[1];
        if (relOld && relOld !== `${subDir}/${fileName}`) {
          const oldPath = path.join(process.cwd(), "public", "uploads", relOld);
          if (fs.existsSync(oldPath)) {
            fs.unlinkSync(oldPath);
          }
        }
      } catch (delErr) {
        console.warn("[Upload Cleanup Warning]", delErr.message);
      }
    }

    const localFilePath = path.join(targetDir, fileName);
    fs.writeFileSync(localFilePath, file.buffer);

    const relativeUrl = `/uploads/${subDir}/${fileName}`;
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const fileUrl = `${baseUrl}${relativeUrl}`;

    console.log(`[Upload Success] Saved to: ${relativeUrl}`);

    return res.status(200).json({
      message: "File uploaded successfully!",
      fileUrl,
      relativeUrl,
      key: `${subDir}/${fileName}`,
    });
  } catch (error) {
    console.error("Upload Controller Error:", error);
    return res.status(500).json({ error: "Failed to upload file." });
  }
}


const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SOURCE_DIR = path.join(
  process.cwd(),
  "public",
  "images",
  "about"
);

const QUALITY = 80;

let converted = 0;
let skipped = 0;
let failed = 0;

const getFiles = (dir) => {
  let files = [];

  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      files = files.concat(getFiles(fullPath));
    } else if (item.isFile() && /\.(jfif|png)$/i.test(item.name)) {
      files.push(fullPath);
    }
  }

  return files;
};

const convertImages = async () => {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error("Products directory not found!");
    return;
  }

  const files = getFiles(SOURCE_DIR);

  for (const file of files) {
    const output = file.replace(/\.(jfif|png)$/i, ".webp");

    try {
      // اگر WebP از قبل وجود داشته باشد، فایل اصلی حذف نمی‌شود
      if (fs.existsSync(output)) {
        console.log(`Skipped: ${path.basename(file)}`);
        skipped++;
        continue;
      }

      // ابتدا تبدیل تصویر
      await sharp(file)
        .rotate()
        .webp({ quality: QUALITY })
        .toFile(output);

      // حذف فایل اصلی فقط پس از تبدیل موفق
      fs.unlinkSync(file);

      console.log(`Converted and deleted: ${path.basename(file)}`);
      converted++;

    } catch (error) {
      console.error(`Failed: ${file}`, error.message);
      failed++;
    }
  }

  console.log("\n========== Conversion Report ==========");
  console.log(`Converted: ${converted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed: ${failed}`);
};

convertImages();

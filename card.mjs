// Render at a fixed size so the saved print looks the same on small screens.
export async function saveCard(
  image,
  element,
  profile,
  secondary,
  tied,
  mentor,
) {
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fbf4df";
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.strokeStyle = "#202e32";
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, 1020, 1290);
  ctx.drawImage(image, 60, 60, 960, 650);
  ctx.textAlign = "center";
  ctx.fillStyle = "#202e32";
  ctx.font = "30px sans-serif";
  ctx.fillText(profile.nation.toUpperCase(), 540, 808);
  ctx.fillStyle = getComputedStyle(image).getPropertyValue("--accent");
  ctx.font = "italic 135px Georgia, serif";
  ctx.fillText(element + "bender", 540, 970, 960);
  ctx.fillStyle = "#202e32";
  ctx.font = "54px Georgia, serif";
  ctx.fillText(profile.gift, 540, 1060);
  ctx.font = "34px Georgia, serif";
  ctx.fillText(
    secondary
      ? (tied ? "Tied with " : "Secondary element · ") + secondary
      : "All ten choices · " + element,
    540,
    1140,
  );
  ctx.font = "25px sans-serif";
  ctx.fillText("Training with " + mentor, 540, 1208);
  ctx.fillText("THE ELEMENTS WITHIN", 540, 1270);
  const file = await new Promise((resolve) => canvas.toBlob(resolve));
  const link = document.createElement("a");
  link.download = element + "bender.png";
  link.href = URL.createObjectURL(file);
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

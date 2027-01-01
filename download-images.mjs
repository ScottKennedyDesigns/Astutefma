// Run from the root of vite-react-template:  node download-images.mjs
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://media.githubusercontent.com/media/ScottKennedyDesigns/Astutefma/main/public/assets/astute/";
const images = {
  "14b40e6d8779ba2c.png": "cc6babaf11e794b56bb41d95042216fed46ef7cdcee01c6e2f7dc50cc7720384",
  "1ab696a33747ded4.png": "f719c359bc24ce95a964639d4facaebd0ed836c6afc3c38bf3b9c1bf80da2b31",
  "24ed0354322ef6b8.png": "c352710975453708a993b77f39b6628ba1b2b67a1502001bded63072a4ced2f8",
  "3e4c49512a8892e8.png": "ebafa179600921195a5ce81dd2da76e4b05dc91ed5bbd3e196b4b222efc66f57",
  "50c2f497b3f7ceb3.png": "49f08570cb46dbc495a1f5315b1cb514f7ff9f04df82e1efd0f157c0fd0fcda3",
  "58d1168bbc9c4887.png": "1d9dfd4654833d561ff7042efe22e91519dc2c726177fefc8f816130ba104467",
  "5914a55178f72827.png": "7e0d644ab578fad33906a38b42c363728a0fc667343d069d7f4c3be648c9c33f",
  "670ec105aec2845d.png": "769e71f506e4310b373fe3e029df277fa978a8499c6ac0adfc03d881352f20ac",
  "684dc251727ca2c7.png": "ad36fd65fc2b7d38f972a7e61e32830c96a2acc7072297e6430c1882dd94663d",
  "6ea08f3ac255224f.png": "5c85a6f7c3f7bd53a6c510cbacd3e36b9bc80a895b272ffccec868822bb53fcb",
  "8b3002713bb27a02.png": "b74218770c0c938709b8a4c40c6165b3186f33792e25db7b161d2aa662867029",
  "a490f3dc091480d9.png": "58c24b43ef2c1b56862a51fc6b2981aa277aca1f4f87e385eb7f8d341f1e1dae",
  "e7261f57bffb212b.png": "e875e1df5ef615d64811f8cdddd59f50fdf15e2d2cac83c1d2b783a9d9571e99",
  "f5a516f39b01c662.png": "424d749541b5969ef384c91344bd0ec67ef7811ab8d8782f1d55dfb008cc0ce1"
};

await mkdir("public/assets/astute", { recursive: true });
let failed = 0;
for (const [name, hash] of Object.entries(images)) {
  try {
    const response = await fetch(base + name);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = Buffer.from(await response.arrayBuffer());
    if (createHash("sha256").update(data).digest("hex") !== hash) throw new Error("not the expected file");
    await writeFile(`public/assets/astute/${name}`, data);
    console.log("OK    ", name);
  } catch (error) {
    failed++;
    console.log("FAILED", name, error.message);
  }
}
console.log(failed ? `${failed} image(s) failed.` : "All 14 images downloaded.");

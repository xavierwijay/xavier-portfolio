# Portfolio artwork

All site photography and project images are served locally. Image paths, descriptions and the project screenshot helper live in [lib/content.ts](lib/content.ts). Paths below are relative to the project root.

## Personal photographs

| Path | Use | Suggested export | Source |
| --- | --- | --- | --- |
| `public/images/personal/portrait.webp` | About, transparent portrait cutout | 1200 × 1500, 4:5 | Xavier Wijaya, lossless 624 × 780 cutout |
| `public/images/personal/workspace.webp` | Beyond the Code, speaking on stage | 1600 × 1200, 4:3 | Xavier Wijaya, cropped to 2160 × 1605 |

The two personal WebPs are delivered directly at their exported resolution to avoid a second lossy compression pass. Keep the exported files optimized for web delivery.

1. Use a transparent background for the About portrait. The current portrait uses the original photographic pixels with a refined ImageGen mask. CSS supplies the monochrome treatment, warm red disc and shadow. Export your own images as WebP in sRGB. Center the subject, leave space around the head, and remove location metadata and private details from screens. The speaking photograph uses a monochrome treatment and a tighter crop on tablets. Only publish cropped derivatives without bystanders or private information.
2. Overwrite the files at the paths above. Update the two alt descriptions in `images` in `lib/content.ts` to describe the new photos. If using other filenames, update their imports at the top of the same file. No component changes are required.
3. Run `npm run dev`, check the About and Beyond the Code sections, then commit the changed files and push to `main`. Vercel builds and deploys the updated site automatically.

## Identity assets

| Path | Purpose | Size and ratio | Source |
| --- | --- | --- | --- |
| `public/images/chrome.webp` | Opening X sculpture | 1254 × 1254, 1:1 | Generated for this portfolio |
| `public/images/knot.webp` | Second sculpture | 1254 × 1254, 1:1 | Generated for this portfolio |
| `public/images/bloom.webp` | Third sculpture | 1254 × 1254, 1:1 | Generated for this portfolio |
| `app/icon.svg` | Favicon | Scalable 1:1 | Original vector mark |
| `public/social.jpg` | Social share artwork | 1200 × 630, 40:21 | Portfolio typography and chrome artwork |

The three sculptures use transparent backgrounds. The sculptures and the illustrative café backdrop in `public/images/projects/abby-coffee/table.webp` (1100 × 1100) were made with OpenAI image generation. The two photographs of Xavier are real and published with permission. Geist is served locally through the geist package and next/font under the SIL Open Font License.

## Project gallery

All paths below are under `public/images/projects/`. Each folder includes `1.webp` and `2.webp`. These are browser captures of local builds, except for Srengenge, captured on the live site. The surrounding backgrounds and device frames are portfolio styling. No original repositories need to be checked out to run this site.

| Folder | Screens | Dimensions per file | Revision |
| --- | --- | --- | --- |
| `peopleflow/` | Overview and directory with simulated API responses and sample records | 1440 × 960, 3:2 | [apple-hr-system](https://github.com/xavierwijay/apple-hr-system/tree/da134fbe18fa97abd1e9656e7cf0232819951a2a) |
| `srengenge/` | [Live homepage and pricing for three passengers](https://www.srengengetrip.online/), `gallery.webp`, `mobile.webp` and `pricing-mobile.webp` | 1440 × 960, gallery 1440 × 1200, mobile 780 × 1688 (390 × 844 at 2×) | Catalog and gallery checked against [technical modernization](https://github.com/xavierwijay/revitalisasi-projek-srengene/tree/97e12de1449fc4a41b1fa08447d199d2927eb317) |
| `surya-panel/` | Homepage and open installation gallery | 1440 × 960, 3:2 | [surya-panel-nusantara](https://github.com/xavierwijay/surya-panel-nusantara/tree/901738e2d24f29f7ace5de6b9014a96866aa72a9) |
| `abby-coffee/` | Menu and customization sheet, branded Brewline.co in the UI | 780 × 1688, 390:844 | [abbycoffeshop](https://github.com/xavierwijay/abbycoffeshop/tree/fe4b7eeb766f0f93c8dacc18e828eff0d27d4dfb) |

Use screenshots you have the right to publish. Keep the same ratios, avoid private data and update captions in the project entries when replacing them. Original project artwork and marks remain with their respective owners.

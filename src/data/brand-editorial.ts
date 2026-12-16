import type { BrandFaq, SizeTier } from "@/data/brands";
import { sizeLadders } from "@/data/size-ladders";

export type BrandEditorial = {
  sizeProgression: SizeTier[];
  popularStyles: string[];
  fabricAndShrinkage: string;
  fitNarrative: string;
  brandFaqs: BrandFaq[];
};

export const editorialById: Record<string, BrandEditorial> = {
  gildan: {
    sizeProgression: sizeLadders["gildan"],
    popularStyles: [
      "Gildan 5000 Heavy Cotton — boxy 100% cotton tee, the garment sheet this page cites",
      "Gildan 64000 Softstyle — lighter ring-spun tee with a narrower shoulder than the 5000",
      "Gildan 8000 DryBlend — 50/50 cotton-poly that moves less in the dryer than the 5000",
    ],
    fabricAndShrinkage:
      "The 5000 is 5.3 oz (about 180 gsm) 100% cotton. It is not a poly blend, so a hot dryer shortens the body. Dry on low if you need the published 34 inch length to stay put. The 64000 is a lighter cotton and the 8000's poly share resists vertical shrink better than the Heavy Cotton.",
    fitNarrative: `Gildan prints XXXXL as 4XL on the Heavy Cotton 5000, and the numbers here are the SanMar garment spec, not a tape around a body. A flat chest of 30 inches doubles to a 60 inch circumference, the body is 34 inches long, and the sleeve is 23.625 inches. Waist and hip are absent from that row, so those cells stay blank instead of being estimated. The 5000 is a square workwear tee: the shoulder does not taper and the hem does not hug. A body chest in the mid-50s still has ease inside a 60 inch finished chest, the same four inch allowance this site uses for flat shirts.

The progression table is the SanMar 5000 sheet: finished chest 52, 56, 60, and 64 inches, with lengths 32, 33, 34, and 35. Waist and hip are not on that tee spec. If a Gildan 3XL already feels tight after one hot dry, stay at 4XL. If the 4XL hangs like a tunic and you want a closer shoulder, switch to the Softstyle 64000. Wash cold. High heat is the change that actually moves the length.`,
    brandFaqs: [
      {
        question: "Does the Gildan 5000 4XL shrink after washing?",
        answer:
          "Yes, if you dry it hot. The 5000 is 5.3 oz 100% cotton with a published 4XL body length of 34 inches. Low heat holds that length better than a high-heat cycle.",
      },
      {
        question: "What is the finished chest of a Gildan 5000 4XL?",
        answer:
          "60 inches, from a flat width of 30 inches doubled on the SanMar spec. That is a finished garment, not a body measurement.",
      },
      {
        question: "Should I size down from Gildan 4XL to 3XL?",
        answer:
          "Only if you want a closer fit than the boxy 5000. The 3XL finished chest on this sheet is 56 inches and the length is 33. Measure a tee you own before dropping a size.",
      },
      {
        question: "gildan 18500 hoodie 4xl measurements",
        answer:
          "The current SanMar 18500 Heavy Blend sheet lists 4XL at a flat chest of 32 in (81.3 cm), a back body length of 33 in (83.8 cm), and a center-back sleeve of 39 in (99.1 cm). Solids are 8-ounce 50/50 cotton/poly. Shoulder width is not printed on that sheet. These are finished garment measurements, not a body size.",
      },
      {
        question: "gildan 5000 vs 64000 4xl",
        answer:
          "SanMar lists both 4XL tees at a flat chest of 30 in (76.2 cm) and a body length of 34 in (86.4 cm). The 5000 sleeve is 23.625 in (60.0 cm) in 5.3-ounce cotton. The 64000 sleeve is 23.875 in (60.6 cm) in 4.5-ounce ring-spun cotton. Same chest and length. The Softstyle is the lighter tee.",
      },
      {
        question: "gildan 4xl sleeve length",
        answer:
          "On the SanMar Heavy Cotton 5000 sheet, the 4XL sleeve from the center-back neck to the hem is 23.625 in (60.0 cm). The same sheet lists 2XL at 21.5 in (54.6 cm), 3XL at 22.375 in (56.8 cm), and 5XL at 25 in (63.5 cm). Shoulder width is not published as its own number.",
      },
    ],
  },
  carhartt: {
    sizeProgression: sizeLadders["carhartt"],
    popularStyles: [
      "Carhartt K87 Loose Fit Heavyweight pocket tee — the long-sleeve work shirt this chart follows",
      "Carhartt Force — lighter knit with stretch, cut closer than the K87",
      "Carhartt Loose Fit henley — same roomy workwear block, different neckline",
    ],
    fabricAndShrinkage:
      "The pocket tee on this chart is cotton jersey cut for a 58 to 60 inch body chest, with a finished chest of 66 inches. It is not a poly-blend tee, so a hot dryer can pull the body up. Dry low. The Force line adds stretch and holds its shape better than the heavyweight cotton K87.",
    fitNarrative: `Carhartt's 4XL pocket tee is a finished garment, not a body chart. The manufacturer lists a flat chest of 33 inches, which is a 66 inch circumference, a body length of 34.25 inches, and a sleeve of 40 inches. That sleeve is long because this is the long-sleeve work shirt, not a short-sleeve tee. Waist on the table is the body chart, 54.5 inches at 4XL. Hip is not published. The cut is classic and loose: it is built for a 58 to 60 inch chest with room to swing a hammer, which is why the finished chest sits well above the body it is labeled for.

The K87 sheet lists finished chests of 58, 62, and 66 inches at 2XL, 3XL, and 4XL, with lengths 32.25, 33.25, and 34.25. The K87 spec stops at 4XL, so the 5XL chest cell stays empty and the 58.5 inch waist there is the body chart. Size down to 3XL only if a current Carhartt 4XL feels oversized through the chest after a cool wash. Size up only when a 5XL work shirt actually exists, because this pocket-tee spec does not list one. Hot drying is the other way the shirt gets smaller. Wash cold and dry low if the 34.25 inch body is the length you bought.`,
    brandFaqs: [
      {
        question: "What is the Carhartt K87 4XL chest?",
        answer:
          "The garment chart lists a flat chest of 33 inches, doubled to 66 inches, for the long-sleeve pocket tee. It is cut for a body chest of about 58 to 60 inches.",
      },
      {
        question: "Is Carhartt 4XL bigger than a standard US 4XL tee?",
        answer:
          "The finished chest is 66 inches, which is roomier than a Gildan 5000 4XL at 60 inches. Treat it as a loose work shirt, not a retail-fit tee.",
      },
      {
        question: "Does Carhartt 4XL shrink?",
        answer:
          "The cotton jersey can shrink on a hot dry. The published body length is 34.25 inches. Dry low if you need that length.",
      },
    ],
  },
  nike: {
    sizeProgression: sizeLadders["nike"],
    popularStyles: [
      "Nike Club Fleece — heavier fleece hoodie and crew, regular 4XL body chart",
      "Nike Dri-FIT tee — polyester knit that holds size better than cotton",
      "Nike Sportswear solo swoosh crew — same regular men's tops block as the 4XL body chart",
    ],
    fabricAndShrinkage:
      "Most Nike tops in this tier are polyester or poly blends, so they hold chest and length better than a 100% cotton blank. Fleece such as Club Fleece can still tighten if you dry it hot. Follow the care label on the garment. This chart is a body chart, so it does not publish a finished shirt length.",
    fitNarrative: `Nike's regular men's 4XL is a body chart, not a flat garment. The tops guide puts the chest at 58 to 63 inches, the waist at 52.5 to 57 inches, and the hip at 53.5 to 58.5 inches. Length and sleeve are not published for that row. The range is wide because Nike groups a lot of tops into one regular block, from a Dri-FIT tee to Club Fleece. If your chest is near 58 you are at the bottom of the 4XL band. Near 63 you are at the top, and a slim Dri-FIT cut will feel closer than a fleece crew even though the label matches.

The same tops chart fills 2XL and 3XL. Nike does not publish a 5XL on it, so that row stays empty. Do not size down to 3XL if your chest is already inside 58 to 63. Look for a 5XL only when a current Nike 4XL pulls across the chest, and check that the style actually exists in 5XL. Polyester holds its size. A hot dryer is still a bad idea for fleece, but it will not collapse a Dri-FIT tee the way it collapses a Gildan 5000.`,
    brandFaqs: [
      {
        question: "What body chest does Nike call 4XL?",
        answer: "Nike's regular men's tops chart lists 4XL at a 58 to 63 inch chest, a 52.5 to 57 inch waist, and a 53.5 to 58.5 inch hip.",
      },
      {
        question: "Does Nike Club Fleece 4XL shrink?",
        answer:
          "Less than a cotton blank. Club Fleece is a poly blend and holds size better, but high heat can still tighten it. This chart does not publish a finished length.",
      },
      {
        question: "Is Nike 4XL the same as Asian 4XL?",
        answer:
          "No. Nike's regular 4XL starts at a 58 inch body chest. Marketplace 4XL listings on this site are often a 44 to 46 inch chest.",
      },
    ],
  },
  adidas: {
    sizeProgression: sizeLadders["adidas"],
    popularStyles: [
      "adidas Essentials fleece — the Tall 4XL block, not a regular 4XL",
      "adidas Tiro track top — athletic knit, regular sizes stop before this Tall row",
      "adidas own-the-run tee — polyester that shrinks less than cotton fleece",
    ],
    fabricAndShrinkage:
      "adidas publishes 4XL only as a Tall size on the men's shirts and tops chart. Regular sizes stop at 3XL. Athletic knits and polyester shrink less than cotton fleece. There is no finished length on this row, so judge length from the Tall cut and the care label, not from a guessed inch count.",
    fitNarrative: `adidas does not publish a regular 4XL on the men's shirts and tops chart. The largest regular size stops at 3XL, and the 4XL row exists as Tall. That Tall body chart lists a chest of 56.5 to 61 inches, a waist of 52.5 to 57 inches, and a hip of 53.5 to 57 inches. Sleeve and shirt length are not on the row. If you are a regular torso and you expected a short 4XL, this label will not give you one. The extra length is the point of the Tall cut.

The table fills regular 2XL and 3XL from the same shirts chart. There is still no regular 4XL and no 5XL, so the 5XL row stays empty. A shopper who fits adidas 3XL in the chest but needs more torso should move to 4XL Tall, not to a made-up regular 4XL. A shopper who is short in the torso should stay at 3XL even if the chest is close to 56 inches, because the Tall hem and sleeve will be long. Athletic poly holds size. Cotton fleece still dislikes a hot dryer, but the bigger miss here is buying Tall when you needed regular.`,
    brandFaqs: [
      {
        question: "Does adidas make a regular 4XL, or only Tall?",
        answer:
          "On the men's shirts and tops chart, regular sizes stop at 3XL. 4XL is published as Tall, with a body chest of 56.5 to 61 inches.",
      },
      {
        question: "What is the adidas 4XL Tall waist?",
        answer: "52.5 to 57 inches on the body chart, with a hip of 53.5 to 57 inches. Shirt length is not published.",
      },
      {
        question: "Should a short torso size up to adidas 4XL?",
        answer:
          "No. 4XL Tall adds length. If the chest fits in 3XL and you do not need the extra torso, stay at 3XL.",
      },
    ],
  },
  champion: {
    sizeProgression: sizeLadders["champion"],
    popularStyles: [
      "Champion Powerblend fleece — big-and-tall tops block, cotton-poly",
      "Champion Reverse Weave crew — heavier fleece that resists vertical shrink better than a jersey tee",
      "Champion big tee — the tops guide this 4XL chest comes from",
    ],
    fabricAndShrinkage:
      "Champion big tops mix cotton jersey and Powerblend fleece. Both can shrink on high heat. Reverse Weave and Powerblend resist vertical shrink better than a 100% cotton tee, but they are not shrink-proof. Dry low. 4XL hip is 55 to 59 on the tops chart. Finished length is not.",
    fitNarrative: `Champion's big-and-tall tops guide puts 4XL at a body chest of 57 to 61 inches and a waist of 53 to 57 inches. Hip is on that tops chart: 48 to 52 at 2XL, 52 to 55 at 3XL, and 55 to 59 at 4XL. Length and sleeve are not. The chart does not list a 5XL. This is a US big block, not an Asian 4XL. A 57 inch chest is the start of the band. If you are closer to 61, you are at the top and a slim jersey will feel tighter than a Powerblend crew with the same label.

2XL is chest 49 to 53 and 3XL is 53 to 57 on the same guide. There is no 5XL row to invent. Size down only when a Champion 4XL you already own is loose through the chest after washing. Size up when the hem pulls or the chest measurement is past 61. Cotton jersey shrinks more than Powerblend. If the shirt you want is a heavy cotton tee, buy expecting a little length loss on a hot dry. If it is Reverse Weave or Powerblend, dry low anyway, but the chest is less likely to collapse than a Gildan 5000.`,
    brandFaqs: [
      {
        question: "What chest is Champion 4XL?",
        answer: "The big-and-tall tops guide lists a body chest of 57 to 61 inches, a waist of 53 to 57, and a hip of 55 to 59.",
      },
      {
        question: "Does Champion Powerblend 4XL shrink?",
        answer:
          "Less than 100% cotton. Powerblend and Reverse Weave resist vertical shrink, but high heat can still tighten them. Dry low.",
      },
      {
        question: "Is Champion 4XL a body size or a garment size?",
        answer: "The number on this page is a body chest from the tops guide, not a flat shirt width doubled.",
      },
    ],
  },
  hanes: {
    sizeProgression: sizeLadders["hanes"],
    popularStyles: [
      "Hanes Beefy-T — heavyweight cotton tee that shrinks on the first hot dry",
      "Hanes ComfortSoft — lighter cotton tee on the same men's body chart",
      "Hanes EcoSmart — budget cotton tee, same 4XL body band of chest 58 to 60",
    ],
    fabricAndShrinkage:
      "The Hanes men's chart published by Target is a body chart: 4XL chest 58 to 60 inches, waist 55 to 58. Heavy cotton tees such as the Beefy-T shrink on the first hot dry. Wash cold. There is no hip or finished length on this row, so length loss is real but not quantified here.",
    fitNarrative: `Hanes 4XL on this page is the men's apparel chart Target publishes, and it is a body size. Chest is 58 to 60 inches and waist is 55 to 58 inches. Hip is on the chart, 55 to 57 at 4XL. Length and sleeve are not listed, so those cells stay dashes. The band is narrower than Nike's 58 to 63. If your chest is 60, you are at the top of Hanes 4XL, not in the middle of a wide range. The waist band starts higher too, at 55 inches, so a Hanes 4XL is not the place to go if your waist is in the high 40s.

2XL is chest 50 to 52, 3XL is 54 to 56, and 5XL is 62 to 64. Move down only if your chest is under 58 and a current 4XL is loose after the first wash. Move up if the chest is past 60 or the waist is past 58. Expect the heavy cotton Beefy-T to lose a bit of length on a hot first dry. ComfortSoft is still cotton. Neither one behaves like a polyester Nike tee.`,
    brandFaqs: [
      {
        question: "Does the Hanes Beefy-T 4XL shrink?",
        answer:
          "Yes. It is heavy cotton, and the first hot dry shortens it. The chart itself is a body size, chest 58 to 60 inches, and does not publish a finished length.",
      },
      {
        question: "What waist fits Hanes 4XL?",
        answer: "55 to 58 inches on the men's chart published by Target, with a chest of 58 to 60 inches.",
      },
      {
        question: "Is Hanes 4XL the same chest as Gildan 4XL?",
        answer:
          "No. Hanes 4XL here is a 58 to 60 inch body chest. A Gildan 5000 4XL is a 60 inch finished garment, which is a different kind of number.",
      },
    ],
  },
  "fruit-of-the-loom": {
    sizeProgression: sizeLadders["fruit-of-the-loom"],
    popularStyles: [
      "Fruit of the Loom Eversoft tee — cotton body chart, not a pre-shrunk garment spec",
      "Fruit of the Loom pocket tee — same men's 4XL body band",
      "Fruit of the Loom crew sweatshirt — fleece on the men's clothing guide, sleeve measured center-back",
    ],
    fabricAndShrinkage:
      "fruit.com's men's guide is a body chart, not a finished-shirt spec, and it is not a pre-shrunk garment measurement. 4XL chest is 58 to 60 inches, waist 52 to 54, and the sleeve from center back to the wrist is 36.5 to 37 inches. Cotton tees shrink on a hot dry. Dry low. Hip and shirt length are not published.",
    fitNarrative: `Fruit of the Loom's 4XL is a body size from the men's clothing guide. Chest is 58 to 60 inches, waist is 52 to 54 inches, and the sleeve, measured from the center of the back to the wrist, is 36.5 to 37 inches. That sleeve number is not a shirt-side seam, so do not compare it to a Gildan 5000 sleeve of 23.625 inches. They are different measurements. Hip and body length are not on the row. Because the chart is a body size rather than a pre-shrunk garment, a cotton tee can still come out smaller after a hot dry even when your body matches the chart.

The progression shows the 4XL body numbers only. If your waist is over 54, this 4XL waist band is already tight on paper, even if the chest still fits. That is the opposite of Hanes, whose 4XL waist starts at 55. Size up when the waist is the problem. Size down when the chest is under 58 and you do not need the 36.5 inch center-back sleeve. Wash cotton cold and dry it low.`,
    brandFaqs: [
      {
        question: "Is the Fruit of the Loom 4XL sleeve 37 inches from the shoulder?",
        answer:
          "No. The guide measures sleeve from the center of the back to the wrist, at 36.5 to 37 inches. That is longer than a side-seam sleeve.",
      },
      {
        question: "What is the Fruit of the Loom 4XL chest and waist?",
        answer: "Body chest 58 to 60 inches and waist 52 to 54 inches. Hip and shirt length are not published.",
      },
      {
        question: "Does Fruit of the Loom 4XL run smaller after washing?",
        answer:
          "The chart is a body size, not a pre-shrunk garment. Cotton tees can shrink on a hot dry. Dry low if you matched the chart exactly.",
      },
    ],
  },
  "amazon-essentials": {
    sizeProgression: sizeLadders["amazon-essentials"],
    popularStyles: [
      "Amazon Essentials men's fleece hoodie — the 4X-Large Big chart this page uses",
      "Amazon Essentials crewneck sweatshirt — cotton-poly fleece on the same Big block",
      "Amazon Essentials lightweight tee — check the tee chart; this row is the sweatshirt Big size",
    ],
    fabricAndShrinkage:
      "The cited row is the men's sweatshirt chart for 4X-Large Big: body chest 58 to 60, waist 54 to 56, sleeve 36 to 37 inches. Cotton-poly fleece moves less than a 100% cotton tee. Dry low anyway. A lightweight tee in the same brand can be a different fit, so do not copy this hoodie chart onto a jersey.",
    fitNarrative: `Amazon Essentials labels this tier 4X Big on the men's sweatshirt chart. The body chest is 58 to 60 inches, the waist is 54 to 56 inches, and the sleeve is 36 to 37 inches. Hip and length are not published. "Big" means the chest and waist are the extended men's block, not a Tall length. If you need extra torso, this row does not promise it. The fleece is a cotton-poly, so it holds size better than a Hanes Beefy-T, but the fit is still a sweatshirt block: room through the body, rib at the hem.

2X, 3X, and 5X are on the table without numbers. Use 4X Big when your chest is inside 58 to 60 and your waist is inside 54 to 56. Drop to 3X only if a hoodie you own in 4X Big is loose after washing and your chest is under 58. Step up if the chest is past 60. Do not use this chart to buy a fashion tee from a different Amazon brand. Essentials tees are a separate product, and this source is the fleece hoodie.`,
    brandFaqs: [
      {
        question: "Is Amazon Essentials 4X Big the same as 4XL Tall?",
        answer:
          "No. This row is the Big sweatshirt block, chest 58 to 60 and waist 54 to 56. It does not add Tall length.",
      },
      {
        question: "Does the Amazon Essentials 4X hoodie shrink?",
        answer: "Less than 100% cotton. The fleece is a cotton-poly. Dry low. The chart does not publish a body length.",
      },
      {
        question: "What sleeve length is Amazon Essentials 4X Big?",
        answer: "36 to 37 inches on the men's sweatshirt chart. Hip and shirt length are not on the row.",
      },
    ],
  },
  asos: {
    sizeProgression: sizeLadders["asos"],
    popularStyles: [
      "ASOS DESIGN relaxed tee — own-brand shirts chart, largest row is XXXL",
      "ASOS DESIGN stretch poplin shirt — stretch holds size better than rigid cotton",
      "ASOS own-brand jersey — still no published 4XL waist, hip, length, or sleeve",
    ],
    fabricAndShrinkage:
      "ASOS own-brand shirts do not publish a 4XL row. The largest shirts row is XXXL at a 46 to 48 inch chest. A general tops chart stops even earlier, at XXL, chest 44 to 46. Cotton styles shrink more than stretch styles. Waist, hip, length, and sleeve are not published for that XXXL shirt row.",
    fitNarrative: `ASOS does not sell a US XXXXL under a 4XL label on the own-brand shirts chart. The largest shirts row is XXXL, and the chest is 46 to 48 inches. That is closer to a US large or XL body than to a US 4XL chest in the high 50s. The general tops chart stops at XXL, chest 44 to 46. Neither chart publishes a 4XL waist, hip, length, or sleeve. The progression table highlights XXXL, not 4XL, because 4XL is not on the sheet. The 4XL line is there so you can see it is empty.

If you wear a true US 4XL, do not order ASOS XXXL and expect it to fit. The chest is about ten inches smaller than a Hanes or DXL 4XL body. Size up is not available past XXXL on this chart. Stretch poplin will feel slightly kinder than rigid cotton, and cotton will shrink further, which makes a 46 inch chest even less useful for a 58 inch body. Use ASOS for a smaller frame. Use DXL, KingSize, or a Gildan 5000 4XL when you actually need a US XXXXL.`,
    brandFaqs: [
      {
        question: "Does ASOS make a 4XL?",
        answer:
          "Not on the own-brand shirts chart. The largest row is XXXL, chest 46 to 48 inches. The general tops chart stops at XXL, chest 44 to 46.",
      },
      {
        question: "Is ASOS XXXL a US 4XL?",
        answer:
          "No. A 46 to 48 inch chest is far below a US 4XL body, which on brands such as Hanes and DXL is about 58 to 60 inches.",
      },
      {
        question: "Will an ASOS cotton shirt in XXXL shrink into a US 4XL?",
        answer: "No. Shrinkage makes a garment smaller. A 46 to 48 inch chest cannot wash into a high-50s US 4XL.",
      },
    ],
  },
  shein: {
    sizeProgression: sizeLadders["shein"],
    popularStyles: [
      "Shein Curve 4XL — the body chart on this page, bust about 49 to 52 inches",
      "Shein non-Curve straight listing — often a smaller Asian 4XL than the Curve chart",
      "Shein polyester tee versus cotton tee — the fiber changes shrink more than the size label does",
    ],
    fabricAndShrinkage:
      "The Curve 4XL body chart is bust 125 to 131 cm (49.2 to 51.6 inches), waist 105 to 111 cm (41.3 to 43.7), and hip 135 to 141 cm (53.1 to 55.5). Length and sleeve are not on that chart. They change on each listing. Polyester holds size. Cotton can shrink. Read the table on the item, not only the 4XL tag.",
    fitNarrative: `Shein Curve 4XL is not a US XXXXL. The body chart puts the bust at 49.2 to 51.6 inches, the waist at 41.3 to 43.7 inches, and the hip at 53.1 to 55.5 inches. A US women's 4X such as Lane Bryant starts around a 54 inch bust, and a US men's 4XL body chest is often 58 to 60. Shein's 4XL sits several inches smaller. Length and sleeve are missing because Shein does not share one length across listings. A Curve dress and a non-Curve tee can both say 4XL and measure differently.

The Curve chart on this table also lists 2XL, 3XL, and 5XL. Length still changes by listing. If your bust is already near 54, Curve 4XL is small. Look at 5XL on the listing's own table, or switch to Lane Bryant, Torrid, or Eloquii. If your bust is inside 49 to 52 and the hip matches, Curve 4XL can work. Prefer polyester if you need the garment to stay the size you measured. Cotton Shein pieces can shrink another half size. Always open the size table on that exact product before you pay.`,
    brandFaqs: [
      {
        question: "Is Shein 4XL true to a US size?",
        answer:
          "No. Shein Curve 4XL is a bust of about 49.2 to 51.6 inches. A US women's 4X is often a 54 inch bust or larger, and a US men's 4XL chest is often 58 to 60.",
      },
      {
        question: "What is the difference between Shein Curve and a straight Shein 4XL?",
        answer:
          "This page cites the Curve body chart. Non-Curve listings often use a smaller Asian table. Open the chart on the specific item. Length is not shared across listings.",
      },
      {
        question: "Does Shein 4XL shrink?",
        answer:
          "Polyester usually holds. Cotton can shrink. The Curve chart does not publish a length, so you cannot predict shrinkage in inches from this page alone.",
      },
    ],
  },
  temu: {
    sizeProgression: sizeLadders["temu"],
    popularStyles: [
      "Temu men's graphic tee in Asian 4XL — seller tables, not one brand block",
      "Temu plus blouse tagged 4XL — often the same 44 to 46 inch chest band",
      "Temu cotton polo versus polyester shirt — fiber changes the wash result more than the shared label",
    ],
    fabricAndShrinkage:
      "Temu has no single official 4XL spec. The band used here matches this site's Chinese row: chest 44 to 46 inches and waist 38 to 40. Hip, length, and sleeve are not shared across sellers. Cotton shrinks more than polyester. A listing may also state a 2 to 3 cm tolerance. Read the table on that item.",
    fitNarrative: `Temu 4XL is a marketplace label, not a fit block you can trust across the site. This page uses the Asian band that keeps showing up on seller listings: a chest of 44 to 46 inches and a waist of 38 to 40. That is the same band as the Chinese row on the master chart. It is not a US 4XL. A US men's 4XL body is often 58 to 60 inches across the chest. Hip, length, and sleeve change by listing, so they are blank here on purpose. Two tees with the same 4XL tag can differ by a size once you open their tables.

The progression highlights 4XL and leaves the other rungs empty because Temu does not publish one 2XL-to-5XL grade. If your chest is in the high 50s, do not size up inside Temu and hope 5XL becomes a US 4XL. Many 5XL listings are still an Asian step, a couple of inches above 44 to 46, not a DXL chest. If your chest really is 44 to 46, the highlighted row can match, then confirm length on the product photo's table. Choose polyester when you need the garment to stay put. Cotton Temu tees shrink, and the starting chest is already small for a US XXXXL.`,
    brandFaqs: [
      {
        question: "Is Temu 4XL a US 4XL?",
        answer:
          "No. Listings that follow the usual Asian band are a chest of 44 to 46 inches and a waist of 38 to 40. A US 4XL body chest is often 58 to 60.",
      },
      {
        question: "Why do two Temu 4XL shirts measure differently?",
        answer:
          "Temu has no single official chart. Hip, length, and sleeve are set by each seller. Use the table on that listing, and expect cotton to shrink more than polyester.",
      },
      {
        question: "Should I buy Temu 5XL to get a US 4XL?",
        answer:
          "Do not assume that. A Temu 5XL is often still an Asian step above 44 to 46, not a 58 to 60 inch US chest. Read the inches on the listing.",
      },
    ],
  },
  aliexpress: {
    sizeProgression: sizeLadders["aliexpress"],
    popularStyles: [
      "AliExpress Asian 4XL tee — seller flat chart, often with a 2 to 3 cm tolerance",
      "AliExpress plus dress tagged 4XL — same chest band is common, length is not",
      "AliExpress cotton shirt versus polyester shirt — the care line matters more than the shared tag",
    ],
    fabricAndShrinkage:
      "AliExpress has no house 4XL spec. Seller tables are usually flat measurements and often allow a 2 to 3 cm tolerance. The band cited here is chest 44 to 46 inches and waist 38 to 40, matching this site's Chinese row. Hip, length, and sleeve change by listing. Cotton shrinks. Polyester holds. Measure a shirt you own and compare it to the listing's flat numbers, not to the word 4XL.",
    fitNarrative: `AliExpress 4XL behaves like Temu 4XL, but the tables are more often flat garment numbers with an explicit tolerance. This page still uses the shared Asian band: chest 44 to 46 inches, waist 38 to 40. That is not a finished US workwear chest. A Gildan 5000 4XL is 60 inches around. An AliExpress 4XL at 44 to 46 is closer to a US large. The 2 to 3 cm tolerance sellers print is about an inch, which does not close a ten-inch gap. Hip, length, and sleeve are blank because they are not stable across shops.

Highlight the 4XL row and treat every other row as unpublished. Size up on AliExpress only after you convert that seller's 5XL flat chest into inches and compare it with a shirt that already fits. If the 5XL flat chest doubled is still under the mid-50s, it will not replace a US 4XL. If you are shopping for a 44 inch chest, the highlighted band can be right, then check length on that listing because this page cannot. Prefer the polyester listing when the cotton one is the same chest and you cannot afford shrink. Wash cold either way.`,
    brandFaqs: [
      {
        question: "Is AliExpress 4XL measured flat or on the body?",
        answer:
          "Seller tables are usually flat measurements, often with a 2 to 3 cm tolerance. This page's shared band is a 44 to 46 inch chest and a 38 to 40 inch waist.",
      },
      {
        question: "How much smaller is AliExpress 4XL than US 4XL?",
        answer:
          "The usual chest band is 44 to 46 inches. US men's 4XL body charts on this site are often 58 to 60. The gap is about 12 to 16 inches, not a one-size step.",
      },
      {
        question: "Does the AliExpress tolerance fix a small 4XL?",
        answer: "No. Two or three centimeters is about an inch. It does not turn a 46 inch chest into a US 4XL.",
      },
    ],
  },
  "fashion-nova": {
    sizeProgression: sizeLadders["fashion-nova"],
    popularStyles: [
      "Fashion Nova men's XXXL tee — tops stop here, chest 54 to 56",
      "Fashion Nova men's XXXL bottoms — waist 46 to 48 and seat 49 to 51, inseam 32",
      "Fashion Nova stretch jersey — no 4XL row and no published shirt length",
    ],
    fabricAndShrinkage:
      "The men's guide stops at XXXL. Tops are chest 54 to 56 inches. The waist 46 to 48 and seat 49 to 51 come from XXXL bottoms, with a 32 inch inseam. There is no 4XL row, and no shirt length or sleeve. Stretch jersey. High heat is still a bad idea, but the missing size matters more than the dryer.",
    fitNarrative: `Fashion Nova's men's chart does not have a 4XL. Tops stop at XXXL with a chest of 54 to 56 inches. The waist of 46 to 48 and the seat of 49 to 51 are the XXXL bottoms, and the bottoms inseam is 32 inches. Those bottom numbers are not a shirt waist, but they are the only waist and hip the guide gives at that size, so the highlighted row shows them and the caption on the source says where they came from. Shirt length and sleeve are not published. A 54 to 56 inch chest overlaps the bottom of some US 4XL charts and the top of a US 3XL. It is not the 58 to 60 inch body DXL and Hanes call 4XL.

The table marks XXXL, not an imaginary 4XL. The 4XL line is empty. If your chest is 58 or your waist is over 48, this brand's largest men's size is already small. There is no honest size-up inside the published guide. Stretch jersey forgives a little. It does not add four inches. If you need a true US XXXXL chest, leave Fashion Nova and use a big-and-tall chart. If you are a 54 to 56 inch chest and a 46 to 48 inch waist, XXXL is the size the guide actually wrote down.`,
    brandFaqs: [
      {
        question: "Does Fashion Nova have a men's 4XL?",
        answer: "No. The men's guide stops at XXXL. Tops are a 54 to 56 inch chest. There is no 4XL row.",
      },
      {
        question: "Where do the Fashion Nova XXXL waist and hip come from?",
        answer:
          "From the XXXL bottoms: waist 46 to 48 inches, seat 49 to 51, inseam 32. They are not a shirt length or sleeve.",
      },
      {
        question: "Is Fashion Nova XXXL big enough for a 60 inch chest?",
        answer: "No. The top of the XXXL chest band is 56 inches. A 60 inch chest is outside that row.",
      },
    ],
  },
  boohooman: {
    sizeProgression: sizeLadders["boohooman"],
    popularStyles: [
      "BoohooMAN plus tee — chest 52 inches, cut for 6 ft 3 in and taller",
      "BoohooMAN plus jogger in 4XL — waist 42 inches and hip 47 inches",
      "BoohooMAN oversized jersey — still check the plus chart; length is not published",
    ],
    fabricAndShrinkage:
      "Plus tops list a 52 inch chest (132.5 cm). The 42 inch waist and 47 inch hip are the plus jogger 4XL, not a shirt spec. Shirt length and sleeve are not published. The plus block is cut for heights of 6 ft 3 in and up. Fibers vary by product. Read the care label before you assume it is cotton or a stretch poly.",
    fitNarrative: `BoohooMAN plus 4XL is a tall, relatively narrow block. The plus top chest is 52 inches. The plus jogger 4XL is a 42 inch waist and a 47 inch hip. Shirt length and sleeve are not on the sheet, but the brand says the plus block is cut for 6 ft 3 in and taller. A 52 inch chest is closer to a US 2XL or 3XL body than to a US 4XL at 58 to 60. The waist is even further off a US big-and-tall 4XL, which often starts in the low 50s. If you are under 6 ft 3 in, the length they did design for will be long even while the chest is small.

Only the 4XL numbers are filled. Do not treat 5XL as a US 4XL until the product table shows a chest near the high 50s. Size down if you are shorter than 6 ft 3 in and the 52 inch chest already fits, because the extra length is the part you do not need. Size up, or leave the brand, if your chest is 56 or more. A 52 inch chest will not become a 58 inch chest in the wash. It will get smaller if the fabric is cotton and the dryer is hot.`,
    brandFaqs: [
      {
        question: "What is the BoohooMAN plus 4XL chest?",
        answer: "52 inches, or 132.5 cm, on the plus tops chart. The jogger 4XL waist is 42 inches and the hip is 47.",
      },
      {
        question: "Is BoohooMAN 4XL made for tall men?",
        answer: "Yes. The plus block is cut for 6 ft 3 in and taller. Shirt length and sleeve inches are not published.",
      },
      {
        question: "Is BoohooMAN 4XL a US 4XL?",
        answer: "No. A 52 inch chest and a 42 inch waist are well below a US big-and-tall 4XL chest of about 58 to 60 and a waist in the low 50s.",
      },
    ],
  },
  dickies: {
    sizeProgression: sizeLadders["dickies"],
    popularStyles: [
      "Dickies heavyweight pocket tee — men's tops chart, 4XL chest 58 to 60",
      "Dickies work shirt — center-back sleeve 37 inches on this row",
      "Dickies duck canvas jacket — roomier than the tee; still check the jacket's own chart",
    ],
    fabricAndShrinkage:
      "Dickies men's tops: 4XL body chest 58 to 60 inches, sleeve 37 inches from the center of the back to the wrist. Waist, hip, and shirt length are not on the row. Workwear cotton shrinks if you dry it hot. Wash cold and dry low to hold the chest. A canvas jacket will not follow the tee's sleeve number.",
    fitNarrative: `Dickies 4XL on the men's tops chart is a US workwear body size: chest 58 to 60 inches, with a sleeve of 37 inches measured from the center of the back to the wrist. That sleeve figure is the long measurement across the shoulders, not a short-sleeve side seam. Waist, hip, and length are unpublished, so a man whose chest fits and whose waist is the problem cannot confirm the waist from this row. The cut is a standard work top, closer to Hanes and DXL than to a fashion 4XL from BoohooMAN.

The tops chart lists chest 50 to 53 at 2XL, 54 to 57 at 3XL, 58 to 60 at 4XL, and 61 to 63 at 5XL. Waist is not on that tops chart. Stay at 4XL when your chest is inside 58 to 60. Move to 5XL if the chest is larger or if you layer a hoodie under the work shirt and the 58 inch end is already snug. Move down only if you are under 58 and you do not need the 37 inch center-back sleeve. Hot drying will shrink the cotton. If the shirt is for a job site, wash it cold the first time and check the chest before you assume it still matches the chart.`,
    brandFaqs: [
      {
        question: "What is the Dickies 4XL sleeve length?",
        answer: "37 inches from the center of the back to the wrist on the men's tops chart. It is not a side-seam measurement.",
      },
      {
        question: "What chest is Dickies 4XL?",
        answer: "58 to 60 inches on the body chart. Waist, hip, and shirt length are not published on this row.",
      },
      {
        question: "Does Dickies workwear cotton shrink?",
        answer: "Yes, on a hot dry. Wash cold and dry low if you need the 58 to 60 inch chest to stay where the chart put it.",
      },
    ],
  },
  dxl: {
    sizeProgression: sizeLadders["dxl"],
    popularStyles: [
      "DXL 4XL — big block, chest 58 to 60 and waist 54 to 56",
      "DXL 4XLT — the same chest and waist, plus about 2 inches of sleeve and torso from 6 ft 2 in up",
      "DXL Harbor Bay and Oak Hill tees — house brands that use this big-and-tall chart",
    ],
    fabricAndShrinkage:
      "DXL's big-and-tall body chart lists 4XL at chest 58 to 60 and waist 54 to 56. 4XLT adds about 2 inches of sleeve and torso for heights of 6 ft 2 in and up. Hip and shirt length are not on the row. Fabric depends on the label inside the DXL brand. Check the care label. The Tall add-on is length, not a bigger chest.",
    fitNarrative: `DXL is a true US big-and-tall 4XL. The body chart puts the chest at 58 to 60 inches and the waist at 54 to 56. Hip and a single shirt length are not printed on the row. The important fork is 4XL versus 4XLT. Both share the chest and waist. 4XLT adds about 2 inches to the sleeve and the torso, and it is the length for 6 ft 2 in and up. If you are 5 ft 10 in with a 59 inch chest, you want 4XL, not 4XLT. The extra length will pool. If you are 6 ft 3 in and the regular 4XL sleeve stops on your forearm, you want 4XLT, not a 5XL that may also be wider.

2XL is 50 to 52 by 46 to 48, 3XL is 54 to 56 by 50 to 52, and 5XL is 62 to 64 by 58 to 60. Tall adds length, not chest. Size down if your chest is under 58. Size up if it is over 60 or the waist is over 56. Do not size up only because you are tall. That is what 4XLT is for. Follow the care label on the specific DXL brand, because Harbor Bay cotton and a performance knit will not shrink the same way.`,
    brandFaqs: [
      {
        question: "What is the difference between DXL 4XL and 4XLT?",
        answer:
          "Chest and waist match: 58 to 60 and 54 to 56. 4XLT adds about 2 inches of sleeve and torso for heights of 6 ft 2 in and up.",
      },
      {
        question: "Is DXL 4XL a real US XXXXL?",
        answer: "Yes. The body chest is 58 to 60 inches, which is the US big-and-tall band, not an Asian 44 to 46 inch 4XL.",
      },
      {
        question: "Does 4XLT mean a bigger chest at DXL?",
        answer: "No. The Tall version changes length. The chest band stays 58 to 60 inches.",
      },
    ],
  },
  kingsize: {
    sizeProgression: sizeLadders["kingsize"],
    popularStyles: [
      "KingSize 4XL tee — chest 58 to 60, waist 52 to 54",
      "KingSize 4XLT — tall length on the same big-and-tall body chart",
      "KingSize easy-care sport shirt — still this body band; hip is not published",
    ],
    fabricAndShrinkage:
      "KingSize 4XL is a body chest of 58 to 60 inches and a waist of 52 to 54. That waist is two inches smaller at the top than DXL's 54 to 56. Hip, length, and sleeve are not on this row. 4XLT is the tall length. Fabrics vary. Check the care label. Do not assume the tee and the woven shirt shrink the same amount.",
    fitNarrative: `KingSize matches DXL on the chest and splits from it on the waist. The big-and-tall body chart lists 4XL at 58 to 60 inches in the chest and 52 to 54 inches in the waist. DXL's 4XL waist is 54 to 56. If your waist is 53, KingSize's band contains you and DXL's starts at 54. If your waist is 55, you are inside DXL and above KingSize. Hip, shirt length, and sleeve are not on the KingSize row, so those comparisons stop at chest and waist. 4XLT is the longer cut. It is not a wider chest.

The highlighted progression row is 4XL / 4XLT with those two ranges. Other sizes are unpublished here. Choose 4XL when the chest fits and you are not tall enough to need the extra torso. Choose 4XLT when the sleeves of a regular 4XL are short, not when the chest is tight. Choose 5XL when the chest is over 60 or the waist is over 54. A hot dryer can still shrink a cotton KingSize tee. The chart will not tell you how many inches, because length is not published. Dry low if you bought the size by matching the waist exactly.`,
    brandFaqs: [
      {
        question: "How does KingSize 4XL compare with DXL 4XL?",
        answer:
          "Both list a chest of 58 to 60 inches. KingSize waist is 52 to 54. DXL waist is 54 to 56. The difference is the waist band, not the chest.",
      },
      {
        question: "Does KingSize publish a 4XL hip?",
        answer: "No. Hip, length, and sleeve are not on this row. The published numbers are chest 58 to 60 and waist 52 to 54.",
      },
      {
        question: "When should I pick KingSize 4XLT?",
        answer: "When you need the tall length. 4XLT does not increase the 58 to 60 inch chest.",
      },
    ],
  },
  "polo-ralph-lauren": {
    sizeProgression: sizeLadders["polo-ralph-lauren"],
    popularStyles: [
      "Polo Ralph Lauren 4XB — Big, sleeve about 34 to 35 inches",
      "Polo Ralph Lauren 4XT — Tall, sleeve about 38 to 39 inches, same chest and waist",
      "Polo oxford and piqué in Big & Tall — both use this 4XB / 4XT body chart, not a regular 4XL label",
    ],
    fabricAndShrinkage:
      "There is no standard Polo 4XL label. Big & Tall uses 4XB and 4XT. Both are a body chest of 58 to 60 and a waist of 54 to 56. The 4XB sleeve is 34 to 35 inches. The 4XT sleeve is 38 to 39 inches. Oxford cloth shrinks more than a poly piqué. Check the care label. Hip and shirt length are not a single published number on this row.",
    fitNarrative: `Polo Ralph Lauren does not print a normal 4XL on the Big & Tall chart. The tier is 4XB or 4XT. Both are cut for a body chest of 58 to 60 inches and a waist of 54 to 56. The split is the sleeve, and it is a large one. 4XB, the Big, is a 34 to 35 inch sleeve. 4XT, the Tall, is 38 to 39 inches. That is about four inches of arm, not a subtle hem difference. A broad 5 ft 10 in frame usually wants 4XB. A broad 6 ft 3 in frame usually wants 4XT. Buying 4XT because the 4XB chest feels tight will not add chest. The chest bands are the same.

The progression row is labeled 4XB / 4XT because the published chest and waist do not change between them. 2XB, 3XB, and 5XB are not on this citation. Size down a letter if your chest is under 58. Size up a letter if it is over 60 or the waist is over 56. Then pick B or T for the arm. Cotton oxford will shrink a little in the first washes. If you are between sleeve lengths, wash the cotton one before you decide the cuff is wrong, and do not use a hot dryer to force the issue.`,
    brandFaqs: [
      {
        question: "What is the difference between Polo Ralph Lauren 4XB and 4XT?",
        answer:
          "Chest and waist are the same, 58 to 60 and 54 to 56. 4XB sleeve is 34 to 35 inches. 4XT sleeve is 38 to 39 inches. There is no regular 4XL label.",
      },
      {
        question: "Is Polo 4XB a US XXXXL?",
        answer: "Yes, in the chest. 58 to 60 inches matches other US big-and-tall 4XL body charts. The sleeve is the Big length, not the Tall length.",
      },
      {
        question: "Should I buy 4XT if 4XB is tight in the chest?",
        answer: "No. 4XT is longer in the sleeve, not wider in the chest. If the chest is tight, look at the next letter size, not at Tall.",
      },
    ],
  },
  "lane-bryant": {
    sizeProgression: sizeLadders["lane-bryant"],
    popularStyles: [
      "Lane Bryant 4X tee — bust 54 to 56, the standard US 26/28 benchmark",
      "Lane Bryant right-fit skinny jean in 26/28 — same body band, hip 56.5 to 58.5",
      "Lane Bryant woven blouse — bust-led plus cut; length is not on this row",
    ],
    fabricAndShrinkage:
      "Lane Bryant 4X / 26/28 is a body chart: bust 54 to 56, waist 48 to 50, hip 56.5 to 58.5. The chest column on this site is that bust. Length and sleeve are not published. Cotton tees shrink more than a poly knit. Check the care label. This is a standard US women's plus band, not a vanity size and not an Asian 4XL.",
    fitNarrative: `Lane Bryant 4X is the US women's 26/28 benchmark on this site. The body chart lists a bust of 54 to 56 inches, a waist of 48 to 50, and a hip of 56.5 to 58.5. Those three numbers are the whole row. Length and sleeve are not published, so a long tunic and a hip-length tee can share 4X and still differ in the place the chart is silent. The bust is smaller than Torrid Size 4, which starts at 56, and much larger than Shein Curve 4XL, which tops out near 52. If Asian 4XL is tight, Lane Bryant 4X is a real step up in the bust. If Torrid Size 4 fits your hip, Lane Bryant's hip stops at 58.5 and may be snug.

2X is bust 46 to 48, 3X is 50 to 52, and 5X is 58 to 60. Use 3X if your bust is under 54. Use 5X if your bust is over 56, your waist is over 50, or your hip is over 58.5. Do not size down to chase a smaller waist if the bust is already 56. The bust is the measurement that fails first on this brand. Wash cotton cold. The chart will not tell you how much length you lose, because length was never published.`,
    brandFaqs: [
      {
        question: "What body measurements are Lane Bryant 4X?",
        answer: "Bust 54 to 56 inches, waist 48 to 50, hip 56.5 to 58.5. That is the US women's 26/28 row. Length and sleeve are not published.",
      },
      {
        question: "Is Lane Bryant 4X the same as Shein 4XL?",
        answer: "No. Shein Curve 4XL is about a 49 to 52 inch bust. Lane Bryant 4X starts at 54.",
      },
      {
        question: "How does Lane Bryant 4X compare with Torrid Size 4?",
        answer:
          "Torrid Size 4 is a larger hip, 60 to 64 inches, and a bust of 56 to 58. Lane Bryant's hip stops at 58.5 and the bust starts at 54.",
      },
    ],
  },
  torrid: {
    sizeProgression: sizeLadders["torrid"],
    popularStyles: [
      "Torrid Size 4 Super Soft tee — studio knit, bust 56 to 58",
      "Torrid Size 4 jegging — hip 60 to 64, the roomy part of this numeric size",
      "Torrid Size 4 boyfriend blouse — same numeric body chart, not a US letter 4X label",
    ],
    fabricAndShrinkage:
      "Torrid Size 4 equals US 4X / 26 on the numeric chart: bust 56 to 58, waist 50 to 52, hip 60 to 64. The hip is wider than a standard US 4X. Super Soft knits have stretch and recover better than rigid cotton. Length and sleeve are not on the row. High heat can still set a cotton blend smaller. The size number is not a US misses size 4.",
    fitNarrative: `Torrid does not call this tier 4XL. It calls it Size 4, and the chart says that equals US 4X / 26. The body numbers are a bust of 56 to 58, a waist of 50 to 52, and a hip of 60 to 64. The hip is the reason this page marks Torrid as running large. Lane Bryant's 4X hip ends at 58.5. Torrid Size 4 still has room at 60 and continues to 64. Someone who buys Torrid because a standard 4X is tight in the hip is using the chart correctly. Someone who buys Size 4 because they wear a misses size 4 will be lost. The number is a plus size, not a junior size.

The progression uses Size 2, Size 3, Size 4, and Size 5 so the numeric ladder is visible. Only Size 4 is filled. If your bust is 54 and your hip is 57, Lane Bryant 4X may be enough and Torrid Size 4 will be loose. If your hip is 62, Size 4 is the row that actually contains it. If your bust is over 58, look at Size 5 on Torrid's own chart rather than forcing Size 4. Super Soft tees stretch. A rigid denim jacket in Size 4 will not. Match the hip first, then the bust.`,
    brandFaqs: [
      {
        question: "What US size is Torrid Size 4?",
        answer: "US 4X / 26. Bust 56 to 58 inches, waist 50 to 52, hip 60 to 64. It is not a misses size 4.",
      },
      {
        question: "Why does Torrid Size 4 run large?",
        answer: "The hip band is 60 to 64 inches, which is wider than a standard US 4X hip such as Lane Bryant's 56.5 to 58.5.",
      },
      {
        question: "Does Torrid Super Soft in Size 4 shrink?",
        answer:
          "It has more stretch and recovery than rigid cotton, but high heat can still tighten a cotton blend. The chart does not publish a length.",
      },
    ],
  },
  "woman-within": {
    sizeProgression: sizeLadders["woman-within"],
    popularStyles: [
      "Woman Within 4X tee — current 34W/36W, bust 61 to 63",
      "Woman Within 34/36 jean — the current 4X hip, 63 to 65",
      "Woman Within no-iron blouse — woven, so it will not stretch like the knit",
    ],
    fabricAndShrinkage:
      "Woman Within 4X is 34W/36W on the current guide: bust 61 to 63, waist 55 to 57, hip 63 to 65. That is larger than a standard US 4X. 30/32 is 3X, not 4X. Length is not published. Cotton knits shrink more than a poly no-iron blouse. Check the care label.",
    fitNarrative: `Woman Within's current size guide puts 4X at 34W/36W: bust 61 to 63, waist 55 to 57, and hip 63 to 65. That is larger than Lane Bryant's 4X, which stops the bust at 56. A woman who wears a standard US 4X in the mid-50s will swim here. On the same chart, 2X is bust 53 to 55, 3X (30/32) is 57 to 59, and 5X is 65 to 67. Length is not published. The older reading of 4X as 30/32 does not match this guide.

If your bust is under 61, start at 3X and check the hip, which is 59 to 61 there. If your bust is over 63 or your hip is over 65, look at 5X before you force a 4X. Do not size down to match a friend's Lane Bryant 4X. The letters are not interchangeable. A cotton tee will lose a little in a hot dryer. A no-iron woven will not forgive a hip that is already over 65, because it does not stretch.`,
    brandFaqs: [
      {
        question: "Does Woman Within 4X run large?",
        answer:
          "Yes. Current 4X is bust 61 to 63 and hip 63 to 65, larger than a 54 to 56 bust chart such as Lane Bryant.",
      },
      {
        question: "What is Woman Within 30/32 on the current chart?",
        answer: "3X, not 4X. Bust 57 to 59, waist 51 to 53, hip 59 to 61. 4X is 34W/36W.",
      },
      {
        question: "Is Woman Within 4X the same as Lane Bryant 4X?",
        answer: "No. Lane Bryant 4X is bust 54 to 56 and hip 56.5 to 58.5. Woman Within 4X is bust 61 to 63 and hip 63 to 65.",
      },
    ],
  },
  eloquii: {
    sizeProgression: sizeLadders["eloquii"],
    popularStyles: [
      "Eloquii 4X ponte pant — contemporary plus, hip 58 to 60",
      "Eloquii 26/28 blouse — combined 4X bust 56 to 61",
      "Eloquii tee in 4X — closer through the waist than Woman Within",
    ],
    fabricAndShrinkage:
      "Eloquii 4X combines sizes 26 and 28: bust 56 to 61, waist 50 to 55, and hip 59 to 64. It is a contemporary plus fit. Length is not on the row. Ponte and stretch wovens recover. A rigid cotton shirt will not. The chest column on this site is the bust.",
    fitNarrative: `Eloquii prints 26 and 28 as separate sizes. This page's 4X row combines them: bust 56 to 61, waist 50 to 55, and hip 59 to 64. The 2X (18/20) bust is 47 to 51, the 3X (22/24) is 51 to 55, and the 5X (30/32) bust is 62 to 69 with a hip of 65 to 73. Length is not published. It is a contemporary plus with more hip room than a narrow 58 to 60 reading, and the waist stays shaped compared with a boxy tee.

Woman Within's 4X bust starts at 61, so Eloquii is smaller at the bottom of the band and overlaps only at 61. Torrid Size 4 hip is 60 to 64, which sits inside Eloquii's 59 to 64. If you are between 26 and 28, use the top of this combined band and open the product chart, because Eloquii also sells those sizes apart. Ponte and stretch wovens recover. A rigid cotton shirt will not. A long blazer and a cropped tee can share the letter and land in different places.`,
    brandFaqs: [
      {
        question: "What are Eloquii 4X body measurements?",
        answer: "Combined 26/28: bust 56 to 61, waist 50 to 55, hip 59 to 64. Length is not published. Eloquii also lists 26 and 28 separately.",
      },
      {
        question: "Is Eloquii 4X as roomy as Woman Within 4X?",
        answer: "No. Woman Within 4X extends to a 62 inch bust and a 64 inch hip. Eloquii stops at 57 and 60.",
      },
      {
        question: "Should I size up in Eloquii for a bigger hip?",
        answer: "If your hip is over 60 inches, 4X does not contain it. Look at 5X. Torrid Size 4 is the chart with hip room to 64.",
      },
    ],
  },
  "bella-canvas": {
    sizeProgression: sizeLadders["bella-canvas"],
    popularStyles: [
      "BELLA+CANVAS 3001 — unisex jersey, 4XL flat chest 30 inches (60 around), length 34",
      "BELLA+CANVAS 3001C — the same retail fit in a different fabric dye story",
      "BELLA+CANVAS 3413 triblend — lighter and closer than a Gildan 5000",
    ],
    fabricAndShrinkage:
      "The 3001 is a retail-fit jersey. The 4XL garment chart is a flat chest of 30 inches, 60 inches around, and a length of 34 inches. Waist, hip, and sleeve are not on the row. It is lighter and more shaped than the Gildan 5000 even when the chest number matches. Air-dry or dry low. A hot dryer narrows a retail fit faster than it narrows a boxy blank, because there was less ease to start with.",
    fitNarrative: `BELLA+CANVAS 3001 in 4XL has the same headline chest as a Gildan 5000 4XL: 60 inches around, from a 30 inch flat width, and a 34 inch body. The fit is not the same shirt. The 3001 is a retail blank. It is trimmer through the torso, which is why this page calls it running small even though the chest circumference matches Gildan. The shoulder is narrower and the side seam is closer. A person who likes the square Gildan 5000 will find the 3001 neat, sometimes tight under the arm, at the same labeled size. Waist, hip, and sleeve are not published, so the "runs small" note is about the cut, not a smaller chest number.

Only the 4XL row is filled. If you wear a roomy 3XL from a boxy brand, do not assume a 3001 4XL is the next step up in ease. It may feel like a lateral move into a closer shape. Size up to 5XL when you want the 3001 fabric and the 4XL already looks painted on. Size down only if you want it fitted and your body chest is well under the high 50s. Dry it low. Retail-fit cotton has less spare fabric to give away to shrinkage.`,
    brandFaqs: [
      {
        question: "Is the BELLA+CANVAS 3001 4XL the same size as Gildan 5000?",
        answer:
          "The finished chest is also 60 inches and the length is also 34. The 3001 is trimmer through the torso, so it wears smaller than the boxy 5000.",
      },
      {
        question: "What is the flat chest of a 3001 in 4XL?",
        answer: "30 inches across, which is 60 inches around, on the garment chart. Waist, hip, and sleeve are not on that row.",
      },
      {
        question: "Should I size up in BELLA+CANVAS 4XL?",
        answer:
          "Size up if you want a loose fit. The 3001 is a retail fit. People who wear a boxy 4XL often find this one closer at the same chest number.",
      },
    ],
  },
  "comfort-colors": {
    sizeProgression: sizeLadders["comfort-colors"],
    popularStyles: [
      "Comfort Colors 1717 — garment-dyed heavyweight tee, the 4XL row on this page",
      "Comfort Colors 1566 pocket tee — same dyed-cotton family, check its own spec before you copy the 1717",
      "Comfort Colors 6014 crew — heavier fleece, not the 1717 body length",
    ],
    fabricAndShrinkage:
      "The 1717 is pre-shrunk garment-dyed cotton with a relaxed, boxy fit. 4XL is a flat chest of 29.75 inches, 59.5 inches around, and a length of 33.5 inches. It is a heavyweight tee, about 6.1 oz. Waist, hip, and sleeve are not on the row. Pre-shrunk does not mean it cannot move. A hot dryer can still take a little length. The dye process is why the shirt feels softer and boxier than a BELLA+CANVAS 3001.",
    fitNarrative: `Comfort Colors 1717 in 4XL is a finished garment: flat chest 29.75 inches, which is 59.5 inches around, and a body length of 33.5 inches. That is a half inch narrower and a half inch shorter than the Gildan 5000 4XL. The shirt still wears easier than that half inch suggests, because the 1717 is a relaxed box, garment-dyed and pre-shrunk, not a retail taper. People who find the BELLA+CANVAS 3001 too neat often prefer this one at the same labeled size. Waist, hip, and sleeve are not on the spec row.

The 1717 sheet lists 2XL at 52 inches around and 31.63 long, and 3XL at 55.5 by 32.5. It stops at 4XL, so the 5XL row stays empty. Stay with 4XL if your Gildan 4XL fits and you want a similar chest with a softer, slightly shorter body. This style has no 5XL if 59.5 inches is already snug. Move to 3XL only if the 4XL looks oversized after a cool wash. The cotton is pre-shrunk, so the first dry should not collapse it the way a cheap cotton tee can, but high heat will still nibble at the 33.5 inch body. Wash cold, dry low, and do not iron the garment dye on a hot plate if you care about the color.`,
    brandFaqs: [
      {
        question: "What is the Comfort Colors 1717 4XL chest?",
        answer: "A flat width of 29.75 inches, 59.5 inches around, with a body length of 33.5 inches.",
      },
      {
        question: "Is the 1717 pre-shrunk?",
        answer:
          "Yes. It is garment-dyed and pre-shrunk. A hot dryer can still shorten it a little. It should not shrink like an untreated cotton tee.",
      },
      {
        question: "Is Comfort Colors 4XL boxy or fitted?",
        answer: "Boxy and relaxed. It is closer to a Gildan 5000 in ease than to a BELLA+CANVAS 3001, with a slightly smaller finished chest.",
      },
    ],
  },
  "next-level": {
    sizeProgression: sizeLadders["next-level"],
    popularStyles: [
      "Next Level 3600 — unisex cotton tee, 4XL flat chest 30 inches (60 around), length 34",
      "Next Level 3601 premium — slimmer sibling, often even closer than the 3600",
      "Next Level 6010 triblend — lighter fabric, same idea: size up if you want it loose",
    ],
    fabricAndShrinkage:
      "The 3600 4XL garment chart is a flat chest of 30 inches, 60 inches around, and a length of 34 inches. It is an athletic retail blank. The tape matches a Gildan 5000 4XL, and the block is closer. Waist and hip are not on the row. Cotton will shrink on high heat. Size up if you want a loose fit. Dry low if you stay at 4XL.",
    fitNarrative: `Next Level 3600 in 4XL is an athletic retail blank. The current garment spec is a flat chest of 30 inches, 60 inches around, and a body length of 34 inches, the same headline tape as a Gildan 5000 4XL. On the same sheet, 2XL is 52 by 32, 3XL is 56 by 33, and 5XL is 64 by 35. Waist and hip are not on the blank. The block is still why it can feel smaller. The shoulder is narrower and the side seam is closer than a boxy 5000, so a 60 inch athletic tee can feel like less shirt than a 60 inch work tee.

Stay at 4XL when you want that closer fit and your body chest is in the mid-50s. Move to 5XL, at 64 inches around and 35 long, when you want this fabric with ease. Do not buy the 3600 as a roomy work tee. That job belongs to the Gildan 5000 or the Carhartt pocket tee. Wash it cold. High heat on an athletic cotton body is how a shirt that fit on the first wear rides up after a month.`,
    brandFaqs: [
      {
        question: "Is the Next Level 3600 4XL smaller than Gildan 4XL?",
        answer: "The tapes match: both are 60 inches around and 34 inches long at 4XL. The 3600 block is athletic, so it can still feel smaller than the boxier Gildan.",
      },
      {
        question: "Should I size up in Next Level?",
        answer: "Yes, if you want a loose fit. The 3600 is an athletic retail blank. The brand note on this chart is to size up for ease.",
      },
      {
        question: "What is the flat chest of a Next Level 3600 4XL?",
        answer: "30 inches, which is a 60 inch circumference. The length is 34 inches. Waist and hip are not on the row.",
      },
    ],
  },
  "port-and-company": {
    sizeProgression: sizeLadders["port-and-company"],
    popularStyles: [
      "Port & Company PC54 — core cotton tee, 4XL flat chest 30 inches, length 34",
      "Port & Company PC54T — the tall length, a separate cut from the regular 4XL",
      "Port & Company PC61 essential — heavier cotton tee; confirm its own 4XL row before you reuse the PC54 numbers",
    ],
    fabricAndShrinkage:
      "PC54 4XL is a finished chest of 60 inches and a body length of 34 inches, the same headline numbers as a Gildan 5000. It is a uniform blank in 100% cotton. 4XLT is the tall length, not a wider chest. Waist, hip, and sleeve are not on this row. Cotton shrinks on a hot dry. For a screen-print order, dry the sample low before you judge whether the tall length is actually long.",
    fitNarrative: `Port & Company PC54 is the corporate blank that prints like a Gildan and is sold with an honest tall option. The 4XL garment spec is a flat chest of 30 inches, 60 inches around, and a length of 34 inches. 4XLT is a separate tall body. It is not a bigger chest hiding behind a T. If the regular 4XL fits your chest and the hem is short, order the tall. If the chest is tight, a tall will not fix it. Waist, hip, and sleeve are unpublished, which is normal for this style of spec sheet. You get width and length, and you infer the rest by wearing it.

The highlighted row combines 4XL and 4XLT because the cited chest and the regular length are the published pair. The tall's extra inches are not a second number on this source, so they are described here instead of invented in the table. Use 3XL if 60 inches finished is swimming on you. Use 5XL if you need more than 60. Use 4XLT, not 5XL, when the only problem is length. Wash a test shirt cold before a big uniform order. A hot dryer will shorten the 34 inch body and make a regular look even less like a tall.`,
    brandFaqs: [
      {
        question: "Is Port & Company PC54 4XL the same chest as Gildan 5000?",
        answer: "Yes on the headline numbers. Both are a 60 inch finished chest and a 34 inch body length at 4XL. PC54 also offers 4XLT as a tall length.",
      },
      {
        question: "Does 4XLT mean a bigger Port & Company chest?",
        answer: "No. 4XLT is the tall length. The 4XL chest on this row stays 60 inches.",
      },
      {
        question: "Will a PC54 shrink before a logo is printed?",
        answer: "It can, if the cotton is dried hot. The published 4XL length is 34 inches. Dry the sample low before you approve a print placement.",
      },
    ],
  },
  jerzees: {
    sizeProgression: sizeLadders["jerzees"],
    popularStyles: [
      "Jerzees 29MR — 50/50 tee, 4XL chest 60 inches around, length 34",
      "Jerzees 29MPR Dri-Power — active 50/50 with the same idea: less vertical shrink than cotton",
      "Jerzees NuBlend crew — fleece, not the 29MR body length",
    ],
    fabricAndShrinkage:
      "The 29MR is a 50/50 cotton-poly tee. 4XL is a flat chest of 30 inches, 60 inches around, and a length of 34 inches. The poly share resists vertical shrinkage better than a 100% cotton Gildan 5000, which has the same 4XL length. Waist, hip, and sleeve are not on the row. Dry low anyway. Fifty percent cotton can still move.",
    fitNarrative: `Jerzees 29MR in 4XL matches the Gildan 5000 at 60 inches around and 34 inches long. The fabric is the reason to pick it. A 50/50 cotton-poly does not shorten the way 100% cotton does in a hot dryer. Screen printers use it when a job shirt has to stay the same length after a season of washing. The cut is a standard blank, not the athletic taper of a Next Level 3600 and not the heavy box of a Comfort Colors 1717. Waist, hip, and sleeve are not on the row.

The 3XL on the same sheet is a 56 inch finished chest and 33 inches long. The 4XL is a true 60 inch finished body. If a 100% cotton 4XL keeps creeping up, switch to the 29MR in the same size before you jump to 5XL. If 60 inches is already tight, 5XL is the width change. The blend will not add inches. It only helps you keep the inches you bought. Wash warm or cold and skip the high-heat dry if the 34 inch body is the length you planned a print around.`,
    brandFaqs: [
      {
        question: "Does the Jerzees 29MR 4XL shrink in length?",
        answer:
          "Less than 100% cotton. It is a 50/50. The published 4XL length is 34 inches, the same as a Gildan 5000 4XL, and the poly helps it stay there.",
      },
      {
        question: "What is the Jerzees 29MR 4XL chest?",
        answer: "60 inches around, from a 30 inch flat width. The body length is 34 inches.",
      },
      {
        question: "Is Jerzees 4XL a slim athletic tee?",
        answer: "No. It is a standard 60 inch blank. Next Level 3600 is the athletic cut, now also 60 by 34 on the current spec.",
      },
    ],
  },
  columbia: {
    sizeProgression: sizeLadders["columbia"],
    popularStyles: [
      "Columbia 4X fleece — body chest 58 to 60, waist 51 to 53",
      "Columbia 4XLT — the tall sleeve on this chart is 39 inches",
      "Columbia rain shell in extended sizes — room to layer; still confirm the shell's own chart",
    ],
    fabricAndShrinkage:
      "Columbia's body chart lists 4X at chest 58 to 60 and waist 51 to 53. The 4XLT sleeve is 39 inches. Hip and shirt length are not on the row. Outdoor knits and synthetics shrink less than cotton tees. A hot dryer is still wrong for a waterproof shell. The cut is roomy so you can layer, which is why the waist band starts lower than DXL's.",
    fitNarrative: `Columbia 4X is a US outdoor body size with a narrower waist than the big-and-tall brands next to it. Chest is 58 to 60 inches, the same headline as DXL and KingSize. Waist is 51 to 53, which is below KingSize's 52 to 54 and well below DXL's 54 to 56. If your chest matches and your waist is 55, Columbia's 4X waist does not contain you even though the chest does. The 4XLT sleeve is 39 inches. That is a tall arm, in the same neighborhood as Polo's 4XT. Hip and shirt length are not published. The cut is described as roomy for layering, so a fleece in 4X is meant to go over a base layer, not to fit like a dress shirt.

The highlighted row is the shared 4X / 4XLT chest and waist. The 39 inch sleeve belongs to the tall and is not pasted onto every row. Pick 4X if you are layering and your waist is inside 51 to 53. Pick 4XLT if you also need the long sleeve. Pick a bigger size, or a different brand, if the waist is over 53. Synthetics will not shrink you into the next size down. They also will not grow.`,
    brandFaqs: [
      {
        question: "What is the Columbia 4X chest and sleeve?",
        answer: "The 4X chest is 58 to 60, the waist is 51 to 53, and the hip is 53.5 to 56. The 4XLT sleeve is 39 inches. Shirt length is not published.",
      },
      {
        question: "Is Columbia 4X waist as big as DXL?",
        answer: "No. Columbia's 4X waist is 51 to 53 inches. DXL's 4XL waist is 54 to 56. The chest bands match at 58 to 60.",
      },
      {
        question: "Does Columbia 4X run small?",
        answer:
          "The chest is a standard 58 to 60. The waist band is the tighter number. It is a layering cut, not an Asian size.",
      },
    ],
  },
  "under-armour": {
    sizeProgression: sizeLadders["under-armour"],
    popularStyles: [
      "Under Armour Tech tee — US 4XL, chest 56 to 60",
      "Under Armour Rival fleece — same body band, still trimmer than a workwear 4XL",
      "Under Armour HeatGear compression — even closer; do not use a loose-tee expectation",
    ],
    fabricAndShrinkage:
      "Under Armour's US 4XL tops chart is chest 56 to 60 and waist 50 to 54.5. Most of the knits are polyester and hold size better than cotton. Hip and shirt length are not on the row. A compression style is tighter than the Tech tee even inside the same labeled band. Check which one you are buying.",
    fitNarrative: `Under Armour's US men's tops chart puts 4XL at a chest of 56 to 60 inches and a waist of 50 to 54.5. 2XL is 48 to 52, 3XL is 52 to 56, and 5XL is 60 to 64 with a waist of 54.5 to 59. That 4XL chest meets Columbia and DXL, so it is not a 54 to 56 band. The athletic taper can still feel closer than a Carhartt work shirt at the same chest, because the pattern is shaped. Hip and shirt length are not on the tops row.

If your chest is inside 56 to 60, 4XL is the band. If your chest is over 60, use 5XL. If it is under 56, 3XL overlaps up to 56. Polyester holds the size you tried on. HeatGear compression will feel smaller than a loose Tech tee with the same tag. Buy the style, not just the letters. A hot dryer is less of a risk than it is on a cotton blank, and it will not add the ease a work shirt is cut with.`,
    brandFaqs: [
      {
        question: "What is the Under Armour US 4XL chest?",
        answer:
          "On the US tops chart the 4XL chest is 56 to 60 and the waist is 50 to 54.5. The athletic cut can still feel closer than a work shirt. 5XL is 60 to 64.",
      },
      {
        question: "Is Under Armour 4XL the same as Nike 4XL?",
        answer: "Not exactly. Nike's regular 4XL chest is 58 to 63. Under Armour's US 4XL is 56 to 60. They overlap, and Nike runs wider at the top.",
      },
      {
        question: "Does Under Armour 4XL shrink?",
        answer: "The common knits are polyester and hold size better than cotton. The chart does not publish a length. Compression styles fit closer than a loose Tech tee.",
      },
    ],
  },
  "the-north-face": {
    sizeProgression: sizeLadders["the-north-face"],
    popularStyles: [
      "The North Face 4X fleece — chest 58 to 60, hip 58.5 to 60.5",
      "The North Face puffer in extended sizes — outerwear ease on top of this body chart",
      "The North Face base layer — closer than the fleece; confirm the style before you reuse the 4XL body numbers",
    ],
    fabricAndShrinkage:
      "The North Face extended 4X is chest 58 to 60 and hip 58.5 to 60.5 on tops. Pants waist for 4X is 53 to 56. Shirt length is not on the row. Outerwear is cut to move over a layer, and the shells are mostly synthetic, so they do not shrink like cotton. A base layer in the same size letter can be much closer. Do not put a puffer and a silk-weight top on the same expectation.",
    fitNarrative: `The North Face extended 4X is a big body. Tops list a chest of 58 to 60 and a hip of 58.5 to 60.5. The pants chart for that same 4X lists a waist of 53 to 56. 2X is chest 50 to 52, 3X is 54 to 56, and 5X is 62 to 64. The 4X chest matches DXL's 58 to 60. It is a standard outdoor fit, true to size for a shell, not for a Carhartt work shirt. Shirt length is not on the chart. A puffer is larger than the body number because the shell goes over a fleece. A base layer in the same letter is closer.

Size down to 3X if your chest is under 58 and you are buying a fitted fleece. Size up to 5X if your chest is over 60, or if you need a heavy midlayer under a shell you sized to the bare chart. The synthetic shell will not shrink the way a cotton tee will. Compare North Face with Columbia, not with Gildan.`,
    brandFaqs: [
      {
        question: "What is The North Face 4XL chest?",
        answer: "58 to 60 inches on the extended tops chart, with hip 58.5 to 60.5. Pants waist for 4X is 53 to 56. Shirt length is not published.",
      },
      {
        question: "Is The North Face 4XL as big as DXL?",
        answer: "The chests match at 58 to 60. DXL's waist is 54 to 56. The North Face pants waist for 4X is 53 to 56, and the tops hip is 58.5 to 60.5.",
      },
      {
        question: "Does a North Face 4XL shell shrink?",
        answer: "Shells are mostly synthetic and do not shrink like cotton. A base layer in the same size can fit much closer than a puffer. Check the style.",
      },
    ],
  },
  levis: {
    sizeProgression: sizeLadders["levis"],
    popularStyles: [
      "Levi's Big & Tall 4XL tee — chest 54 to 56, waist 48 to 50",
      "Levi's Trucker jacket in Big & Tall — classic denim proportions on this body chart",
      "Levi's 4XLT — tall length, not a wider chest",
    ],
    fabricAndShrinkage:
      "Levi's Big & Tall 4XL is chest 54 to 56, waist 48 to 50, and seat 54 to 56. Shirt length is not on the row. Denim and a cotton trucker shrink more than a poly tee, especially if you wash the jacket hot. The tee and the trucker share a body chart and not a shrink rate. 4XLT adds length, not chest. Wash denim cold and hang it if you need the waist to stay at 50.",
    fitNarrative: `Levi's Big & Tall 4XL is a classic American body, smaller than the workwear 4XLs. The size guide lists chest 54 to 56, waist 48 to 50, and a seat of 54 to 56. 2XL is chest 47 to 49, 3XL is 50 to 52, and 5XL is 58 to 60. Dickies and DXL start the chest at 58. If you are a 59 inch chest, you are inside those brands and outside Levi's 4XL. The waist tops out at 50, so it will not cover a KingSize shopper whose waist is 54. Denim does not flex the way a jersey does. A trucker that matches the chest on paper can still feel tight across the shoulders. Shirt length is not on the row. 4XLT is the tall option.

Stay at 4XL if your chest is 54 to 56 and your waist is 48 to 50. Choose 4XLT for height, not for width. Choose 5XL, or a brand whose 4XL starts at 58, if the chest is the problem. Wash the denim cold. A hot cycle is how a 50 inch waist becomes a smaller waist. The chart will not grow to meet you after that.`,
    brandFaqs: [
      {
        question: "What is the Levi's Big & Tall 4XL chest?",
        answer: "54 to 56 inches, with a waist of 48 to 50 and a seat of 54 to 56. That is smaller than DXL and Dickies, which start at 58.",
      },
      {
        question: "Does the Levi's trucker in 4XL shrink?",
        answer: "Denim can, especially in a hot wash. The body chart is chest 54 to 56 and waist 48 to 50. Wash cold if you are at the top of the waist band.",
      },
      {
        question: "Is Levi's 4XLT a bigger chest?",
        answer: "No. 4XLT is the tall length. The chest band stays 54 to 56 inches.",
      },
    ],
  },
  wrangler: {
    sizeProgression: sizeLadders["wrangler"],
    popularStyles: [
      "Wrangler big 4X tee — chest 61 to 63, waist 53 to 55",
      "Wrangler Riggs work shirt — relaxed shoulder, same big-and-tall body idea",
      "Wrangler 4XLT — tall length for the same chest band",
    ],
    fabricAndShrinkage:
      "Wrangler big 4X is chest 61 to 63 and waist 53 to 55, with a relaxed workwear shoulder. Hip and shirt length are not on the row. Cotton and denim shrink on a hot dry. The relaxed shoulder is cut, not stretch, so it does not come back if you bake the shirt. 4XLT changes length. Wash cold.",
    fitNarrative: `Wrangler big sizes run larger than a regular letter chart. The big 4X body is chest 61 to 63 and waist 53 to 55. 2X is chest 53 to 55 and waist 46 to 49, 3X is 57 to 59 and 50 to 52, and 5X is 64 to 66 and 56 to 58. KingSize 4XL is 58 to 60, so a Wrangler big 4X is the next step up, not the same shirt. Hip and shirt length are not on this tops row. The cut is a relaxed workwear shoulder. 4XLT adds height. Cotton and denim shrink on a hot dry, and the relaxed shoulder is cut, not stretch.

Use 4X when your chest is inside 61 to 63 and your waist is inside 53 to 55. If the only issue is sleeve length, choose the tall. If the chest is over 63, choose 5X. Levi's Big & Tall 4XL stops at 56, so Wrangler big is the larger chest. Do not dry a cotton work shirt hot and then decide the brand runs small. You changed the shirt.`,
    brandFaqs: [
      {
        question: "What is the Wrangler 4XL chest and waist?",
        answer: "Chest 61 to 63 and waist 53 to 55 on the big tops chart. Hip and shirt length are not published.",
      },
      {
        question: "How does Wrangler 4XL compare with Levi's 4XL?",
        answer: "Wrangler's big 4X chest is 61 to 63. Levi's Big & Tall 4XL is 54 to 56. Wrangler also cuts a more relaxed shoulder.",
      },
      {
        question: "Does Wrangler 4XLT add chest?",
        answer: "No. It adds tall length. The big 4X chest stays 61 to 63 inches.",
      },
    ],
  },
  "old-navy": {
    sizeProgression: sizeLadders["old-navy"],
    popularStyles: [
      "Old Navy men's XXXXL tee — the chest on this row, 58 to 60 inches",
      "Old Navy women's 4X / 28/30 — a different bust, 54 to 57, not the number in the chest column",
      "Old Navy gender-free fleece — generous everyday fit; confirm which chart the product uses",
    ],
    fabricAndShrinkage:
      "The shared row on this page shows the men's XXXXL chest, 58 to 60 inches. Women's 4X / 28/30 bust is a separate 54 to 57 inches and is not what the chest column displays. Waist, hip, length, and sleeve are not on the shared row. The fit runs generous. Cotton tees shrink. If you are shopping the women's 28/30, ignore the 58 to 60 figure and use 54 to 57.",
    fitNarrative: `Old Navy's extended size is generous, and the chart is easy to misread because men's and women's numbers are not the same. This page's chest column is the men's XXXXL, 58 to 60 inches. That is a full US big chest, in line with DXL, and the fit runs large on top of the number, so a men's XXXXL tee can feel roomy even at the bottom of the band. Women's 4X, also called 28/30, is a bust of 54 to 57. If you use the 58 to 60 figure for a women's top, you will buy a size that is several inches off. Waist, hip, length, and sleeve are not on the shared row, which makes the mix-up more likely. Read the product's own chart.

The highlighted label is XXXXL / 4X because those are the tags Old Navy prints. Men's XXL is 51 to 53 and XXXL is 55 to 57. There is no 5X. Men whose chest is under 58 and who already find Old Navy loose should try the next size down. Men over 60 inches need a larger size. Women should use the 54 to 57 bust and not this column. Cotton will shrink a generous tee toward a normal one. It will not turn a women's 28/30 into the men's number.`,
    brandFaqs: [
      {
        question: "Is Old Navy XXXXL the same as women's 4X?",
        answer:
          "No. Men's XXXXL chest on this page is 58 to 60 inches. Women's 4X / 28/30 bust is 54 to 57. The chest column shows the men's range.",
      },
      {
        question: "Does Old Navy XXXXL run large?",
        answer: "Yes. The men's chest is already 58 to 60, and the everyday cut is generous on top of that.",
      },
      {
        question: "Does Old Navy publish a 4X waist?",
        answer: "Not on this shared row. Waist, hip, length, and sleeve are unpublished. Use the product chart for those.",
      },
    ],
  },
  target: {
    sizeProgression: sizeLadders["target"],
    popularStyles: [
      "Goodfellow 4XL — big chart, chest 58 to 60 and waist 55 to 58",
      "Ava & Viv 4X — Target women's plus on the same cited row",
      "All in Motion extended sizes — check the athletic style; this row is the Goodfellow and Ava & Viv chart",
    ],
    fabricAndShrinkage:
      "Goodfellow big 4XL is chest 58 to 60, waist 55 to 58, and hip 54 to 56. Ava & Viv 4X is a separate women's chart. Cotton Goodfellow tees shrink on a hot dry. Ava & Viv stretch knits forgive more than a rigid woven. Do not treat the two charts as one row.",
    fitNarrative: `Goodfellow's big 4XL is chest 58 to 60, waist 55 to 58, and hip 54 to 56. The same chart lists 2XL at chest 50 to 52, 3XL at 54 to 56, and 5XL at 62 to 64. That chest matches DXL. The waist runs higher than DXL's 54 to 56. Ava & Viv 4X is a separate women's chart, about bust 57.5 to 59.5, waist 53 to 55, and hip 61.75 to 64. Do not read the men's waist as the Ava & Viv hip. This table leaves length blank because the men's sleeve column is not a shirt body length.

Use Goodfellow 4XL when your chest is 58 to 60. Step down to 3XL if you are under 58 and the tee is already loose. Step up to 5XL if you are over 60 or your waist is over 58. A cotton Goodfellow tee gets slightly smaller in a hot dryer. An Ava & Viv stretch top will not shrink the same way, and it is not this men's row. Read the product chart before you decide the size was wrong.`,
    brandFaqs: [
      {
        question: "What size is Goodfellow 4XL?",
        answer: "Chest 58 to 60, waist 55 to 58, and hip 54 to 56 on the Goodfellow big chart. Ava & Viv 4X is a separate women's chart.",
      },
      {
        question: "Is Ava & Viv 4X a vanity size?",
        answer: "It is a different chart. Ava & Viv 4X is about bust 57.5 to 59.5, waist 53 to 55, and hip 61.75 to 64. Goodfellow 4XL is the men's row on this page.",
      },
      {
        question: "How does Target 4XL compare with DXL?",
        answer: "The chests match at 58 to 60. Goodfellow's waist is 55 to 58, and DXL's waist is 54 to 56. Goodfellow's hip is 54 to 56.",
      },
    ],
  },
  "marks-and-spencer": {
    sizeProgression: sizeLadders["marks-and-spencer"],
    popularStyles: [
      "M&S 4XL cotton tee — casual shirt chart, chest 52 to 54",
      "M&S 4XL easy-iron shirt — same chest and waist band, less shrink than untreated cotton",
      "M&S Big & Tall 4XL — the UK benchmark row, not an Asian listing",
    ],
    fabricAndShrinkage:
      "Marks & Spencer's casual shirt chart lists 4XL chest as 52 to 54. 5XL is 56 to 58. Waist, hip, and shirt length are not on that chart. Easy-iron cotton holds its size better than a plain jersey. A hot tumble will still shrink untreated cotton. The chart is a body size, so the finished shirt has whatever ease that style adds.",
    fitNarrative: `Marks & Spencer's casual shirt chart is sized by chest. 2XL is 47 to 49, 3XL is 50 to 52, 4XL is 52 to 54, and 5XL is 56 to 58. Waist, hip, and shirt length are not on that chart. 4XL is a UK high-street chest, smaller than a US big-and-tall 58 to 60, and the 56 to 58 chest is the 5XL row rather than 4XL. Easy-iron cotton holds size better than a plain jersey. A hot tumble still shrinks untreated cotton. The chart is a body size, so the finished shirt adds whatever ease that style uses.

Use 4XL when your chest is 52 to 54. Use 3XL under 52. Use 5XL when you are 56 to 58. Do not size up only because a US brand's 4XL felt bigger. You may already be in the right UK size, or you may need 5XL. Easy-iron is the fabric to pick if the chest has to stay put after washing. Plain cotton will creep. The body chart will not change when the shirt does.`,
    brandFaqs: [
      {
        question: "What is the M&S 4XL chest?",
        answer: "52 to 54 inches on the casual shirt chart. 5XL is 56 to 58. Waist, hip, and shirt length are not on that chart.",
      },
      {
        question: "Is M&S 4XL the same as H&M 4XL?",
        answer: "No. H&M's 4XL chest is 54 to 56. M&S 4XL is 52 to 54, and M&S 5XL is 56 to 58.",
      },
      {
        question: "Does M&S 4XL match a US 4XL?",
        answer: "No. Goodfellow 4XL is chest 58 to 60. M&S 4XL is 52 to 54, and M&S 5XL is 56 to 58.",
      },
    ],
  },
  hm: {
    sizeProgression: sizeLadders["hm"],
    popularStyles: [
      "H&M 4XL tee — European body chart, chest 54 to 56",
      "H&M 4XL relaxed fit — still this chest band; the word relaxed does not make it a DXL",
      "H&M divided versus regular 4XL — check the sub-brand, the cited row is the 4XL body chart",
    ],
    fabricAndShrinkage:
      "H&M 4XL is a body chest of 54 to 56 and a waist of 48 to 50. It is slimmer through the chest and arm than US big-and-tall brands. Hip, length, and sleeve are not on the row. Cotton jersey shrinks and makes a slim cut slimmer. Wash cold. A poly piece holds the 54 to 56 better. Neither one becomes a 60 inch chest.",
    fitNarrative: `H&M 4XL is a European cut, and it runs small next to a US XXXXL. The body chart is chest 54 to 56 inches and waist 48 to 50. Under Armour's US 4XL starts at 56, so H&M overlaps only the bottom of that band, and H&M is four inches under DXL's 58 to 60. The arm and chest are slimmer than US big-and-tall brands. A shopper in Goodfellow 4XL, at 58 to 60, is already above H&M's band. Ordering H&M 4XL because the letters match will produce a tight shirt. Hip, length, and sleeve are not published, so you cannot compensate by reading a longer hem on this page.

The highlighted row is 4XL. If your chest is 55 and your waist is 49, the size is correct and you should not size up into a US work shirt unless you want ease. If your chest is 58, H&M 4XL is the wrong brand, not a one-step miss you can wash into shape. Shrinkage makes it smaller. If the 4XL is merely close and the fabric is cotton, buy it with a plan to wash cold, or pick a US chart whose 4XL starts at 58. The letters are not a promise across the Atlantic.`,
    brandFaqs: [
      {
        question: "Does H&M 4XL run small?",
        answer: "Yes, against US big-and-tall 4XL. The body chest is 54 to 56 inches and the waist is 48 to 50, with a slimmer arm and chest.",
      },
      {
        question: "Is H&M 4XL the same as M&S 4XL?",
        answer: "No. M&S is 56 to 58 in the chest. H&M stops at 56.",
      },
      {
        question: "Will washing an H&M 4XL make it fit a 60 inch chest?",
        answer: "No. Washing shrinks cotton. A 54 to 56 inch chest moves further away from a 60 inch body, not toward it.",
      },
    ],
  },
  "plussize-pk": {
    sizeProgression: sizeLadders["plussize-pk"],
    popularStyles: [
      "Plussize.pk 4X lawn suit — eastern wear, bust 61 to 63",
      "Plussize.pk 4X fusion tunic — the same generous body chart",
      "Plussize.pk 4X pret piece — check the listing length; this row does not publish one",
    ],
    fabricAndShrinkage:
      "Plussize.pk 4X is a body bust of 61 to 63 inches, waist 55 to 57, and hip 63 to 65. That is larger than a US women's 4X. The chest column is the bust. Length and sleeve are not on the row. Lawn and cotton shrink more than a blended fusion knit. Eastern cuts are often long. Check the listing for finished length before you assume the generous bust comes with a short hem.",
    fitNarrative: `Plussize.pk 4X is a generous Pakistani plus cut for eastern and fusion wear, and it runs large against a standard US 4X. The body chart lists a bust of 61 to 63 inches, a waist of 55 to 57, and a hip of 63 to 65. Lane Bryant's 4X bust stops at 56. Torrid Size 4's hip tops out at 64, and Plussize.pk's hip starts at 63. A woman who is a US 4X in the mid-50s bust will swim in this 4X. A woman who cannot find hip room past Torrid may find this row is the one that still has inches left. Length and sleeve are not published. Eastern suits are often cut long, so the missing length is not a promise of a short top. Read the listing.

The table highlights 4X. Use 3X if your bust is under 61 and you do not need the 63 inch hip. Use 5X only if the bust is over 63 or the hip is over 65. Do not buy 4X to match a US letter and then alter the bust down several inches. Buy the size that matches the bust. Lawn cotton will shrink a little. It will not shrink a 63 inch bust into a 56 inch one.`,
    brandFaqs: [
      {
        question: "What is Plussize.pk 4X in inches?",
        answer: "Bust 61 to 63, waist 55 to 57, hip 63 to 65. Length and sleeve are not on the row.",
      },
      {
        question: "Is Plussize.pk 4X bigger than a US 4X?",
        answer: "Yes. A standard US 4X bust such as Lane Bryant is 54 to 56. This 4X starts at 61.",
      },
      {
        question: "Does Plussize.pk 4X include hip room?",
        answer: "Yes. The hip is 63 to 65 inches, which is at the top of Torrid Size 4's 60 to 64 and above Lane Bryant's 58.5.",
      },
    ],
  },
  "south-asian-4xl": {
    sizeProgression: sizeLadders["south-asian-4xl"],
    popularStyles: [
      "Indian and Pakistani formal shirt, tag 48/50 — finished chest about 50 to 54.5 inches",
      "South Asian polo labeled 4XL — same numeric tag family, not a US body 4XL",
      "Tag 52 shirt — the next numeric step; confirm the finished chest, do not assume it equals US 5XL",
    ],
    fabricAndShrinkage:
      "A 4XL labeled 48–50 on Indian and Pakistani numeric tags is a finished chest of about 50 to 54.5 inches, roughly 4 to 6 inches smaller than a US 4XL garment or body. Waist, hip, length, and sleeve are not shared across makers. Cotton formal cloth shrinks. A fused dress shirt shrinks less in the chest than an unfused polo, and neither one grows. Read the sticker, then the flat chest, before you trust the letters 4XL.",
    fitNarrative: `South Asian 4XL on a tag that says 48/50 is a finished garment chest of about 50 to 54.5 inches. It is not a US body 4XL of 58 to 60, and it is not a Gildan finished chest of 60. The gap is about 4 to 6 inches against a US 4XL, which is why the fit is marked Asian sizing even though the letters look familiar. Makers do not agree on waist, hip, length, or sleeve, so those cells are blank. One tailor's 48 and another's 50 can sit at opposite ends of the 50 to 54.5 range. The letters alone will not get the shirt to button.

The highlighted row is 4XL / tag 48/50. Tag 42/44, tag 46, and tag 52 are the neighboring numeric labels, shown without invented inches. If your chest needs a 60 inch finished shirt, tag 48/50 is too small. Look for a larger numeric tag and measure the flat chest, doubled, against a shirt you can already button. If your chest is inside 50 to 54.5, this tag can be the right one. Cotton formal shirts shrink a little in the first wash. Size to the finished chest you measured, not to the US meaning of 4XL. The collar size is not in this source.`,
    brandFaqs: [
      {
        question: "Is a South Asian tag 48/50 a US 4XL?",
        answer:
          "No. A 4XL labeled 48–50 is a finished chest of about 50 to 54.5 inches, about 4 to 6 inches smaller than a US 4XL.",
      },
      {
        question: "Should I compare tag 48/50 to a Gildan 4XL?",
        answer: "Only as a warning. A Gildan 5000 4XL is a 60 inch finished chest. Tag 48/50 is about 50 to 54.5.",
      },
      {
        question: "Does every Indian 4XL share a waist and sleeve?",
        answer: "No. Waist, hip, length, and sleeve are not shared across makers. Use the finished chest and the shirt in your hand.",
      },
    ],
  },
};

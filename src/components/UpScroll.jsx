const healthCategories = [
  {
    title: "Gut, Digestion & Microbiome",
    conditions: [
      "Acid reflux","Bacterial vaginosis","Blastocystis","Candida",
      "Clostridium difficile","Coeliac disease","Constipation","Crohn's disease",
      "Diarrhoea","Diverticulitis","Entamoeba","Gallbladder removal",
      "Gastritis (Chronic)","GERD","Gilbert's syndrome","Gingivitis",
      "Halitosis","H. pylori","Hypochlorhydria","IBD","IBS","Leaky gut",
      "Mold Illness (CIRS)","Mycotoxicity","Oral thrush","Pancreatic insufficiency",
      "Parasites","SIBO, SIFO & LIBO","Ulcerative colitis","Vaginal thrush",
    ],
  },
  {
    title: "Hormones, Fertility & Reproduction",
    conditions: [
      "Andropause","Asherman's Syndrome","Benign Prostatic Hyperplasia",
      "Endometriosis","Erectile dysfunction","Fibrocystic breasts",
      "Grave's disease","Gynecomastia","Hashimotos","Hormonal infertility",
      "HPV / Cervical Dysplasia","Hypogonadism","Hypothalamic amenorrhea",
      "Menopause","PCOS","Perimenopause","PMS","Pregnancy",
      "Prostatitis","Recurrent miscarriage",
    ],
  },
  {
    title: "Brain, Mood & Mental Health",
    conditions: [
      "ADHD","Anxiety","Autism","Bipolar disorder","Depression",
      "Epilepsy","Insomnia","OCD","PTSD","Schizophrenia","Gynecomastia","Hashimotos","Hormonal infertility",
      "HPV / Cervical Dysplasia","Hypogonadism","Hypothalamic amenorrhea",
      "Menopause","PCOS","Perimenopause","PMS","Pregnancy",
      "Prostatitis","Recurrent miscarriage",
    ],
  },
  {
    title: "Immune & Autoimmunity",
    conditions: [
      "Lyme disease","Hashimotos","Multiple sclerosis",
      "Rheumatoid arthritis","Fibromyalgia","Gynecomastia","Hashimotos","Hormonal infertility",
      "HPV / Cervical Dysplasia","Hypogonadism","Hypothalamic amenorrhea",
      "Menopause","PCOS","Perimenopause","PMS","Pregnancy",
      "Prostatitis","Recurrent miscarriage",
    ],
  },
  {
    title: "Metabolism & Chronic Disease",
    conditions: [
      "Diabetes","Hypertension","Insulin resistance","Obesity","NAFLD","Gynecomastia","Hashimotos","Hormonal infertility",
      "HPV / Cervical Dysplasia","Hypogonadism","Hypothalamic amenorrhea",
      "Menopause","PCOS","Perimenopause","PMS","Pregnancy",
      "Prostatitis","Recurrent miscarriage",
    ],
  },
  {
    title: "Dermatological Health",
    conditions: [
      "Acne","Eczema","Psoriasis","Rosacea","Gynecomastia","Hashimotos","Hormonal infertility",
      "HPV / Cervical Dysplasia","Hypogonadism","Hypothalamic amenorrhea",
      "Menopause","PCOS","Perimenopause","PMS","Pregnancy",
      "Prostatitis","Recurrent miscarriage",
    ],
  },
];

const UpScroll = () => {
  return (
    <section className="px-4 sm:px-6 md:px-10 lg:px-16 py-16">

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-12 gap-y-14">

        {healthCategories.map((category, index) => (
          <div key={category.title} className={`relative border-dashed border-black/40 ${index % 2 === 0 ? "border-r lg:border-r" : "border-r-0"} ${index % 3 === 2 ? "lg:border-r-0" : ""}`}>
            <h2 className="sticky top-12 lg:top-16 z-20 bg-[#e6e6e6] py-4 text-lg sm:text-xl lg:text-2xl font-medium">
              {category.title}
            </h2>
            <div className="pt-4 pb-8 space-y-1.5 pr-3">
              {category.conditions.map((condition) => (
                <p key={condition} className="text-xs sm:text-sm text-black/60 hover:text-black transition-colors">
                  {condition}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default UpScroll;

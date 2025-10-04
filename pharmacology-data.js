// This file contains the structured pharmacology index data.
// The new book titles have been added.
const pharmacologyData = {
    "KD Tripathi, 7th Edition": [
        {
            section: "Section 1: General Pharmacological Principles",
            topics: [
                {
                    topic: "Introduction, Routes of Drug Administration",
                    page: "1"
                },
                {
                    topic: "Pharmacokinetics: Membrane Transport, Absorption and Distribution of Drugs",
                    page: "10"
                },
                {
                    topic: "Pharmacokinetics: Metabolism and Excretion of Drugs, Kinetics of Elimination",
                    page: "22"
                },
                {
                    topic: "Pharmacodynamics: Mechanism of Drug Action; Receptor Pharmacology",
                    page: "37"
                },
                {
                    topic: "Aspects of Pharmacotherapy, Clinical Pharmacology and Drug Development",
                    page: "61"
                },
                {
                    topic: "Adverse Drug Effects",
                    page: "82"
                }
            ]
        },
        {
            section: "Section 2: Drugs Acting on Autonomic Nervous System",
            topics: [
                {
                    topic: "Autonomic Nervous System: General Considerations",
                    page: "92"
                },
                {
                    topic: "Cholinergic System and Drugs",
                    page: "99"
                },
                {
                    topic: "Anticholinergic Drugs and Drugs Acting on Autonomic Ganglia",
                    page: "113"
                },
                {
                    topic: "Adrenergic System and Drugs",
                    page: "124"
                },
                {
                    topic: "Antiadrenergic Drugs (Adrenergic Receptor Antagonists) and Drugs for Glaucoma",
                    page: "140"
                }
            ]
        },
        {
            section: "Section 3: Autacoids and Related Drugs",
            topics: [
                { topic: "Histamine and Antihistaminics", page: "159" },
                { topic: "5-Hydroxytryptamine, its Antagonists and Drug Therapy of Migraine", page: "170" },
                { topic: "Prostaglandins, Leukotrienes (Eicosanoids) and Platelet Activating Factor", page: "181" },
                { topic: "Nonsteroidal Antiinflammatory Drugs and Antipyretic-Analgesics", page: "192" },
                { topic: "Antirheumatoid and Antigout Drugs", page: "206" }
            ]
        },
        {
            section: "Section 4: Respiratory System Drugs",
            topics: [
                { topic: "Drugs for Cough and Bronchial Asthma", page: "218" }
            ]
        },
        {
            section: "Section 5: Hormones and Related Drugs",
            topics: [
                { topic: "Introduction to Hormones", page: "234" },
                { topic: "Anterior Pituitary Hormones", page: "236" },
                { topic: "Thyroid Hormone and Thyroid Inhibitors", page: "245" },
                { topic: "Insulin, Oral Hypoglycaemic Drugs and Glucagon", page: "258" },
                { topic: "Corticosteroids", page: "282" },
                { topic: "Androgens and Drugs for Erectile Dysfunction", page: "296" },
                { topic: "Estrogens, Progestins and Contraceptives", page: "306" },
                { topic: "Oxytocin and Other Drugs Acting on Uterus", page: "329" },
                { topic: "Drugs Affecting Calcium Balance", page: "335" }
            ]
        },
        {
            section: "Section 6: Drugs Acting on Peripheral (Somatic) Nervous System",
            topics: [
                { topic: "Skeletal Muscle Relaxants", page: "347" },
                { topic: "Local Anaesthetics", page: "360" }
            ]
        },
        {
            section: "Section 7: Drugs Acting on Central Nervous System",
            topics: [
                { topic: "General Anaesthetics", page: "372" },
                { topic: "Ethyl and Methyl Alcohols", page: "388" },
                { topic: "Sedative-Hypnotics", page: "397" },
                { topic: "Antiepileptic Drugs", page: "411" },
                { topic: "Antiparkinsonian Drugs", page: "425" },
                { topic: "Drugs Used in Mental Illness: Antipsychotic and Antimanic Drugs", page: "435" },
                { topic: "Drugs Used in Mental Illness: Antidepressant and Antianxiety Drugs", page: "454" },
                { topic: "Opioid Analgesics and Antagonists", page: "469" },
                { topic: "CNS Stimulants and Cognition Enhancers", page: "486" }
            ]
        },
        {
            section: "Section 8: Cardiovascular Drugs",
            topics: [
                { topic: "Cardiac Electrophysiological Considerations", page: "492" },
                { topic: "Drugs Affecting Renin-Angiotensin System and Plasma Kinins", page: "495" },
                { topic: "Cardiac Glycosides and Drugs for Heart Failure", page: "512" },
                { topic: "Antiarrhythmic Drugs", page: "526" },
                { topic: "Antianginal and Other Anti-ischaemic Drugs", page: "539" },
                { topic: "Antihypertensive Drugs", page: "558" }
            ]
        },
        {
            section: "Section 9: Drugs Acting on Kidney",
            topics: [
                { topic: "Relevant Physiology of Urine Formation", page: "575" },
                { topic: "Diuretics", page: "579" },
                { topic: "Antidiuretics", page: "593" }
            ]
        },
        {
            section: "Section 10: Drugs Affecting Blood and Blood Formation",
            topics: [
                { topic: "Haematinics and Erythropoietin", page: "599" },
                { topic: "Drugs Affecting Coagulation, Bleeding and Thrombosis", page: "613" },
                { topic: "Hypolipidaemic Drugs and Plasma Expanders", page: "634" }
            ]
        },
        {
            section: "Section 11: Gastrointestinal Drugs",
            topics: [
                { topic: "Drugs for Peptic Ulcer and Gastroesophageal Reflux Disease", page: "647" },
                { topic: "Antiemetic, Prokinetic and Digestant Drugs", page: "661" },
                { topic: "Drugs for Constipation and Diarrhoea", page: "672" }
            ]
        },
        {
            section: "Section 12: Antimicrobial Drugs",
            topics: [
                { topic: "Antimicrobial Drugs: General Considerations", page: "688" },
                { topic: "Sulfonamides, Cotrimoxazole and Quinolones", page: "704" },
                { topic: "Beta-Lactam Antibiotics", page: "716" },
                { topic: "Tetracyclines and Chloramphenicol (Broad-Spectrum Antibiotics)", page: "733" },
                { topic: "Aminoglycoside Antibiotics", page: "743" },
                { topic: "Macrolide, Lincosamide, Glycopeptide and Other Antibacterial Antibiotics; Urinary Antiseptics", page: "752" },
                { topic: "Antitubercular Drugs", page: "765" },
                { topic: "Antileprotic Drugs", page: "780" },
                { topic: "Antifungal Drugs", page: "787" },
                { topic: "Antiviral Drugs", page: "798" },
                { topic: "Antimalarial Drugs", page: "816" },
                { topic: "Antiamoebic and Other Antiprotozoal Drugs", page: "836" },
                { topic: "Anthelmintic Drugs", page: "849" }
            ]
        },
        {
            section: "Section 13: Chemotherapy of Neoplastic Diseases",
            topics: [
                { topic: "Anticancer Drugs", page: "857" }
            ]
        },
        {
            section: "Section 14: Miscellaneous Drugs",
            topics: [
                { topic: "Immunosuppressant Drugs", page: "878" },
                { topic: "Drugs Acting on Skin and Mucous Membranes", page: "886" },
                { topic: "Antiseptics, Disinfectants and Ectoparasiticides", page: "897" },
                { topic: "Chelating Agents", page: "905" },
                { topic: "Vitamins", page: "909" },
                { topic: "Vaccines and Sera", page: "919" },
                { topic: "Drug Interactions", page: "928" }
            ]
        }
    ],
    "Goodman & Gilman's: The Pharmacological Basis of Therapeutics, 12th Edition": [],
    "MODERN PHARMACOLOGY with Clinical Applications, 5th Edition": []
};

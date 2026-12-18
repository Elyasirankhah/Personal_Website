export type PublicationType = "journal" | "conference" | "preprint" | "thesis" | "software";

export interface PublicationLink {
  label: string;
  href?: string;
}

export interface Publication {
  id: string;
  type: PublicationType;
  year: string;
  title: string;
  authors: string;
  venue: string;
  topics: string[];
  links: PublicationLink[];
  bibtex?: string;
  cited?: number;
  image?: string;
  imageAlt?: string;
  summary: string;
  draft?: boolean;
}

export const publicationTypes: { id: PublicationType; label: string }[] = [
  { id: "journal", label: "Journal" },
  { id: "conference", label: "Conference" },
  { id: "preprint", label: "Preprint" },
  { id: "thesis", label: "Thesis" },
  { id: "software", label: "Software" },
];

export const scholar = {
  href: "https://scholar.google.com/citations?user=Erg664sAAAAJ&hl=en",
  citations: 210,
  hIndex: 6,
  i10Index: 6,
};

const me = (authors: string) => authors.replaceAll("E Irankhah", "Elyas Irankhah");

function bibtex(id: string, title: string, authors: string, year: string, fields: string): string {
  const parts = authors.split(", ").map((part) => part.trim()).filter(Boolean);
  const truncated = parts.at(-1) === "..." || parts.at(-1) === "…";
  const names = (truncated ? parts.slice(0, -1) : parts).join(" and ");
  const kind = fields.includes("journal") ? "article" : fields.includes("booktitle") ? "inproceedings" : fields.includes("school") ? "phdthesis" : "misc";
  return `@${kind}{${id},
  title  = {${title}},
  author = {${names}${truncated ? " and others" : ""}},
  year   = {${year}},
${fields}}`;
}

export const publications: Publication[] = [
  {
    id: "evisift",
    type: "preprint",
    year: "2026",
    title: "EviSift: Reliable Model Selection for Scientific Evidence Extraction",
    authors: me("E Irankhah, M Arif"),
    venue: "Preprints",
    summary: "Compares ways to choose a model that pulls evidence out of scientific papers, and checks whether that choice still holds on other corpora.",
    topics: ["Evidence"],
    cited: undefined,
    image: "/publications/evisift.jpg",
    imageAlt: "EviSift experimental design, from scientific corpora through rhetorical-role systems to robustness analysis.",
    links: [
      { label: "Paper", href: "https://www.preprints.org/manuscript/202611.3190" },
      { label: "Code", href: "https://github.com/Elyasirankhah/EviSift" },
    ],
    bibtex: bibtex("evisift", "EviSift: Reliable Model Selection for Scientific Evidence Extraction", me("E Irankhah, M Arif"), "2026", "  howpublished = {Preprints}\n"),
  },
  {
    id: "trec-rag-2026",
    type: "preprint",
    year: "2026",
    title: "DM-Lab at TREC 2026 RAG: Multi-Query Retrieval, Ensemble Judging, and Claim-Pack Generation",
    authors: me("E Irankhah, M Arif, S Ramachandran, S Fodeh-Jarad"),
    venue: "arXiv:2611.28233",
    summary: "A TREC 2026 system that searches with several queries, judges the passages together, and writes the result as claim packs.",
    topics: ["Retrieval"],
    image: "/publications/trec-rag-2026.jpg",
    imageAlt: "TREC 2026 pipeline from multi-query retrieval and reranking to claim-pack generation.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2611.28233" },
      { label: "Code", href: "https://github.com/Elyasirankhah/TREC-RAG-2026" },
    ],
    bibtex: bibtex("trec-rag-2026", "DM-Lab at TREC 2026 RAG: Multi-Query Retrieval, Ensemble Judging, and Claim-Pack Generation", me("E Irankhah, M Arif, S Ramachandran, S Fodeh-Jarad"), "2026", "  eprint = {2611.28233},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "rag-trace",
    type: "preprint",
    year: "2026",
    title: "RAG-TRACE: Tracing Measurement Evidence and Diagnostic Completeness in AI-Generated ECG Reports",
    authors: me("E Irankhah, S Salehzehi, P Hosseini"),
    venue: "arXiv:2611.01409",
    summary: "Follows the measurements inside an AI-written ECG report and checks whether the report covers the diagnosis.",
    topics: ["Clinical language"],
    cited: 1,
    image: "/publications/rag-trace.jpg",
    imageAlt: "RAG-TRACE pipeline from the PTB-XL dataset and ECG criterion cards to a structured report.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2611.01409" },
      { label: "Code", href: "https://github.com/Elyasirankhah/RAG-TRACE" },
    ],
    bibtex: bibtex("rag-trace", "RAG-TRACE: Tracing Measurement Evidence and Diagnostic Completeness in AI-Generated ECG Reports", me("E Irankhah, S Salehzehi, P Hosseini"), "2026", "  eprint = {2611.01409},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "covid-fake-news",
    type: "preprint",
    year: "2026",
    title: "A Large Language Model LLM Approach to COVID-19 Fake News Detection",
    authors: me("M Arif, S Fodeh-Jarad, E Irankhah, U Fatima, L Ayash, S Ramachandran"),
    venue: "arXiv:2610.23800",
    summary: "Uses a large language model to tell COVID-19 reporting apart from fake news.",
    topics: ["Language models"],
    image: "/publications/covid-fake-news.jpg",
    imageAlt: "Block diagram of the COVID-19 fake-news detector, from preprocessing through classifier validation.",
    links: [{ label: "Paper", href: "https://arxiv.org/abs/2610.23800" }],
    bibtex: bibtex("covid-fake-news", "A Large Language Model LLM Approach to COVID-19 Fake News Detection", me("M Arif, S Fodeh-Jarad, E Irankhah, U Fatima, L Ayash, S Ramachandran"), "2026", "  eprint = {2610.23800},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "pti",
    type: "preprint",
    year: "2026",
    title: "From Qualitative Text to Integrated Evidence: The Parallel-Then-Integrated (PTI) Procedure",
    authors: me("E Irankhah, A Hagaman, S Fodeh"),
    venue: "arXiv:2610.19164",
    summary: "Reads qualitative text along separate paths, then brings those paths together as one body of evidence.",
    topics: ["Evidence"],
    image: "/publications/pti.jpg",
    imageAlt: "Four-stage PTI workflow, from parallel quantifying to integrated interpretation.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2610.19164" },
      { label: "Code", href: "https://github.com/Elyasirankhah/PTI" },
    ],
    bibtex: bibtex("pti", "From Qualitative Text to Integrated Evidence: The Parallel-Then-Integrated (PTI) Procedure", me("E Irankhah, A Hagaman, S Fodeh"), "2026", "  eprint = {2610.19164},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "ragflip",
    type: "preprint",
    year: "2026",
    title: "RAGFlip: Measuring Query-Level Negative Flips in Retriever Upgrades",
    authors: me("E Irankhah, M Arif"),
    venue: "arXiv:2610.07266",
    summary: "Measures which queries get a worse answer, and which get a better one, when a retriever is replaced.",
    topics: ["Retrieval"],
    cited: 3,
    image: "/publications/ragflip.jpg",
    imageAlt: "Negative-flip rate and net gain across retrieval depth on Natural Questions, HotpotQA, and FiQA.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2610.07266" },
      { label: "Code", href: "https://github.com/Elyasirankhah/RAGFlip" },
      { label: "Package", href: "https://pypi.org/project/ragflip/" },
    ],
    bibtex: bibtex("ragflip", "RAGFlip: Measuring Query-Level Negative Flips in Retriever Upgrades", me("E Irankhah, M Arif"), "2026", "  eprint = {2610.07266},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "pvminerllm2",
    type: "journal",
    year: "2026",
    title: "PVminerLLM2: Improving Structured Extraction of Patient Voice via Preference Optimization",
    authors: me("S Fodeh, L Ma, G Puthiaraju, S Talakokkul, A Khan, E Irankhah, S Ramachandran, A Hagaman, S Lowe, A Roundtree"),
    venue: "Bioinformatics, btag917",
    summary: "Improves a model that turns a patient's own words into structured fields, by training it to prefer the better extraction.",
    topics: ["Clinical language"],
    image: "/publications/pvminerllm2.jpg",
    imageAlt: "PVminerLLM2 training pipeline: preference optimization on top of the supervised PVminerLLM model.",
    links: [
      { label: "Paper", href: "https://academic.oup.com/bioinformatics/advance-article/doi/10.1093/bioinformatics/btag917/9244260" },
      { label: "Code", href: "https://github.com/Elyasirankhah/PVminerLLM2" },
    ],
    bibtex: bibtex("pvminerllm2", "PVminerLLM2: Improving Structured Extraction of Patient Voice via Preference Optimization", me("S Fodeh, L Ma, G Puthiaraju, S Talakokkul, A Khan, E Irankhah, S Ramachandran, A Hagaman, S Lowe, A Roundtree"), "2026", "  journal = {Bioinformatics},\n  pages = {btag917},\n  doi = {10.1093/bioinformatics/btag917},\n  url = {https://academic.oup.com/bioinformatics/advance-article/doi/10.1093/bioinformatics/btag917/9244260}\n"),
  },
  {
    id: "eppc-oasis",
    type: "preprint",
    year: "2026",
    title: "EPPC-OASIS: Ontology-Aware Adaptation and Structured Inference Refinement for Electronic Patient-Provider Communication Mining in Secure Messages",
    authors: me("S Fodeh, S Ramachandran, E Irankhah, M Arif, A Khan, G Puthiaraju, ..."),
    venue: "arXiv:2605.24172",
    summary: "Adapts a model to a clinical ontology, then tightens how it reads secure messages between patients and clinicians.",
    topics: ["Clinical language"],
    cited: 1,
    image: "/publications/eppc-oasis.jpg",
    imageAlt: "EPPC-OASIS ontology-aware adaptation at training time and structured inference refinement.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2605.24172" },
      { label: "Code", href: "https://github.com/Elyasirankhah/EPPC-OASIS" },
    ],
    bibtex: bibtex("eppc-oasis", "EPPC-OASIS: Ontology-Aware Adaptation and Structured Inference Refinement for Electronic Patient-Provider Communication Mining in Secure Messages", me("S Fodeh, S Ramachandran, E Irankhah, M Arif, A Khan, G Puthiaraju, ..."), "2026", "  eprint = {2605.24172},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "star-dro",
    type: "preprint",
    year: "2026",
    title: "STaR-DRO: Stateful Tsallis Reweighting for Group-Robust Structured Prediction",
    authors: me("S Fodeh, G Puthiaraju, E Irankhah, A Khan, S Ramachandran, L Ma, ..."),
    venue: "arXiv:2604.09737",
    summary: "Reweights training so a structured prediction stays reliable when the cases come from different groups.",
    topics: ["Clinical language"],
    cited: 2,
    image: "/publications/star-dro.jpg",
    imageAlt: "EPPC Miner pipeline from clinical messages through annotation to STaR-DRO fine-tuning.",
    links: [{ label: "Paper", href: "https://arxiv.org/abs/2604.09737" }],
    bibtex: bibtex("star-dro", "STaR-DRO: Stateful Tsallis Reweighting for Group-Robust Structured Prediction", me("S Fodeh, G Puthiaraju, E Irankhah, A Khan, S Ramachandran, L Ma, ..."), "2026", "  eprint = {2604.09737},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "archehr-qa-2026",
    type: "conference",
    year: "2026",
    title: "Yale-DM-Lab at ArchEHR-QA 2026: Deterministic Grounding and Multi-Pass Evidence Alignment for EHR Question Answering",
    authors: me("E Irankhah, S Fodeh"),
    venue: "CL4Health 2026, pages 515–523",
    summary: "Answers a question from an electronic health record by tying the answer to the note and checking the supporting evidence more than once.",
    topics: ["Clinical language"],
    cited: 3,
    image: "/publications/archehr-qa-2026.jpg",
    imageAlt: "Dual-LLM pipeline for ArchEHR-QA Subtask 1, from clinical notes to a generated question.",
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.cl4health-1.48/" },
      { label: "Code", href: "https://github.com/Elyasirankhah?tab=repositories&q=ArchEHR-QA-2026&type=source" },
    ],
    bibtex: bibtex("archehr-qa-2026", "Yale-DM-Lab at ArchEHR-QA 2026: Deterministic Grounding and Multi-Pass Evidence Alignment for EHR Question Answering", me("E Irankhah, S Fodeh"), "2026", "  booktitle = {Proceedings of the Third Workshop on Patient-Oriented Language Processing (CL4Health)},\n  pages = {515--523},\n  publisher = {ELRA Language Resources Association},\n  url = {https://aclanthology.org/2026.cl4health-1.48/}\n"),
  },
  {
    id: "tab-po",
    type: "preprint",
    year: "2026",
    title: "TAB-PO: Preference Optimization with a Token-Level Adaptive Barrier for Token-Critical Structured Generation",
    authors: me("S Fodeh, L Ma, G Puthiaraju, S Talakokkul, A Khan, S Ramachandran, ..."),
    venue: "arXiv:2603.00025",
    summary: "Trains a generator so the tokens a structured answer cannot afford to get wrong stay correct.",
    topics: ["Clinical language"],
    cited: 5,
    image: "/publications/tab-po.jpg",
    imageAlt: "TAB-PO framework, from a transcribed message through supervised fine-tuning to token-level preference optimization.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2603.00025" },
      { label: "Code", href: "https://github.com/Elyasirankhah/TAB-PO" },
    ],
    bibtex: bibtex("tab-po", "TAB-PO: Preference Optimization with a Token-Level Adaptive Barrier for Token-Critical Structured Generation", me("S Fodeh, L Ma, G Puthiaraju, S Talakokkul, A Khan, S Ramachandran, ..."), "2026", "  eprint = {2603.00025},\n  archivePrefix = {arXiv}\n"),
  },
  {
    id: "sam-unet-breast",
    type: "journal",
    year: "2025",
    title: "Comparative Analysis of Segment Anything Model and U-Net for Breast Tumor Detection in Ultrasound and Mammography Images",
    authors: me("M Ahmadi, MF Nia, S Asgarian, K Danesh, E Irankhah, AG Lonbar, ..."),
    venue: "Computational Intelligence 41 (5), e70145",
    summary: "Compares the Segment Anything Model with U-Net for marking breast tumors in ultrasound and mammography images.",
    topics: ["Medical imaging"],
    cited: 33,
    links: [{ label: "Paper", href: "https://doi.org/10.1111/coin.70145" }],
    bibtex: bibtex("sam-unet-breast", "Comparative Analysis of Segment Anything Model and U-Net for Breast Tumor Detection in Ultrasound and Mammography Images", me("M Ahmadi, MF Nia, S Asgarian, K Danesh, E Irankhah, AG Lonbar, ..."), "2025", "  journal = {Computational Intelligence},\n  volume = {41},\n  number = {5},\n  pages = {e70145}\n"),
  },
  {
    id: "tic-tac-toe-ai",
    type: "conference",
    year: "2025",
    title: "Interactive AI Learning Through Game Play: Engaging K-8 Students with Tic-Tac-Toe AI Game",
    authors: me("E Irankhah, S Narain, KL Wolkowicz"),
    venue: "2025 Northeast Section Conference",
    summary: "A tic-tac-toe game with three AI opponents, made so students in grades K–8 can see how an AI plays.",
    topics: ["AI education"],
    cited: 1,
    image: "/publications/tic-tac-toe.png",
    imageAlt: "The tic-tac-toe AI game, with opponents Olivia, Emma, and Chris.",
    links: [
      { label: "Paper", href: "https://peer.asee.org/interactive-ai-learning-through-game-play-engaging-k-8-students-with-tic-tac-toe-ai-game" },
      { label: "Code", href: "https://github.com/Elyasirankhah/Tic-Tac-Toe-AI-Game" },
    ],
    bibtex: bibtex("tic-tac-toe-ai", "Interactive AI Learning Through Game Play: Engaging K-8 Students with Tic-Tac-Toe AI Game", me("E Irankhah, S Narain, KL Wolkowicz"), "2025", "  booktitle = {2025 Northeast Section Conference},\n  url = {https://peer.asee.org/interactive-ai-learning-through-game-play-engaging-k-8-students-with-tic-tac-toe-ai-game}\n"),
  },
  {
    id: "dental-llm",
    type: "journal",
    year: "2025",
    title: "Transforming dental diagnostics with artificial intelligence: advanced integration of ChatGPT and large language models for patient care",
    authors: me("M Farhadi Nia, M Ahmadi, E Irankhah"),
    venue: "Frontiers in Dental Medicine 5, 1456208",
    summary: "A survey of how ChatGPT and other large language models are used in dental diagnosis, teaching, and the dental specialties.",
    topics: ["Language models"],
    cited: 97,
    image: "/publications/dental-llm.jpg",
    imageAlt: "Large language model applications across dental education, radiology, surgery, prosthetics, orthodontics, and forensic odontology.",
    links: [{ label: "Paper", href: "https://www.frontiersin.org/journals/dental-medicine/articles/10.3389/fdmed.2024.1456208/full" }],
    bibtex: bibtex("dental-llm", "Transforming dental diagnostics with artificial intelligence: advanced integration of ChatGPT and large language models for patient care", me("M Farhadi Nia, M Ahmadi, E Irankhah"), "2025", "  journal = {Frontiers in Dental Medicine},\n  volume = {5},\n  pages = {1456208}\n"),
  },
  {
    id: "tbi-dissertation",
    type: "thesis",
    year: "2025",
    title: "Machine Learning and Causal Inference for Personalized Outcome Modeling in Traumatic Brain Injury",
    authors: "Elyas Irankhah",
    venue: "University of Massachusetts Lowell",
    summary: "Doctoral thesis on machine learning and causal inference for modeling outcomes after traumatic brain injury.",
    image: "/publications/tbi-dissertation.jpg",
    imageAlt: "Overview of the thesis study: early inpatient rehabilitation after traumatic brain injury, the All of Us cohort, and three analysis phases.",
    topics: ["Causal inference"],
    cited: 2,
    links: [
      { label: "Paper", href: "https://www.proquest.com/docview/3284362996" },
      { label: "Repository", href: "https://github.com/Elyasirankhah/PhD_Dissertation_TBI_Causal_Analysis" },
    ],
    bibtex: bibtex("tbi-dissertation", "Machine Learning and Causal Inference for Personalized Outcome Modeling in Traumatic Brain Injury", "Elyas Irankhah", "2025", "  school = {University of Massachusetts Lowell},\n  url = {https://www.proquest.com/docview/3284362996}\n"),
  },
  {
    id: "tbi-rehab",
    type: "journal",
    year: "2025",
    title: "Machine Learning–Enhanced Causal Inference of Surgical Decisions and Rehabilitation Strategies in Traumatic Brain Injury",
    authors: me("E Irankhah, M Pagare, L Chetla, J Shen, MAU Alam, K Wolkowicz"),
    venue: "Frontiers in Neurology 16, 1685335",
    summary: "Studies surgical decisions and rehabilitation after traumatic brain injury, using machine learning with causal inference.",
    topics: ["Causal inference"],
    cited: 3,
    image: "/publications/tbi-rehab.jpg",
    imageAlt: "Study flow from TBIMS surgical and rehabilitation cohorts through causal-inference methods to clinical interpretations.",
    links: [
      { label: "Paper", href: "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2025.1685335/full" },
      { label: "Code", href: "https://github.com/Elyasirankhah/TBI_Causal_Effect_Analysis" },
    ],
    bibtex: bibtex("tbi-rehab", "Machine Learning–Enhanced Causal Inference of Surgical Decisions and Rehabilitation Strategies in Traumatic Brain Injury", me("E Irankhah, M Pagare, L Chetla, J Shen, MAU Alam, K Wolkowicz"), "2025", "  journal = {Frontiers in Neurology},\n  volume = {16},\n  pages = {1685335}\n"),
  },
  {
    id: "chi-exhibits",
    type: "conference",
    year: "2024",
    title: "Introducing children to AI and ML with five software exhibits",
    authors: me("S Vahedian Movahed, J Dimino, A Farrell, E Irankhah, S Ghosh, G Jain, ..."),
    venue: "Extended Abstracts of the CHI Conference on Human Factors in Computing Systems",
    summary: "Five software exhibits that introduce children to artificial intelligence and machine learning.",
    topics: ["AI education"],
    cited: 12,
    links: [
      { label: "Paper", href: "https://dl.acm.org/doi/full/10.1145/3613905.3650991" },
    ],
    bibtex: bibtex("chi-exhibits", "Introducing children to AI and ML with five software exhibits", me("S Vahedian Movahed, J Dimino, A Farrell, E Irankhah, S Ghosh, G Jain, ..."), "2024", "  booktitle = {Extended Abstracts of the CHI Conference on Human Factors in Computing Systems},\n  doi = {10.1145/3613905.3650991},\n  url = {https://dl.acm.org/doi/full/10.1145/3613905.3650991}\n"),
  },
  {
    id: "sigcse-exhibits",
    type: "conference",
    year: "2024",
    title: "Perception, trust, attitudes, and models: Introducing children to AI and machine learning with five software exhibits",
    authors: me("F Martin, S Vahedian Movahed, J Dimino, A Farrell, E Irankhah, S Ghosh, ..."),
    venue: "Proceedings of the 55th ACM Technical Symposium on Computer Science Education",
    summary: "Looks at how children perceive, trust, and form a model of AI while using five classroom exhibits.",
    topics: ["AI education"],
    cited: 12,
    links: [
      { label: "Paper", href: "https://dl.acm.org/doi/10.1145/3626253.3635512" },
    ],
    bibtex: bibtex("sigcse-exhibits", "Perception, trust, attitudes, and models: Introducing children to AI and machine learning with five software exhibits", me("F Martin, S Vahedian Movahed, J Dimino, A Farrell, E Irankhah, S Ghosh, ..."), "2024", "  booktitle = {Proceedings of the 55th ACM Technical Symposium on Computer Science Education},\n  doi = {10.1145/3626253.3635512},\n  url = {https://dl.acm.org/doi/10.1145/3626253.3635512}\n"),
  },
  {
    id: "epilepsy-ml",
    type: "conference",
    year: "2023",
    title: "Comparing Machine Learning and Deep Learning Approaches to Diagnose Epilepsy Disease",
    authors: me("S Salehzehi, E Irankhah, M Sabet"),
    venue: "Proceeding of the 3rd International Conference on Electronics, Biomedical …",
    summary: "Compares machine-learning and deep-learning methods for diagnosing epilepsy.",
    topics: ["Diagnosis"],
    cited: 2,
    links: [
      { label: "Paper", href: "https://link.springer.com/chapter/10.1007/978-981-99-0248-4_44" },
    ],
    bibtex: bibtex("epilepsy-ml", "Comparing Machine Learning and Deep Learning Approaches to Diagnose Epilepsy Disease", me("S Salehzehi, E Irankhah, M Sabet"), "2023", "  booktitle = {Proceeding of the 3rd International Conference on Electronics, Biomedical},\n  doi     = {10.1007/978-981-99-0248-4_44},\n  url     = {https://link.springer.com/chapter/10.1007/978-981-99-0248-4_44}\n"),
  },
];

export const software: Publication[] = [
  {
    id: "caretrace",
    type: "software",
    year: "2026",
    title: "CARE-TRACE",
    authors: "Elyas Irankhah",
    venue: "PyPI 0.1.0 · Zenodo",
    summary: "A Python package that records the covariate choices and weight checks in a causal study.",
    topics: ["Causal inference"],
    image: "/publications/caretrace.jpg",
    imageAlt: "CARE-TRACE flowchart from literature and the All of Us cohort through covariate decisions, weight diagnostics, the incremental intervention effect, and group-specific analysis.",
    links: [
      { label: "Package", href: "https://pypi.org/project/caretrace/" },
      { label: "Record", href: "https://doi.org/10.5281/zenodo.24839041" },
      { label: "Code", href: "https://github.com/Elyasirankhah/CARE_TRACE" },
    ],
    bibtex: `@software{caretrace,
  title   = {CARE-TRACE},
  author  = {Elyas Irankhah},
  year    = {2026},
  version = {0.1.0},
  doi     = {10.5281/zenodo.24839041},
    url     = {https://doi.org/10.5281/zenodo.24839041}
}`,
  },
];

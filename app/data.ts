export const github = "https://github.com/a2yshh",
  email = "ayush.srivastava0803@gmail.com",
  linkedin = "https://www.linkedin.com/in/ayushh-srivastavaa";
const graph =
    github +
    "/Goal-Conditioned-Relation-Aware-Graph-Attention-For-Robotic-Manipulation",
  resq = "https://github.com/rishikajajodia3/ResQNet";
export const jobs = [
  [
    "nic.svg",
    "National Informatics Centre",
    "Data Analytics Intern",
    "Delhi, India",
    "Dec 2026 – present",
    "I automate ETL pipelines for VidyaKosh, NIC’s learning platform, using Python, Polars and Spark.",
    "I build interactive maps and time-series dashboards to track training participation.",
  ],
  [
    "iit.png",
    "Indian Institute of Technology Kharagpur",
    "Research Intern",
    "Kharagpur, India",
    "May – Jul 2026",
    "Built NLP pipelines to study demographic bias in leading LLMs and VLMs, classify cases, and extract judicial attributes from over a million Indian court cases.",
    "Fine-tuned and evaluated language models on 2,500+ cases labeled with demographic information.",
  ],
  [
    "uni.png",
    "University of Florence",
    "Research Collaborator",
    "Remote",
    "Apr 2026 – present",
    "Simulated wireless coverage across 200+ drone placements and 25 earthquake trajectories.",
    "Combined reinforcement learning with Sionna RT to test how drones can restore connectivity as conditions change.",
  ],
];
export const projects = [
  [
    "Goal-Conditioned Dynamic Graph Transformer for Robotic Manipulation",
    "I turned 450 robot demonstrations into scene graphs to predict actions and visualize which objects the model attends to for each goal.",
    "PyTorch Geometric · LIBERO · MuJoCo",
    "robot.webp",
    graph,
    graph + "/blob/main/demos/clips/stove_attention.mp4",
  ],
  [
    "RepoChat",
    "Ask questions about a public GitHub repository, check the source files behind each answer and download proposed edits as a patch or ZIP.",
    "FastAPI · React · Redis · Groq",
    "repo.png",
    github + "/repochat",
  ],
  [
    "ResQNet",
    "A simulator for testing where to position drones when an earthquake knocks out ground communications.",
    "Sionna RT · ns-3 · Random Forest",
    "resq.webp",
    resq,
  ],
  [
    "AI Data Analyst",
    "Upload CSV, Excel or JSON data to explore distributions, ask questions and run forecasts in a Streamlit dashboard.",
    "Python · pandas · Streamlit",
    "analysis.svg",
    github + "/ai-data-analyst",
  ],
];
export const research = [
  [
    "UAV placement for disaster recovery",
    "University of Florence · ongoing",
    "How often should a drone reposition as ground users move? I compare static coverage predictions with a policy that responds to wireless feedback.",
    resq,
  ],
  [
    "Demographic bias in judicial reasoning",
    "IIT Kharagpur · 2026 internship",
    "I audited language and vision-language models for differences in verdict predictions across demographic groups and crime categories.",
  ],
  [
    "Goal conditioning in graph attention",
    "Robotics project · 2026",
    "I compare baseline and goal-conditioned attention across nine LIBERO tasks to see how the same objects change in relevance when the task changes.",
    graph,
  ],
];
export const stack = {
  Languages: ["Python", "Java", "JavaScript", "C++"],
  "Machine learning": ["PyTorch", "TensorFlow", "scikit-learn", "NumPy"],
  "Data engineering": ["pandas", "Apache Spark", "Apache Airflow"],
  Development: ["React", "Next.js", "FastAPI", "Git", "Docker"],
  Databases: ["PostgreSQL", "MongoDB", "Redis"],
};

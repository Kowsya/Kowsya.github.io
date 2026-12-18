const G = 'https://github.com/Kowsya/'
const P = 'https://Kowsya.github.io/academic-portfolio/'

export const LINKEDIN = 'https://www.linkedin.com/in/kowsya-mutkundu'
export const EMAIL = 'kowsyamutkundu25@gmail.com'
export const GITHUB = 'https://github.com/Kowsya'

export const FILTERS = [
  ['all', 'All'], ['llm', 'Agents and LLMs'], ['dl', 'Deep learning'], ['ops', 'MLOps and cloud'], ['web', 'Web'],
]

// color tokens: v = violet, m = mint, g = gold, p = pink
export const projects = [
  { slug: 'konkanbite', name: 'KonkanBite', subject: 'Agentic AI', cats: ['llm'], c: 'v', cover: 'agents',
    short: "Multi-agent AI for Goa's culinary tourism.",
    long: "A conversational culinary-tourism prototype that brings Goan food discovery, recipes, diet-aware trip planning and restaurant booking into one platform. A Deep Agents orchestrator delegates to six specialist agents, while deterministic services enforce booking rules. It includes a tourist website and a separate restaurant-owner portal.",
    tags: ['Deep Agents', 'LangGraph', 'FastAPI', 'Gemini', 'MCP'], links: [['Code', G + 'KonkanBite']] },
  { slug: 'neurolens', name: 'NeuroLens', subject: 'Advanced AI Core Lab', cats: ['llm', 'dl', 'ops'], c: 'm', cover: 'brain',
    short: 'Brain MRI and blood-report analysis with RAG.',
    long: 'An AI-powered medical analysis project for brain MRI images and blood-report interpretation. It combines computer vision, retrieval-augmented generation and a multi-agent architecture in one application, with Grad-CAM explainability. Reported MRI classification accuracy is 95.25%. An academic project, not a substitute for professional medical evaluation.',
    tags: ['EfficientNet-B0', 'Grad-CAM', 'LangGraph', 'RAG', 'FastAPI'], links: [['Live demo', 'https://neurolens-pcpbqia5gq-el.a.run.app', 1], ['Code', G + 'NeuroLens']] },
  { slug: 'adapt-shield', name: 'ADAPT-SHIELD', subject: 'MLOps', cats: ['ops'], c: 'g', cover: 'shield',
    short: 'Intrusion detection pipeline with full CI/CD.',
    long: 'An end-to-end MLOps pipeline for network intrusion detection. The model is served through FastAPI, packaged with Docker and shipped through an automated CI/CD pipeline.',
    tags: ['FastAPI', 'Docker', 'CI/CD'], links: [['Code', G + 'adapt-shield']] },
  { slug: 'campusconnect', name: 'CampusConnect', subject: 'AI Engineering', cats: ['web'], c: 'p', cover: 'campus',
    short: 'An all-in-one student support platform.',
    long: 'A platform that makes campus life and academic resources easier to reach: carpool matching, anonymous student feedback, PDF-to-notes assistance, mentoring, exams, answer keys and question papers.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy'], links: [['Code', G + 'CampusConnect']] },
  { slug: 'medical-llm', name: 'Medical LLM', subject: 'Large Language Models', cats: ['llm'], c: 'v', cover: 'chat',
    short: 'Plain-language medical explanations from a tuned LLM.',
    long: 'Adapts a pretrained language model to explain medical information in simpler language, using supervised fine-tuning and Direct Preference Optimization. The fine-tuned versions are compared against the original model. Educational only, not medical advice.',
    tags: ['Qwen2.5-0.5B', 'QLoRA', 'PEFT', 'TRL', 'DPO'], links: [['Code', G + 'medical-llm']] },
  { slug: 'ecoroute-ai', name: 'EcoRoute AI', subject: 'Cloud AI Deployment', cats: ['ops'], c: 'm', cover: 'route',
    short: 'Cost-aware model routing for energy forecasting.',
    long: 'A cloud-based smart home energy prediction project that routes requests between models by balancing accuracy, computational cost and deployment efficiency, running on Google Cloud Run.',
    tags: ['Scikit-learn', 'FastAPI', 'Docker', 'Cloud Run'], links: [['Live demo', 'https://ecoroute-ai-483188859649.asia-south1.run.app/', 1], ['Code', G + 'Eco_Route_AI']] },
  { slug: 'rl-protein-folding', name: 'RL for Protein Folding', subject: 'Reinforcement Learning', cats: ['dl'], c: 'g', cover: 'lattice',
    short: 'Deep RL on the HP-Lattice model.',
    long: 'Deep reinforcement learning applied to protein folding on the HP-Lattice model, based on a NeurIPS 2022 paper, with an interactive demo.',
    tags: ['Deep RL', 'HP-Lattice', 'NeurIPS 2022'], links: [['Live demo', P + '08-Reinforcement-Learning/demo/', 1], ['Folder', G + 'academic-portfolio/tree/main/08-Reinforcement-Learning']] },
  { slug: 'deepgen-protein', name: 'DeepGen-Protein', subject: 'Deep Learning and GenAI', cats: ['dl'], c: 'p', cover: 'helix',
    short: 'Protein classification and generation, 99.7%+ accuracy.',
    long: 'CNN, LSTM and GRU models classify protein sequences, while VAE and cGAN models generate new ones. Classification accuracy reaches 99.7% and above.',
    tags: ['CNN', 'LSTM', 'GRU', 'VAE', 'cGAN'], links: [['Live demo', P + '09-Deep-Learning-and-GenAI/demo/', 1], ['Folder', G + 'academic-portfolio/tree/main/09-Deep-Learning-and-GenAI']] },
  { slug: 'foodai', name: 'FoodAI', subject: 'Cloud AI Deployment', cats: ['ops', 'dl'], c: 'g', cover: 'plate',
    short: 'Indian food nutrition classifier with a language model.',
    long: 'Classifies Indian dishes as Healthy, Moderate or Unhealthy, while a fine-tuned DistilBERT model recognises queries about calories, protein, fats, carbohydrates, fibre and vitamins. Deployed on Render.',
    tags: ['DistilBERT', 'Scikit-learn', 'Transformers', 'Render'], links: [['Live demo', 'https://food-classifier-lwh8.onrender.com', 1], ['Code', G + 'Food_classifier']] },
  { slug: 'mindfulminutes', name: 'MindfulMinutes', subject: 'AI Engineering', cats: ['web'], c: 'm', cover: 'breath',
    short: 'An interactive website for mindfulness practice.',
    long: 'An accessible educational website inspired by an article on thought observation, with simple explanations, guided exercises, research references, reflection tools and a personal practice library.',
    tags: ['React', 'Vite', 'Tailwind CSS'], links: [['Live demo', 'https://mindfulminutes-6rmm.onrender.com', 1], ['Code', G + 'MindFulMinutes']] },
]

// constellation layout (viewBox 560 x 460) and links between related projects
export const pos = [[90,290],[190,140],[330,220],[150,400],[260,350],[460,300],[430,90],[300,70],[400,410],[60,130]]
export const edges = [[0,1],[1,2],[1,7],[7,6],[2,5],[2,4],[0,4],[4,8],[5,8],[0,9],[9,1],[3,0],[3,4],[6,5]]

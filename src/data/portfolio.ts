export const portfolioData = {
    personal: {
        name: "Muhammad Ahmed Ghani",
        role: "Lead Machine Learning Engineer and Researcher at ImagineArt",
        image: "/Muhammad_ahmed_DP.webp",
        email: "muhammad.ahmed@imagine.art",
        personalEmail: "i.am.a.pakistani.programmer@gmail.com",
        phone: "+923014902083",
        location: "Islamabad, Pakistan",
        tagline: "Leading the ImagineArt in-house model line — research through to production.",
        summary: "Lead Machine Learning Engineer and Researcher at ImagineArt, where he leads the machine learning team. Led research for ImagineArt 2.0 and ImagineArt 2.0 Edit and built ImagineArt 1.5 Pro, spanning text-to-image, image-grounded editing, native 4K generation, agentic creative systems and production inference.",
        socials: {
            github: "https://github.com/muhammad-ahmed-ghani",
            linkedin: "https://www.linkedin.com/in/muhammad-ahmed-ghani-ai/",
            twitter: "https://x.com/_ahmedghani",
            huggingface: "https://huggingface.co/ahmedghani",
            producthunt: "https://www.producthunt.com/@muhammad_ahmed_ghani",
            instagram: "https://instagram.com/_ahmedghani",
            whatsapp: "https://wa.me/923014902083",
            calendly: "https://calendly.com/muhammad-ahmad-ghani/30min"
        }
    },
    experience: [
        {
            company: "ImagineArt",
            role: "Lead Machine Learning Engineer and Researcher",
            period: "Mar 2024 – Present",
            details: [
                "Lead and mentor a seven-person ML team across research, product delivery and production infrastructure.",
                "Led research for ImagineArt 2.0 and 2.0 Edit across photorealism, prompt understanding, typography, multi-image composition and identity preservation.",
                "Built ImagineArt 1.5 Pro as sole developer, including native 4K generation and a 40% faster inference pipeline.",
                "Built Imagine Assist to orchestrate image, video and audio tools through one conversational interface.",
                "Established ML architecture, evaluation, deployment and observability standards across the AI organization."
            ]
        },
        {
            company: "Ekkel AI",
            role: "Sr. AI Engineer / Team Lead",
            period: "Jul 2021 – Mar 2024",
            details: [
                "Led team of 5 engineers, delivering 22+ projects across Speech Processing, NLP, and Computer Vision.",
                "Managed large-scale deployments on AWS, GCP, and Runpod across global infrastructure.",
                "Mentored 8+ junior ML engineers on production-grade AI practices.",
                "Technological Lead at Kodezi — architecting AI-powered developer tools."
            ]
        },
        {
            company: "Kodezi",
            role: "Founding Machine Learning Engineer",
            period: "2022 – 2023",
            details: [
                "Founding member responsible for MLOps and infrastructure of Kodezi's core AI products.",
                "Designed scalable pipelines for VS Code extension integration and real-time code analysis."
            ]
        },
        {
            company: "Sigmetec",
            role: "Software Engineer Intern (Android)",
            period: "Mar 2021 – May 2021",
            details: [
                "Developed scalable architecture for real-time messaging using Firebase and Android Jetpack."
            ]
        }
    ],
    education: {
        university: "University Of Central Punjab",
        degree: "Bachelor of Science in Computer Science",
        period: "F18",
        location: "Lahore, Pakistan",
        cgpa: "3.52/4.00",
        details: [
            "Active Lead at Computer Society, organizing international tech competitions."
        ]
    },
    skills: {
        hive: [
            "Generative AI", "Computer Vision", "NLP", "LLMs", "Stable Diffusion",
            "MLOps", "Model Optimization", "Python", "JavaScript", "C", "C++",
            "Shell", "PyTorch", "TensorFlow", "FastAPI", "Flask", "AWS", "GCP",
            "Docker", "Git", "Runpod", "Hugging Face", "OpenCV", "ONNX",
            "MongoDB", "Firebase"
        ],
        categorized: {
            ai_ml: [
                "Generative AI", "Computer Vision", "NLP", "LLMs", "Stable Diffusion",
                "MLOps", "Model Optimization", "LLMOps", "Speech Processing",
                "PyTorch", "TensorFlow", "ONNX", "TensorRT"
            ],
            languages: ["Python", "JavaScript", "TypeScript", "C", "C++", "Shell", "CUDA"],
            infrastructure: ["AWS", "GCP", "Docker", "Runpod", "Git", "FastAPI", "Flask", "MongoDB", "Firebase", "Hugging Face"]
        }
    },
    certifications: [
        { name: "Generative AI For Business Leaders", issuer: "Microsoft", date: "Jul 2024" },
        { name: "DeepLearning Specialization", issuer: "DeepLearning.AI", date: "Jul 2021" },
        { name: "TensorFlow Developer Specialization", issuer: "DeepLearning.AI", date: "Jun 2021" },
        { name: "Artificial Intelligence Specialization", issuer: "Samsung Innovation Campus", date: "Dec 2022" },
        { name: "Intro to AR/VR/MR/XR", issuer: "University of Michigan", date: "Oct 2021" },
        { name: "Fullstack Web Development", issuer: "Ewiglife", date: "Oct 2019" }
    ],
    projects: [
        {
            id: "P.001",
            title: "ImagineArt 2.0 & 2.0 Edit",
            category: "Lead Research · Generative AI",
            description: "Led research and an ML team across the flagship text-to-image and image-editing models: photorealism, prompt understanding, typography, multi-image composition and identity preservation.",
            link: "https://www.imagine.art/features/imagineart-2-0",
            featured: true
        },
        {
            id: "P.002",
            title: "ImagineArt Frame 1.0",
            category: "AI Avatar Video · Lip Sync",
            description: "ImagineArt's first in-house AI avatar model, released in November 2026. Turns a 30-second recording of a real person into talking videos with a consistent face, lip sync to the audio and expression that follows the voice.",
            link: "https://www.imagine.art/models/frame-1-0",
            featured: false
        },
        {
            id: "P.003",
            title: "ImagineArt 1.5 Pro",
            category: "Model Research · Native 4K",
            description: "Sole developer of the realism-focused successor to 1.5, with native 4K generation, stronger anatomy and prompt adherence, and a 40% faster inference pipeline.",
            link: "https://www.imagine.art/features/imagineart-1-5-pro",
            featured: false
        },
        {
            id: "P.004",
            title: "ImagineArt 1.5",
            category: "MoE Diffusion · Model Programme",
            description: "Led model development and built the training and evaluation stack across data curation, distributed training and automated evaluation.",
            link: "https://www.imagine.art/image?modelListId=15",
            featured: false
        },
        {
            id: "P.005",
            title: "Imagine Assist",
            category: "Agentic Creative AI",
            description: "Built a personalized control agent that routes image, video and audio tools through one conversational interface with style memory and preference learning.",
            link: "https://www.imagine.art/",
            featured: false
        },
        {
            id: "P.006",
            title: "ImagineArt 1.0",
            category: "Model Architecture · Deployment",
            description: "Delivered the first in-house realistic image model, including the MoE architecture, data pipelines, training infrastructure and scalable GPU inference.",
            link: "https://www.imagine.art/",
            featured: false
        },
        {
            id: "P.007",
            title: "Imagine Platform",
            category: "Applied AI · Infrastructure",
            description: "Shipped avatar and short-form video systems, then reduced inference latency through quantization, caching and GPU optimization.",
            link: "https://www.imagine.art/",
            featured: false
        }
    ]
};

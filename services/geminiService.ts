
import { GoogleGenAI, Type } from "@google/genai";
import { Article, Category, LearningPath } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const getFallbackArticles = (category: Category): Article[] => {
  const fallbacks: Record<Category, Partial<Article>[]> = {
    'Tech': [
      { title: 'The Quantum Leap in Silicon Architecture', author: 'Dr. Aris Varma', authorTitle: 'Lead Hardware Architect', readTime: '6 min' },
      { title: 'Beyond LLMs: The Rise of World Models', author: 'Sarah Chen', authorTitle: 'AI Research Scientist', readTime: '8 min' }
    ],
    'Philosophy': [
      { title: 'The Ethics of Virtual Existence', author: 'Prof. Marcus Aurel', authorTitle: 'Existential Philosopher', readTime: '12 min' },
      { title: 'Stoicism in the Digital Age', author: 'Elena Wright', authorTitle: 'Classical Ethicist', readTime: '7 min' }
    ],
    'Neuroscience': [
      { title: 'Mapping the Connectome: A New Frontier', author: 'Dr. James Lye', authorTitle: 'Neurobiologist', readTime: '10 min' },
      { title: 'The Chemistry of Intuition', author: 'Dr. Nina Rossi', authorTitle: 'Cognitive Scientist', readTime: '9 min' }
    ],
    'Psychology': [
      { title: 'The Architecture of Habit Formation', author: 'Leo Stern', authorTitle: 'Behavioral Psychologist', readTime: '5 min' },
      { title: 'Digital Loneliness and Human Connection', author: 'Mia Thorne', authorTitle: 'Social Psychologist', readTime: '8 min' }
    ],
    'AI': [
      { title: 'Synthetic Creativity: The New Muse', author: 'Artificer X', authorTitle: 'Creative technologist', readTime: '6 min' },
      { title: 'Aligning Agi: The Moral Challenge', author: 'David Ho', authorTitle: 'Alignment Researcher', readTime: '15 min' }
    ],
    'Science': [
      { title: 'Dark Matter: Searching for the Unseen', author: 'Dr. Ray Park', authorTitle: 'Astrophysicist', readTime: '11 min' },
      { title: 'CRISPR 2.0: Precision Gene Editing', author: 'Alice Wong', authorTitle: 'Geneticist', readTime: '7 min' }
    ]
  };

  const templates = fallbacks[category] || fallbacks['Tech'];
  
  return templates.map((item, index) => ({
    id: `fallback-${category}-${index}`,
    title: item.title!,
    excerpt: `A deep dive into the latest breakthroughs in ${category.toLowerCase()}, exploring how these advancements redefine our understanding of the world.`,
    content: `This article provides a comprehensive overview of recent developments in ${category}. Experts suggest that we are currently at a turning point where theoretical research meets practical application. \n\nIn the coming years, we can expect significant shifts in how these systems operate and integrate into our daily lives. The implications for society, ethics, and human progress are profound.`,
    author: item.author!,
    authorTitle: item.authorTitle!,
    category: category,
    publishDate: 'Recent',
    readTime: item.readTime!,
    imageUrl: `https://picsum.photos/seed/${category}-${index}-fallback/800/450`
  }));
};

export const fetchExpertArticles = async (category: Category): Promise<Article[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 4 high-quality article summaries for the category: ${category}. 
      Each article should sound like it was written by a top expert in the field.
      Include a realistic title, a compelling 2-sentence excerpt, a full (but short) content body of about 3 paragraphs, an expert name, their professional title, and a estimated read time.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              excerpt: { type: Type.STRING },
              content: { type: Type.STRING },
              author: { type: Type.STRING },
              authorTitle: { type: Type.STRING },
              readTime: { type: Type.STRING },
            },
            required: ["title", "excerpt", "content", "author", "authorTitle", "readTime"],
          }
        }
      }
    });

    const parsed: any[] = JSON.parse(response.text);
    return parsed.map((item, index) => ({
      id: `${category.toLowerCase()}-${index}-${Date.now()}`,
      title: item.title,
      excerpt: item.excerpt,
      content: item.content,
      author: item.author,
      authorTitle: item.authorTitle,
      category: category,
      publishDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: item.readTime,
      imageUrl: `https://picsum.photos/seed/${category}-${index}/800/450`
    }));
  } catch (error: any) {
    console.warn("API limit reached or error occurred. Using fallback articles.", error?.message);
    return getFallbackArticles(category);
  }
};

export const fetchLearningPath = async (category: Category): Promise<LearningPath> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a structured learning roadmap for the domain: ${category}. 
      The roadmap should guide a beginner to an advanced level. 
      Include a clear learning objective and 5 logical steps. Each step should have:
      1. A title. 2. A 1-sentence description. 3. A difficulty level. 4. A 'details' object with:
         - 'overview': 1 paragraph of strategic advice.
         - 'keyConcepts': array of 3 core concepts to master.
         - 'actionItems': array of 3 specific things to do.
         - 'resources': array of 2 types of resources to look for.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            objective: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  level: { type: Type.STRING },
                  details: {
                    type: Type.OBJECT,
                    properties: {
                      overview: { type: Type.STRING },
                      keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                      actionItems: { type: Type.ARRAY, items: { type: Type.STRING } },
                      resources: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["overview", "keyConcepts", "actionItems", "resources"]
                  }
                },
                required: ["title", "description", "level", "details"]
              }
            }
          },
          required: ["objective", "steps"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error: any) {
    console.warn("API limit reached or error occurred. Using fallback learning path.", error?.message);
    const fallbackDetails = {
      overview: "A foundational approach to mastering this stage of the journey.",
      keyConcepts: ["Core Axioms", "Historical Context", "First Principles"],
      actionItems: ["Read seminal papers", "Practice basic exercises", "Join a study group"],
      resources: ["Academic Journals", "Online Courses"]
    };
    return {
      category,
      objective: `Master the fundamental principles and advanced applications of ${category} through a structured inquiry-based approach.`,
      steps: [
        { title: 'Foundational Theory', description: 'Grasp the core axioms and history of the field.', level: 'Beginner', details: fallbackDetails },
        { title: 'Core Methodologies', description: 'Learn the primary tools and techniques used by professionals.', level: 'Beginner', details: fallbackDetails },
        { title: 'Critical Synthesis', description: 'Analyze competing theories and combine perspectives.', level: 'Intermediate', details: fallbackDetails },
        { title: 'Practical Application', description: 'Build a project or conduct research based on your knowledge.', level: 'Advanced', details: fallbackDetails },
        { title: 'Expert Intuition', description: 'Develop the ability to predict trends and innovate.', level: 'Expert', details: fallbackDetails }
      ]
    };
  }
};

export const fetchArticleExecutionDetails = async (articleTitle: string, category: Category): Promise<any> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a deep-dive execution plan for the topic: "${articleTitle}" in the field of ${category}. 
      The response should be highly detailed and actionable, going far beyond a simple summary.
      Include:
      1. A high-level strategic overview.
      2. 3-4 core principles or mental models relevant to this.
      3. A 5-step implementation roadmap with specific actions.
      4. 2-3 critical risks or common pitfalls to avoid.
      5. 3 "Expert-level" tips for mastery.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING },
            principles: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["title", "description"]
              }
            },
            risks: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            expertTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["overview", "principles", "steps", "risks", "expertTips"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error: any) {
    console.error("Error fetching execution details:", error);
    return {
      overview: "A detailed strategic framework for implementing these concepts in a real-world environment.",
      principles: ["First-principles thinking", "Iterative feedback loops", "Systems optimization"],
      steps: [
        { title: "Initial Assessment", description: "Evaluate current state and identify key leverage points." },
        { title: "Framework Design", description: "Construct a modular system that allows for rapid testing." },
        { title: "Pilot Implementation", description: "Deploy in a controlled environment to gather baseline data." },
        { title: "Scaling & Optimization", description: "Expand the scope while refining efficiency based on feedback." },
        { title: "Continuous Evolution", description: "Set up monitoring systems to ensure long-term sustainability." }
      ],
      risks: ["Premature scaling", "Confirmation bias in data analysis"],
      expertTips: ["Focus on the bottleneck", "Maintain a high signal-to-noise ratio", "Document every failure"]
    };
  }
};

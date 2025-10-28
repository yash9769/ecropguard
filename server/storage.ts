import {
  type DiseaseDetection,
  type InsertDiseaseDetection,
  type ExpertQuery,
  type InsertExpertQuery,
  type ChatMessage,
  type InsertChatMessage,
  type DiseaseInfo,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  saveDiseaseDetection(detection: InsertDiseaseDetection): Promise<DiseaseDetection>;
  getDiseaseDetection(id: string): Promise<DiseaseDetection | undefined>;
  updateDetectionFeedback(id: string, feedback: string): Promise<void>;
  
  createExpertQuery(query: InsertExpertQuery): Promise<ExpertQuery>;
  getAllExpertQueries(): Promise<ExpertQuery[]>;
  
  saveChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatHistory(sessionId: string): Promise<ChatMessage[]>;
  
  getDiseaseInfo(diseaseName: string): Promise<DiseaseInfo | undefined>;
  getAllDiseases(): Promise<DiseaseInfo[]>;
}

export class MemStorage implements IStorage {
  private diseaseDetections: Map<string, DiseaseDetection>;
  private expertQueries: Map<string, ExpertQuery>;
  private chatMessages: Map<string, ChatMessage>;
  private diseaseDatabase: Map<string, DiseaseInfo>;

  constructor() {
    this.diseaseDetections = new Map();
    this.expertQueries = new Map();
    this.chatMessages = new Map();
    this.diseaseDatabase = new Map();
    this.initializeDiseaseDatabase();
  }

  private initializeDiseaseDatabase() {
    const diseases: DiseaseInfo[] = [
      {
        name: "Fusarium Wilt",
        crop: "blackgram",
        symptoms: [
          "Yellowing of lower leaves progressing upwards",
          "Wilting of entire plant despite adequate moisture",
          "Brown discoloration of vascular tissues in stem",
          "Stunted growth and reduced pod formation",
          "Plant death in severe cases",
        ],
        prevention: [
          "Use disease-free certified seeds from reliable sources",
          "Practice crop rotation with non-host crops for 2-3 years",
          "Ensure proper field drainage to avoid waterlogging",
          "Apply organic matter regularly to improve soil health",
          "Use resistant varieties when available in your area",
          "Deep summer plowing to expose soil pathogens to sunlight",
        ],
        treatment: {
          chemical: [
            "Apply Carbendazim 50% WP @ 1g/liter as soil drench around root zone",
            "Use Mancozeb 75% WP @ 2.5g/liter as foliar spray every 10 days",
            "Spray Copper oxychloride 50% WP @ 3g/liter for 3-4 applications",
            "Seed treatment with Thiram @ 2-3g/kg seeds before sowing",
          ],
          organic: [
            "Apply Neem cake @ 200kg/acre to soil before sowing",
            "Use Trichoderma viride @ 4g/kg seeds for seed treatment",
            "Spray Neem oil 0.3% @ 5ml/liter as foliar application weekly",
            "Apply vermicompost enriched with beneficial microbes",
            "Use Pseudomonas fluorescens as biocontrol agent",
          ],
          cultural: [
            "Remove and destroy infected plants immediately to prevent spread",
            "Deep plow the field in summer months to expose pathogens",
            "Avoid waterlogging and maintain proper drainage systems",
            "Adopt balanced fertilization - avoid excessive nitrogen use",
            "Maintain field sanitation by removing crop residues",
          ],
        },
        images: {
          healthy: "https://placehold.co/400x300/22c55e/white?text=Healthy+Blackgram+Leaf",
          infected: "https://placehold.co/400x300/dc2626/white?text=Fusarium+Wilt",
        },
      },
      {
        name: "Yellow Mosaic Virus",
        crop: "blackgram",
        symptoms: [
          "Yellow patches or mottling on leaves",
          "Reduced leaf size and distortion",
          "Stunted plant growth",
          "Reduced flowering and pod setting",
          "Severe yield loss in infected plants",
        ],
        prevention: [
          "Use virus-free seeds from certified sources",
          "Control whitefly population (vector of the virus)",
          "Remove and destroy infected plants immediately",
          "Grow resistant varieties if available",
          "Use yellow sticky traps to monitor whitefly population",
          "Maintain weed-free fields to reduce virus reservoirs",
        ],
        treatment: {
          chemical: [
            "Spray Imidacloprid 17.8% SL @ 0.3ml/liter to control whiteflies",
            "Use Thiamethoxam 25% WG @ 0.2g/liter as foliar spray",
            "Apply Acetamiprid 20% SP @ 0.2g/liter every 10-15 days",
            "Seed treatment with Imidacloprid @ 5ml/kg seeds",
          ],
          organic: [
            "Spray Neem oil 0.3% @ 5ml/liter to repel whiteflies",
            "Use yellow sticky traps extensively in the field",
            "Apply neem seed kernel extract @ 5% concentration",
            "Release natural predators like Chrysoperla for biocontrol",
            "Mulching with reflective materials to repel whiteflies",
          ],
          cultural: [
            "Rogue out infected plants as soon as symptoms appear",
            "Maintain barrier crops like maize around blackgram fields",
            "Avoid late sowing to escape peak whitefly population",
            "Ensure proper spacing between plants for air circulation",
            "Keep field and surroundings weed-free",
          ],
        },
        images: {
          healthy: "https://placehold.co/400x300/22c55e/white?text=Healthy+Leaf",
          infected: "https://placehold.co/400x300/eab308/white?text=Yellow+Mosaic",
        },
      },
      {
        name: "Powdery Mildew",
        crop: "blackgram",
        symptoms: [
          "White powdery coating on leaves and stems",
          "Yellowing and drying of affected leaves",
          "Premature leaf drop in severe cases",
          "Reduced photosynthesis affecting yield",
          "Poor pod filling and quality",
        ],
        prevention: [
          "Maintain proper plant spacing for air circulation",
          "Avoid excessive nitrogen fertilization",
          "Use resistant varieties when available",
          "Remove crop debris after harvest",
          "Ensure adequate sunlight penetration",
        ],
        treatment: {
          chemical: [
            "Spray Sulfur 80% WP @ 2.5-3g/liter water",
            "Apply Carbendazim 50% WP @ 1g/liter as foliar spray",
            "Use Hexaconazole 5% SC @ 2ml/liter every 15 days",
            "Spray Propiconazole 25% EC @ 1ml/liter if needed",
          ],
          organic: [
            "Spray diluted cow milk (1:10 ratio) weekly",
            "Apply potassium bicarbonate solution @ 5g/liter",
            "Use garlic extract spray as preventive measure",
            "Neem oil spray @ 5ml/liter for mild infections",
          ],
          cultural: [
            "Remove heavily infected leaves carefully",
            "Improve air circulation by proper spacing",
            "Avoid overhead irrigation during humid periods",
            "Apply balanced fertilizers avoiding excess nitrogen",
          ],
        },
        images: {
          healthy: "https://placehold.co/400x300/22c55e/white?text=Healthy+Leaf",
          infected: "https://placehold.co/400x300/f5f5f5/333?text=Powdery+Mildew",
        },
      },
      {
        name: "Ascochyta Blight",
        crop: "chickpea",
        symptoms: [
          "Circular or irregular brown spots on leaves",
          "Dark spots with concentric rings on pods",
          "Stem cankers causing plant lodging",
          "Seed infection reducing germination",
          "Severe yield loss in favorable conditions",
        ],
        prevention: [
          "Use disease-free certified seeds",
          "Treat seeds with fungicide before sowing",
          "Practice crop rotation with cereals",
          "Avoid growing chickpea in same field continuously",
          "Remove and destroy infected plant debris",
          "Grow resistant varieties",
        ],
        treatment: {
          chemical: [
            "Seed treatment with Thiram @ 3g/kg seeds",
            "Spray Mancozeb 75% WP @ 2.5g/liter at disease appearance",
            "Apply Chlorothalonil 75% WP @ 2g/liter every 10-15 days",
            "Use Carbendazim + Mancozeb combination @ 2g/liter",
          ],
          organic: [
            "Trichoderma viride seed treatment @ 4g/kg",
            "Spray Pseudomonas fluorescens @ 10g/liter",
            "Apply neem oil @ 5ml/liter as preventive measure",
            "Use cow urine fermented extract @ 10% solution",
          ],
          cultural: [
            "Ensure proper field drainage",
            "Avoid overhead irrigation to reduce leaf wetness",
            "Remove infected plants and burn them",
            "Practice wide row spacing for better aeration",
            "Deep plow after harvest to bury infected residue",
          ],
        },
        images: {
          healthy: "https://placehold.co/400x300/22c55e/white?text=Healthy+Chickpea",
          infected: "https://placehold.co/400x300/92400e/white?text=Ascochyta+Blight",
        },
      },
      {
        name: "Fusarium Wilt",
        crop: "chickpea",
        symptoms: [
          "Drooping of leaves and petioles",
          "Yellowing starting from lower leaves",
          "Vascular browning visible when stem is split",
          "Complete wilting and drying of plants",
          "Premature plant death",
        ],
        prevention: [
          "Use wilt-resistant varieties developed for your region",
          "Rotate with non-host crops for 3-4 years",
          "Use disease-free seeds from certified sources",
          "Improve soil drainage in heavy soils",
          "Avoid water stress during critical growth stages",
        ],
        treatment: {
          chemical: [
            "Seed treatment with Carbendazim @ 2g/kg seeds",
            "Soil application of Carbendazim @ 1kg/acre with irrigation",
            "Bavistin drench @ 0.1% around plant base",
            "Combine with Trichoderma for better results",
          ],
          organic: [
            "Apply Trichoderma viride @ 4kg/acre mixed with FYM",
            "Use Pseudomonas fluorescens seed treatment @ 10g/kg",
            "Apply neem cake @ 250kg/acre before sowing",
            "Soil solarization in summer months",
          ],
          cultural: [
            "Avoid early sowing in wilt-prone areas",
            "Remove infected plants with roots and burn",
            "Ensure proper drainage to prevent waterlogging",
            "Avoid excessive irrigation",
            "Use raised bed planting in problematic soils",
          ],
        },
        images: {
          healthy: "https://placehold.co/400x300/22c55e/white?text=Healthy+Chickpea",
          infected: "https://placehold.co/400x300/dc2626/white?text=Fusarium+Wilt",
        },
      },
      {
        name: "Collar Rot",
        crop: "chickpea",
        symptoms: [
          "Water-soaked lesions at soil line on stem",
          "Browning and rotting of collar region",
          "Yellowing and wilting of leaves",
          "Seedling death in severe infections",
          "Reduced stand and poor crop establishment",
        ],
        prevention: [
          "Use well-drained soils for cultivation",
          "Avoid deep sowing of seeds",
          "Treat seeds with fungicides before planting",
          "Ensure proper field preparation and leveling",
          "Avoid water stagnation near plant base",
        ],
        treatment: {
          chemical: [
            "Seed treatment with Thiram @ 3g/kg seeds",
            "Soil drenching with Metalaxyl @ 2g/liter",
            "Apply Copper oxychloride @ 3g/liter as soil drench",
            "Use Captan for seed treatment @ 2g/kg",
          ],
          organic: [
            "Trichoderma harzianum seed treatment @ 4g/kg",
            "Apply Pseudomonas as soil application",
            "Use biocontrol agents in seed treatment",
            "Neem cake application @ 200kg/acre",
          ],
          cultural: [
            "Ensure proper drainage in the field",
            "Avoid irrigation immediately after sowing",
            "Remove infected seedlings immediately",
            "Practice seed treatment as preventive measure",
            "Use raised bed planting in heavy soils",
          ],
        },
        images: {
          healthy: "https://placehold.co/400x300/22c55e/white?text=Healthy+Seedling",
          infected: "https://placehold.co/400x300/78350f/white?text=Collar+Rot",
        },
      },
    ];

    diseases.forEach((disease) => {
      this.diseaseDatabase.set(disease.name.toLowerCase(), disease);
    });
  }

  async saveDiseaseDetection(detection: InsertDiseaseDetection): Promise<DiseaseDetection> {
    const id = randomUUID();
    const newDetection: DiseaseDetection = {
      ...detection,
      id,
      createdAt: new Date(),
      feedback: null,
    };
    this.diseaseDetections.set(id, newDetection);
    return newDetection;
  }

  async getDiseaseDetection(id: string): Promise<DiseaseDetection | undefined> {
    return this.diseaseDetections.get(id);
  }

  async updateDetectionFeedback(id: string, feedback: string): Promise<void> {
    const detection = this.diseaseDetections.get(id);
    if (detection) {
      detection.feedback = feedback;
      this.diseaseDetections.set(id, detection);
    }
  }

  async createExpertQuery(query: InsertExpertQuery): Promise<ExpertQuery> {
    const id = randomUUID();
    const newQuery: ExpertQuery = {
      ...query,
      id,
      status: "pending",
      createdAt: new Date(),
    };
    this.expertQueries.set(id, newQuery);
    return newQuery;
  }

  async getAllExpertQueries(): Promise<ExpertQuery[]> {
    return Array.from(this.expertQueries.values());
  }

  async saveChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const newMessage: ChatMessage = {
      ...message,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }

  async getChatHistory(sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter((msg) => msg.sessionId === sessionId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async getDiseaseInfo(diseaseName: string): Promise<DiseaseInfo | undefined> {
    return this.diseaseDatabase.get(diseaseName.toLowerCase());
  }

  async getAllDiseases(): Promise<DiseaseInfo[]> {
    return Array.from(this.diseaseDatabase.values());
  }
}

export const storage = new MemStorage();

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  releaseDate: string;
  version: string;
  capabilities: {
    textGeneration: boolean;
    codeGeneration: boolean;
    imageGeneration: boolean;
    videoGeneration: boolean;
    voiceRecognition: boolean;
  };
  pricing: {
    inputPrice: number; // $/M tokens
    outputPrice: number; // $/M tokens
    freeTier: boolean;
  };
  limits: {
    contextLength: number; // tokens
    tpm: number; // tokens per minute
    rpm: number; // requests per minute
  };
  features: {
    functionCalling: boolean;
    visionAnalysis: boolean;
    jsonOutput: boolean;
  };
}

export const models: AIModel[] = [
  {
    id: "gpt-4-turbo",
    name: "GPT-4 Turbo",
    provider: "OpenAI",
    releaseDate: "2023-11-06",
    version: "2024-04-09",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: false,
    },
    pricing: {
      inputPrice: 10,
      outputPrice: 30,
      freeTier: false,
    },
    limits: {
      contextLength: 128000,
      tpm: 150000,
      rpm: 500,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    releaseDate: "2024-05-13",
    version: "2024-05-13",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: true,
    },
    pricing: {
      inputPrice: 5,
      outputPrice: 15,
      freeTier: true,
    },
    limits: {
      contextLength: 128000,
      tpm: 200000,
      rpm: 500,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    releaseDate: "2024-07-18",
    version: "2024-07-18",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: false,
    },
    pricing: {
      inputPrice: 0.15,
      outputPrice: 0.6,
      freeTier: true,
    },
    limits: {
      contextLength: 128000,
      tpm: 200000,
      rpm: 500,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    releaseDate: "2024-06-21",
    version: "2024-06-21",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: false,
    },
    pricing: {
      inputPrice: 3,
      outputPrice: 15,
      freeTier: false,
    },
    limits: {
      contextLength: 200000,
      tpm: 100000,
      rpm: 50,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "claude-3-opus",
    name: "Claude 3 Opus",
    provider: "Anthropic",
    releaseDate: "2024-02-21",
    version: "2024-02-21",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: false,
    },
    pricing: {
      inputPrice: 15,
      outputPrice: 75,
      freeTier: false,
    },
    limits: {
      contextLength: 200000,
      tpm: 100000,
      rpm: 50,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "claude-3-haiku",
    name: "Claude 3 Haiku",
    provider: "Anthropic",
    releaseDate: "2024-02-21",
    version: "2024-02-21",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: false,
    },
    pricing: {
      inputPrice: 0.25,
      outputPrice: 1.25,
      freeTier: false,
    },
    limits: {
      contextLength: 200000,
      tpm: 100000,
      rpm: 50,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "gemini-1.5-pro",
    name: "Gemini 1.5 Pro",
    provider: "Google",
    releaseDate: "2024-05-14",
    version: "2024-08-01",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: true,
      videoGeneration: false,
      voiceRecognition: true,
    },
    pricing: {
      inputPrice: 1.25,
      outputPrice: 5,
      freeTier: true,
    },
    limits: {
      contextLength: 2000000,
      tpm: 150000,
      rpm: 60,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "gemini-1.5-flash",
    name: "Gemini 1.5 Flash",
    provider: "Google",
    releaseDate: "2024-05-14",
    version: "2024-08-01",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: true,
      videoGeneration: false,
      voiceRecognition: true,
    },
    pricing: {
      inputPrice: 0.075,
      outputPrice: 0.3,
      freeTier: true,
    },
    limits: {
      contextLength: 1000000,
      tpm: 150000,
      rpm: 60,
    },
    features: {
      functionCalling: true,
      visionAnalysis: true,
      jsonOutput: true,
    },
  },
  {
    id: "llama-3.1-405b",
    name: "Llama 3.1 405B",
    provider: "Meta",
    releaseDate: "2024-07-23",
    version: "2024-07-23",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: false,
    },
    pricing: {
      inputPrice: 0,
      outputPrice: 0,
      freeTier: true,
    },
    limits: {
      contextLength: 128000,
      tpm: 30000,
      rpm: 30,
    },
    features: {
      functionCalling: false,
      visionAnalysis: false,
      jsonOutput: true,
    },
  },
  {
    id: "deepseek-chat",
    name: "DeepSeek Chat",
    provider: "DeepSeek",
    releaseDate: "2024-01-17",
    version: "2024-06-13",
    capabilities: {
      textGeneration: true,
      codeGeneration: true,
      imageGeneration: false,
      videoGeneration: false,
      voiceRecognition: false,
    },
    pricing: {
      inputPrice: 0.27,
      outputPrice: 1.1,
      freeTier: true,
    },
    limits: {
      contextLength: 64000,
      tpm: 60000,
      rpm: 60,
    },
    features: {
      functionCalling: true,
      visionAnalysis: false,
      jsonOutput: true,
    },
  },
];

export const providers = ["OpenAI", "Anthropic", "Google", "Meta", "DeepSeek"];

export const capabilities = [
  { key: "textGeneration", label: "文本生成" },
  { key: "codeGeneration", label: "代码编写" },
  { key: "imageGeneration", label: "图像生成" },
  { key: "videoGeneration", label: "视频生成" },
  { key: "voiceRecognition", label: "语音识别" },
];
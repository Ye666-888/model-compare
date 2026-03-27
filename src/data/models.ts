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
  // 场景标签
  scenarios: string[];
  // 性价比评分 (1-5)
  valueScore: number;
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
    scenarios: ["复杂推理", "长文本处理", "企业应用"],
    valueScore: 3,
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
    scenarios: ["全能助手", "语音交互", "多模态任务"],
    valueScore: 4,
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
    scenarios: ["低成本开发", "简单对话", "批量处理"],
    valueScore: 5,
  },
  {
    id: "claude-3.5-sonnet",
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
    scenarios: ["代码编写", "创意写作", "长文档处理"],
    valueScore: 4,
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
    scenarios: ["复杂推理", "科研分析", "高级创作"],
    valueScore: 2,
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
    scenarios: ["快速响应", "简单任务", "低成本应用"],
    valueScore: 4,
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
    scenarios: ["超长上下文", "多模态", "免费使用"],
    valueScore: 5,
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
    scenarios: ["高速处理", "免费API", "大批量任务"],
    valueScore: 5,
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
    scenarios: ["完全免费", "自托管", "开源项目"],
    valueScore: 5,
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
    scenarios: ["中文优化", "性价比高", "代码能力强"],
    valueScore: 5,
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

// 场景配置
export const scenarioOptions = [
  { key: "code", label: "写代码", keywords: ["代码", "编程", "debug", "开发"] },
  { key: "writing", label: "写作文", keywords: ["写作", "文章", "创作", "文案"] },
  { key: "analysis", label: "数据分析", keywords: ["分析", "数据", "报告", "研究"] },
  { key: "conversation", label: "日常对话", keywords: ["聊天", "对话", "问答"] },
  { key: "translation", label: "翻译", keywords: ["翻译", "外语", "语言"] },
  { key: "longContext", label: "长文本", keywords: ["长文本", "文档", "书籍", "上下文"] },
  { key: "free", label: "免费使用", keywords: ["免费", "省钱", "成本"] },
  { key: "vision", label: "看图分析", keywords: ["图片", "图表", "截图", "视觉"] },
  { key: "api", label: "调用API", keywords: ["API", "函数调用", "集成"] },
];

// 推荐逻辑
export function recommendModels(
  selectedCapabilities: string[],
  budget: "free" | "low" | "medium" | "high" = "medium",
  scenario?: string
): AIModel[] {
  let filtered = [...models];

  // 按能力筛选
  if (selectedCapabilities.length > 0) {
    filtered = filtered.filter((model) =>
      selectedCapabilities.some(
        (cap) => model.capabilities[cap as keyof typeof model.capabilities]
      )
    );
  }

  // 按预算筛选
  if (budget === "free") {
    filtered = filtered.filter((m) => m.pricing.freeTier);
  } else if (budget === "low") {
    filtered = filtered.filter((m) => m.pricing.inputPrice < 1);
  } else if (budget === "medium") {
    filtered = filtered.filter((m) => m.pricing.inputPrice < 10);
  }

  // 按场景加权排序
  if (scenario) {
    const scenarioConfig = scenarioOptions.find((s) => s.key === scenario);
    if (scenarioConfig) {
      const keywords = scenarioConfig.keywords;
      filtered.sort((a, b) => {
        const aMatch = a.scenarios.some((s) =>
          keywords.some((k) => s.includes(k))
        );
        const bMatch = b.scenarios.some((s) =>
          keywords.some((k) => s.includes(k))
        );
        if (aMatch && !bMatch) return -1;
        if (!aMatch && bMatch) return 1;
        return b.valueScore - a.valueScore;
      });
    }
  } else {
    // 默认按性价比排序
    filtered.sort((a, b) => b.valueScore - a.valueScore);
  }

  return filtered.slice(0, 3);
}
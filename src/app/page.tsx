"use client";

import { useState } from "react";
import { AIModel, models, providers, capabilities, scenarioOptions, recommendModels } from "@/data/models";

export default function Home() {
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [selectedCapabilities, setSelectedCapabilities] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCompare, setShowCompare] = useState(false);
  
  // 新增：场景推荐
  const [selectedScenario, setSelectedScenario] = useState<string>("");
  const [budget, setBudget] = useState<"free" | "low" | "medium" | "high">("medium");
  const [showRecommendation, setShowRecommendation] = useState(false);

  const filteredModels = models.filter((model) => {
    if (selectedProviders.length > 0 && !selectedProviders.includes(model.provider)) return false;
    if (selectedCapabilities.length > 0) {
      const hasCapability = selectedCapabilities.some(
        (cap) => model.capabilities[cap as keyof typeof model.capabilities]
      );
      if (!hasCapability) return false;
    }
    if (searchQuery && !model.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // 获取推荐模型
  const recommendedModels = selectedScenario || selectedCapabilities.length > 0
    ? recommendModels(selectedCapabilities, budget, selectedScenario)
    : [];

  const toggleModel = (id: string) => {
    if (selectedModels.includes(id)) {
      setSelectedModels(selectedModels.filter((m) => m !== id));
    } else if (selectedModels.length < 4) {
      setSelectedModels([...selectedModels, id]);
    }
  };

  const toggleProvider = (provider: string) => {
    setSelectedProviders(
      selectedProviders.includes(provider)
        ? selectedProviders.filter((p) => p !== provider)
        : [...selectedProviders, provider]
    );
  };

  const toggleCapability = (cap: string) => {
    setSelectedCapabilities(
      selectedCapabilities.includes(cap)
        ? selectedCapabilities.filter((c) => c !== cap)
        : [...selectedCapabilities, cap]
    );
  };

  const selectedModelData = models.filter((m) => selectedModels.includes(m.id));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">🤖 AI Model Compare</h1>
          <p className="mt-2 text-gray-600">快速对比主流 AI 大模型，选择最适合你的</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* 智能推荐区域 */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">✨ 智能推荐</h2>
            <button
              onClick={() => setShowRecommendation(!showRecommendation)}
              className="text-blue-500 hover:text-blue-700 text-sm"
            >
              {showRecommendation ? "收起" : "展开"}
            </button>
          </div>
          
          {showRecommendation && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4 items-center">
                {/* 场景选择 */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1">使用场景</label>
                  <select
                    value={selectedScenario}
                    onChange={(e) => setSelectedScenario(e.target.value)}
                    className="px-3 py-2 border rounded-lg w-40"
                  >
                    <option value="">请选择场景</option>
                    {scenarioOptions.map((opt) => (
                      <option key={opt.key} value={opt.key}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                
                {/* 预算选择 */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1">预算</label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value as any)}
                    className="px-3 py-2 border rounded-lg w-32"
                  >
                    <option value="free">免费</option>
                    <option value="low">低成本</option>
                    <option value="medium">中等</option>
                    <option value="high">不差钱</option>
                  </select>
                </div>
                
                {/* 能力筛选 */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1">需要能力</label>
                  <div className="flex gap-1 flex-wrap">
                    {capabilities.map((cap) => (
                      <button
                        key={cap.key}
                        onClick={() => toggleCapability(cap.key)}
                        className={`px-2 py-1 rounded text-xs ${
                          selectedCapabilities.includes(cap.key)
                            ? "bg-purple-500 text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {cap.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 推荐结果 */}
              {recommendedModels.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">为你推荐：</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recommendedModels.map((model) => (
                      <div
                        key={model.id}
                        className="bg-white rounded-lg p-4 shadow hover:shadow-md transition cursor-pointer"
                        onClick={() => {
                          if (!selectedModels.includes(model.id) && selectedModels.length < 4) {
                            setSelectedModels([...selectedModels, model.id]);
                          }
                        }}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-gray-900">{model.name}</h4>
                            <span className="text-sm text-gray-500">{model.provider}</span>
                          </div>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                            性价比 {model.valueScore}/5
                          </span>
                        </div>
                        <div className="mt-2 text-sm text-gray-600">
                          <p>💰 ${model.pricing.inputPrice}/M</p>
                          <p>📚 {model.limits.contextLength >= 1000000 
                            ? `${model.limits.contextLength / 1000000}M` 
                            : `${model.limits.contextLength / 1000}K`} tokens</p>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {model.scenarios.slice(0, 2).map((s) => (
                            <span key={s} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">💡 点击卡片可添加到对比栏</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Search */}
            <input
              type="text"
              placeholder="搜索模型名称..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 border rounded-lg w-64 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            {/* Provider Filter */}
            <div className="flex gap-2">
              {providers.map((provider) => (
                <button
                  key={provider}
                  onClick={() => toggleProvider(provider)}
                  className={`px-3 py-1 rounded-full text-sm ${
                    selectedProviders.includes(provider)
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {provider}
                </button>
              ))}
            </div>

            {/* Compare Button */}
            {selectedModels.length >= 2 && (
              <button
                onClick={() => setShowCompare(!showCompare)}
                className="ml-auto px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                {showCompare ? "返回列表" : `对比 (${selectedModels.length})`}
              </button>
            )}
          </div>

          {/* Capabilities Filter */}
          <div className="mt-4 flex flex-wrap gap-2 items-center">
            <span className="text-sm text-gray-600">能力筛选:</span>
            {capabilities.map((cap) => (
              <button
                key={cap.key}
                onClick={() => toggleCapability(cap.key)}
                className={`px-3 py-1 rounded-full text-sm ${
                  selectedCapabilities.includes(cap.key)
                    ? "bg-purple-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cap.label}
              </button>
            ))}
            {(selectedProviders.length > 0 || selectedCapabilities.length > 0 || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedProviders([]);
                  setSelectedCapabilities([]);
                  setSearchQuery("");
                  setSelectedScenario("");
                }}
                className="text-sm text-red-500 hover:text-red-700"
              >
                清除筛选
              </button>
            )}
          </div>
        </div>

        {/* Compare View */}
        {showCompare ? (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-4 border-b">
              <h2 className="text-xl font-semibold">模型对比</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">属性</th>
                    {selectedModelData.map((model) => (
                      <th key={model.id} className="px-4 py-3 text-left text-sm font-medium text-gray-900">
                        {model.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">提供商</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        {model.provider}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">上下文长度</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        {model.limits.contextLength.toLocaleString()} tokens
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">输入价格</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        ${model.pricing.inputPrice}/M
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">输出价格</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        ${model.pricing.outputPrice}/M
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">免费额度</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        {model.pricing.freeTier ? "✅ 有" : "❌ 无"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">函数调用</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        {model.features.functionCalling ? "✅" : "❌"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">视觉分析</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        {model.features.visionAnalysis ? "✅" : "❌"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">性价比</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        {"⭐".repeat(model.valueScore)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm font-medium text-gray-500">适用场景</td>
                    {selectedModelData.map((model) => (
                      <td key={model.id} className="px-4 py-3 text-sm text-gray-900">
                        {model.scenarios.join(", ")}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Model Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map((model) => (
              <ModelCard
                key={model.id}
                model={model}
                selected={selectedModels.includes(model.id)}
                onToggle={() => toggleModel(model.id)}
              />
            ))}
          </div>
        )}

        {filteredModels.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            没有找到匹配的模型，请调整筛选条件
          </div>
        )}
      </main>
    </div>
  );
}

function ModelCard({
  model,
  selected,
  onToggle,
}: {
  model: AIModel;
  selected: boolean;
  onToggle: () => void;
}) {
  const capabilityLabels: Record<string, string> = {
    textGeneration: "📝 文本",
    codeGeneration: "💻 代码",
    imageGeneration: "🖼️ 图像",
    videoGeneration: "🎬 视频",
    voiceRecognition: "🎤 语音",
  };

  return (
    <div
      className={`bg-white rounded-lg shadow p-6 transition-all ${
        selected ? "ring-2 ring-blue-500" : "hover:shadow-lg"
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{model.name}</h3>
          <span className="text-sm text-gray-500">{model.provider}</span>
        </div>
        <div className="text-right">
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded block">
            ⭐ {model.valueScore}/5
          </span>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">上下文</span>
          <span className="font-medium">
            {model.limits.contextLength >= 1000000
              ? `${(model.limits.contextLength / 1000000).toFixed(0)}M`
              : `${model.limits.contextLength / 1000}K`}
            tokens
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">输入价格</span>
          <span className="font-medium text-green-600">
            ${model.pricing.inputPrice}/M
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">输出价格</span>
          <span className="font-medium text-green-600">
            ${model.pricing.outputPrice}/M
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1">
        {Object.entries(model.capabilities)
          .filter(([, v]) => v)
          .map(([k]) => (
            <span
              key={k}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
            >
              {capabilityLabels[k] || k}
            </span>
          ))}
      </div>
      
      <button
        onClick={onToggle}
        className={`mt-4 w-full py-2 rounded text-sm ${
          selected
            ? "bg-blue-500 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        {selected ? "已选择" : "对比"}
      </button>
    </div>
  );
}
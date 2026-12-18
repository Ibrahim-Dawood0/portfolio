"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  Database,
  Code2,
  CheckCircle2,
  ChevronDown,
  Copy,
  Check,
  Zap,
  Activity,
  Layers,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { EditorialHeadingReveal } from "@/components/motion/SectionChoreography";

interface CodeSnippetPanelProps {
  filename: string;
  code: string;
  showMobileCode: boolean;
  copyLabel: string;
  copiedLabel: string;
  isPerformance?: boolean;
}

/** Shared code viewer panel with one-tap clipboard copy for both tabs. */
function CodeSnippetPanel({
  filename,
  code,
  showMobileCode,
  copyLabel,
  copiedLabel,
  isPerformance = false,
}: CodeSnippetPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`lg:col-span-8 bg-[#090D10] border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden shadow-inner flex-col ${
        showMobileCode ? "flex" : "hidden lg:flex"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-2.5 sm:py-3 bg-[#10171D] border-b border-white/10 font-mono text-xs text-gray-400">
        <div dir="ltr" className="flex items-center gap-2">
          {isPerformance ? (
            <Zap className="w-4 h-4 text-[#DDA15E]" />
          ) : (
            <Code2 className="w-4 h-4 text-[#DDA15E]" />
          )}
          <span className="text-white font-bold">{filename}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#DDA15E] hover:text-[#090D10] transition-colors text-gray-300 font-mono text-[10px] font-bold cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <pre className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs text-amber-100/90 leading-relaxed overflow-x-auto whitespace-pre dir-ltr" dir="ltr">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/**
 * Unified Engineering Proof section combining interactive Clean Architecture layers
 * and 60 FPS Performance Profiling benchmarks in a single tabbed experience.
 */
export const EngineeringEdgeSection = () => {
  const { t } = useTranslation();
  const [activeMode, setActiveMode] = useState<"architecture" | "performance">("architecture");
  const [activeLayer, setActiveLayer] = useState<"presentation" | "domain" | "data">("domain");
  const [activeBenchmark, setActiveBenchmark] = useState(0);
  const [viewState, setViewState] = useState<"after" | "before">("after");
  const [showMobileCode, setShowMobileCode] = useState(false);

  const layers = [
    {
      id: "presentation",
      name: t("architectureVisualizer.layer1Name"),
      subtitle: t("architectureVisualizer.layer1Subtitle"),
      icon: Cpu,
      summary: t("architectureVisualizer.layer1Summary"),
      code: `// Presentation: Reactive BLoC State Builder
BlocBuilder<AuthBloc, AuthState>(
  builder: (context, state) => state.when(
    initial: () => const LoginScreen(),
    loading: () => const AppLoadingSpinner(),
    authenticated: (user) => HomeScreen(user: user),
    failure: (err) => ErrorBanner(message: err.message),
  ),
);`,
      highlights: [
        t("architectureVisualizer.layer1h1"),
        t("architectureVisualizer.layer1h2"),
        t("architectureVisualizer.layer1h3"),
      ],
    },
    {
      id: "domain",
      name: t("architectureVisualizer.layer2Name"),
      subtitle: t("architectureVisualizer.layer2Subtitle"),
      icon: ShieldCheck,
      summary: t("architectureVisualizer.layer2Summary"),
      code: `// Domain: Pure Business Use Case
class GetUserProfileUseCase implements UseCase<UserEntity, String> {
  final IUserRepository repository;
  const GetUserProfileUseCase(this.repository);

  @override
  Future<Either<Failure, UserEntity>> call(String userId) async {
    return await repository.getUserById(userId);
  }
}`,
      highlights: [
        t("architectureVisualizer.layer2h1"),
        t("architectureVisualizer.layer2h2"),
        t("architectureVisualizer.layer2h3"),
      ],
    },
    {
      id: "data",
      name: t("architectureVisualizer.layer3Name"),
      subtitle: t("architectureVisualizer.layer3Subtitle"),
      icon: Database,
      summary: t("architectureVisualizer.layer3Summary"),
      code: `// Data: Repository Implementation with Offline Cache Strategy
class UserRepositoryImpl implements IUserRepository {
  final DioClient dioClient;
  final HiveBox<UserDTO> localCache;

  @override
  Future<Either<Failure, UserEntity>> getUserById(String id) async {
    if (await networkInfo.isConnected) {
      final dto = await dioClient.fetchUser(id);
      await localCache.put(id, dto);
      return Right(dto.toDomainEntity());
    }
    final cached = localCache.get(id);
    return Right(cached!.toDomainEntity());
  }
}`,
      highlights: [
        t("architectureVisualizer.layer3h1"),
        t("architectureVisualizer.layer3h2"),
        t("architectureVisualizer.layer3h3"),
      ],
    },
  ];

  const benchmarks = [
    {
      id: "isolates",
      title: t("performanceMatrix.b1Title"),
      subtitle: t("performanceMatrix.b1Subtitle"),
      metric: t("performanceMatrix.b1Metric"),
      comparison: t("performanceMatrix.b1Comparison"),
      icon: Cpu,
      badge: t("performanceMatrix.b1Badge"),
      problem: t("performanceMatrix.b1Problem"),
      solution: t("performanceMatrix.b1Solution"),
      code: `// Offloading Heavy JSON Processing to Background Isolate
Future<List<ProductEntity>> parseProductsAsync(String rawJson) async {
  return await Isolate.run(() {
    final List<dynamic> decoded = jsonDecode(rawJson);
    return decoded.map((item) => ProductModel.fromJson(item).toEntity()).toList();
  });
}`,
      stats: [
        { label: t("performanceMatrix.b1s1Label"), value: "60 FPS" },
        { label: t("performanceMatrix.b1s2Label"), value: "0 ms" },
        { label: t("performanceMatrix.b1s3Label"), value: "5,000+ Items" },
      ],
    },
    {
      id: "repaint",
      title: t("performanceMatrix.b2Title"),
      subtitle: t("performanceMatrix.b2Subtitle"),
      metric: t("performanceMatrix.b2Metric"),
      comparison: t("performanceMatrix.b2Comparison"),
      icon: Layers,
      badge: t("performanceMatrix.b2Badge"),
      problem: t("performanceMatrix.b2Problem"),
      solution: t("performanceMatrix.b2Solution"),
      code: `// RepaintBoundary Node Sub-Tree Isolation
Widget buildAnimatedBadge() {
  return const RepaintBoundary(
    child: AnimatedPulseBadge(
      child: Icon(Icons.shopping_cart_outlined),
    ),
  );
}`,
      stats: [
        { label: t("performanceMatrix.b2s1Label"), value: "5% (Was 100%)" },
        { label: t("performanceMatrix.b2s2Label"), value: "+300%" },
        { label: t("performanceMatrix.b2s3Label"), value: "-40%" },
      ],
    },
    {
      id: "bloc_filter",
      title: t("performanceMatrix.b3Title"),
      subtitle: t("performanceMatrix.b3Subtitle"),
      metric: t("performanceMatrix.b3Metric"),
      comparison: t("performanceMatrix.b3Comparison"),
      icon: Zap,
      badge: t("performanceMatrix.b3Badge"),
      problem: t("performanceMatrix.b3Problem"),
      solution: t("performanceMatrix.b3Solution"),
      code: `// BLoC Stream Predicate Rebuild Filter
BlocBuilder<CheckoutBloc, CheckoutState>(
  buildWhen: (previous, current) =>
      previous.cartTotal != current.cartTotal ||
      previous.status != current.status,
  builder: (context, state) {
    return OrderSummaryTile(total: state.cartTotal);
  },
);`,
      stats: [
        { label: t("performanceMatrix.b3s1Label"), value: "85% Saved" },
        { label: t("performanceMatrix.b3s2Label"), value: "Minimal GC" },
        { label: t("performanceMatrix.b3s3Label"), value: "< 1 ms" },
      ],
    },
    {
      id: "binary_opt",
      title: t("performanceMatrix.b4Title"),
      subtitle: t("performanceMatrix.b4Subtitle"),
      metric: t("performanceMatrix.b4Metric"),
      comparison: t("performanceMatrix.b4Comparison"),
      icon: Activity,
      badge: t("performanceMatrix.b4Badge"),
      problem: t("performanceMatrix.b4Problem"),
      solution: t("performanceMatrix.b4Solution"),
      code: `// Release ABI Splitting Command
flutter build apk --split-per-abi --release --tree-shake-icons

// Deferred Initialization Callback
WidgetsBinding.instance.addPostFrameCallback((_) {
  initAnalyticsService();
});`,
      stats: [
        { label: t("performanceMatrix.b4s1Label"), value: "1.8 sec" },
        { label: t("performanceMatrix.b4s2Label"), value: "14.2 MB" },
        { label: t("performanceMatrix.b4s3Label"), value: "99.9%" },
      ],
    },
  ];

  const currentLayer = layers.find((l) => l.id === activeLayer)!;
  const currentBenchmark = benchmarks[activeBenchmark];

  const toggleMobileCode = () => setShowMobileCode((prev) => !prev);

  return (
    <section
      id="engineering"
      className="relative w-full bg-[#0C1319]/75 border-y border-white/[0.06]"
    >
      <div className="shell-container section-spacing">
      {/* Header + Primary Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
        <div className="max-w-3xl space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase rtl:normal-case tracking-[0.22em] rtl:tracking-normal text-[#DDA15E]">
            <span className="w-7 h-px bg-gradient-to-r from-[#DDA15E]/70 to-transparent" aria-hidden="true" />
            <span>{t("engineering.eyebrow")}</span>
          </div>
          <EditorialHeadingReveal>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight text-balance">
              {t("engineering.title")}
            </h2>
          </EditorialHeadingReveal>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg font-light leading-relaxed">
            {t("engineering.subtitle")}
          </p>
        </div>

        {/* 2-Tab Mode Switcher (Obsidian Gold-Border Active State Preserving Von Restorff CTA Isolation) */}
        <div className="inline-flex p-1.5 rounded-full bg-[#10171D] border border-white/10 self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveMode("architecture");
              setShowMobileCode(false);
            }}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer border ${
              activeMode === "architecture"
                ? "bg-[#152129] border-[#DDA15E]/60 text-[#DDA15E]"
                : "border-transparent text-gray-300 hover:text-white"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t("engineering.tabArchitecture")}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMode("performance");
              setShowMobileCode(false);
            }}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer border ${
              activeMode === "performance"
                ? "bg-[#152129] border-[#DDA15E]/60 text-[#DDA15E]"
                : "border-transparent text-gray-300 hover:text-white"
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>{t("engineering.tabPerformance")}</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeMode === "architecture" ? (
          <motion.div
            key="architecture-mode"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* 3-Layer Selector */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {layers.map((layer, idx) => {
                const Icon = layer.icon;
                const isSelected = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setActiveLayer(layer.id as typeof activeLayer)}
                    className={`relative p-3 sm:p-5 rounded-xl sm:rounded-2xl border text-center sm:text-left sm:rtl:text-right transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-[#10171D] border-[#DDA15E] shadow-xl scale-[1.01]"
                        : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-center justify-between mb-1 sm:mb-2">
                      <div className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/5 text-[#DDA15E]">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="font-mono text-[9px] sm:text-[10px] text-[#94A3B8] font-bold uppercase tracking-widest hidden sm:inline">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-xs sm:text-base font-bold text-white truncate">
                      {layer.name}
                    </h3>
                    <p className="text-[9px] sm:text-xs text-gray-400 font-mono mt-0.5 truncate hidden sm:block">
                      {layer.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Details + Code */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 bg-[#10171D]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 backdrop-blur-xl shadow-2xl">
              <div className="lg:col-span-4 space-y-4 sm:space-y-5 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-[#DDA15E]">
                    {currentLayer.name}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                    {currentLayer.summary}
                  </p>
                </div>

                <div className="space-y-2.5 sm:space-y-3 pt-4 border-t border-white/10">
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider block">
                    {t("architectureVisualizer.keyBenefits")}
                  </span>
                  {currentLayer.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-gray-300 font-mono">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#DDA15E]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={toggleMobileCode}
                  className="lg:hidden flex items-center justify-between w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#DDA15E]"
                >
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    <span>{showMobileCode ? t("engineering.hideCode") : t("engineering.showDartCode")}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showMobileCode ? "rotate-180" : ""}`} />
                </button>
              </div>

              <CodeSnippetPanel
                filename={`${currentLayer.id}_impl.dart`}
                code={currentLayer.code}
                showMobileCode={showMobileCode}
                copyLabel={t("engineering.copyCode")}
                copiedLabel={t("engineering.copied")}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="performance-mode"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* 4-Benchmark Selector */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {benchmarks.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = activeBenchmark === idx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveBenchmark(idx)}
                    className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border text-left rtl:text-right transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? "bg-[#10171D] border-[#DDA15E] shadow-xl scale-[1.01]"
                        : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div
                          className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl ${
                            isSelected ? "bg-[#DDA15E]/20 text-[#DDA15E]" : "bg-white/5 text-gray-400"
                          }`}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="font-mono text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider hidden sm:inline">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-xs sm:text-sm md:text-base font-bold text-white leading-tight truncate">
                        {item.title}
                      </h3>
                    </div>

                    <div className="mt-2 sm:mt-3 pt-2 border-t border-white/10">
                      <span className="font-mono text-xs sm:text-sm font-extrabold text-[#DDA15E]">
                        {item.metric}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Benchmark Details + Code */}
            <div className="bg-[#10171D] border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
                <div className="lg:col-span-4 space-y-4 sm:space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#DDA15E]/10 border border-[#DDA15E]/20 text-[#DDA15E] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                      {currentBenchmark.badge}
                    </span>

                    <div className="flex items-center p-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => setViewState("after")}
                        className={`px-3 py-1 rounded-full font-bold transition-all cursor-pointer ${
                          viewState === "after" ? "bg-[#152129] border border-[#DDA15E]/60 text-[#DDA15E]" : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {t("engineering.afterLabel")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewState("before")}
                        className={`px-3 py-1 rounded-full font-bold transition-all cursor-pointer ${
                          viewState === "before" ? "bg-rose-500/20 border border-rose-400/50 text-rose-300" : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {t("engineering.beforeLabel")}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {currentBenchmark.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] font-mono">{currentBenchmark.subtitle}</p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-[#090D10] border border-[#DDA15E]/40 space-y-1">
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#DDA15E]">
                      {currentBenchmark.metric}
                    </div>
                    <p className="text-xs text-gray-300 font-light">{currentBenchmark.comparison}</p>
                  </div>

                  <div className="text-xs sm:text-sm font-light">
                    {viewState === "before" ? (
                      <div className="p-3.5 sm:p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1">
                        <span className="text-rose-400 font-mono text-[11px] sm:text-xs font-bold uppercase">
                          {t("performanceMatrix.profilingBefore")}
                        </span>
                        <p className="text-gray-300 leading-relaxed">{currentBenchmark.problem}</p>
                      </div>
                    ) : (
                      <div className="p-3.5 sm:p-4 rounded-xl bg-[#DDA15E]/10 border border-[#DDA15E]/30 space-y-1">
                        <span className="text-[#DDA15E] font-mono text-[11px] sm:text-xs font-bold uppercase flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#DDA15E]" />{" "}
                          {t("performanceMatrix.optimizationAfter")}
                        </span>
                        <p className="text-gray-200 leading-relaxed">{currentBenchmark.solution}</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                    {currentBenchmark.stats.map((stat, i) => (
                      <div key={i} className="p-2.5 sm:p-3 rounded-xl bg-[#090D10] border border-white/5 text-center space-y-0.5">
                        <div className="font-mono text-[11px] sm:text-xs font-extrabold text-white">{stat.value}</div>
                        <div className="text-[9px] sm:text-[10px] text-gray-400 font-mono">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={toggleMobileCode}
                    className="lg:hidden flex items-center justify-between w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#DDA15E]"
                  >
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4" />
                      <span>{showMobileCode ? t("engineering.hideCode") : t("engineering.showProfilingCode")}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showMobileCode ? "rotate-180" : ""}`} />
                  </button>
                </div>

                <CodeSnippetPanel
                  filename={`${currentBenchmark.id}_optimization.dart`}
                  code={currentBenchmark.code}
                  showMobileCode={showMobileCode}
                  copyLabel={t("engineering.copyCode")}
                  copiedLabel={t("engineering.copied")}
                  isPerformance
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
};

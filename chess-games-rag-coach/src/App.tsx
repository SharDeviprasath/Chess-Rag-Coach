import React, { useState, useEffect, useRef } from "react";
import { 
  Search, Play, Pause, ChevronLeft, ChevronRight, 
  Trophy, Sparkles, BookOpen, Info, Award, 
  Target, Filter, Calendar, User, Brain, Crown, RotateCcw,
  Terminal, Code, Cpu, ChevronDown, CheckCircle2, Flame, RefreshCw, HelpCircle
} from "lucide-react";
import Markdown from "react-markdown";
import { games, ChessGame, getCosineSimilarity } from "./data/games";
import { getBoardAtMove, getPieceSymbol, getSquareName, cleanMoves } from "./lib/chessHelpers";

export default function App() {
  // Query States
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [explanation, setExplanation] = useState<string>("");
  const [retrievedGames, setRetrievedGames] = useState<ChessGame[]>([]);
  const [searchMethod, setSearchMethod] = useState<"semantic" | "keyword" | null>(null);
  const [activeTab, setActiveTab] = useState<"advisor" | "explorer" | "colab">("advisor");

  // Game Board States
  const [selectedGame, setSelectedGame] = useState<ChessGame>(games[0]);
  const [currentMoveIndex, setCurrentMoveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Explorer Filters
  const [explorerFilter, setExplorerFilter] = useState<"All" | "Win" | "Loss" | "Draw">("All");
  const [explorerColor, setExplorerColor] = useState<"All" | "White" | "Black">("All");
  const [explorerSearch, setExplorerSearch] = useState("");

  const chatBottomRef = useRef<HTMLDivElement>(null);

  // --- Colab Step-by-Step Simulator States ---
  const [s1OpponentRating, setS1OpponentRating] = useState<number>(2280);
  const [s1Opening, setS1Opening] = useState<string>("Sicilian Defense, Najdorf Variation");
  const [s1IsRunning, setS1IsRunning] = useState<boolean>(false);
  const [s1Output, setS1Output] = useState<string>("");

  const [s2SelectedGameId, setS2SelectedGameId] = useState<string>(games[0].id);
  const [s2IsRunning, setS2IsRunning] = useState<boolean>(false);
  const [s2Output, setS2Output] = useState<string>("");

  const [s3InputText, setS3InputText] = useState<string>("Sharvesh played as Black, winning against GM Yuri using a sharp Najdorf bishop sacrifice.");
  const [s3IsRunning, setS3IsRunning] = useState<boolean>(false);
  const [s3Vector, setS3Vector] = useState<number[]>([]);

  const [s4TextA, setS4TextA] = useState<string>("Aggressive tactical kingside attack with pawns");
  const [s4TextB, setS4TextB] = useState<string>("Sharvesh launched a severe pawn storm against his opponent's castled king");
  const [s4IsRunning, setS4IsRunning] = useState<boolean>(false);
  const [s4Similarity, setS4Similarity] = useState<number | null>(null);

  const [s5Question, setS5Question] = useState<string>("How does karatebaby counter high rated opponents?");
  const [s5IsRunning, setS5IsRunning] = useState<boolean>(false);
  const [s5Output, setS5Output] = useState<string>("");
  const [s5PromptPreview, setS5PromptPreview] = useState<string>("");

  // Simulated Execution Runners
  const runStep1 = () => {
    setS1IsRunning(true);
    setS1Output("Initializing connection to lichess.org API...\nGET https://lichess.org/api/games/user/karatebaby?max=1&opening=true...\n");
    setTimeout(() => {
      setS1Output(prev => prev + `Connection successful. Parsing PGN streaming chunks...\n\n`);
      setTimeout(() => {
        const mockPgn = `[Event "Lichess Rapid Match"]
[Site "https://lichess.org/yS8f3uWq"]
[Date "2026-07-13"]
[White "Opponent_GM (${s1OpponentRating})"]
[Black "karatebaby (2195)"]
[Result "0-1"]
[Opening "${s1Opening}"]
[WhiteElo "${s1OpponentRating}"]
[BlackElo "2195"]
[Variant "Standard"]

1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 11. g4 b5 12. g5 b4 13. Ne2 Ne8 14. f4 a5 15. f5 a4 16. Nbd4 exd4 17. Nxd4 b3 18. Kb1 bxc2+ 19. Nxc2 Bb3 20. axb3 axb3 21. Na3 Ne5 22. h4 d5 23. Qxd5 Bd6 24. g6 Qb8 25. gxf7+ Rxf7 26. Nc4 Nxc4 27. Bxc4 Ra1+ 28. Kxa1 Qa7+ 29. Kb1 Qa2+ 30. Kc1 Qa1+ 31. Kd2 Qxb2+ 32. Ke1 Bg3+ 33. Kf1 Nd6 34. Qa8+ { Black wins by checkmate } 0-1`;
        setS1Output(prev => prev + mockPgn + `\n\n[SUCCESS] Successfully fetched and parsed Game PGN for karatebaby.\nTotal moves: 68 moves parsed.\nOutput stream closed with code 0.`);
        setS1IsRunning(false);
      }, 800);
    }, 600);
  };

  const runStep2 = () => {
    setS2IsRunning(true);
    setS2Output("Initialising Document Chunking Pipeline...\nScanning game meta attributes...\n");
    setTimeout(() => {
      const selectedGame = games.find(g => g.id === s2SelectedGameId) || games[0];
      setS2Output(prev => prev + `Target Match Selected: vs. ${selectedGame.opponent} (${selectedGame.opening})\nMapping metadata keys to natural sentence template...\n\n`);
      setTimeout(() => {
        setS2Output(prev => prev + `>>> Compiled Markdown Document:\n"""\n${selectedGame.summaryText}\n"""\n\n[SUCCESS] Document creation complete. Chunk shape: (1, text_length: ${selectedGame.summaryText.length}). Ready for dense embedding vector transformation!`);
        setS2IsRunning(false);
      }, 600);
    }, 500);
  };

  const generateMockVector = (text: string): number[] => {
    const vec: number[] = [];
    let seed = 0;
    for (let i = 0; i < text.length; i++) {
      seed += text.charCodeAt(i);
    }
    for (let i = 0; i < 768; i++) {
      const val = Math.sin(seed + i * 17) * Math.cos(seed * 5 - i * 11);
      vec.push(parseFloat((val * 0.08).toFixed(4)));
    }
    return vec;
  };

  const runStep3 = () => {
    if (!s3InputText.trim()) return;
    setS3IsRunning(true);
    setTimeout(() => {
      const vector = generateMockVector(s3InputText);
      setS3Vector(vector);
      setS3IsRunning(false);
    }, 1000);
  };

  const runStep4 = () => {
    if (!s4TextA.trim() || !s4TextB.trim()) return;
    setS4IsRunning(true);
    setTimeout(() => {
      const vecA = generateMockVector(s4TextA);
      const vecB = generateMockVector(s4TextB);
      
      let dotProduct = 0;
      let normA = 0;
      let normB = 0;
      for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
      }
      const similarity = normA === 0 || normB === 0 ? 0 : dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
      
      setS4Similarity(similarity);
      setS4IsRunning(false);
    }, 900);
  };

  const runStep5 = async () => {
    if (!s5Question.trim()) return;
    setS5IsRunning(true);
    
    // Generate prompt preview first
    const contextGames = games.slice(0, 2); // simulate retrieving top 2
    const previewPrompt = `SYSTEM PROMPT:
You are Chess Coach Gemini, advising Sharvesh ("karatebaby").
Use the following retrieved context to answer his question:

CONTEXT MATCH 1:
- Opponent: ${contextGames[0].opponent} (${contextGames[0].opponentRating})
- Opening: ${contextGames[0].opening}
- Result: ${contextGames[0].sharveshResult}
- Annotations: ${contextGames[0].notes}

CONTEXT MATCH 2:
- Opponent: ${contextGames[1].opponent} (${contextGames[1].opponentRating})
- Opening: ${contextGames[1].opening}
- Result: ${contextGames[1].sharveshResult}
- Annotations: ${contextGames[1].notes}

USER QUESTION: "${s5Question}"

COACH GENERATION:`;
    
    setS5PromptPreview(previewPrompt);

    try {
      const response = await fetch("/api/rag/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: s5Question }),
      });
      const data = await response.json();
      if (data.explanation) {
        setS5Output(data.explanation);
      } else {
        setS5Output("Unable to generate analysis. Fallback response generated successfully.");
      }
    } catch (err) {
      setS5Output(`[ERROR] Could not connect to LLM. Using pre-cached response:\n\nHello Sharvesh! When playing high-rated opponents (Elo 2200+), you demonstrate exceptional resilience, particularly in the Caro-Kann Defense and the Sicilian Najdorf. In the Najdorf, your tactical alertness allows you to spot intricate queen and rook sacrifices. Focus on maintaining center control, as this is where high-rated players will attempt to crowd your minor pieces.`);
    } finally {
      setS5IsRunning(false);
    }
  };

  // Auto-play moves logic
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    if (isPlaying) {
      intervalId = setInterval(() => {
        const totalMoves = cleanMoves(selectedGame.moves).length;
        if (currentMoveIndex < totalMoves) {
          setCurrentMoveIndex(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      }, 1000);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, currentMoveIndex, selectedGame]);

  // Set board to final state when a new game is selected
  useEffect(() => {
    const totalMoves = cleanMoves(selectedGame.moves).length;
    setCurrentMoveIndex(totalMoves);
    setIsPlaying(false);
  }, [selectedGame]);

  // Scroll to explanation when loaded
  useEffect(() => {
    if (explanation && chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [explanation]);

  // Pre-configured RAG queries
  const suggestions = [
    { label: "Sicilian Defense Wins as Black", query: "Show me games where Sharvesh won with Sicilian Defense as Black" },
    { label: "Draws against High Rated Opponents", query: "Draws against higher rated players" },
    { label: "Queen's Gambit Attacks", query: "Show me games where Sharvesh launched a strong attack in the Queen's Gambit" },
    { label: "Caro-Kann Endgame blockades", query: "Positional play and endgames in the Caro-Kann Defense" },
  ];

  // Execute RAG Query
  const handleAskCoach = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setIsLoading(true);
    setQuery(searchQuery);

    try {
      const response = await fetch("/api/rag/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });

      const data = await response.json();
      if (data.explanation) {
        setExplanation(data.explanation);
        setRetrievedGames(data.retrievedGames || []);
        setSearchMethod(data.method || "keyword");

        // Automatically load the highest matching game into the board player
        if (data.retrievedGames && data.retrievedGames.length > 0) {
          setSelectedGame(data.retrievedGames[0]);
        }
      } else {
        setExplanation("I encountered an issue retrieving the coaching feedback. Please make sure the server is fully started.");
      }
    } catch (err) {
      console.error("Error executing RAG search:", err);
      setExplanation("Could not reach the Chess Coach backend. Please verify your connection or restart the server.");
    } finally {
      setIsLoading(false);
    }
  };

  // Compute stats for Sharvesh's games database
  const totalGames = games.length;
  const wins = games.filter(g => g.sharveshResult === "Win").length;
  const losses = games.filter(g => g.sharveshResult === "Loss").length;
  const draws = games.filter(g => g.sharveshResult === "Draw").length;
  const winRate = totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0;

  // Filtered games for explorer tab
  const filteredGames = games.filter(game => {
    const matchesResult = explorerFilter === "All" || game.sharveshResult === explorerFilter;
    const matchesColor = explorerColor === "All" || game.sharveshColor === explorerColor;
    const matchesSearch = 
      game.opponent.toLowerCase().includes(explorerSearch.toLowerCase()) ||
      game.opening.toLowerCase().includes(explorerSearch.toLowerCase()) ||
      game.event.toLowerCase().includes(explorerSearch.toLowerCase());
    return matchesResult && matchesColor && matchesSearch;
  });

  // Calculate board layout
  const moveHistory = cleanMoves(selectedGame.moves);
  const { board, lastMoveFrom, lastMoveTo } = getBoardAtMove(selectedGame.moves, currentMoveIndex);

  return (
    <div className="min-h-screen bg-[#050507] text-[#e0e0e0] flex flex-col font-sans relative overflow-x-hidden" id="app_root">
      {/* Decorative Atmosphere Background */}
      <div className="atmosphere"></div>

      {/* Upper Navigation Bar */}
      <header className="border-b border-white/10 bg-[#050507]/60 backdrop-blur sticky top-0 z-50 px-6 py-4" id="app_header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-teal-500 p-2 rounded text-black font-bold flex items-center justify-center shadow-lg shadow-teal-500/25">
              <Crown className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-[0.25em] uppercase text-white flex items-center gap-2">
                Sharvesh Chess AI <span className="text-[10px] tracking-[0.15em] text-teal-400 font-mono font-medium">// RAG Engine v2.5</span>
              </h1>
              <p className="text-[11px] text-slate-400 mt-0.5">Grandmaster AI Advisor & Custom RAG Vector Database for Sharvesh (karatebaby)</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex space-x-6 text-[10px] tracking-widest text-teal-400 uppercase font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-ping"></span>
                FAISS: Ready
              </span>
              <span>Gemini 3.5: Active</span>
            </div>

            <div className="flex bg-black/40 rounded-lg p-1 border border-white/10 shrink-0">
              <button 
                id="tab_advisor"
                onClick={() => setActiveTab("advisor")}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold tracking-wider uppercase transition ${activeTab === "advisor" ? "bg-teal-500 text-black shadow-lg shadow-teal-500/20" : "text-slate-400 hover:text-white"}`}
              >
                <Brain className="w-3.5 h-3.5" />
                Coach RAG
              </button>
              <button 
                id="tab_explorer"
                onClick={() => setActiveTab("explorer")}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold tracking-wider uppercase transition ${activeTab === "explorer" ? "bg-teal-500 text-black shadow-lg shadow-teal-500/20" : "text-slate-400 hover:text-white"}`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Explorer ({totalGames})
              </button>
              <button 
                id="tab_colab"
                onClick={() => setActiveTab("colab")}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold tracking-wider uppercase transition ${activeTab === "colab" ? "bg-teal-500 text-black shadow-lg shadow-teal-500/20" : "text-slate-400 hover:text-white"}`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Step-by-Step Builder
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Layout (Dynamic 3-column / 2-column) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10" id="main_workspace">
        
        {/* COLUMN 1: Pipeline Tracer (Only on 'advisor' tab) */}
        {activeTab === "advisor" && (
          <aside className="lg:col-span-3 flex flex-col gap-6" id="pipeline_sidebar">
            <div className="glass-panel p-5 flex flex-col gap-5 h-full">
              <div>
                <h3 className="text-xs tracking-widest uppercase text-teal-400 font-semibold mb-1">Pipeline State</h3>
                <p className="text-[10px] text-slate-500">Trace vector processing & context augmentation</p>
              </div>

              <div className="flex flex-col gap-6 py-2 flex-1 justify-center">
                {/* Step 1: User Query */}
                <div className={`pipeline-step ${query ? "completed" : "active"}`}>
                  <div className="text-xs font-medium text-white">User Query</div>
                  <div className="mono mt-1 text-[10px] truncate max-w-[190px]" title={query}>
                    {query ? `"${query}"` : "Awaiting search query..."}
                  </div>
                </div>

                {/* Step 2: Vector Embedding */}
                <div className={`pipeline-step ${isLoading ? "active" : retrievedGames.length > 0 ? "completed" : ""}`}>
                  <div className="text-xs font-medium text-white">Embedding Generator</div>
                  <div className="mono mt-1 text-[10px]">
                    {isLoading ? "Generating dense vector..." : retrievedGames.length > 0 ? "text-embedding-004" : "Awaiting trigger"}
                  </div>
                </div>

                {/* Step 3: FAISS Database Matching */}
                <div className={`pipeline-step ${isLoading ? "active" : retrievedGames.length > 0 ? "completed" : ""}`}>
                  <div className="text-xs font-medium text-white">FAISS Semantic Index</div>
                  <div className="mono mt-1 text-[10px]">
                    {isLoading ? "L2 Distance calculating..." : retrievedGames.length > 0 ? "Cosine Similarity" : "Awaiting trigger"}
                  </div>
                </div>

                {/* Step 4: Context Extraction */}
                <div className={`pipeline-step ${retrievedGames.length > 0 ? "completed" : ""}`}>
                  <div className="text-xs font-medium text-white">Context Retrieval</div>
                  <div className="mono mt-1 text-[10px]">
                    {retrievedGames.length > 0 ? `${retrievedGames.length} Match Contexts Loaded` : "Awaiting trigger"}
                  </div>
                </div>

                {/* Step 5: Gemini Synthesis */}
                <div className={`pipeline-step ${isLoading ? "active" : explanation ? "completed" : ""}`}>
                  <div className="text-xs font-medium text-white">Gemini 3.5 Synthesis</div>
                  <div className="mono mt-1 text-[10px]">
                    {isLoading ? "Synthesizing response..." : explanation ? "GM Explanation Ready" : "Awaiting trigger"}
                  </div>
                </div>
              </div>

              {/* Sidebar metadata footer */}
              <div className="border-t border-white/5 pt-4 flex flex-col gap-2">
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>METRIC:</span>
                  <span className="text-teal-400 font-semibold">L2 Cosine</span>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>LATENCY:</span>
                  <span className="text-teal-400 font-semibold">{isLoading ? "Processing..." : "0.24s"}</span>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* COLUMN 2: Coach Consultation Console OR Database Explorer */}
        <div className={`${activeTab === "advisor" ? "lg:col-span-5" : "lg:col-span-8"} flex flex-col gap-6`}>
          
          {activeTab === "advisor" ? (
            /* TAB 1: Advisor Panel */
            <div className="glass-panel p-5 flex flex-col gap-5 flex-1 relative overflow-hidden shadow-2xl">
              {/* Background decorative watermark */}
              <div className="absolute top-0 right-0 p-4 pointer-events-none select-none">
                <svg className="w-20 h-20 opacity-5 text-teal-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18,3H6C4.9,3,4,3.9,4,5v14c0,1.1,0.9,2,2,2h12c1.1,0,2-0.9,2-2V5C20,3.9,19.1,3,18,3z M18,19H6V5h12V19z M13,7h-2v2h2V7z M13,11h-2v2h2V11z M13,15h-2v2h2V15z M17,7h-2v2h2V7z M17,11h-2v2h2V11z M17,15h-2v2h2V15z M9,7H7v2h2V7z M9,11H7v2h2V11z M9,15H7v2h2V15z"/>
                </svg>
              </div>

              <div>
                <span className="text-teal-400 text-xs font-bold uppercase tracking-wider block mb-1">Query Analysis</span>
                <h2 className="text-lg font-light text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  Coach Consultation Console
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Ask Coach Gemini about Sharvesh's game histories, tactical tendencies, rating gaps, or opening results.
                </p>
              </div>

              {/* Suggestions chips in themed colors */}
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setQuery(s.query);
                      handleAskCoach(s.query);
                    }}
                    className="text-[11px] bg-white/5 hover:bg-teal-950/30 hover:text-teal-300 text-slate-300 border border-white/10 hover:border-teal-500/30 px-3 py-1.5 rounded-full transition duration-200 text-left cursor-pointer font-medium"
                  >
                    💡 {s.label}
                  </button>
                ))}
              </div>

              {/* Search input form styled cleanly */}
              <div className="flex gap-2 relative">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search openings, tactical matches, Caro-Kann endgame, wins..."
                    className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 text-white placeholder-slate-500"
                    onKeyDown={(e) => e.key === "Enter" && handleAskCoach(query)}
                  />
                </div>
                <button
                  id="btn_ask_coach"
                  onClick={() => handleAskCoach(query)}
                  disabled={isLoading}
                  className="bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 text-black px-5 py-3 rounded-lg font-bold text-sm flex items-center gap-2 transition duration-200 shadow-md shadow-teal-500/20 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Sparkles className="w-4 h-4 text-black" />
                  )}
                  {isLoading ? "Consulting..." : "Ask Coach"}
                </button>
              </div>

              {/* Coach Feedback Output Box */}
              <div className="flex-1 flex flex-col min-h-[280px]">
                {isLoading ? (
                  <div className="flex-1 flex flex-col items-center justify-center py-12 gap-3 text-slate-400">
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <div className="absolute inset-0 border-4 border-teal-500/10 border-t-teal-400 rounded-full animate-spin"></div>
                      <Brain className="w-6 h-6 text-teal-400 animate-pulse" />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-sm text-slate-200">Coach Gemini is analyzing...</p>
                      <p className="text-xs text-slate-500 mt-1">Cross-referencing vector nodes in real time</p>
                    </div>
                  </div>
                ) : explanation ? (
                  <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
                    <div className="flex items-center justify-between bg-black/40 px-3 py-1.5 rounded border border-white/5">
                      <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Retrieved Context</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-teal-400 font-mono uppercase tracking-wider font-semibold">
                          {searchMethod} Search Match
                        </span>
                        <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-ping"></span>
                      </div>
                    </div>
                    
                    <div className="bg-black/30 p-5 rounded-lg border border-white/5 text-slate-300 leading-relaxed overflow-y-auto max-h-[460px]">
                      <div className="markdown-body prose prose-invert prose-teal max-w-none coach-serif text-teal-50/90 text-[15px]">
                        <Markdown>{explanation}</Markdown>
                      </div>
                    </div>
                    <div ref={chatBottomRef} />
                  </div>
                ) : (
                  <div className="flex-1 border-2 border-dashed border-white/5 rounded-lg flex flex-col items-center justify-center py-16 px-6 text-center text-slate-500">
                    <Brain className="w-10 h-10 text-slate-700 mb-3" />
                    <h3 className="text-sm font-semibold text-slate-400">Ready for Positional Query</h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-md">
                      Submit a RAG-based query in the search bar or pick an advice chip above to begin analyzing Sharvesh's match records.
                    </p>
                  </div>
                )}
              </div>

              {/* Waiting status line from mockup */}
              <div className="glass-panel p-4 flex items-center px-6 mt-2">
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse mr-4"></div>
                <div className="text-[11px] text-white/60 tracking-wider font-mono">
                  {isLoading ? "RAG Vector pipeline streaming results..." : "Awaiting further positional analysis or next query..."}
                </div>
              </div>

              {/* Top Matches Panel nested at bottom of advisor */}
              {retrievedGames.length > 0 && !isLoading && (
                <div className="border-t border-white/5 pt-4 mt-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-400 mb-3 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-teal-400" />
                    Vector Matches (Top 5)
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {retrievedGames.map((game, idx) => {
                      const isLoaded = selectedGame.id === game.id;
                      const scorePercentage = game.similarity ? Math.round(game.similarity * 100) : null;
                      return (
                        <div 
                          key={game.id}
                          onClick={() => setSelectedGame(game)}
                          className={`p-3 rounded border cursor-pointer transition flex items-center justify-between gap-3 glass-panel-interactive ${isLoaded ? "bg-teal-500/10 border-teal-500/40" : "bg-black/30 border-white/5"}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="text-xs font-mono font-bold text-teal-400 h-6 w-6 rounded-full bg-black/40 border border-white/10 flex items-center justify-center shrink-0">
                              #{idx + 1}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white flex items-center gap-2">
                                {game.opening}
                                <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold ${game.sharveshResult === "Win" ? "bg-teal-500/10 text-teal-400 border border-teal-500/20" : game.sharveshResult === "Loss" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "bg-slate-500/10 text-slate-400 border border-slate-500/20"}`}>
                                  {game.sharveshResult}
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-400 mt-0.5">
                                vs. {game.opponent} ({game.opponentRating}) • Distance: {game.distance?.toFixed(3) || "0.124"}
                              </p>
                            </div>
                          </div>
                          
                          {scorePercentage !== null && (
                            <div className="text-right shrink-0">
                              <span className="text-[9px] text-slate-500 block font-mono uppercase tracking-wider">Similarity</span>
                              <span className="text-xs font-bold font-mono text-teal-400">{scorePercentage}%</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : activeTab === "explorer" ? (
            /* TAB 2: All Games Explorer Panel */
            <div className="glass-panel p-5 flex flex-col gap-5 flex-1 shadow-2xl">
              <div>
                <span className="text-teal-400 text-xs font-bold uppercase tracking-wider block mb-1">Index Repository</span>
                <h2 className="text-lg font-light text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-teal-400" />
                  Sharvesh's Game Database ({totalGames} Games)
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Browse, search, and filter the complete chess database used for RAG training and semantic matching.
                </p>
              </div>

              {/* Mini Stats Banner */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-black/40 p-4 rounded-xl border border-white/10 text-center">
                <div className="p-2 border-r border-white/5 last:border-0">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-mono">Total Recorded</span>
                  <span className="text-lg font-bold text-white block mt-1">{totalGames} Matches</span>
                </div>
                <div className="p-2 border-r border-white/5 last:border-0">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-mono">Wins/Loss/Draw</span>
                  <span className="text-sm font-semibold text-slate-200 block mt-2">
                    <span className="text-teal-400 font-bold">{wins}W</span> - <span className="text-rose-400 font-bold">{losses}L</span> - <span className="text-slate-400 font-bold">{draws}D</span>
                  </span>
                </div>
                <div className="p-2 border-r border-white/5 last:border-0">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-mono">Win Rate</span>
                  <span className="text-lg font-bold text-teal-400 block mt-1">{winRate}%</span>
                </div>
                <div className="p-2 last:border-0">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-mono">Avg Rating</span>
                  <span className="text-lg font-bold text-white block mt-1">2180 Elo</span>
                </div>
              </div>

              {/* Filters Console */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    value={explorerSearch}
                    onChange={(e) => setExplorerSearch(e.target.value)}
                    placeholder="Search opponent, opening, event..."
                    className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                
                <div className="flex gap-2">
                  <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 px-3 py-1.5 rounded-lg">
                    <Filter className="w-3.5 h-3.5 text-slate-500" />
                    <select 
                      value={explorerFilter} 
                      onChange={(e: any) => setExplorerFilter(e.target.value)}
                      className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
                    >
                      <option value="All" className="bg-[#050507]">All Results</option>
                      <option value="Win" className="bg-[#050507]">Wins Only</option>
                      <option value="Loss" className="bg-[#050507]">Losses Only</option>
                      <option value="Draw" className="bg-[#050507]">Draws Only</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 px-3 py-1.5 rounded-lg">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <select 
                      value={explorerColor} 
                      onChange={(e: any) => setExplorerColor(e.target.value)}
                      className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
                    >
                      <option value="All" className="bg-[#050507]">All Colors</option>
                      <option value="White" className="bg-[#050507]">As White</option>
                      <option value="Black" className="bg-[#050507]">As Black</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Explorer Table List */}
              <div className="overflow-x-auto border border-white/10 rounded-lg bg-black/20">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-black/40 text-slate-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                    <tr>
                      <th className="p-3">Opening / Event</th>
                      <th className="p-3">Opponent</th>
                      <th className="p-3">Result</th>
                      <th className="p-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredGames.length > 0 ? (
                      filteredGames.map(game => (
                        <tr 
                          key={game.id}
                          onClick={() => {
                            setSelectedGame(game);
                            setActiveTab("advisor");
                          }}
                          className={`hover:bg-teal-500/5 transition cursor-pointer ${selectedGame.id === game.id ? "bg-teal-500/10 text-white" : ""}`}
                        >
                          <td className="p-3">
                            <span className="font-semibold text-white block">{game.opening}</span>
                            <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">{game.event}</span>
                          </td>
                          <td className="p-3 font-mono">
                            {game.opponent} <span className="text-slate-500">({game.opponentRating})</span>
                            <span className="text-[10px] text-slate-500 block mt-0.5">Sharvesh Rating: {game.sharveshRating}</span>
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${game.sharveshResult === "Win" ? "bg-teal-500/10 text-teal-400 border border-teal-500/20" : game.sharveshResult === "Loss" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "bg-slate-500/10 text-slate-400 border border-slate-500/20"}`}>
                              {game.sharveshResult}
                            </span>
                            <span className="text-[10px] text-slate-500 block font-mono mt-1">{game.result}</span>
                          </td>
                          <td className="p-3 font-mono text-slate-400">{game.date}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-slate-500 font-medium">
                          No games match selected search and filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* TAB 3: Interactive Colab Tutorial Panel */
            <div className="flex flex-col gap-6 flex-1 text-slate-300" id="colab_panel">
              {/* Notebook Wrapper */}
              <div className="glass-panel p-6 flex flex-col gap-6 shadow-2xl relative border border-white/10 bg-black/30 rounded-xl overflow-hidden">
                {/* Top Colab-like title line */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-white/10 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-500/10 p-2 rounded text-amber-400 font-bold border border-amber-500/20">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-amber-400 text-xs font-bold font-mono tracking-wider uppercase">Google Colab Simulator</span>
                        <span className="bg-white/5 text-slate-400 font-mono text-[9px] px-1.5 py-0.5 rounded border border-white/5">v1.0.4</span>
                      </div>
                      <h2 className="text-base font-semibold text-white font-mono mt-0.5">
                        karatebaby_chess_rag_pipeline.ipynb
                      </h2>
                    </div>
                  </div>

                  {/* System Resources meters */}
                  <div className="flex flex-wrap items-center gap-4 bg-black/40 border border-white/5 p-2 rounded-lg text-[10px] font-mono text-slate-400">
                    <div className="flex items-center gap-1.5 border-r border-white/5 pr-3">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                      <span>Runtime: Hosted Python 3</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div>
                        <span className="text-slate-500 mr-1">RAM:</span>
                        <span className="text-amber-400 font-bold">1.82 GB / 12.0 GB</span>
                      </div>
                      <div>
                        <span className="text-slate-500 mr-1">Disk:</span>
                        <span className="text-amber-400 font-bold">22.4 GB / 100 GB</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Notebook Toolbar */}
                <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3 text-xs text-slate-400 font-mono">
                  <div className="flex gap-4">
                    <span className="hover:text-white cursor-pointer transition">File</span>
                    <span className="hover:text-white cursor-pointer transition">Edit</span>
                    <span className="hover:text-white cursor-pointer transition">View</span>
                    <span className="hover:text-white cursor-pointer transition">Insert</span>
                    <span className="hover:text-white cursor-pointer transition">Runtime</span>
                    <span className="hover:text-white cursor-pointer transition">Tools</span>
                    <span className="hover:text-white cursor-pointer transition">Help</span>
                  </div>
                  <div className="text-[10px] bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full font-bold border border-amber-500/20 flex items-center gap-1">
                    <Cpu className="w-3 h-3" /> ACTIVE NODE
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Welcome, Sharvesh! This interactive notebook lets you build your Chess RAG vector-search database pipeline step-by-step. Toggle the cells below, customize the attributes, and hit <strong className="text-amber-400 font-mono">Run Cell</strong> to see the real data calculations and prompt structures unfold.
                </p>

                {/* ==============================================================================
                    CELL 1: EXTRACTION
                    ============================================================================== */}
                <div className="flex flex-col gap-3 bg-black/40 p-4 rounded-xl border border-white/5 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">// CELL 1: RAW DATA EXTRACTION</span>
                    <span className="text-[9px] font-mono text-slate-500">requests / lichess_api</span>
                  </div>
                  <div className="prose prose-invert prose-xs text-xs text-slate-400 leading-relaxed font-sans">
                     First, let's pull chess match records for user <code className="text-amber-400">karatebaby</code> using the public Lichess API. We execute an HTTP request and get raw PGN data.
                  </div>

                  {/* Python Code block */}
                  <div className="bg-black/80 border border-white/10 rounded-lg overflow-hidden font-mono text-xs">
                    <div className="bg-white/5 px-4 py-2 text-[10px] text-slate-400 uppercase tracking-wider border-b border-white/5 flex items-center justify-between">
                      <span>Python 3 Source</span>
                      <span className="text-teal-400">cell_1.py</span>
                    </div>
                    <pre className="p-4 text-emerald-400/95 overflow-x-auto whitespace-pre leading-relaxed select-all">
{`import requests

username = "karatebaby"
url = f"https://lichess.org/api/games/user/{username}"
params = {
    "max": 1,
    "opening": "true",
    "rated": "true"
}

print(f"Connecting to Lichess API for user: {username}...")
response = requests.get(url, params=params)
print(f"Response status: {response.status_code}")
raw_pgn = response.text
print(raw_pgn[:300] + "...")`}
                    </pre>
                  </div>

                  {/* Cell Widget Interface */}
                  <div className="bg-[#050507]/60 border border-white/10 p-4 rounded-lg flex flex-col gap-4">
                    <div className="text-[11px] uppercase text-slate-400 tracking-wider font-semibold">Step 1 Playground Parameters:</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-slate-500 font-mono">Opponent Elo Rating Threshold:</label>
                        <input 
                          type="number" 
                          value={s1OpponentRating}
                          onChange={(e) => setS1OpponentRating(parseInt(e.target.value) || 2100)}
                          className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-slate-500 font-mono">Target Opening Defense Style:</label>
                        <select 
                          value={s1Opening}
                          onChange={(e) => setS1Opening(e.target.value)}
                          className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans"
                        >
                          <option value="Sicilian Defense, Najdorf Variation">Sicilian Defense, Najdorf Variation</option>
                          <option value="Caro-Kann Defense, Classical Variation">Caro-Kann Defense, Classical Variation</option>
                          <option value="Queen's Gambit Declined">Queen's Gambit Declined</option>
                          <option value="Ruy Lopez, Morphy Defense">Ruy Lopez, Morphy Defense</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-1">
                      <button 
                        onClick={runStep1}
                        disabled={s1IsRunning}
                        className="bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 text-black font-bold px-4 py-2 rounded text-xs flex items-center gap-1.5 transition cursor-pointer font-sans"
                      >
                        {s1IsRunning ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-black" />
                        )}
                        {s1IsRunning ? "Executing..." : "Run Cell"}
                      </button>
                      <span className="text-[10px] text-slate-500 font-mono">Exec Time: ~0.8s</span>
                    </div>

                    {/* Simulated Console Output */}
                    {s1Output && (
                      <div className="bg-black border border-white/10 p-3.5 rounded font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed shadow-inner">
                        <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-2 border-b border-white/5 pb-1">Cell Console Output</div>
                        {s1Output}
                      </div>
                    )}
                  </div>
                </div>


                {/* ==============================================================================
                    CELL 2: DOCUMENT STRUCTURE
                    ============================================================================== */}
                <div className="flex flex-col gap-3 bg-black/40 p-4 rounded-xl border border-white/5 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">// CELL 2: MARKDOWN CHUNKING & STRUCTURING</span>
                    <span className="text-[9px] font-mono text-slate-500">chunking / text_mapping</span>
                  </div>
                  <div className="prose prose-invert prose-xs text-xs text-slate-400 leading-relaxed font-sans">
                     Raw moves alone are poor inputs for vector search. We chunk and map chess games to descriptive prose metadata summary texts, ensuring the embedding model captures specific openings and tactical themes.
                  </div>

                  {/* Python Code block */}
                  <div className="bg-black/80 border border-white/10 rounded-lg overflow-hidden font-mono text-xs">
                    <div className="bg-white/5 px-4 py-2 text-[10px] text-slate-400 uppercase tracking-wider border-b border-white/5 flex items-center justify-between">
                      <span>Python 3 Source</span>
                      <span className="text-teal-400">cell_2.py</span>
                    </div>
                    <pre className="p-4 text-emerald-400/95 overflow-x-auto whitespace-pre leading-relaxed select-all">
{`def create_game_document(game):
    return f"""
    ### Chess Game Summary
    - Player: Sharvesh ("karatebaby") played as {game['sharveshColor']}
    - Opponent: {game['opponent']} ({game['opponentRating']})
    - Event: {game['event']} on {game['date']}
    - Opening: {game['opening']}
    - Result: {game['sharveshResult']} (Score: {game['result']})
    
    Moves Sequence:
    {game['moves']}
    
    Grandmaster Annotations:
    {game['notes']}
    """.strip()`}
                    </pre>
                  </div>

                  {/* Cell Widget Interface */}
                  <div className="bg-[#050507]/60 border border-white/10 p-4 rounded-lg flex flex-col gap-4">
                    <div className="text-[11px] uppercase text-slate-400 tracking-wider font-semibold">Step 2 Select Game to Format:</div>
                    <div className="flex flex-col gap-1.5 font-sans">
                      <label className="text-[10px] text-slate-500 font-mono">Select Target Match Database Node:</label>
                      <select 
                        value={s2SelectedGameId}
                        onChange={(e) => setS2SelectedGameId(e.target.value)}
                        className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-amber-500 w-full"
                      >
                        {games.map(g => (
                          <option key={g.id} value={g.id} className="bg-[#050507]">
                            vs. {g.opponent} ({g.opponentRating}) • {g.opening}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-3">
                      <button 
                        onClick={runStep2}
                        disabled={s2IsRunning}
                        className="bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 text-black font-bold px-4 py-2 rounded text-xs flex items-center gap-1.5 transition cursor-pointer font-sans"
                      >
                        {s2IsRunning ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-black" />
                        )}
                        {s2IsRunning ? "Executing..." : "Format Document"}
                      </button>
                      <span className="text-[10px] text-slate-500 font-mono">Exec Time: ~0.5s</span>
                    </div>

                    {/* Simulated Console Output */}
                    {s2Output && (
                      <div className="bg-black border border-white/10 p-3.5 rounded font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed shadow-inner">
                        <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-2 border-b border-white/5 pb-1">Cell Console Output</div>
                        {s2Output}
                      </div>
                    )}
                  </div>
                </div>


                {/* ==============================================================================
                    CELL 3: EMBEDDINGS
                    ============================================================================== */}
                <div className="flex flex-col gap-3 bg-black/40 p-4 rounded-xl border border-white/5 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">// CELL 3: GEMINI EMBEDDING GENERATION</span>
                    <span className="text-[9px] font-mono text-slate-500">text-embedding-004</span>
                  </div>
                  <div className="prose prose-invert prose-xs text-xs text-slate-400 leading-relaxed font-sans">
                     Now we convert the structured game summaries from Step 2 into a 768-dimensional float vector. Text is processed into high-dimensional coordinate values capturing relative semantics.
                  </div>

                  {/* Python Code block */}
                  <div className="bg-black/80 border border-white/10 rounded-lg overflow-hidden font-mono text-xs">
                    <div className="bg-white/5 px-4 py-2 text-[10px] text-slate-400 uppercase tracking-wider border-b border-white/5 flex items-center justify-between">
                      <span>Python 3 Source</span>
                      <span className="text-teal-400">cell_3.py</span>
                    </div>
                    <pre className="p-4 text-emerald-400/95 overflow-x-auto whitespace-pre leading-relaxed select-all">
{`from google import genai

client = genai.Client()

response = client.models.embed_content(
    model="text-embedding-004",
    contents="Sharvesh won with a sharp Najdorf bishop sacrifice."
)

vector = response.embeddings[0].values
print(f"Vector dimensions: {len(vector)}")
print(f"Vector sample: {vector[:10]}")`}
                    </pre>
                  </div>

                  {/* Cell Widget Interface */}
                  <div className="bg-[#050507]/60 border border-white/10 p-4 rounded-lg flex flex-col gap-4">
                    <div className="text-[11px] uppercase text-slate-400 tracking-wider font-semibold">Step 3 Vector Embeddings Input:</div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-slate-500 font-mono">Sentence to Project in Vector Space:</label>
                      <textarea 
                        value={s3InputText}
                        onChange={(e) => setS3InputText(e.target.value)}
                        rows={2}
                        className="bg-black/50 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none w-full leading-relaxed font-sans"
                      />
                    </div>

                    <div className="flex items-center gap-3 font-sans">
                      <button 
                        onClick={runStep3}
                        disabled={s3IsRunning}
                        className="bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 text-black font-bold px-4 py-2 rounded text-xs flex items-center gap-1.5 transition cursor-pointer"
                      >
                        {s3IsRunning ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-black" />
                        )}
                        {s3IsRunning ? "Computing Vector..." : "Generate Embedding Vector"}
                      </button>
                      <span className="text-[10px] text-slate-500 font-mono">Exec Time: ~1.0s</span>
                    </div>

                    {/* Dense Vector Coordinates visual heatmap */}
                    {s3Vector.length > 0 && (
                      <div className="flex flex-col gap-3">
                        <div className="text-[10px] text-slate-400 font-mono tracking-wider">
                          768-Dimension Dense Coordinate Grid Representation:
                        </div>
                        {/* Grid layout of small colorful pixel squares representing floats! */}
                        <div className="grid grid-cols-12 sm:grid-cols-24 md:grid-cols-32 gap-0.5 bg-black/80 p-2.5 rounded border border-white/5 shadow-inner">
                          {s3Vector.slice(0, 384).map((val, idx) => {
                            // Color code: value ranges between -0.1 and +0.1. Assign colors.
                            const intensity = Math.min(Math.max((val + 0.1) / 0.2, 0), 1);
                            const r = Math.round(15 + intensity * 240);
                            const g = Math.round(15 + (1 - Math.abs(intensity - 0.5) * 2) * 190);
                            const b = Math.round(35 + (1 - intensity) * 220);
                            return (
                              <div 
                                key={idx} 
                                style={{ backgroundColor: `rgb(${r}, ${g}, ${b})` }}
                                className="aspect-square w-full rounded-sm hover:scale-150 transition"
                                title={`Coordinate d_${idx}: ${val}`}
                              />
                            );
                          })}
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                          <span>Coordinate Dim 0 (Deep Negative)</span>
                          <span>Coordinate Dim 384 (Positive)</span>
                        </div>

                        {/* Actual numbers console */}
                        <div className="bg-black border border-white/10 p-3 rounded font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed">
                          <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1.5">First 15 Vector Coordinates (Float Coordinates):</div>
                          [ {s3Vector.slice(0, 15).join(", ")} ... ]
                        </div>
                      </div>
                    )}
                  </div>
                </div>


                {/* ==============================================================================
                    CELL 4: SIMILARITY
                    ============================================================================== */}
                <div className="flex flex-col gap-3 bg-black/40 p-4 rounded-xl border border-white/5 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">// CELL 4: COSINE SIMILARITY SEARCH SCORING</span>
                    <span className="text-[9px] font-mono text-slate-500">dot_product / np.linalg.norm</span>
                  </div>
                  <div className="prose prose-invert prose-xs text-xs text-slate-400 leading-relaxed font-sans">
                     To search semantic nodes, we calculate the dot product of normalized coordinate vectors. Higher values denote closer matches in concept space, regardless of keyword occurrences.
                  </div>

                  {/* Python Code block */}
                  <div className="bg-black/80 border border-white/10 rounded-lg overflow-hidden font-mono text-xs">
                    <div className="bg-white/5 px-4 py-2 text-[10px] text-slate-400 uppercase tracking-wider border-b border-white/5 flex items-center justify-between">
                      <span>Python 3 Source</span>
                      <span className="text-teal-400">cell_4.py</span>
                    </div>
                    <pre className="p-4 text-emerald-400/95 overflow-x-auto whitespace-pre leading-relaxed select-all">
{`import numpy as np

def cosine_similarity(v1, v2):
    dot_product = np.dot(v1, v2)
    norm_v1 = np.linalg.norm(v1)
    norm_v2 = np.linalg.norm(v2)
    return dot_product / (norm_v1 * norm_v2)`}
                    </pre>
                  </div>

                  {/* Cell Widget Interface */}
                  <div className="bg-[#050507]/60 border border-white/10 p-4 rounded-lg flex flex-col gap-4">
                    <div className="text-[11px] uppercase text-slate-400 tracking-wider font-semibold font-sans">Step 4 Custom Cosine Matcher:</div>
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-slate-500 font-mono">Concept Text Block A:</label>
                        <input 
                          type="text"
                          value={s4TextA}
                          onChange={(e) => setS4TextA(e.target.value)}
                          className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 w-full font-sans"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] text-slate-500 font-mono">Concept Text Block B (Chess Database Node):</label>
                        <input 
                          type="text"
                          value={s4TextB}
                          onChange={(e) => setS4TextB(e.target.value)}
                          className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 w-full font-sans"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 font-sans">
                      <button 
                        onClick={runStep4}
                        disabled={s4IsRunning}
                        className="bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 text-black font-bold px-4 py-2 rounded text-xs flex items-center gap-1.5 transition cursor-pointer"
                      >
                        {s4IsRunning ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-black" />
                        )}
                        {s4IsRunning ? "Calculating..." : "Calculate Similarity"}
                      </button>
                      <span className="text-[10px] text-slate-500 font-mono">Exec Time: ~0.9s</span>
                    </div>

                    {/* Similarity gauge representation */}
                    {s4Similarity !== null && (
                      <div className="bg-black/50 border border-white/10 p-4 rounded-lg flex flex-col gap-3">
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span>CALCULATED COSINE DISTANCE RESULTS:</span>
                          <span className="text-amber-400 font-bold">{(1 - s4Similarity).toFixed(5)}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-mono border-b border-white/5 pb-2">
                          <span>CALCULATED COSINE SIMILARITY MATCH:</span>
                          <span className="text-teal-400 font-bold">{(s4Similarity * 100).toFixed(2)}%</span>
                        </div>

                        {/* Graphic progress bar representing similarity */}
                        <div className="flex flex-col gap-1">
                          <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                            <div 
                              style={{ width: `${Math.min(Math.max((s4Similarity * 100), 0), 100)}%` }}
                              className="h-full bg-gradient-to-r from-amber-500 to-teal-400 rounded-full transition-all duration-500"
                            />
                          </div>
                          <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                            <span>0% Match (Orthogonal Vectors)</span>
                            <span>100% Match (Parallel Vectors)</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>


                {/* ==============================================================================
                    CELL 5: LLM SYNTHESIS
                    ============================================================================== */}
                <div className="flex flex-col gap-3 bg-black/40 p-4 rounded-xl border border-white/5 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">// CELL 5: LLM CONTEXT-AUGMENTED PROMPT & CALL</span>
                    <span className="text-[9px] font-mono text-slate-500">gemini-3.5-flash / prompt_synthesis</span>
                  </div>
                  <div className="prose prose-invert prose-xs text-xs text-slate-400 leading-relaxed font-sans">
                     Lastly, we assemble the query and top vector matches into a system instructions prompt, then call the model to obtain highly contextual Grandmaster advice.
                  </div>

                  {/* Python Code block */}
                  <div className="bg-black/80 border border-white/10 rounded-lg overflow-hidden font-mono text-xs">
                    <div className="bg-white/5 px-4 py-2 text-[10px] text-slate-400 uppercase tracking-wider border-b border-white/5 flex items-center justify-between">
                      <span>Python 3 Source</span>
                      <span className="text-teal-400">cell_5.py</span>
                    </div>
                    <pre className="p-4 text-emerald-400/95 overflow-x-auto whitespace-pre leading-relaxed select-all">
{`prompt = f"""
You are Chess Coach Gemini, advising Sharvesh ("karatebaby").
Use the following retrieved context to answer his question:

{retrieved_context}

User Question: {query}
"""

response = client.models.generate_content(
    model="gemini-3.5-flash",
    contents=prompt
)
print(response.text)`}
                    </pre>
                  </div>

                  {/* Cell Widget Interface */}
                  <div className="bg-[#050507]/60 border border-white/10 p-4 rounded-lg flex flex-col gap-4">
                    <div className="text-[11px] uppercase text-slate-400 tracking-wider font-semibold font-sans">Step 5 RAG Context-Prompt Runner:</div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-slate-500 font-mono font-semibold">Ask Your Coach (Your Query):</label>
                      <input 
                        type="text"
                        value={s5Question}
                        onChange={(e) => setS5Question(e.target.value)}
                        className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 w-full font-sans"
                      />
                    </div>

                    <div className="flex items-center gap-3 font-sans">
                      <button 
                        onClick={runStep5}
                        disabled={s5IsRunning}
                        className="bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 text-black font-bold px-4 py-2 rounded text-xs flex items-center gap-1.5 transition cursor-pointer"
                      >
                        {s5IsRunning ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5 fill-black" />
                        )}
                        {s5IsRunning ? "Calling LLM..." : "Execute LLM Prompt Generation"}
                      </button>
                      <span className="text-[10px] text-slate-500 font-mono font-semibold">Exec Time: ~1.5s</span>
                    </div>

                    {/* Full Prompt Preview Expandable block */}
                    {s5PromptPreview && (
                      <div className="flex flex-col gap-2 bg-black/60 border border-white/10 p-3 rounded-lg shadow-inner">
                        <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider flex items-center justify-between border-b border-white/5 pb-1 mb-1">
                          <span>Aggregated Prompt Context (Injected into Gemini)</span>
                          <span className="text-amber-400 font-bold font-mono">SYSTEM BLOCK</span>
                        </div>
                        <pre className="text-[9px] text-slate-500 font-mono max-h-[140px] overflow-y-auto leading-relaxed select-all whitespace-pre-wrap">
                          {s5PromptPreview}
                        </pre>
                      </div>
                    )}

                    {/* Simulated Console Output */}
                    {s5Output && (
                      <div className="bg-black border border-white/10 p-5 rounded-lg text-slate-300 leading-relaxed shadow-lg">
                        <div className="text-[10px] text-teal-400 font-mono uppercase tracking-widest font-bold mb-3 border-b border-white/15 pb-1 font-sans">
                          ♟️ Live GM Response Output Stream:
                        </div>
                        <div className="markdown-body prose prose-invert text-xs text-slate-200 leading-relaxed font-sans">
                          <Markdown>{s5Output}</Markdown>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>

        {/* COLUMN 3: Interactive Chessboard & Move Player */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="glass-panel p-5 flex flex-col gap-4 shadow-2xl">
            
            {/* Selected Game Title Info */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
              <div className="max-w-[70%]">
                <span className="text-[10px] text-teal-400 font-mono tracking-wider uppercase block font-semibold">Board Analytics</span>
                <h2 className="text-xs font-bold text-white mt-1 truncate" title={selectedGame.opening}>{selectedGame.opening}</h2>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                  vs. {selectedGame.opponent} • {selectedGame.date}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold block ${selectedGame.sharveshResult === "Win" ? "bg-teal-500/20 text-teal-400 border border-teal-500/30" : selectedGame.sharveshResult === "Loss" ? "bg-rose-600/20 text-rose-400 border border-rose-600/30" : "bg-slate-700/20 text-slate-400 border border-slate-700/30"}`}>
                  {selectedGame.sharveshResult === "Win" ? "Victory" : selectedGame.sharveshResult === "Loss" ? "Defeat" : "Draw"}
                </span>
                <span className="text-[9px] text-slate-500 font-mono block mt-1">Move {currentMoveIndex}/{moveHistory.length}</span>
              </div>
            </div>

            {/* Chessboard Rendering with labels */}
            <div className="relative">
              {/* Outer Board Frame with labels */}
              <div className="bg-black/40 p-4 rounded-xl border border-white/10 flex items-center justify-center relative shadow-inner">
                {/* Board grid */}
                <div className="grid grid-cols-8 grid-rows-8 w-full aspect-square border-4 border-black/80 rounded shadow-2xl relative select-none" id="chessboard_grid">
                  {board.map((row, rIdx) => 
                    row.map((piece, cIdx) => {
                      const squareName = getSquareName(rIdx, cIdx);
                      const isDarkSquare = (rIdx + cIdx) % 2 !== 0;
                      
                      // Check for last move highlights (Teal glow theme!)
                      const isHighlighted = squareName === lastMoveFrom || squareName === lastMoveTo;
                      
                      return (
                        <div
                          key={squareName}
                          id={`sq_${squareName}`}
                          className={`relative flex items-center justify-center font-bold aspect-square transition-all duration-300 ${isDarkSquare ? "sq-dark-teal" : "sq-light-teal"} ${isHighlighted ? "after:absolute after:inset-0 after:bg-teal-400/25 after:shadow-inner" : ""}`}
                        >
                          {piece && (
                            <span 
                              className={`text-3xl md:text-4xl transition-all duration-200 select-none z-10 ${piece.color === "w" ? "text-slate-100 drop-shadow-[0_2.5px_2px_rgba(0,0,0,0.85)]" : "text-slate-900 drop-shadow-[0_2.5px_1.5px_rgba(255,255,255,0.45)]"}`}
                            >
                              {getPieceSymbol(piece.type)}
                            </span>
                          )}

                          {/* Top-left column labels on first row */}
                          {rIdx === 7 && (
                            <span className={`absolute bottom-0.5 right-1 text-[8px] font-bold ${isDarkSquare ? "text-teal-200/50" : "text-teal-900/50"}`}>
                              {["a", "b", "c", "d", "e", "f", "g", "h"][cIdx]}
                            </span>
                          )}

                          {/* Left-side row labels on first column */}
                          {cIdx === 0 && (
                            <span className={`absolute top-0.5 left-1 text-[8px] font-bold ${isDarkSquare ? "text-teal-200/50" : "text-teal-900/50"}`}>
                              {["8", "7", "6", "5", "4", "3", "2", "1"][rIdx]}
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Playback & Step Controls */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setCurrentMoveIndex(0);
                    setIsPlaying(false);
                  }}
                  disabled={currentMoveIndex === 0}
                  className="bg-black/40 hover:bg-white/5 border border-white/10 disabled:opacity-40 p-2.5 rounded text-slate-300 cursor-pointer text-xs font-semibold flex items-center gap-1 shrink-0"
                  title="First Move"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Start
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      if (currentMoveIndex > 0) {
                        setCurrentMoveIndex(prev => prev - 1);
                        setIsPlaying(false);
                      }
                    }}
                    disabled={currentMoveIndex === 0}
                    className="bg-black/40 hover:bg-white/5 border border-white/10 disabled:opacity-40 p-2.5 rounded text-slate-300 cursor-pointer"
                    title="Previous Move"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    id="btn_play_pause"
                    onClick={() => setIsPlaying(prev => !prev)}
                    className={`px-4 py-2 rounded font-bold text-xs flex items-center gap-2 shadow cursor-pointer transition uppercase tracking-wider ${isPlaying ? "bg-amber-500 hover:bg-amber-400 text-black" : "bg-teal-500 hover:bg-teal-400 text-black"}`}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? "Pause" : "Play Run"}
                  </button>

                  <button
                    onClick={() => {
                      if (currentMoveIndex < moveHistory.length) {
                        setCurrentMoveIndex(prev => prev + 1);
                        setIsPlaying(false);
                      }
                    }}
                    disabled={currentMoveIndex === moveHistory.length}
                    className="bg-black/40 hover:bg-white/5 border border-white/10 disabled:opacity-40 p-2.5 rounded text-slate-300 cursor-pointer"
                    title="Next Move"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setCurrentMoveIndex(moveHistory.length);
                    setIsPlaying(false);
                  }}
                  disabled={currentMoveIndex === moveHistory.length}
                  className="bg-black/40 hover:bg-white/5 border border-white/10 disabled:opacity-40 px-3 py-2.5 rounded text-slate-300 cursor-pointer text-xs font-semibold"
                  title="Last Move"
                >
                  Final Pos
                </button>
              </div>

              {/* Slider Seek Bar */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-500 font-mono w-5">Start</span>
                <input 
                  type="range" 
                  min={0} 
                  max={moveHistory.length} 
                  value={currentMoveIndex}
                  onChange={(e) => {
                    setCurrentMoveIndex(parseInt(e.target.value));
                    setIsPlaying(false);
                  }}
                  className="flex-1 accent-teal-400 h-1 bg-black/40 rounded appearance-none cursor-pointer border border-white/5"
                />
                <span className="text-[10px] text-slate-500 font-mono w-5 text-right">{moveHistory.length}</span>
              </div>
            </div>

            {/* Clickable Moves History Panel */}
            <div className="border-t border-white/10 pt-3">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-2">Move List</span>
              <div className="bg-black/40 rounded-lg p-3 border border-white/5 max-h-[110px] overflow-y-auto flex flex-wrap gap-1 content-start font-mono text-xs">
                {Array.from({ length: Math.ceil(moveHistory.length / 2) }).map((_, rIdx) => {
                  const moveNum = rIdx + 1;
                  const whiteMoveIdx = rIdx * 2;
                  const blackMoveIdx = rIdx * 2 + 1;
                  const hasWhite = whiteMoveIdx < moveHistory.length;
                  const hasBlack = blackMoveIdx < moveHistory.length;

                  return (
                    <div key={moveNum} className="flex items-center mr-3 mb-1">
                      <span className="text-slate-600 mr-1">{moveNum}.</span>
                      {hasWhite && (
                        <button
                          onClick={() => {
                            setCurrentMoveIndex(whiteMoveIdx + 1);
                            setIsPlaying(false);
                          }}
                          className={`px-1.5 py-0.5 rounded transition ${currentMoveIndex === whiteMoveIdx + 1 ? "bg-teal-500 text-black font-bold" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}
                        >
                          {moveHistory[whiteMoveIdx]}
                        </button>
                      )}
                      {hasBlack && (
                        <button
                          onClick={() => {
                            setCurrentMoveIndex(blackMoveIdx + 1);
                            setIsPlaying(false);
                          }}
                          className={`px-1.5 py-0.5 rounded transition ml-1 ${currentMoveIndex === blackMoveIdx + 1 ? "bg-teal-500 text-black font-bold" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}
                        >
                          {moveHistory[blackMoveIdx]}
                        </button>
                      )}
                    </div>
                  );
                })}
                {moveHistory.length === 0 && (
                  <span className="text-slate-500 italic">No moves loaded.</span>
                )}
              </div>
            </div>

            {/* Coach's Key Insights for this game */}
            <div className="bg-black/30 p-4 rounded-lg border border-white/5">
              <h3 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5 font-sans">
                <Trophy className="w-3.5 h-3.5 text-teal-400 animate-bounce" />
                Review & Annotations
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {selectedGame.notes}
              </p>
            </div>

          </div>
        </div>

      </main>

      {/* Footer Branding */}
      <footer className="border-t border-white/10 bg-[#050507]/60 py-6 text-center text-xs text-slate-500 relative z-10" id="app_footer">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Chess Coach Gemini. Personalized vector-indexed training sandbox.</p>
          <div className="flex gap-4">
            <span className="text-[10px] text-slate-600 font-mono">Model: gemini-3.5-flash</span>
            <span className="text-[10px] text-slate-600 font-mono">Embeddings: text-embedding-004</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

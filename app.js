const { useState, useEffect, useRef, useMemo } = React;

function makeIcon(glyph) {
  return function Icon({ className = "", title }) {
    return (
      <span
        aria-hidden="true"
        title={title}
        className={`inline-flex items-center justify-center leading-none select-none ${className}`}
      >
        {glyph}
      </span>
    );
  };
}

const Users = makeIcon("👥");
const QrCode = makeIcon("▦");
const Sparkles = makeIcon("✦");
const CheckCircle = makeIcon("✓");
const MapIcon = makeIcon("🗺");
const HeartHandshake = makeIcon("♡");
const Lock = makeIcon("🔒");
const Search = makeIcon("⌕");
const Coins = makeIcon("◉");
const Settings = makeIcon("⚙");
const PhoneForwarded = makeIcon("☎");
const X = makeIcon("✕");
const Eye = makeIcon("◔");
const EyeOff = makeIcon("◕");
const ZoomIn = makeIcon("＋");
const ZoomOut = makeIcon("－");
const Maximize = makeIcon("⬚");
const List = makeIcon("☰");
const Grid = makeIcon("▥");
const HelpCircle = makeIcon("?");

function App() {
  const [currentTab, setCurrentTab] = useState("map");
  const [roomStep, setRoomStep] = useState("create");
  const [relType, setRelType] = useState("직장동료");
  const [groupLabel, setGroupLabel] = useState("");
  const [participants, setParticipants] = useState([{ id: "u1", name: "나(김하니)" }]);

  const [mapStep, setMapStep] = useState("main");
  const [selectedNode, setSelectedNode] = useState(null);
  const [matchTargets, setMatchTargets] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [isProfileVisible, setIsProfileVisible] = useState(true);

  const [zoomLevel, setZoomLevel] = useState(0.8);
  const [viewMode, setViewMode] = useState("map");
  const [activeGroups, setActiveGroups] = useState(["g1", "g2", "g3", "pending"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredNodeId, setHoveredNodeId] = useState(null);

  const { groups, nodes: myNetwork, edges: networkEdges } = useMemo(() => {
    const centerX = 600;
    const centerY = 600;

    const definedGroups = [
      {
        id: "g1",
        name: "A프로젝트 TF",
        category: "직장동료",
        color: "text-green-600",
        badge: "bg-green-100 text-green-700 border-green-300",
        angle: Math.PI * 2 * 0.1,
        r: 250,
      },
      {
        id: "g2",
        name: "주말 러닝크루",
        category: "동호회",
        color: "text-orange-600",
        badge: "bg-orange-100 text-orange-700 border-orange-300",
        angle: Math.PI * 2 * 0.5,
        r: 250,
      },
      {
        id: "g3",
        name: "동네 베프들",
        category: "친구",
        color: "text-blue-600",
        badge: "bg-blue-100 text-blue-700 border-blue-300",
        angle: Math.PI * 2 * 0.8,
        r: 200,
      },
    ].map((g) => ({
      ...g,
      cx: centerX + Math.cos(g.angle) * g.r,
      cy: centerY + Math.sin(g.angle) * g.r,
    }));

    const nodes = [];
    const edges = [];
    const surnames = ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임", "한", "오", "서", "신", "권"];
    const names = ["민", "서", "지", "현", "우", "준", "영", "호", "수", "성", "재", "연", "하", "은", "진"];

    for (let i = 1; i <= 15; i += 1) {
      const numGroups = Math.random() > 0.8 ? 2 : 1;
      const shuffledGroups = [...definedGroups].sort(() => 0.5 - Math.random());
      const userGroups = shuffledGroups.slice(0, numGroups).map((g) => g.id);

      const primaryGroup = definedGroups.find((g) => g.id === userGroups[0]);
      const name = surnames[i % surnames.length] + names[(i * 3) % names.length] + names[(i * 7) % names.length];

      let sumX = 0;
      let sumY = 0;
      userGroups.forEach((gId) => {
        const g = definedGroups.find((grp) => grp.id === gId);
        sumX += g.cx;
        sumY += g.cy;
      });

      const baseX = sumX / userGroups.length;
      const baseY = sumY / userGroups.length;
      const spread = 80;
      const randAngle = Math.random() * Math.PI * 2;
      const randRadius = Math.random() * spread;

      nodes.push({
        id: `c${i}`,
        name: i === 1 ? "조멀티" : name,
        groups: i === 1 ? ["g1", "g2"] : userGroups,
        score: Math.floor(Math.random() * 30) + 70,
        badge: primaryGroup.badge,
        status: "checked",
        x: baseX + Math.cos(randAngle) * randRadius,
        y: baseY + Math.sin(randAngle) * randRadius,
      });
    }

    for (let i = 1; i <= 20; i += 1) {
      const name = surnames[(i + 5) % surnames.length] + names[(i * 2) % names.length] + names[(i * 4) % names.length];
      const outerRadius = 450 + Math.random() * 50;
      const randAngle = Math.random() * Math.PI * 2;

      nodes.push({
        id: `p${i}`,
        name,
        groups: ["pending"],
        score: "?",
        badge: "bg-gray-100 text-gray-500 border-gray-300 border-dashed",
        status: "pending",
        x: centerX + Math.cos(randAngle) * outerRadius,
        y: centerY + Math.sin(randAngle) * outerRadius,
      });
    }

    nodes.forEach((node) => {
      edges.push({ source: "me", target: node.id, type: node.status === "checked" ? "solid" : "dashed" });

      if (node.status === "checked") {
        const sameGroupNodes = nodes.filter(
          (n) => n.id !== node.id && n.status === "checked" && n.groups.some((g) => node.groups.includes(g)),
        );

        sameGroupNodes.forEach((target) => {
          if (Math.random() > 0.7) {
            edges.push({ source: node.id, target: target.id, type: "group" });
          }
        });
      }
    });

    return { groups: definedGroups, nodes, edges };
  }, []);

  const filteredNodes = useMemo(() => {
    return myNetwork.filter((node) => node.groups.some((g) => activeGroups.includes(g)) && node.name.includes(searchQuery));
  }, [myNetwork, activeGroups, searchQuery]);

  const mapContainerRef = useRef(null);

  useEffect(() => {
    if (currentTab === "map" && mapStep === "main" && viewMode === "map" && mapContainerRef.current) {
      const container = mapContainerRef.current;
      container.scrollLeft = (1200 * zoomLevel - container.clientWidth) / 2;
      container.scrollTop = (1200 * zoomLevel - container.clientHeight) / 2;
    }
  }, [currentTab, mapStep, viewMode, zoomLevel]);

  function handleZoom(direction) {
    setZoomLevel((prev) => {
      if (direction === "in") return Math.min(prev + 0.2, 1.5);
      if (direction === "out") return Math.max(prev - 0.2, 0.4);
      return 0.8;
    });
  }

  function toggleGroup(gId) {
    setActiveGroups((prev) => (prev.includes(gId) ? prev.filter((id) => id !== gId) : [...prev, gId]));
  }

  function switchTab(tab) {
    setCurrentTab(tab);
    if (tab === "room") {
      setRoomStep("create");
      setParticipants([{ id: "u1", name: "나(김하니)" }]);
    }
    if (tab === "map") {
      setMapStep("main");
      setSelectedNode(null);
      setMatchTargets([]);
    }
  }

  function isNodeConnected(nodeId) {
    if (!hoveredNodeId) return true;
    if (hoveredNodeId === "me") return true;
    if (nodeId === hoveredNodeId) return true;

    return networkEdges.some(
      (e) => (e.source === hoveredNodeId && e.target === nodeId) || (e.target === hoveredNodeId && e.source === nodeId),
    );
  }

  function isEdgeConnected(edge) {
    if (!hoveredNodeId) return true;
    return edge.source === hoveredNodeId || edge.target === hoveredNodeId;
  }

  return (
    <div className="flex h-screen bg-gray-900 font-sans items-center justify-center p-4">
      <div className="w-full max-w-[400px] h-[800px] max-h-full bg-gray-50 rounded-[2.5rem] shadow-2xl overflow-hidden relative border-8 border-gray-800 flex flex-col">
        <div className="bg-white pt-10 pb-4 px-6 shadow-sm z-30 flex justify-between items-center relative">
          <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            {currentTab === "room" ? "HANI 룸" : "내 관계지도"}
          </h1>
          <div className="flex items-center gap-3">
            {currentTab === "map" && mapStep === "main" && (
              <button
                onClick={() => setViewMode((prev) => (prev === "map" ? "list" : "map"))}
                className="bg-gray-100 p-2 rounded-full text-gray-700 hover:bg-gray-200 transition"
              >
                {viewMode === "map" ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
              </button>
            )}
            <button onClick={() => setShowSettings(true)} className="text-gray-400 hover:text-gray-800">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden bg-gray-50 relative flex flex-col pb-20">
          {showSettings && (
            <div className="absolute inset-0 bg-white z-50 p-6 flex flex-col animate-fade-in overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">설정</h2>
                <button onClick={() => setShowSettings(false)} className="bg-gray-100 p-2 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-purple-50 p-4 rounded-2xl mb-6">
                <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-2">
                  <PhoneForwarded className="w-4 h-4" /> 연락처 기반 1촌 추가 (상호 동의)
                </h3>
                <p className="text-xs text-purple-700 mb-3">
                  서로 번호가 저장되어 있고, 노출을 허용한 사람만 내 맵의 궤도에 미확인 1촌으로 추가됩니다.
                </p>
                <button className="w-full bg-purple-600 text-white py-3 rounded-xl text-sm font-bold shadow-sm">
                  연락처 동기화 갱신
                </button>
              </div>
              <div className="bg-white border border-gray-200 p-4 rounded-2xl">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    {isProfileVisible ? <Eye className="w-4 h-4 text-green-500" /> : <EyeOff className="w-4 h-4 text-red-500" />}
                    내 프로필 검색 허용
                  </h3>
                  <div
                    onClick={() => setIsProfileVisible(!isProfileVisible)}
                    className={`w-12 h-6 rounded-full flex items-center cursor-pointer transition-colors px-1 ${isProfileVisible ? "bg-green-500 justify-end" : "bg-gray-300 justify-start"}`}
                  >
                    <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">비활성화 시, 나 역시 남을 1촌으로 추가하거나 궁합을 볼 수 없습니다.</p>
              </div>
            </div>
          )}

          {currentTab === "map" && !showSettings && mapStep === "main" && (
            <>
              <div className="bg-white px-4 pb-3 shadow-sm z-20 flex flex-col gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="이름으로 검색..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                  <button
                    onClick={() => toggleGroup("pending")}
                    className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap border transition-colors flex items-center gap-1 ${activeGroups.includes("pending") ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-400 border-gray-200"}`}
                  >
                    <Lock className="w-3 h-3" /> 미확인 1촌
                  </button>
                  {groups.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => toggleGroup(g.id)}
                      className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap border transition-colors ${activeGroups.includes(g.id) ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-400 border-gray-200"}`}
                    >
                      {g.name}
                    </button>
                  ))}
                </div>
              </div>

              {viewMode === "map" && (
                <div className="flex-1 relative overflow-hidden bg-[#0f172a]" onClick={() => setHoveredNodeId(null)}>
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: "radial-gradient(#475569 1px, transparent 1px)", backgroundSize: "30px 30px" }}
                  ></div>

                  <div className="absolute top-2 left-2 z-20 bg-slate-800/80 backdrop-blur-sm p-2 rounded-lg border border-slate-700 text-[10px] text-slate-300 shadow-sm pointer-events-none">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>궁합 확인 완료
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-slate-500 border-2 border-slate-600 border-dashed opacity-50"></div>미확인 1촌
                    </div>
                  </div>

                  <div ref={mapContainerRef} className="w-full h-full overflow-auto relative scrollbar-hide">
                    <div
                      style={{
                        width: "1200px",
                        height: "1200px",
                        transform: `scale(${zoomLevel})`,
                        transformOrigin: "0 0",
                        transition: "transform 0.2s ease-out",
                      }}
                      className="relative"
                    >
                      <svg width="1200" height="1200" className="absolute inset-0 pointer-events-none z-0">
                        <circle cx="600" cy="600" r="450" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="10 10" />
                        <circle cx="600" cy="600" r="250" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="5 5" opacity="0.5" />

                        {networkEdges.map((edge, i) => {
                          const isEdgeActive = isEdgeConnected(edge);
                          if (!isEdgeActive && hoveredNodeId) return null;

                          const sourceNode = edge.source === "me" ? { x: 600, y: 600 } : filteredNodes.find((n) => n.id === edge.source);
                          const targetNode = edge.target === "me" ? { x: 600, y: 600 } : filteredNodes.find((n) => n.id === edge.target);

                          if (!sourceNode || !targetNode) return null;

                          const strokeColor = edge.type === "dashed" ? "#475569" : edge.type === "solid" ? "#94a3b8" : "#3b82f6";
                          const strokeWidth = edge.type === "solid" ? 2 : 1;
                          const strokeDasharray = edge.type === "dashed" ? "4 4" : "none";
                          const opacity = hoveredNodeId ? 0.8 : edge.type === "dashed" ? 0.2 : 0.5;

                          return (
                            <line
                              key={i}
                              x1={sourceNode.x}
                              y1={sourceNode.y}
                              x2={targetNode.x}
                              y2={targetNode.y}
                              stroke={strokeColor}
                              strokeWidth={strokeWidth}
                              strokeDasharray={strokeDasharray}
                              opacity={opacity}
                            />
                          );
                        })}
                      </svg>

                      <div
                        onMouseEnter={() => setHoveredNodeId("me")}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        className={`absolute w-[70px] h-[70px] rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 border-[4px] border-white shadow-[0_0_30px_rgba(168,85,247,0.5)] flex items-center justify-center font-bold text-white z-30 text-lg transition-all cursor-pointer ${hoveredNodeId && hoveredNodeId !== "me" ? "opacity-30 scale-95" : "opacity-100 scale-100"}`}
                        style={{ left: "565px", top: "565px" }}
                      >
                        나
                      </div>

                      {filteredNodes.map((node) => {
                        const isActive = isNodeConnected(node.id);
                        const isPending = node.status === "pending";

                        return (
                          <div
                            key={node.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedNode(node);
                              setMapStep("detail");
                            }}
                            onMouseEnter={() => setHoveredNodeId(node.id)}
                            onMouseLeave={() => setHoveredNodeId(null)}
                            className={`absolute flex flex-col items-center cursor-pointer transition-all duration-300 z-20
                                ${isActive ? "scale-100" : "scale-90 blur-[2px]"}
                                ${!isActive && hoveredNodeId ? "opacity-10" : isPending ? "opacity-50 hover:opacity-100" : "opacity-100"}
                              `}
                            style={{ left: `${node.x - 20}px`, top: `${node.y - 20}px` }}
                          >
                            <div
                              className={`w-[40px] h-[40px] rounded-full shadow-md flex items-center justify-center font-bold text-xs border-2
                                ${isPending ? "bg-slate-700 text-slate-300 border-slate-500 border-dashed" : `border-white ${node.badge}`}
                                ${hoveredNodeId === node.id ? "ring-4 ring-purple-400" : ""}`}
                            >
                              {isPending ? <HelpCircle className="w-4 h-4 opacity-50" /> : node.name.substring(0, 1)}
                            </div>
                            <div
                              className={`mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold shadow-sm border whitespace-nowrap transition-opacity
                                ${isPending ? "bg-slate-800 text-slate-400 border-slate-700" : "bg-white/95 text-gray-800 border-gray-200"}
                                ${zoomLevel < 0.6 && !isActive ? "opacity-0" : "opacity-100"}`}
                            >
                              {isPending ? "1촌 (미확인)" : node.name}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4 bg-slate-800/90 p-1.5 rounded-2xl shadow-lg border border-slate-700 flex flex-col gap-1 z-30">
                    <button onClick={() => handleZoom("in")} className="p-2.5 text-slate-300 hover:bg-slate-700 rounded-xl">
                      <ZoomIn className="w-5 h-5" />
                    </button>
                    <div className="w-full h-px bg-slate-700"></div>
                    <button onClick={() => handleZoom("reset")} className="p-2.5 text-slate-300 hover:bg-slate-700 rounded-xl">
                      <Maximize className="w-5 h-5" />
                    </button>
                    <div className="w-full h-px bg-slate-700"></div>
                    <button onClick={() => handleZoom("out")} className="p-2.5 text-slate-300 hover:bg-slate-700 rounded-xl">
                      <ZoomOut className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {currentTab === "map" && !showSettings && mapStep === "detail" && selectedNode && (
            <div className="p-4 h-full flex flex-col animate-fade-in bg-white pb-10 overflow-y-auto">
              <button onClick={() => setMapStep("main")} className="text-gray-500 text-sm mb-4">
                ← 맵으로 돌아가기
              </button>

              {selectedNode.status === "pending" ? (
                <div className="flex flex-col items-center mt-10">
                  <div className="w-24 h-24 rounded-full bg-gray-100 border-4 border-gray-200 border-dashed flex items-center justify-center mb-6 relative">
                    <Lock className="w-8 h-8 text-gray-400" />
                    <div className="absolute -bottom-2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded-full">미확인 1촌</div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedNode.name}님</h2>
                  <p className="text-gray-500 text-sm text-center mb-8 px-4 leading-relaxed">
                    연락처 동기화를 통해 추가된 지인입니다.
                    <br />
                    아직 나와의 궁합을 확인하지 않았습니다.
                  </p>

                  <div className="w-full bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-3xl border border-purple-100 relative overflow-hidden">
                    <div className="absolute inset-0 backdrop-blur-sm bg-white/40 flex flex-col items-center justify-center z-10">
                      <button className="bg-gray-900 text-white py-4 px-6 rounded-full font-bold shadow-xl flex items-center gap-2 hover:scale-105 transition">
                        궁합 확인하고 맵에 추가하기 <Coins className="w-4 h-4 text-yellow-400" /> 100
                      </button>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">우리의 상성 요약</h3>
                    <p className="text-sm text-gray-400 blur-[4px]">이 사람은 당신의 추진력을 완벽하게 보완해줄 수 있는 성향을...</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-gray-50 rounded-3xl p-6 shadow-sm border border-gray-100 text-center mb-6">
                    <div className={`w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold border-4 border-white shadow-sm ${selectedNode.badge}`}>
                      {selectedNode.name.charAt(0)}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedNode.name}</h2>
                    <p className="text-purple-600 font-bold mb-4">궁합 점수: {selectedNode.score}점</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {selectedNode.groups.map((gId) => {
                        const gInfo = groups.find((g) => g.id === gId);
                        return gInfo ? (
                          <span key={gId} className={`text-xs px-2 py-1 rounded-md font-medium border bg-white ${gInfo.color}`}>
                            {gInfo.name}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold shadow-md flex justify-center items-center gap-2">
                      정밀 궁합 해설 보기 <Coins className="w-4 h-4 text-yellow-400" /> 100
                    </button>
                    <button className="w-full bg-pink-50 text-pink-700 border border-pink-200 py-4 rounded-2xl font-bold flex justify-center items-center gap-2">
                      <HeartHandshake className="w-5 h-5" /> 다른 지인과 매칭해주기
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {currentTab === "room" && !showSettings && (
            <div className="flex-1 flex items-center justify-center flex-col p-6 text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-10 h-10 text-purple-600" />
              </div>
              <h2 className="text-xl font-bold mb-2">다자간 방 개설</h2>
              <p className="text-sm text-gray-500 mb-6">
                방을 만들어 궁합을 본 사람들은 내 지도에 그룹으로 추가됩니다.
              </p>
              <button onClick={() => switchTab("map")} className="bg-gray-900 text-white py-3 px-6 rounded-full font-bold">
                인간관계 맵으로 돌아가기
              </button>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 w-full bg-slate-900 border-t border-slate-800 flex justify-around items-center pb-6 pt-3 px-2 z-40">
          <button onClick={() => switchTab("room")} className={`flex flex-col items-center gap-1 w-1/2 ${currentTab === "room" ? "text-purple-400" : "text-slate-500"}`}>
            <Users className="w-6 h-6" />
            <span className="text-[10px] font-bold">다자간 방 생성</span>
          </button>
          <div className="w-[1px] h-8 bg-slate-700"></div>
          <button onClick={() => switchTab("map")} className={`flex flex-col items-center gap-1 w-1/2 ${currentTab === "map" ? "text-purple-400" : "text-slate-500"}`}>
            <MapIcon className="w-6 h-6" />
            <span className="text-[10px] font-bold">인간관계 맵</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

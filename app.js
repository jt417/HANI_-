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
const Activity = makeIcon("◌");
const LinkIcon = makeIcon("🔗");
const AlertTriangle = makeIcon("⚠");
const CheckCircle = makeIcon("✓");
const ChevronRight = makeIcon("›");
const MessageCircle = makeIcon("💬");
const ShieldAlert = makeIcon("🛡");
const MapIcon = makeIcon("🗺");
const UserPlus = makeIcon("＋");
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
const Filter = makeIcon("⎚");
const ArrowUpDown = makeIcon("↕");
const HelpCircle = makeIcon("?");
const ChevronLeft = makeIcon("‹");
const Info = makeIcon("ⓘ");
const Share2 = makeIcon("↗");
const Send = makeIcon("➤");
const CloudSun = makeIcon("⛅");
const Zap = makeIcon("⚡");
const Sun = makeIcon("☀");
const CloudRain = makeIcon("🌧");
const Flame = makeIcon("🔥");
const Crown = makeIcon("👑");
const Skull = makeIcon("☠");
const Gift = makeIcon("🎁");
const Bell = makeIcon("🔔");
const Camera = makeIcon("📷");
const FileText = makeIcon("📝");
const Trophy = makeIcon("🏆");
const CalendarDays = makeIcon("🗓");
const Swords = makeIcon("⚔");
const Award = makeIcon("🏅");
const Star = makeIcon("★");

const MapCanvas = ({
  nodes,
  groups,
  edges,
  activeGroups,
  searchQuery,
  zoomLevel,
  hoveredNodeId,
  setHoveredNodeId,
  onNodeClick,
  onMeClick,
  mapRef,
}) => {
  const filteredNodes = useMemo(() => {
    return nodes.filter((node) => node.groups.some((g) => activeGroups.includes(g)) && node.name.includes(searchQuery));
  }, [nodes, activeGroups, searchQuery]);

  function isNodeConnected(nodeId) {
    if (!hoveredNodeId) return true;
    if (hoveredNodeId === "me") return true;
    if (nodeId === hoveredNodeId) return true;
    return edges.some(
      (e) => (e.source === hoveredNodeId && e.target === nodeId) || (e.target === hoveredNodeId && e.source === nodeId),
    );
  }

  function isEdgeConnected(edge) {
    if (!hoveredNodeId) return true;
    return edge.source === hoveredNodeId || edge.target === hoveredNodeId;
  }

  return (
    <div className="flex-1 relative overflow-hidden bg-[#0f172a]" onClick={() => setHoveredNodeId(null)}>
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(#475569 1px, transparent 1px)", backgroundSize: "30px 30px" }}
      ></div>
      <div className="absolute top-2 left-2 z-20 bg-slate-800/80 backdrop-blur-sm p-2 rounded-lg border border-slate-700 text-[10px] text-slate-300 shadow-sm pointer-events-none space-y-1.5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>궁합 확인 완료
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-500 border-2 border-slate-600 border-dashed opacity-50"></div>미확인 1촌
        </div>
        <div className="border-t border-slate-600 pt-1 mt-1 flex gap-2">
          <span>☀️ 맑음</span>
          <span>☁️ 무난</span>
          <span>⚡ 주의</span>
        </div>
      </div>

      <div ref={mapRef} className="w-full h-full overflow-auto relative scrollbar-hide">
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

            {edges.map((edge, i) => {
              if (!isEdgeConnected(edge) && hoveredNodeId) return null;
              const sourceNode = edge.source === "me" ? { x: 600, y: 600 } : filteredNodes.find((n) => n.id === edge.source);
              const targetNode = edge.target === "me" ? { x: 600, y: 600 } : filteredNodes.find((n) => n.id === edge.target);
              if (!sourceNode || !targetNode) return null;

              const strokeColor = edge.type === "dashed" ? "#475569" : edge.type === "solid" ? "#94a3b8" : "#3b82f6";
              const strokeWidth = edge.type === "solid" ? 2 : 1;
              const strokeDasharray = edge.type === "dashed" ? "4 4" : "none";
              const opacity = hoveredNodeId ? 0.8 : edge.type === "dashed" ? 0.2 : 0.4;

              return (
                <line
                  key={`edge-${i}`}
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDasharray}
                  opacity={opacity}
                  style={{ transition: "opacity 0.2s" }}
                />
              );
            })}
          </svg>

          <div
            onClick={(e) => {
              e.stopPropagation();
              onMeClick();
            }}
            onMouseEnter={() => setHoveredNodeId("me")}
            onMouseLeave={() => setHoveredNodeId(null)}
            className={`absolute w-[70px] h-[70px] rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 border-[4px] border-white shadow-[0_0_30px_rgba(168,85,247,0.5)] flex flex-col items-center justify-center font-bold text-white z-30 transition-all cursor-pointer ${hoveredNodeId && hoveredNodeId !== "me" ? "opacity-30 scale-95" : "opacity-100 scale-100 hover:scale-110"}`}
            style={{ left: "565px", top: "565px" }}
          >
            <span className="text-lg">나</span>
            <Crown className="w-3 h-3 text-yellow-300 absolute -top-1.5 -right-1.5 drop-shadow-md" />
          </div>

          {filteredNodes.map((node) => {
            const isActive = isNodeConnected(node.id);
            const isPending = node.status === "pending";
            const weatherIcon =
              node.weather === "sun" ? "☀️" : node.weather === "cloud" ? "☁️" : node.weather === "lightning" ? "⚡" : "";

            return (
              <div
                key={node.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onNodeClick(node);
                }}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                className={`absolute flex flex-col items-center cursor-pointer transition-all duration-300 z-20
                  ${isActive ? "scale-100" : "scale-90 blur-[2px]"}
                  ${!isActive && hoveredNodeId ? "opacity-10" : isPending ? "opacity-50 hover:opacity-100" : "opacity-100"}
                `}
                style={{ left: `${node.x - 20}px`, top: `${node.y - 20}px` }}
              >
                <div className="relative">
                  <div
                    className={`w-[40px] h-[40px] rounded-full shadow-md flex items-center justify-center font-bold text-xs border-2
                    ${isPending ? "bg-slate-700 text-slate-300 border-slate-500 border-dashed" : `border-white ${node.badge}`}
                    ${hoveredNodeId === node.id ? "ring-4 ring-purple-400" : ""}`}
                  >
                    {isPending ? <HelpCircle className="w-4 h-4 opacity-50" /> : node.name.substring(0, 1)}
                  </div>
                  {!isPending && (
                    <div className="absolute -top-1 -right-2 bg-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center shadow-sm border border-gray-100">
                      {weatherIcon}
                    </div>
                  )}
                </div>
                <div
                  className={`mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold shadow-sm border whitespace-nowrap transition-opacity
                  ${isPending ? "bg-slate-800 text-slate-400 border-slate-700" : "bg-white/95 text-gray-800 border-gray-200"}
                  ${zoomLevel < 0.6 && !isActive ? "opacity-0" : "opacity-100"}`}
                >
                  {isPending ? "미확인 1촌" : node.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState("map");
  const [toast, setToast] = useState(null);
  const [points, setPoints] = useState(1280);

  const [roomStep, setRoomStep] = useState("landing");
  const [roomForm, setRoomForm] = useState({ relationType: "친구", roomName: "", entryMethod: "qr", maxMembers: 5 });
  const [participants, setParticipants] = useState([{ id: "me", name: "나(김하니)", role: "host", ready: true, isGhost: false }]);
  const [joinCode, setJoinCode] = useState("");
  const [showGhostModal, setShowGhostModal] = useState(false);
  const [ghostName, setGhostName] = useState("");

  const [mapStep, setMapStep] = useState("main");
  const [selectedNode, setSelectedNode] = useState(null);
  const [matchTab, setMatchTab] = useState("map");
  const [matchTarget, setMatchTarget] = useState(null);
  const [newPersonForm, setNewPersonForm] = useState({ name: "", relation: "소개팅", hasSaju: true });
  const [memoText, setMemoText] = useState("");

  const [zoomLevel, setZoomLevel] = useState(0.8);
  const [viewMode, setViewMode] = useState("map");
  const [activeGroups, setActiveGroups] = useState(["g1", "g2", "g3", "pending"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const mapRef = useRef(null);

  const [showSettings, setShowSettings] = useState(false);
  const [isProfileVisible, setIsProfileVisible] = useState(true);
  const [showDailyWeather, setShowDailyWeather] = useState(false);
  const [showShareTicket, setShowShareTicket] = useState(false);
  const [showTriageReport, setShowTriageReport] = useState(false);
  const [showAnonymousHint, setShowAnonymousHint] = useState(false);
  const [hintRevealed, setHintRevealed] = useState(false);
  const [showMyProfile, setShowMyProfile] = useState(false);
  const [showWrappedReport, setShowWrappedReport] = useState(false);
  const [showCalendarSync, setShowCalendarSync] = useState(false);
  const [showGroupMatch, setShowGroupMatch] = useState(false);
  const [groupMatchStep, setGroupMatchStep] = useState("select");
  const [targetGroupMatch, setTargetGroupMatch] = useState(null);

  const [groups, setGroups] = useState([]);
  const [nodes, setNodes] = useState([]);

  function showToastMessage(message) {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }

  function handleDeduct(cost, onSuccess) {
    if (points >= cost) {
      setPoints((p) => p - cost);
      onSuccess();
    } else {
      showToastMessage("포인트가 부족합니다. 충전 페이지로 이동합니다.");
    }
  }

  useEffect(() => {
    const centerX = 600;
    const centerY = 600;
    const initialGroups = [
      { id: "g1", name: "A프로젝트 TF", category: "직장동료", color: "text-green-600", badge: "bg-green-100 text-green-700 border-green-300", angle: Math.PI * 2 * 0.1, r: 250 },
      { id: "g2", name: "주말 러닝크루", category: "동호회", color: "text-orange-600", badge: "bg-orange-100 text-orange-700 border-orange-300", angle: Math.PI * 2 * 0.5, r: 250 },
      { id: "g3", name: "동네 베프들", category: "친구", color: "text-blue-600", badge: "bg-blue-100 text-blue-700 border-blue-300", angle: Math.PI * 2 * 0.8, r: 200 },
    ].map((g) => ({ ...g, cx: centerX + Math.cos(g.angle) * g.r, cy: centerY + Math.sin(g.angle) * g.r }));

    const initialNodes = [
      {
        id: "c1",
        name: "조멀티",
        groups: ["g1", "g2"],
        score: 91,
        status: "checked",
        weather: "sun",
        tags: ["대화 잘 통함", "속도감 좋음", "같이 일하기 좋음"],
        summary: "추진력과 실행력이 잘 맞는 관계",
        detailSummary: "서로 판단이 빠르고 행동 전환이 빨라 함께 프로젝트를 밀어붙일 때 시너지가 큽니다. 일과 놀이 모두 완벽한 호흡을 자랑합니다.",
        roleLabel: "연결자",
        relationTypeHint: "직장동료/친구 모두 적합",
        history: "23년 5월 A프로젝트에서 첫 추가됨",
        badge: "bg-green-100 text-green-700 border-green-300",
        memo: "커피는 아아만 마심. MBTI는 ENFP.",
      },
      {
        id: "c2",
        name: "김서하",
        groups: ["g3"],
        score: 84,
        status: "checked",
        weather: "cloud",
        tags: ["정서적 안정", "무난한 흐름", "오래 가는 관계"],
        summary: "편안하고 지속성이 높은 관계",
        detailSummary: "감정 소모가 적고, 시간이 지날수록 편안함이 쌓이는 타입입니다. 가끔은 새로운 자극을 주는 활동이 필요합니다.",
        roleLabel: "완충자",
        relationTypeHint: "친구/가족형",
        history: "24년 1월 동네 베프 방에서 추가됨",
        badge: "bg-blue-100 text-blue-700 border-blue-300",
        memo: "",
      },
      {
        id: "c3",
        name: "박준영",
        groups: ["g1"],
        score: 65,
        status: "checked",
        weather: "lightning",
        tags: ["경쟁심", "긴장감", "실력 인정"],
        summary: "협업은 좋지만 주도권 충돌 가능성 있음",
        detailSummary: "성과를 낼 때는 좋지만, 책임 범위가 겹치면 긴장감이 높아질 수 있습니다. 업무 분담을 명확히 하는 것이 핵심입니다.",
        roleLabel: "경쟁자",
        relationTypeHint: "직장동료형",
        history: "23년 5월 A프로젝트에서 첫 추가됨",
        badge: "bg-green-100 text-green-700 border-green-300",
        memo: "",
      },
    ];

    const surnames = ["이", "최", "정", "강", "윤", "장", "임", "한", "오", "서", "신", "권"];
    const names = ["민", "지", "현", "우", "영", "호", "수", "성", "재", "연", "은", "진"];
    for (let i = 4; i <= 15; i += 1) {
      const numGroups = Math.random() > 0.8 ? 2 : 1;
      const shuffledGroups = [...initialGroups].sort(() => 0.5 - Math.random());
      const userGroups = shuffledGroups.slice(0, numGroups).map((g) => g.id);
      const primaryGroup = initialGroups.find((g) => g.id === userGroups[0]);
      const name = surnames[i % surnames.length] + names[(i * 3) % names.length] + names[(i * 7) % names.length];

      initialNodes.push({
        id: `c${i}`,
        name,
        groups: userGroups,
        score: Math.floor(Math.random() * 30) + 60,
        status: "checked",
        weather: Math.random() > 0.6 ? "sun" : Math.random() > 0.5 ? "cloud" : "lightning",
        tags: ["무난한 관계", "적당한 거리감"],
        summary: "크게 부딪힘 없이 유지되는 지인 관계",
        detailSummary: "서로 선을 지키며 원만하게 소통할 수 있는 긍정적인 관계입니다.",
        roleLabel: "참여자",
        relationTypeHint: "일반 지인",
        history: "과거 궁합 이력 있음",
        badge: primaryGroup.badge,
        memo: "",
      });
    }

    initialNodes.forEach((node) => {
      let sumX = 0;
      let sumY = 0;
      node.groups.forEach((gId) => {
        const g = initialGroups.find((grp) => grp.id === gId);
        sumX += g.cx;
        sumY += g.cy;
      });
      const baseX = sumX / node.groups.length;
      const baseY = sumY / node.groups.length;
      const randAngle = Math.random() * Math.PI * 2;
      const randRadius = Math.random() * 80;
      node.x = baseX + Math.cos(randAngle) * randRadius;
      node.y = baseY + Math.sin(randAngle) * randRadius;
    });

    for (let i = 1; i <= 15; i += 1) {
      const name = i === 1 ? "이은진" : surnames[(i + 5) % surnames.length] + names[(i * 2) % names.length] + names[(i * 4) % names.length];
      const outerRadius = 450 + Math.random() * 50;
      const randAngle = Math.random() * Math.PI * 2;
      initialNodes.push({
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

    setGroups(initialGroups);
    setNodes(initialNodes);
  }, []);

  const edges = useMemo(() => {
    const edgeList = [];
    nodes.forEach((node) => {
      if (node.status === "checked") {
        edgeList.push({ source: "me", target: node.id, type: "solid" });
        nodes
          .filter((n) => n.id !== node.id && n.status === "checked" && n.groups.some((g) => node.groups.includes(g)))
          .forEach((target) => {
            if (Math.random() > 0.6) edgeList.push({ source: node.id, target: target.id, type: "group" });
          });
      } else {
        edgeList.push({ source: "me", target: node.id, type: "dashed" });
      }
    });
    return edgeList;
  }, [nodes]);

  useEffect(() => {
    if (activeTab === "room" && roomStep === "analyzing") {
      const timer = setTimeout(() => setRoomStep("result"), 3000);
      return () => clearTimeout(timer);
    }
  }, [activeTab, roomStep]);

  useEffect(() => {
    if (activeTab === "map" && mapStep === "main" && viewMode === "map" && mapRef.current) {
      mapRef.current.scrollLeft = (1200 * zoomLevel - mapRef.current.clientWidth) / 2;
      mapRef.current.scrollTop = (1200 * zoomLevel - mapRef.current.clientHeight) / 2;
    }
  }, [activeTab, mapStep, zoomLevel, viewMode]);

  function handleAddSamples() {
    setParticipants([
      { id: "me", name: "나(김하니)", role: "host", ready: true, isGhost: false },
      { id: "c1", name: "조멀티", role: "member", ready: true, isGhost: false },
      { id: "c2", name: "김서하", role: "member", ready: true, isGhost: false },
      { id: "c3", name: "박준영", role: "member", ready: true, isGhost: false },
    ]);
  }

  function handleAddGhost() {
    if (!ghostName.trim()) return;
    setParticipants([...participants, { id: `ghost_${Date.now()}`, name: ghostName, role: "member", ready: true, isGhost: true }]);
    setShowGhostModal(false);
    setGhostName("");
  }

  function handleSaveRoomToMap() {
    const newGroupId = `g_room_${Date.now()}`;
    const newGroup = {
      id: newGroupId,
      name: roomForm.roomName || "새로운 모임",
      category: roomForm.relationType,
      color: "text-purple-600",
      badge: "bg-purple-100 text-purple-700 border-purple-300",
      angle: Math.random() * Math.PI * 2,
      r: 200,
      cx: 600 + (Math.random() * 200 - 100),
      cy: 600 + (Math.random() * 200 - 100),
    };
    setGroups([...groups, newGroup]);
    setActiveGroups([...activeGroups, newGroupId]);

    const participantIds = participants.filter((p) => !p.isGhost).map((p) => p.id);
    const updatedNodes = nodes.map((n) => {
      if (participantIds.includes(n.id)) return { ...n, groups: [...n.groups, newGroupId], status: "checked" };
      return n;
    });
    setNodes(updatedNodes);
    showToastMessage("관계지도에 저장되었습니다");
    setActiveTab("map");
    setMapStep("main");
  }

  function handleUnlockPending() {
    handleDeduct(100, () => {
      const updatedNodes = nodes.map((n) => {
        if (n.id === selectedNode.id) {
          const unlockedNode = {
            ...n,
            status: "checked",
            score: 85,
            groups: ["g1"],
            badge: "bg-blue-100 text-blue-700 border-blue-300",
            weather: "sun",
            tags: ["새로운 인연", "신선한 자극"],
            summary: "최근 연락처 기반으로 이어진 긍정적인 관계",
            detailSummary: "아직 깊은 관계는 아니지만 서로에게 좋은 영향을 줄 수 있습니다.",
            roleLabel: "조력자",
            relationTypeHint: "지인",
            history: "오늘 새롭게 해금됨",
            memo: "",
          };
          setSelectedNode(unlockedNode);
          return unlockedNode;
        }
        return n;
      });
      setNodes(updatedNodes);
      showToastMessage(`${selectedNode.name}님과의 궁합이 정식으로 추가되었습니다!`);
    });
  }

  function handleMatch() {
    handleDeduct(200, () => {
      setMapStep("match_result");
    });
  }

  function handleRevealHint() {
    handleDeduct(300, () => {
      setHintRevealed(true);
    });
  }

  function handleGroupMatch() {
    handleDeduct(300, () => {
      setGroupMatchStep("result");
    });
  }

  function switchTab(tab) {
    setActiveTab(tab);
    if (tab === "room") {
      setRoomStep("landing");
      setParticipants([{ id: "me", name: "나(김하니)", role: "host", ready: true, isGhost: false }]);
    }
    if (tab === "map") {
      setMapStep("main");
      setSelectedNode(null);
      setMatchTarget(null);
      setMatchTab("map");
    }
    setShowSettings(false);
  }

  function renderRoom() {
    if (roomStep === "landing") {
      return (
        <div className="flex flex-col h-full items-center justify-center p-6 text-center animate-fade-in bg-white">
          <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-purple-100">
            <Users className="w-12 h-12 text-purple-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">다자간 방</h2>
          <p className="text-gray-500 text-sm mb-12 leading-relaxed">
            친구, 연인, 동료와 함께 보는 관계 궁합
            <br />
            여러 사람의 흐름을 한 번에 분석해보세요
          </p>
          <button onClick={() => setRoomStep("create")} className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg mb-3 hover:bg-purple-700 transition">방 만들기</button>
          <button onClick={() => setRoomStep("join")} className="w-full bg-white border border-gray-200 text-gray-700 font-bold py-4 rounded-xl shadow-sm hover:bg-gray-50 transition">참여 코드 입력</button>
        </div>
      );
    }

    if (roomStep === "create") {
      const isCouple = ["연인/부부", "썸"].includes(roomForm.relationType);
      return (
        <div className="p-6 flex flex-col h-full animate-fade-in bg-white overflow-y-auto">
          <button onClick={() => setRoomStep("landing")} className="mb-4 text-gray-500 flex items-center gap-1 text-sm">
            <ChevronLeft className="w-4 h-4" /> 뒤로
          </button>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">방 만들기</h2>
          <div className="flex-1 space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">관계 유형</label>
              <div className="flex flex-wrap gap-2">
                {["친구", "연인/부부", "썸", "직장동료", "가족"].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      const isCoupleType = ["연인/부부", "썸"].includes(type);
                      setRoomForm({ ...roomForm, relationType: type, maxMembers: isCoupleType ? 2 : Math.max(roomForm.maxMembers, 2) });
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${roomForm.relationType === type ? "bg-gray-900 border-gray-900 text-white shadow-md" : "bg-white border-gray-200 text-gray-600"}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">방 이름 (선택)</label>
              <input type="text" placeholder="예: 주말 번개 모임" className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-500 transition-colors" value={roomForm.roomName} onChange={(e) => setRoomForm({ ...roomForm, roomName: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">참여 방식</label>
                <div className="flex bg-gray-100 rounded-xl p-1">
                  <button onClick={() => setRoomForm({ ...roomForm, entryMethod: "qr" })} className={`flex-1 text-sm py-2 rounded-lg font-medium ${roomForm.entryMethod === "qr" ? "bg-white shadow-sm text-purple-600" : "text-gray-500"}`}>QR 방</button>
                  <button onClick={() => setRoomForm({ ...roomForm, entryMethod: "code" })} className={`flex-1 text-sm py-2 rounded-lg font-medium ${roomForm.entryMethod === "code" ? "bg-white shadow-sm text-purple-600" : "text-gray-500"}`}>참여 코드</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">최대 인원 ({roomForm.maxMembers}명)</label>
                {isCouple ? (
                  <div className="bg-pink-50 border border-pink-200 text-pink-600 text-[11px] p-2.5 rounded-xl font-bold mt-1 text-center">
                    연인·썸은 1:1(2명)만
                    <br />
                    가능합니다
                  </div>
                ) : (
                  <>
                    <input type="range" min="2" max="5" value={roomForm.maxMembers} onChange={(e) => setRoomForm({ ...roomForm, maxMembers: parseInt(e.target.value, 10) })} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-3" />
                    <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                      <span>2명</span>
                      <span>5명</span>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 border border-purple-100 flex gap-3">
              <Info className="w-5 h-5 text-purple-600 shrink-0" />
              <p className="text-xs text-purple-800 leading-relaxed">참여하는 멤버들의 사주 정보를 바탕으로 이 그룹만의 고유한 역할 분포와 시너지를 분석합니다.</p>
            </div>
          </div>
          <button onClick={() => { setRoomStep("lobby"); setParticipants([{ id: "me", name: "나(김하니)", role: "host", ready: true, isGhost: false }]); }} className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg mb-4 hover:bg-purple-700 transition mt-4">방 생성</button>
        </div>
      );
    }

    if (roomStep === "join") {
      return (
        <div className="p-6 flex flex-col h-full animate-fade-in bg-white">
          <button onClick={() => setRoomStep("landing")} className="mb-4 text-gray-500 flex items-center gap-1 text-sm">
            <ChevronLeft className="w-4 h-4" /> 뒤로
          </button>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">참여 코드 입력</h2>
          <div className="flex-1">
            <input type="text" placeholder="참여 코드 6자리 입력" className="w-full border border-gray-300 rounded-xl px-4 py-4 text-center text-xl font-mono tracking-widest uppercase bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-500 transition-colors mb-4" value={joinCode} onChange={(e) => setJoinCode(e.target.value)} />

            {joinCode.length >= 6 ? (
              <div className="animate-fade-in-up">
                <label className="block text-sm font-bold text-gray-800 mb-2 mt-4">내 이름 입력</label>
                <input type="text" placeholder="이름을 입력하세요" className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:outline-none focus:border-purple-500 transition-colors mb-6" defaultValue="참여자 2" />
                <button onClick={() => setRoomStep("lobby")} className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-purple-700 transition">입장하기</button>
              </div>
            ) : (
              <button onClick={() => { setJoinCode("AB23XZ"); setRoomStep("lobby"); }} className="w-full bg-white border border-purple-200 text-purple-600 font-bold py-4 rounded-xl shadow-sm hover:bg-purple-50 transition mt-2">샘플 코드로 자동 입장</button>
            )}
          </div>
        </div>
      );
    }

    if (roomStep === "lobby") {
      return (
        <div className="p-6 flex flex-col h-full animate-fade-in bg-gray-50 relative">
          {showGhostModal && (
            <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
              <div className="bg-white rounded-3xl p-6 w-full shadow-2xl animate-fade-in-up">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-indigo-500" /> 가상 멤버(Ghost) 추가
                </h3>
                <p className="text-xs text-gray-500 mb-4">그 자리에 없는 연예인이나 친구를 가상으로 모임에 끼워넣어 보세요!</p>
                <input type="text" placeholder="예: 차은우" className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-4 focus:outline-none focus:border-indigo-500" value={ghostName} onChange={(e) => setGhostName(e.target.value)} />
                <div className="flex gap-2">
                  <button onClick={() => setShowGhostModal(false)} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold">취소</button>
                  <button onClick={handleAddGhost} className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold">추가하기</button>
                </div>
              </div>
            </div>
          )}

          <div className="text-center mb-6">
            <span className="bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full font-bold mb-3 inline-block">{roomForm.relationType}</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{roomForm.roomName || "새로운 모임"}</h2>

            {roomForm.entryMethod === "qr" ? (
              <div className="w-32 h-32 bg-white rounded-2xl shadow-sm border border-gray-200 mx-auto flex items-center justify-center mb-2 p-2">
                <QrCode className="w-full h-full text-gray-800" />
              </div>
            ) : (
              <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-200 inline-block mb-2">
                <p className="font-mono font-bold text-purple-600 tracking-widest text-2xl">AB23XZ</p>
              </div>
            )}
          </div>

          <div className="flex-1 bg-white rounded-3xl p-5 shadow-sm border border-gray-100 overflow-y-auto mb-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 text-sm">
                참여자 <span className="text-purple-600">({participants.length}/{roomForm.maxMembers}명)</span>
              </h3>
              <div className="flex gap-1">
                <button onClick={() => setShowGhostModal(true)} className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-1 rounded font-bold border border-indigo-100 hover:bg-indigo-100">+ 가상멤버</button>
                <button onClick={handleAddSamples} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded hover:bg-gray-200">샘플 세팅</button>
              </div>
            </div>
            <div className="space-y-3">
              {participants.map((p) => (
                <div key={p.id} className={`flex items-center gap-3 p-3 rounded-xl border ${p.isGhost ? "bg-indigo-50 border-indigo-200 border-dashed" : "bg-gray-50 border-gray-100"}`}>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-200 to-indigo-200 flex items-center justify-center text-purple-800 font-bold">{p.name.charAt(0)}</div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-800 text-sm">
                      {p.name} {p.isGhost && <span className="text-[9px] bg-indigo-200 text-indigo-800 px-1 rounded ml-1">가상</span>}
                    </p>
                    {p.role === "host" && <span className="text-[10px] bg-purple-600 text-white px-1.5 py-0.5 rounded shadow-sm mt-1 inline-block">방장</span>}
                  </div>
                  {p.ready ? <CheckCircle className="w-5 h-5 text-green-500" /> : <span className="text-xs text-gray-400">준비 중</span>}
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              if (participants.length < 2) showToastMessage("2명 이상 참여해야 분석할 수 있어요");
              else setRoomStep("analyzing");
            }}
            className={`w-full font-bold py-4 rounded-xl shadow-lg transition-colors ${participants.length >= 2 ? "bg-gray-900 text-white hover:bg-black" : "bg-gray-300 text-gray-500"}`}
          >
            궁합 분석 시작
          </button>
        </div>
      );
    }

    if (roomStep === "analyzing") {
      return (
        <div className="flex flex-col h-full items-center justify-center bg-gray-900 text-white p-6 animate-pulse">
          <Sparkles className="w-16 h-16 text-purple-400 mb-6" />
          <h2 className="text-xl font-bold mb-8 text-center">
            참여자 간 상호작용을
            <br />
            분석 중...
          </h2>
          <div className="space-y-4 text-sm text-gray-400 text-left w-[200px]">
            <p className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" /> 오행 균형 분석 완료
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" /> 관계 쌍 비교 완료
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" /> 그룹 역할 계산 완료
            </p>
            <p className="flex items-center gap-2 opacity-60">
              <Activity className="w-4 h-4 text-purple-400" /> 관계도 생성 완료...
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-gray-100 flex-1 overflow-y-auto pb-24 animate-fade-in relative">
        <div className="p-4 space-y-4">
          <div className="bg-gradient-to-br from-purple-900 to-indigo-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Activity className="w-32 h-32" />
            </div>
            <div className="flex justify-between items-start mb-4">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">활발형 모임</span>
              <button onClick={() => setShowShareTicket(true)} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition flex items-center gap-1 text-[10px] pr-3">
                <Camera className="w-3.5 h-3.5 ml-1" /> 스토리 공유
              </button>
            </div>
            <h2 className="text-3xl font-bold mb-1">팀 시너지 82점</h2>
            <div className="mt-4 space-y-1 text-purple-200 text-sm">
              <p className="flex justify-between">
                <span>갈등 리스크</span> <span className="font-bold text-yellow-300">중간</span>
              </p>
              <p className="flex justify-between">
                <span>대화 궁합</span> <span className="font-bold text-white">87점</span>
              </p>
              <p className="flex justify-between">
                <span>감정 소모도</span> <span className="font-bold text-green-300">낮음</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-2xl border border-yellow-200 shadow-sm relative overflow-hidden">
              <Crown className="w-8 h-8 text-yellow-200 absolute -bottom-1 -right-1" />
              <p className="text-[10px] text-yellow-600 font-bold mb-1">🏆 최고 시너지</p>
              <p className="font-bold text-gray-800 text-sm">나 ↔ 조멀티</p>
              <p className="text-[10px] text-gray-500 mt-1">오늘 술값 내면 좋은 쌍</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-rose-50 p-4 rounded-2xl border border-red-200 shadow-sm relative overflow-hidden">
              <Skull className="w-8 h-8 text-red-100 absolute -bottom-1 -right-1" />
              <p className="text-[10px] text-red-500 font-bold mb-1">💣 최대 갈등</p>
              <p className="font-bold text-gray-800 text-sm">나 ↔ 박준영</p>
              <p className="text-[10px] text-gray-500 mt-1">오늘 옆자리 착석 금지</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-600" /> 그룹 내 역할 분포
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-purple-50 p-3 rounded-xl border border-purple-100">
                <p className="text-xs text-purple-600 font-bold mb-1">🔥 추진자</p>
                <p className="font-bold text-gray-800 text-sm">나(김하니)</p>
              </div>
              <div className="bg-green-50 p-3 rounded-xl border border-green-100">
                <p className="text-xs text-green-600 font-bold mb-1">🔗 연결자</p>
                <p className="font-bold text-gray-800 text-sm">조멀티</p>
              </div>
              <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                <p className="text-xs text-blue-600 font-bold mb-1">🛡️ 완충자</p>
                <p className="font-bold text-gray-800 text-sm">김서하</p>
              </div>
              <div className="bg-orange-50 p-3 rounded-xl border border-orange-100">
                <p className="text-xs text-orange-600 font-bold mb-1">⚖️ 현실조정자</p>
                <p className="font-bold text-gray-800 text-sm">박준영</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-3 px-1">1:1 관계 분석</h3>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              <div className="min-w-[240px] bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <p className="font-bold text-gray-800 mb-1">
                  나 <span className="text-gray-400 text-xs">↔</span> 조멀티
                </p>
                <div className="flex gap-1 mb-2">
                  {["실행 시너지", "빠른 템포"].map((t, i) => (
                    <span key={i} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">둘은 일이든 놀이든 금방 판을 만들고 움직이는 조합입니다.</p>
                <div className="flex justify-between text-xs mb-1 font-bold text-purple-600">
                  <span>어울림</span>
                  <span>88점</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-1">
                  <div className="w-[88%] h-full bg-purple-500"></div>
                </div>
              </div>
              <div className="min-w-[240px] bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <p className="font-bold text-gray-800 mb-1">
                  나 <span className="text-gray-400 text-xs">↔</span> 김서하
                </p>
                <div className="flex gap-1 mb-2">
                  {["정서 안정", "편안함"].map((t, i) => (
                    <span key={i} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">서로를 무리하게 밀어붙이지 않아 오래 보기 편한 조합입니다.</p>
                <div className="flex justify-between text-xs mb-1 font-bold text-blue-600">
                  <span>어울림</span>
                  <span>80점</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-1">
                  <div className="w-[80%] h-full bg-blue-500"></div>
                </div>
              </div>
              <div className="min-w-[240px] bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <p className="font-bold text-gray-800 mb-1">
                  나 <span className="text-gray-400 text-xs">↔</span> 박준영
                </p>
                <div className="flex gap-1 mb-2">
                  {["실력 경쟁", "긴장감"].map((t, i) => (
                    <span key={i} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">목표를 향해 달릴 때 강하지만, 리더십이 겹치면 피곤해질 수 있습니다.</p>
                <div className="flex justify-between text-xs mb-1 font-bold text-orange-600">
                  <span>어울림</span>
                  <span>68점</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-1">
                  <div className="w-[68%] h-full bg-orange-500"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 pb-6">
            <button onClick={handleSaveRoomToMap} className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl shadow-lg mb-3 hover:bg-black transition-colors">이 그룹을 내 관계지도에 저장</button>
            <button onClick={() => handleDeduct(300, () => showToastMessage("정밀 그룹 해설이 해금되었습니다!"))} className="w-full bg-white border border-gray-200 text-gray-800 font-bold py-4 rounded-xl shadow-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
              정밀 그룹 해설 열기 <Coins className="w-4 h-4 text-yellow-500" /> 300
            </button>
          </div>
        </div>
      </div>
    );
  }

  function renderMapDetail() {
    if (!selectedNode) return null;
    const isPending = selectedNode.status === "pending";

    if (isPending) {
      return (
        <div className="p-4 h-full flex flex-col animate-fade-in bg-white pb-10 overflow-y-auto">
          <button onClick={() => setMapStep("main")} className="text-gray-500 text-sm mb-4 flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> 맵으로 돌아가기
          </button>
          <div className="flex flex-col items-center mt-6">
            <div className="w-24 h-24 rounded-full bg-gray-50 border-4 border-gray-200 border-dashed flex items-center justify-center mb-6 relative">
              <Lock className="w-8 h-8 text-gray-400" />
              <div className="absolute -bottom-2 bg-gray-800 text-white text-[10px] px-3 py-1 rounded-full shadow-md font-bold">미확인 1촌</div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{selectedNode.name}님</h2>
            <p className="text-gray-500 text-sm text-center mb-8 px-4 leading-relaxed bg-gray-50 py-3 rounded-2xl w-full">
              연락처 동기화로 추가된 지인입니다.
              <br />
              아직 상호 궁합을 확인하지 않았습니다.
            </p>

            <div className="w-full bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-3xl border border-purple-100 relative overflow-hidden shadow-sm mb-4">
              <div className="absolute inset-0 backdrop-blur-md bg-white/50 flex flex-col items-center justify-center z-10 p-6 text-center">
                <Lock className="w-6 h-6 text-purple-400 mb-3" />
                <p className="font-bold text-gray-800 mb-4 text-sm">
                  해금 시 상세 궁합과 성향, 대처법을
                  <br />
                  확인할 수 있습니다.
                </p>
                <button onClick={handleUnlockPending} className="w-full bg-gray-900 text-white py-4 px-6 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2 hover:bg-black transition">
                  궁합 확인하고 맵에 추가하기 <Coins className="w-4 h-4 text-yellow-400" /> 100
                </button>
              </div>
              <h3 className="font-bold text-gray-800 mb-2 blur-[3px]">우리의 상성 요약</h3>
              <p className="text-sm text-gray-400 blur-[4px]">이 사람은 당신의 추진력을 완벽하게 보완해줄 수 있는 성향을...</p>
              <div className="mt-4 flex gap-2 blur-[3px]">
                <span className="bg-white px-2 py-1 rounded text-xs border">대화 잘 통함</span>
                <span className="bg-white px-2 py-1 rounded text-xs border">속도감 좋음</span>
              </div>
            </div>

            <button onClick={() => showToastMessage("카카오톡으로 찌르기 메시지를 전송합니다.")} className="w-full bg-[#FEE500] text-[#191919] font-bold py-4 rounded-xl shadow-sm flex items-center justify-center gap-2 hover:bg-[#FBE000] transition">
              <Send className="w-4 h-4" /> 궁합 미리보기 찌르기 (무료)
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 h-full flex flex-col animate-fade-in bg-gray-50 pb-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-4 sticky top-0 bg-gray-50 py-2 z-10">
          <button onClick={() => setMapStep("main")} className="text-gray-500 text-sm flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> 맵으로
          </button>
          <button onClick={() => setShowShareTicket(true)} className="text-gray-500 hover:text-gray-900 transition flex items-center gap-1 text-[10px] bg-white border px-2 py-1 rounded-full shadow-sm">
            <Camera className="w-3.5 h-3.5" /> 티켓공유
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center mb-4 relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-gray-50 border border-gray-100 rounded-full p-1.5 shadow-sm text-lg">
            {selectedNode.weather === "sun" ? "☀️" : selectedNode.weather === "cloud" ? "☁️" : "⚡"}
          </div>
          <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold border-4 border-white shadow-md ${selectedNode.badge}`}>
            {selectedNode.name.charAt(0)}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{selectedNode.name}</h2>
          <p className="text-purple-600 font-bold mb-1 text-lg">어울림 {selectedNode.score}점</p>
          <p className="text-gray-500 text-xs mb-4 font-medium">{selectedNode.roleLabel}</p>

          <div className="flex flex-wrap justify-center gap-2 mb-2">
            {selectedNode.groups.map((gId) => {
              const gInfo = groups.find((g) => g.id === gId);
              return gInfo ? (
                <span key={gId} className={`text-[11px] px-2.5 py-1 rounded-md font-bold border bg-white ${gInfo.color}`}>
                  {gInfo.name}
                </span>
              ) : null;
            })}
          </div>
          <p className="text-[10px] text-gray-400 mt-3 pt-3 border-t border-gray-50">🗓️ {selectedNode.history}</p>
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 mb-4">
          <h3 className="font-bold text-gray-800 text-sm mb-2 flex items-center gap-1">
            <FileText className="w-4 h-4 text-purple-500" /> 개인 메모
          </h3>
          <textarea placeholder="이 사람에 대한 기억이나 메모를 남겨보세요. (예: 커피는 아아만 마심)" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:outline-none focus:border-purple-400 transition" rows="2" value={memoText} onChange={(e) => setMemoText(e.target.value)} />
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 mb-4">
          <h3 className="font-bold text-gray-800 text-sm mb-3 flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-purple-500" /> 요약
          </h3>
          <p className="text-sm text-gray-800 font-bold mb-3">{selectedNode.summary}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedNode.tags?.map((t, i) => (
              <span key={i} className="text-[10px] bg-purple-50 text-purple-600 px-2 py-1 rounded-full font-medium">
                {t}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 p-3 rounded-xl">{selectedNode.detailSummary}</p>
        </div>

        <div className="flex-1 space-y-3 mb-4">
          <button onClick={() => handleDeduct(100, () => showToastMessage("정밀 궁합 해설이 열렸습니다!"))} className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold shadow-md flex justify-center items-center gap-2 hover:bg-black transition">
            정밀 궁합 해설 보기 <Coins className="w-4 h-4 text-yellow-400" /> 100
          </button>

          {selectedNode.score < 80 && (
            <button onClick={() => setShowTriageReport(true)} className="w-full bg-gradient-to-r from-orange-50 to-red-50 text-orange-700 border border-orange-200 py-4 rounded-xl font-bold flex justify-center items-center gap-2 shadow-sm transition">
              <Flame className="w-4 h-4" /> 맞춤형 갈등 해결 처방전 <Coins className="w-4 h-4 text-orange-400" /> 500
            </button>
          )}

          <button onClick={() => setMapStep("match_select")} className="w-full bg-white text-pink-600 border border-pink-200 py-4 rounded-xl font-bold flex justify-center items-center gap-2 shadow-sm hover:bg-pink-50 transition">
            <HeartHandshake className="w-5 h-5" /> 다른 지인과 매칭해주기
          </button>
        </div>

        <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 text-center">
          <p className="text-[11px] text-blue-600 font-bold">이 사람은 어디에 적합할까요?</p>
          <p className="text-sm font-bold text-gray-800 mt-1">{selectedNode.relationTypeHint}</p>
        </div>
      </div>
    );
  }

  function renderMapMatch() {
    const availableNodes = nodes.filter((n) => n.status === "checked" && selectedNode && n.id !== selectedNode.id);

    if (mapStep === "match_result" && matchTarget && selectedNode) {
      const matchScore = Math.round(((selectedNode.score === "?" ? 70 : selectedNode.score) + (matchTarget.score === "?" ? 70 : matchTarget.score)) / 2);
      return (
        <div className="p-4 h-full flex flex-col bg-gray-50 overflow-y-auto pb-10 animate-fade-in">
          <button onClick={() => setMapStep("match_select")} className="text-gray-500 text-sm mb-4 flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> 다시 선택
          </button>
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm text-center mb-4">
            <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-[10px] font-bold inline-block mb-3">1:1 매칭 결과</span>
            <h2 className="text-xl font-bold text-gray-900 mb-3">{selectedNode.name} ↔ {matchTarget.name}</h2>
            <p className="text-3xl font-extrabold text-pink-500 mb-4">{matchScore}점</p>
            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-2xl">두 사람은 서로 다른 결을 갖고 있어 대화 주제가 풍부합니다. 속도를 맞추면 좋은 관계로 발전할 가능성이 높습니다.</p>
          </div>
          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm mb-4">
            <h3 className="font-bold text-sm text-gray-800 mb-3">추천 포인트</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• 첫 만남에서는 가벼운 취미 이야기로 시작하는 편이 좋습니다.</p>
              <p>• 한쪽이 너무 주도하지 않도록 질문을 주고받는 흐름이 중요합니다.</p>
              <p>• 저녁보다는 낮 시간대 약속이 더 안정적입니다.</p>
            </div>
          </div>
          <button onClick={() => { setMapStep("main"); setMatchTarget(null); showToastMessage("매칭 결과를 확인했습니다."); }} className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold shadow-md">
            확인 완료
          </button>
        </div>
      );
    }

    return (
      <div className="p-4 h-full flex flex-col bg-white overflow-y-auto pb-10 animate-fade-in">
        <button onClick={() => setMapStep("detail")} className="text-gray-500 text-sm mb-4 flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> 상세로 돌아가기
        </button>
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">다른 지인과 매칭</h2>
          <p className="text-sm text-gray-500">현재 선택한 {selectedNode?.name}님과 가장 잘 맞을 사람을 골라보세요.</p>
        </div>

        <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
          <button onClick={() => setMatchTab("map")} className={`flex-1 py-2 rounded-lg text-sm font-bold ${matchTab === "map" ? "bg-white shadow-sm text-purple-600" : "text-gray-500"}`}>맵에서 고르기</button>
          <button onClick={() => setMatchTab("direct")} className={`flex-1 py-2 rounded-lg text-sm font-bold ${matchTab === "direct" ? "bg-white shadow-sm text-purple-600" : "text-gray-500"}`}>직접 추가</button>
        </div>

        {matchTab === "direct" ? (
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-4">
            <label className="block text-xs font-bold text-gray-800 mb-2">이름</label>
            <input type="text" className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm mb-3 focus:outline-none focus:border-purple-400" placeholder="예: 이지현" value={newPersonForm.name} onChange={(e) => setNewPersonForm({ ...newPersonForm, name: e.target.value })} />
            <label className="block text-xs font-bold text-gray-800 mb-2">관계 예상</label>
            <select className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm mb-3 focus:outline-none focus:border-purple-400" value={newPersonForm.relation} onChange={(e) => setNewPersonForm({ ...newPersonForm, relation: e.target.value })}>
              <option>소개팅</option>
              <option>친구</option>
              <option>직장동료</option>
              <option>썸</option>
            </select>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={newPersonForm.hasSaju} onChange={(e) => setNewPersonForm({ ...newPersonForm, hasSaju: e.target.checked })} />
              상대 사주 정보 있음
            </label>
            <button
              onClick={() => {
                if (!newPersonForm.name.trim()) {
                  showToastMessage("이름을 입력해 주세요.");
                  return;
                }
                setMatchTarget({ id: `tmp_${Date.now()}`, name: newPersonForm.name, score: 78, badge: "bg-pink-100 text-pink-700 border-pink-300" });
                handleMatch();
              }}
              className="w-full mt-4 bg-gray-900 text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2"
            >
              매칭 분석하기 <Coins className="w-4 h-4 text-yellow-400" /> 200
            </button>
          </div>
        ) : (
          <div className="space-y-3 mb-4">
            {availableNodes.map((node) => (
              <button
                key={node.id}
                onClick={() => setMatchTarget(node)}
                className={`w-full text-left p-4 rounded-2xl border transition ${matchTarget?.id === node.id ? "border-pink-300 bg-pink-50" : "border-gray-200 bg-white hover:bg-gray-50"}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${node.badge}`}>{node.name.charAt(0)}</div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{node.name}</p>
                      <p className="text-[11px] text-gray-500">{node.summary}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-purple-600">{node.score}점</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {matchTab === "map" && (
          <button
            onClick={() => {
              if (!matchTarget) {
                showToastMessage("매칭할 상대를 선택해 주세요.");
                return;
              }
              handleMatch();
            }}
            className="w-full mt-auto bg-gray-900 text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2"
          >
            매칭 분석하기 <Coins className="w-4 h-4 text-yellow-400" /> 200
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-black font-sans items-center justify-center p-4">
      {toast && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl z-50 animate-fade-in-up text-sm font-bold flex items-center gap-2 border border-gray-700">
          <CheckCircle className="w-4 h-4 text-green-400" /> {toast}
        </div>
      )}

      <div className="w-full max-w-[400px] h-[800px] max-h-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative border-8 border-gray-800 flex flex-col">
        <div className="bg-white pt-10 pb-4 px-6 shadow-sm z-30 flex justify-between items-center relative border-b border-gray-100">
          <h1 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            {activeTab === "room" ? "HANI 룸" : "내 관계지도"}
          </h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-yellow-50 border border-yellow-200 text-yellow-700 px-2 py-1.5 rounded-full text-[11px] font-bold">
              <Coins className="w-3.5 h-3.5" /> {points} P
            </div>
            <button onClick={() => setShowSettings(true)} className="text-gray-400 hover:text-gray-800 p-1">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden relative flex flex-col pb-[72px]">
          {showSettings && (
            <div className="absolute inset-0 bg-white z-50 p-6 flex flex-col animate-fade-in overflow-y-auto pb-24">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">설정</h2>
                <button onClick={() => setShowSettings(false)} className="bg-gray-100 p-2 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-5 rounded-2xl mb-6 shadow-lg flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-400 mb-1">내 HANI 포인트 잔액</p>
                  <p className="text-2xl font-bold flex items-center gap-2">
                    <Coins className="w-6 h-6 text-yellow-400" /> {points} P
                  </p>
                </div>
                <button className="bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-xs font-bold transition">충전하기</button>
              </div>

              <div className="bg-purple-50 p-4 rounded-2xl mb-6">
                <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-2">
                  <PhoneForwarded className="w-4 h-4" /> 연락처 기반 1촌 추가 (상호 동의)
                </h3>
                <p className="text-xs text-purple-700 mb-3">내 연락처에 있는 사람이 HANI봇을 사용 중이고, 서로 번호가 저장되어 있다면 내 맵에 자동 추가됩니다.</p>
                <button className="w-full bg-purple-600 text-white py-3 rounded-xl text-sm font-bold shadow-sm">연락처 동기화 갱신</button>
              </div>
              <div className="bg-white border border-gray-200 p-4 rounded-2xl mb-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    {isProfileVisible ? <Eye className="w-4 h-4 text-green-500" /> : <EyeOff className="w-4 h-4 text-red-500" />}
                    내 프로필 검색 허용
                  </h3>
                  <div onClick={() => setIsProfileVisible(!isProfileVisible)} className={`w-12 h-6 rounded-full flex items-center cursor-pointer transition-colors px-1 ${isProfileVisible ? "bg-green-500 justify-end" : "bg-gray-300 justify-start"}`}>
                    <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">비활성화 시, 나 역시 남을 1촌으로 추가하거나 궁합을 볼 수 없습니다.</p>
              </div>
            </div>
          )}

          {activeTab === "room" && !showSettings && renderRoom()}

          {activeTab === "map" && !showSettings && (
            <div className="flex flex-col h-full bg-white relative">
              {mapStep === "main" && (
                <>
                  <div className="bg-white px-4 pb-3 shadow-sm z-20 flex flex-col gap-3 pt-2">
                    <div className="flex gap-2 relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" placeholder="이름으로 검색..." className="flex-1 bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-purple-400 transition" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                      <button onClick={() => setViewMode((p) => (p === "map" ? "list" : "map"))} className="bg-gray-100 p-2 rounded-xl text-gray-700 hover:bg-gray-200 transition">
                        {viewMode === "map" ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
                      </button>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide items-center">
                      <button onClick={() => setShowGroupMatch(true)} className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap border bg-gradient-to-r from-orange-50 to-red-50 text-orange-700 border-orange-200 font-bold flex items-center gap-1 shadow-sm shrink-0">
                        <Swords className="w-3 h-3" /> 모임간 매칭
                      </button>
                      <button onClick={() => setActiveGroups((p) => (p.includes("pending") ? p.filter((id) => id !== "pending") : [...p, "pending"]))} className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap border transition-colors flex items-center gap-1 shrink-0 ${activeGroups.includes("pending") ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-500 border-gray-200"}`}>
                        <Lock className="w-3 h-3" /> 미확인 1촌
                      </button>
                      {groups.map((g) => (
                        <button key={g.id} onClick={() => setActiveGroups((p) => (p.includes(g.id) ? p.filter((id) => id !== g.id) : [...p, g.id]))} className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap border transition-colors shrink-0 ${activeGroups.includes(g.id) ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-500 border-gray-200"}`}>
                          {g.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {viewMode === "map" ? (
                    <>
                      <MapCanvas
                        nodes={nodes}
                        groups={groups}
                        edges={edges}
                        activeGroups={activeGroups}
                        searchQuery={searchQuery}
                        zoomLevel={zoomLevel}
                        hoveredNodeId={hoveredNodeId}
                        setHoveredNodeId={setHoveredNodeId}
                        onNodeClick={(node) => { setSelectedNode(node); setMapStep("detail"); }}
                        onMeClick={() => setShowMyProfile(true)}
                        mapRef={mapRef}
                      />
                      <div className="absolute bottom-4 right-4 bg-slate-800/90 p-1.5 rounded-2xl shadow-lg border border-slate-700 flex flex-col gap-1 z-30 backdrop-blur-sm">
                        <button onClick={() => setZoomLevel((p) => Math.min(p + 0.2, 1.5))} className="p-2.5 text-slate-300 hover:bg-slate-700 rounded-xl transition">
                          <ZoomIn className="w-5 h-5" />
                        </button>
                        <div className="w-full h-px bg-slate-700"></div>
                        <button onClick={() => setZoomLevel(0.8)} className="p-2.5 text-slate-300 hover:bg-slate-700 rounded-xl transition">
                          <Maximize className="w-5 h-5" />
                        </button>
                        <div className="w-full h-px bg-slate-700"></div>
                        <button onClick={() => setZoomLevel((p) => Math.max(p - 0.2, 0.4))} className="p-2.5 text-slate-300 hover:bg-slate-700 rounded-xl transition">
                          <ZoomOut className="w-5 h-5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 overflow-y-auto bg-white pb-10">
                      <div className="p-4 flex justify-between items-center border-b border-gray-100 bg-gray-50/50 sticky top-0 z-10">
                        <span className="text-sm text-gray-500 font-medium">이름 및 요약</span>
                        <button className="flex items-center gap-1 text-sm font-bold text-purple-600">
                          궁합 점수순 <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="divide-y divide-gray-100">
                        {[...nodes.filter((n) => n.groups.some((g) => activeGroups.includes(g)) && n.name.includes(searchQuery))]
                          .sort((a, b) => (b.score === "?" ? 0 : b.score) - (a.score === "?" ? 0 : a.score))
                          .map((node, i) => (
                            <div key={node.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition cursor-pointer relative" onClick={() => { setSelectedNode(node); setMapStep("detail"); }}>
                              <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                                <div className="relative">
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${node.badge}`}>
                                    {node.status === "pending" ? <HelpCircle className="w-4 h-4 opacity-50" /> : node.name.charAt(0)}
                                  </div>
                                  {node.status !== "pending" && <div className="absolute -top-1 -right-1 text-[10px] bg-white rounded-full w-4 h-4 flex items-center justify-center border border-gray-100 shadow-sm">{node.weather === "sun" ? "☀️" : node.weather === "cloud" ? "☁️" : "⚡"}</div>}
                                </div>
                                <div>
                                  <p className="font-bold text-gray-800 text-sm">
                                    {node.name} <span className="font-normal text-gray-400 text-xs ml-1">{node.roleLabel || "미확인"}</span>
                                  </p>
                                  <p className="text-[11px] text-gray-500 mt-0.5 truncate w-[160px]">{node.summary || "궁합 미확인 상태입니다."}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-lg font-bold text-purple-600">
                                  {node.score}
                                  <span className="text-[10px] text-gray-400 font-normal ml-0.5">{node.score !== "?" ? "점" : ""}</span>
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </>
              )}
              {mapStep === "detail" && renderMapDetail()}
              {(mapStep === "match_select" || mapStep === "match_result") && renderMapMatch()}
            </div>
          )}
        </div>

        <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 flex justify-around items-center h-[72px] pb-3 pt-2 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
          <button onClick={() => switchTab("room")} className={`flex flex-col items-center gap-1 w-1/2 transition-colors ${activeTab === "room" ? "text-purple-600" : "text-gray-400 hover:text-gray-600"}`}>
            <Users className={`w-6 h-6 ${activeTab === "room" ? "fill-purple-50" : ""}`} />
            <span className="text-[10px] font-bold">다자간 방 생성</span>
          </button>
          <div className="w-[1px] h-8 bg-gray-100"></div>
          <button onClick={() => switchTab("map")} className={`flex flex-col items-center gap-1 w-1/2 transition-colors ${activeTab === "map" ? "text-purple-600" : "text-gray-400 hover:text-gray-600"}`}>
            <MapIcon className={`w-6 h-6 ${activeTab === "map" ? "fill-purple-50" : ""}`} />
            <span className="text-[10px] font-bold">인간관계 맵</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

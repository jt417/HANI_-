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
const ShieldAlert = makeIcon("🛡");
const MapIcon = makeIcon("🗺");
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
const Search = makeIcon("⌕");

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
  const [activeGroups, setActiveGroups] = useState(["g1", "g2", "g3", "g4", "g5"]);
  const [searchQuery, setSearchQuery] = useState("");

  const { groups, nodes: myNetwork } = useMemo(() => {
    const definedGroups = [
      {
        id: "g1",
        name: "동네 베프들",
        category: "친구",
        color: "text-blue-600",
        bg: "bg-blue-50/70",
        border: "border-blue-300",
        stroke: "#93c5fd",
        textFill: "#2563eb",
        cx: 400,
        cy: 400,
        r: 250,
      },
      {
        id: "g2",
        name: "A프로젝트 TF",
        category: "직장동료",
        color: "text-green-600",
        bg: "bg-green-50/70",
        border: "border-green-300",
        stroke: "#86efac",
        textFill: "#16a34a",
        cx: 800,
        cy: 400,
        r: 250,
      },
      {
        id: "g3",
        name: "주말 러닝크루",
        category: "동호회",
        color: "text-orange-600",
        bg: "bg-orange-50/70",
        border: "border-orange-300",
        stroke: "#fdba74",
        textFill: "#ea580c",
        cx: 600,
        cy: 750,
        r: 250,
      },
      {
        id: "g4",
        name: "대학 동기회",
        category: "친구",
        color: "text-indigo-600",
        bg: "bg-indigo-50/70",
        border: "border-indigo-300",
        stroke: "#a5b4fc",
        textFill: "#4f46e5",
        cx: 300,
        cy: 800,
        r: 200,
      },
      {
        id: "g5",
        name: "가족/친척",
        category: "가족",
        color: "text-pink-600",
        bg: "bg-pink-50/70",
        border: "border-pink-300",
        stroke: "#f9a8d4",
        textFill: "#db2777",
        cx: 900,
        cy: 800,
        r: 200,
      },
    ];

    const nodes = [];
    const surnames = ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임", "한", "오", "서", "신", "권", "황", "안", "송", "전", "홍"];
    const names = ["민", "서", "지", "현", "우", "준", "영", "호", "수", "성", "재", "연", "하", "은", "진", "동", "희", "정", "환", "석"];

    for (let i = 1; i <= 100; i += 1) {
      const numGroups = Math.random() > 0.8 ? (Math.random() > 0.5 ? 3 : 2) : 1;
      const shuffledGroups = [...definedGroups].sort(() => 0.5 - Math.random());
      const userGroups = shuffledGroups.slice(0, numGroups).map((g) => g.id);

      const badgeColors = [
        "bg-blue-100 text-blue-700",
        "bg-green-100 text-green-700",
        "bg-orange-100 text-orange-700",
        "bg-indigo-100 text-indigo-700",
        "bg-pink-100 text-pink-700",
        "bg-purple-100 text-purple-700",
      ];

      const name = surnames[i % surnames.length] + names[(i * 3) % names.length] + names[(i * 7) % names.length];

      nodes.push({
        id: `f${i}`,
        name: i === 1 ? "조멀티" : i === 2 ? "오핵심" : name,
        groups: i === 1 ? ["g1", "g2"] : i === 2 ? ["g1", "g2", "g3"] : userGroups,
        score: Math.floor(Math.random() * 50) + 50,
        badge: badgeColors[i % badgeColors.length],
      });
    }

    const positionedNodes = nodes.map((node) => {
      let sumX = 0;
      let sumY = 0;

      node.groups.forEach((gId) => {
        const group = definedGroups.find((g) => g.id === gId);
        sumX += group.cx;
        sumY += group.cy;
      });

      const baseX = sumX / node.groups.length;
      const baseY = sumY / node.groups.length;
      const spread = 200 / node.groups.length;
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * spread;

      return {
        ...node,
        x: baseX + Math.cos(angle) * radius,
        y: baseY + Math.sin(angle) * radius,
      };
    });

    return { groups: definedGroups, nodes: positionedNodes };
  }, []);

  const filteredNodes = useMemo(() => {
    return myNetwork.filter((node) => {
      return node.groups.some((g) => activeGroups.includes(g)) && node.name.includes(searchQuery);
    });
  }, [myNetwork, activeGroups, searchQuery]);

  const mapContainerRef = useRef(null);

  useEffect(() => {
    if (currentTab === "map" && mapStep === "main" && viewMode === "map" && mapContainerRef.current) {
      const container = mapContainerRef.current;
      container.scrollLeft = (1200 * zoomLevel - container.clientWidth) / 2;
      container.scrollTop = (1200 * zoomLevel - container.clientHeight) / 2;
    }
  }, [currentTab, mapStep, viewMode, zoomLevel]);

  useEffect(() => {
    if (currentTab === "room" && roomStep === "waiting") {
      const timer1 = setTimeout(() => {
        setParticipants((prev) => (prev.some((p) => p.id === "u2") ? prev : [...prev, { id: "u2", name: "이추진" }]));
      }, 1000);
      const timer2 = setTimeout(() => {
        setParticipants((prev) => (prev.some((p) => p.id === "u3") ? prev : [...prev, { id: "u3", name: "박조율" }]));
      }, 2000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }

    if (currentTab === "room" && roomStep === "analyzing") {
      const timer = setTimeout(() => setRoomStep("result"), 2000);
      return () => clearTimeout(timer);
    }
  }, [currentTab, roomStep]);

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

  const devNotes = {
    room_create: {
      title: "1. 다자간 방 생성 및 그룹 라벨링",
      intent: "단순 관계 유형뿐만 아니라 모임의 이름을 지어 버블맵에 카테고리화합니다.",
      requirements: ["카테고리 선택(친구, 썸, 동료 등)", "그룹 라벨 텍스트 입력 UI"],
      jsonStr: '{\n  "category": "직장동료",\n  "group_label": "A프로젝트 TF"\n}',
    },
    room_waiting: {
      title: "2. 대기실 및 버블맵 추가 조건",
      intent: "대기실 진입 후 궁합 열람이 완료되는 순간 버블맵에 상호 추가됩니다.",
      requirements: ["버블맵 노출 동의 여부 체크"],
      jsonStr: '{"status": "waiting_participants"}',
    },
    room_result: {
      title: "3. 결과 및 버블맵 연동",
      intent: "분석 완료 후 참여자들이 방금 생성한 그룹 라벨로 내 버블맵에 자동 편입됩니다.",
      requirements: ["관계지도 업데이트 API 트리거"],
      jsonStr: '{"action": "save_to_bubble_map", "group_id": "g2"}',
    },
    map_main: {
      title: "4. 100명 이상 데이터 시각화 전략",
      intent: "줌, 필터링, 뷰 전환을 제공해 대규모 관계망에서 사용자 통제권을 확보합니다.",
      requirements: [
        "줌 컨트롤러 구현",
        "그룹 태그 토글을 통한 노드/그룹 숨김 기능",
        "목록(List) 뷰 제공",
      ],
      jsonStr: `// 현재 맵 상태\n{\n  "total_nodes": 100,\n  "zoom_level": ${zoomLevel.toFixed(1)},\n  "view_mode": "${viewMode}",\n  "active_filters": ${JSON.stringify(activeGroups)}\n}`,
    },
    list_view: {
      title: "5. 리스트 뷰 (Data Grid)",
      intent: "버블맵은 시각적 탐색, 리스트는 검색과 점수 비교를 위한 실용 도구입니다.",
      requirements: ["점수 기반 내림차순 정렬", "인물 검색 기능 강화"],
      jsonStr: `// 리스트 뷰 쿼리\n{\n  "sort_by": "score_desc",\n  "search_query": "${searchQuery}",\n  "limit": 100\n}`,
    },
    settings: {
      title: "프라이버시 및 전화번호 연동 정책",
      intent: "쌍방 동의 원칙입니다. 내 정보를 비노출하면 남의 궁합도 볼 수 없습니다.",
      requirements: ["전화번호부 동기화 연동", "프로필 노출 토글 연동"],
      jsonStr: `{"user_id": "u1", "is_visible": ${isProfileVisible}, "sync_contacts": true}`,
    },
  };

  const currentDevNoteKey = showSettings
    ? "settings"
    : currentTab === "room"
      ? roomStep === "create"
        ? "room_create"
        : roomStep === "result"
          ? "room_result"
          : "room_waiting"
      : viewMode === "list" && mapStep === "main"
        ? "list_view"
        : "map_main";

  const currentNote = devNotes[currentDevNoteKey];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-900 p-4">
        <div className="w-full max-w-[400px] h-[800px] max-h-full bg-gray-50 rounded-[2.5rem] shadow-2xl overflow-hidden relative border-8 border-gray-800 flex flex-col">
          <div className="bg-white pt-10 pb-4 px-6 shadow-sm z-30 flex justify-between items-center relative">
            <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              {currentTab === "room" ? "HANI 룸" : `내 관계지도 (${filteredNodes.length})`}
            </h1>
            <div className="flex items-center gap-3">
              {currentTab === "map" && mapStep === "main" && (
                <button
                  onClick={() => setViewMode((prev) => (prev === "map" ? "list" : "map"))}
                  className="bg-gray-100 p-2 rounded-full text-gray-700 hover:bg-gray-200 transition"
                  title="뷰 전환"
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
                  <h2 className="text-2xl font-bold text-gray-800">설정 및 프라이버시</h2>
                  <button onClick={() => setShowSettings(false)} className="bg-gray-100 p-2 rounded-full">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-purple-50 p-4 rounded-2xl mb-6">
                  <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-2">
                    <PhoneForwarded className="w-4 h-4" /> 전화번호부 기반 지인 추가
                  </h3>
                  <p className="text-xs text-purple-700 leading-relaxed mb-3">
                    내 연락처에 있는 사람이 HANI봇을 사용 중이고 서로 번호가 저장되어 있다면 내 버블맵에 자동 추가됩니다.
                  </p>
                  <button className="w-full bg-white border border-purple-200 text-purple-700 py-2 rounded-xl text-sm font-bold shadow-sm">
                    연락처 동기화 하기
                  </button>
                </div>

                <div className="bg-white border border-gray-200 p-4 rounded-2xl">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                      {isProfileVisible ? <Eye className="w-4 h-4 text-green-500" /> : <EyeOff className="w-4 h-4 text-red-500" />}
                      내 사주 프로필 노출
                    </h3>
                    <div
                      onClick={() => setIsProfileVisible(!isProfileVisible)}
                      className={`w-12 h-6 rounded-full flex items-center cursor-pointer transition-colors px-1 ${isProfileVisible ? "bg-green-500 justify-end" : "bg-gray-300 justify-start"}`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mt-2">
                    활성화 시 지인들이 나와의 궁합을 볼 수 있습니다.
                    <br />
                    <strong className="text-red-500">*비노출 설정 시 나 역시 다른 사람과의 궁합을 조회할 수 없습니다.</strong>
                  </p>
                </div>
              </div>
            )}

            {currentTab === "room" && !showSettings && (
              <div className="flex-1 overflow-y-auto w-full h-full">
                {roomStep === "create" && (
                  <div className="p-6 flex flex-col h-full animate-fade-in">
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">새로운 관계망 형성</h2>
                      <p className="text-gray-500 text-sm">같이 궁합을 본 사람들은 내 지도에 추가됩니다.</p>
                    </div>

                    <div className="space-y-6 flex-1">
                      <div>
                        <label className="block text-sm font-bold text-gray-800 mb-2">어떤 관계 카테고리인가요?</label>
                        <div className="flex flex-wrap gap-2">
                          {["친구", "가족", "연인", "썸", "과거연인", "직장동료"].map((type) => (
                            <button
                              key={type}
                              onClick={() => setRelType(type)}
                              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${relType === type ? "bg-gray-800 border-gray-800 text-white" : "bg-white border-gray-200 text-gray-600"}`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-800 mb-2">이 그룹의 이름을 지어주세요 (선택)</label>
                        <input
                          type="text"
                          placeholder="예: 금요일 와인팟, A프로젝트 팀"
                          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500"
                          value={groupLabel}
                          onChange={(e) => setGroupLabel(e.target.value)}
                        />
                        <p className="text-xs text-gray-400 mt-2">* 여기서 지은 이름으로 내 버블맵에 클러스터가 생성됩니다.</p>
                      </div>
                    </div>

                    <div className="mt-auto pt-6 pb-4">
                      <button
                        onClick={() => {
                          setRoomStep("waiting");
                          setParticipants([{ id: "u1", name: "나(김하니)" }]);
                        }}
                        className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg flex justify-center items-center gap-2 hover:bg-purple-700"
                      >
                        <QrCode className="w-5 h-5" /> 방 생성하고 초대하기
                      </button>
                    </div>
                  </div>
                )}

                {roomStep === "waiting" && (
                  <div className="p-6 flex flex-col h-full items-center justify-center animate-fade-in text-center">
                    <p className="text-sm text-gray-500 mb-2">[{groupLabel || relType}] 그룹 방</p>
                    <p className="text-3xl font-mono font-bold text-purple-600 tracking-widest bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 mb-8">HANI77</p>
                    <div className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
                      <h3 className="font-bold text-gray-800 mb-4 text-left">참여자 ({participants.length}/5)</h3>
                      <div className="space-y-2">
                        {participants.map((p) => (
                          <div key={p.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
                            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">{p.name.charAt(0)}</div>
                            <p className="font-medium text-gray-800 text-sm">{p.name}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => setRoomStep("analyzing")}
                      disabled={participants.length < 2}
                      className={`w-full font-bold py-4 rounded-xl shadow-lg ${participants.length >= 2 ? "bg-gray-900 text-white" : "bg-gray-300 text-gray-500"}`}
                    >
                      관계망 분석 시작
                    </button>
                  </div>
                )}

                {roomStep === "analyzing" && (
                  <div className="flex flex-col items-center justify-center h-full animate-pulse">
                    <Sparkles className="w-12 h-12 text-purple-600 mb-4" />
                    <h2 className="text-xl font-bold text-gray-800">관계망 연산 중...</h2>
                  </div>
                )}

                {roomStep === "result" && (
                  <div className="p-6 flex flex-col items-center justify-center h-full text-center animate-fade-in">
                    <div className="bg-white p-6 rounded-3xl shadow-sm w-full mb-6 border border-gray-200">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                      </div>
                      <h2 className="text-xl font-bold text-gray-800 mb-2">분석 완료 및 맵 추가됨!</h2>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        함께 궁합을 본 이추진, 박조율 님이
                        <br />
                        <strong>[{groupLabel || relType}]</strong> 라벨로
                        <br />
                        내 관계지도에 추가되었습니다.
                      </p>
                    </div>
                    <button onClick={() => switchTab("map")} className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg">
                      내 관계지도 확인하기
                    </button>
                  </div>
                )}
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
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-purple-500"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide items-center">
                    <Filter className="w-4 h-4 text-gray-400 shrink-0 mr-1" />
                    {groups.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => toggleGroup(g.id)}
                        className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap border transition-colors ${activeGroups.includes(g.id) ? "bg-gray-800 text-white border-gray-800 shadow-sm" : "bg-white text-gray-400 border-gray-200 hover:bg-gray-50"}`}
                      >
                        {g.name}
                      </button>
                    ))}
                  </div>
                </div>

                {viewMode === "map" && (
                  <div className="flex-1 relative overflow-hidden bg-slate-100">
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
                        <div
                          className="absolute inset-0 opacity-40"
                          style={{ backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)", backgroundSize: "40px 40px" }}
                        ></div>

                        <svg width="1200" height="1200" className="absolute inset-0 pointer-events-none">
                          {groups.map((g) => {
                            if (!activeGroups.includes(g.id)) return null;
                            return (
                              <g key={g.id}>
                                <circle cx={g.cx} cy={g.cy} r={g.r} fill="white" fillOpacity="0.5" stroke={g.stroke} strokeWidth="2" strokeDasharray="10 10" />
                                <text x={g.cx} y={g.cy - g.r + 40} textAnchor="middle" fill={g.textFill} style={{ fontSize: 24, fontWeight: 700, opacity: 0.7 }}>
                                  {`📁 ${g.name}`}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        <div
                          className="absolute w-[80px] h-[80px] rounded-full bg-gray-900 border-[6px] border-white shadow-2xl flex items-center justify-center font-bold text-white z-30 text-xl"
                          style={{ left: "560px", top: "560px" }}
                        >
                          나
                        </div>

                        {filteredNodes.map((node) => (
                          <div
                            key={node.id}
                            onClick={() => {
                              setSelectedNode(node);
                              setMapStep("detail");
                            }}
                            className="absolute flex flex-col items-center cursor-pointer hover:scale-125 hover:z-40 transition-transform z-20 group"
                            style={{ left: `${node.x - 24}px`, top: `${node.y - 24}px` }}
                          >
                            {node.groups.length > 1 && (
                              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md z-10 border border-white">
                                {node.groups.length}
                              </div>
                            )}
                            <div className={`w-[48px] h-[48px] rounded-full shadow-md flex items-center justify-center font-bold text-sm border-2 border-white ${node.badge}`}>
                              {node.name.substring(0, 1)}
                            </div>
                            <div className={`mt-1 bg-white/95 px-2 py-0.5 rounded-md text-[11px] text-gray-800 font-bold shadow-sm border border-gray-200 whitespace-nowrap transition-opacity ${zoomLevel < 0.6 ? "opacity-0" : "opacity-100"}`}>
                              {node.name}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-1.5 rounded-2xl shadow-lg border border-gray-200 flex flex-col gap-1 z-30">
                      <button onClick={() => handleZoom("in")} className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition">
                        <ZoomIn className="w-5 h-5" />
                      </button>
                      <div className="w-full h-px bg-gray-200 my-1"></div>
                      <button onClick={() => handleZoom("reset")} className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition">
                        <Maximize className="w-5 h-5" />
                      </button>
                      <div className="w-full h-px bg-gray-200 my-1"></div>
                      <button onClick={() => handleZoom("out")} className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition">
                        <ZoomOut className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

                {viewMode === "list" && (
                  <div className="flex-1 overflow-y-auto bg-white pb-10">
                    <div className="p-4 flex justify-between items-center border-b border-gray-100 bg-gray-50/50 sticky top-0 z-10">
                      <span className="text-sm text-gray-500 font-medium">이름 및 소속 그룹</span>
                      <button className="flex items-center gap-1 text-sm font-bold text-purple-600">
                        궁합 점수순 <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {[...filteredNodes]
                        .sort((a, b) => b.score - a.score)
                        .map((node, i) => (
                          <div
                            key={node.id}
                            className="p-4 flex items-center justify-between hover:bg-gray-50 transition cursor-pointer"
                            onClick={() => {
                              setSelectedNode(node);
                              setMapStep("detail");
                            }}
                          >
                            <div className="flex items-center gap-4">
                              <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${node.badge}`}>{node.name.charAt(0)}</div>
                              <div>
                                <p className="font-bold text-gray-800">{node.name}</p>
                                <div className="flex gap-1 mt-1">
                                  {node.groups.map((gId) => {
                                    const gInfo = groups.find((g) => g.id === gId);
                                    return gInfo ? (
                                      <span key={gId} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">
                                        {gInfo.name}
                                      </span>
                                    ) : null;
                                  })}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold text-purple-600">
                                {node.score}
                                <span className="text-xs text-gray-400 font-normal">점</span>
                              </p>
                            </div>
                          </div>
                        ))}
                      {filteredNodes.length === 0 && <div className="p-10 text-center text-gray-400 text-sm">조건에 맞는 지인이 없습니다.</div>}
                    </div>
                  </div>
                )}
              </>
            )}

            {currentTab === "map" && !showSettings && mapStep === "detail" && selectedNode && (
              <div className="p-4 h-full flex flex-col animate-fade-in bg-white overflow-y-auto pb-10">
                <button onClick={() => setMapStep("main")} className="text-gray-500 text-sm mb-4 sticky top-0 bg-white py-2 z-10">
                  ← 돌아가기
                </button>
                <div className="bg-gray-50 rounded-3xl p-6 shadow-sm border border-gray-100 mb-4 text-center">
                  <div className={`w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold border-4 border-white shadow-sm ${selectedNode.badge}`}>
                    {selectedNode.name.charAt(0)}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-1">{selectedNode.name}</h2>
                  <p className="text-purple-600 font-bold mb-3">궁합 점수: {selectedNode.score}점</p>
                  <div className="flex flex-wrap justify-center gap-2 mt-3">
                    {selectedNode.groups.map((gId) => {
                      const gInfo = groups.find((g) => g.id === gId);
                      return gInfo ? (
                        <span key={gId} className={`text-xs px-2 py-1 rounded-md font-medium border ${gInfo.bg} ${gInfo.color} ${gInfo.border}`}>
                          {gInfo.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold shadow-md flex justify-center items-center gap-2">
                    1:1 정밀 궁합 해금하기 <Coins className="w-4 h-4 text-yellow-400" /> 100
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center pb-6 pt-3 px-2 z-40">
            <button onClick={() => switchTab("room")} className={`flex flex-col items-center gap-1 w-1/2 ${currentTab === "room" ? "text-purple-600" : "text-gray-400"}`}>
              <Users className="w-6 h-6" />
              <span className="text-[10px] font-bold">다자간 방 생성</span>
            </button>
            <div className="w-[1px] h-8 bg-gray-200"></div>
            <button onClick={() => switchTab("map")} className={`flex flex-col items-center gap-1 w-1/2 ${currentTab === "map" ? "text-purple-600" : "text-gray-400"}`}>
              <MapIcon className="w-6 h-6" />
              <span className="text-[10px] font-bold">인간관계 맵</span>
            </button>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 bg-white border-l border-gray-200 flex flex-col h-full">
        <div className="p-6 border-b border-gray-100 bg-gray-50">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-blue-600" />
            Developer / PM Notes
          </h2>
          <p className="text-gray-500 mt-2 text-sm">왼쪽 앱 조작에 따라 기획 정책 및 API 구조가 렌더링 됩니다.</p>
        </div>

        <div className="p-8 flex-1 overflow-y-auto">
          {currentNote ? (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl shadow-sm mb-8 animate-fade-in-up">
              <h3 className="text-lg font-bold text-blue-900 mb-2">{currentNote.title}</h3>
              <p className="text-blue-800 leading-relaxed mb-4">{currentNote.intent}</p>

              <h4 className="font-bold text-gray-800 mb-2 mt-6">구현 포인트 및 정책</h4>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {currentNote.requirements.map((req, idx) => (
                  <li key={idx} className="text-sm leading-relaxed">
                    {req}
                  </li>
                ))}
              </ul>

              <h4 className="font-bold text-gray-800 mb-2 mt-6">데이터 구조 (Mock JSON)</h4>
              <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                <pre className="text-green-400 text-xs font-mono leading-relaxed">{currentNote.jsonStr}</pre>
              </div>
            </div>
          ) : (
            <p className="text-gray-400 text-center mt-10">해당 뷰에 특화된 노트를 준비 중입니다.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

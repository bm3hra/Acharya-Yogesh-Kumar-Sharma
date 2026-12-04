import React, {useMemo, useState} from 'react';
import {Printer, ArrowRight, RotateCcw} from 'lucide-react';
import {
  BHAVA_MEANINGS,
  INDIAN_CITIES,
  KundliInput,
  KundliResult,
  RASHIS,
  calculateVedicKundli,
} from '../utils/vedicAstrology';

interface KundliGeneratorProps {
  onBookWithDetails: (details: {
    name: string;
    birthDate: string;
    birthTime: string;
    birthPlace: string;
  }) => void;
}

type ChartMode = 'north' | 'south' | 'navamsa';

const DEFAULT_INPUT: KundliInput = {
  name: 'रमेश कुमार शर्मा',
  date: '1994-08-18',
  time: '09:45',
  cityName: 'जयपुर',
  lat: 26.9124,
  lng: 75.7873,
};

const NORTH_HOUSE_CENTERS: Record<
  number,
  {rashiPos: [number, number]; planetPos: [number, number]; polygon: string}
> = {
  1: {rashiPos: [200, 174], planetPos: [200, 108], polygon: '200,0 300,100 200,200 100,100'},
  2: {rashiPos: [100, 76], planetPos: [100, 42], polygon: '0,0 200,0 100,100'},
  3: {rashiPos: [76, 104], planetPos: [38, 102], polygon: '0,0 100,100 0,200'},
  4: {rashiPos: [174, 204], planetPos: [102, 202], polygon: '100,100 200,200 100,300 0,200'},
  5: {rashiPos: [76, 304], planetPos: [38, 302], polygon: '0,200 100,300 0,400'},
  6: {rashiPos: [100, 330], planetPos: [100, 364], polygon: '0,400 100,300 200,400'},
  7: {rashiPos: [200, 232], planetPos: [200, 298], polygon: '200,200 300,300 200,400 100,300'},
  8: {rashiPos: [300, 330], planetPos: [300, 364], polygon: '200,400 300,300 400,400'},
  9: {rashiPos: [324, 304], planetPos: [362, 302], polygon: '300,300 400,200 400,400'},
  10: {rashiPos: [226, 204], planetPos: [298, 202], polygon: '300,100 400,200 300,300 200,200'},
  11: {rashiPos: [324, 104], planetPos: [362, 102], polygon: '400,0 400,200 300,100'},
  12: {rashiPos: [300, 76], planetPos: [300, 42], polygon: '200,0 400,0 300,100'},
};

const SOUTH_SIGN_CELLS: Array<{rashiIdx: number; col: number; row: number}> = [
  {rashiIdx: 11, col: 0, row: 0},
  {rashiIdx: 0, col: 1, row: 0},
  {rashiIdx: 1, col: 2, row: 0},
  {rashiIdx: 2, col: 3, row: 0},
  {rashiIdx: 3, col: 3, row: 1},
  {rashiIdx: 4, col: 3, row: 2},
  {rashiIdx: 5, col: 3, row: 3},
  {rashiIdx: 6, col: 2, row: 3},
  {rashiIdx: 7, col: 1, row: 3},
  {rashiIdx: 8, col: 0, row: 3},
  {rashiIdx: 9, col: 0, row: 2},
  {rashiIdx: 10, col: 0, row: 1},
];

export const KundliGenerator: React.FC<KundliGeneratorProps> = ({onBookWithDetails}) => {
  const [formState, setFormState] = useState<KundliInput>(DEFAULT_INPUT);
  const [activeInput, setActiveInput] = useState<KundliInput>(DEFAULT_INPUT);
  const [chartMode, setChartMode] = useState<ChartMode>('north');
  const [selectedHouse, setSelectedHouse] = useState<number>(1);
  const [formError, setFormError] = useState<string>('');

  const kundli: KundliResult = useMemo(() => calculateVedicKundli(activeInput), [activeInput]);

  const handleCityChange = (cityName: string) => {
    const found = INDIAN_CITIES.find((c) => c.name === cityName);
    if (found) {
      setFormState((prev) => ({
        ...prev,
        cityName: found.name,
        lat: found.lat,
        lng: found.lng,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) {
      setFormError('कृपया जातक का शुभ नाम दर्ज करें।');
      return;
    }
    if (!formState.date || !formState.time) {
      setFormError('कृपया सही जन्म तिथि एवं जन्म समय चुनें।');
      return;
    }
    setFormError('');
    setActiveInput({...formState});
    setSelectedHouse(1);
  };

  const handleReset = () => {
    setFormState(DEFAULT_INPUT);
    setActiveInput(DEFAULT_INPUT);
    setSelectedHouse(1);
    setFormError('');
  };

  const planetsByHouse = useMemo(() => {
    const map: Record<number, string[]> = {};
    for (let h = 1; h <= 12; h++) map[h] = [];
    kundli.planets.forEach((p) => {
      const h = chartMode === 'navamsa' ? p.navamsaHouse : p.house;
      const label = p.retrograde && p.id !== 'rahu' && p.id !== 'ketu' ? `${p.abbr}(व)` : p.abbr;
      map[h].push(label);
    });
    return map;
  }, [kundli, chartMode]);

  const baseLagnaIdx =
    chartMode === 'navamsa' ? kundli.navamsaLagnaRashiIndex : kundli.lagnaRashiIndex;

  const inspectedRashiIdx = (baseLagnaIdx + selectedHouse - 1) % 12;
  const inspectedRashi = RASHIS[inspectedRashiIdx];
  const inspectedBhava = BHAVA_MEANINGS[selectedHouse - 1];
  const inspectedPlanets = kundli.planets.filter((p) =>
    chartMode === 'navamsa' ? p.navamsaHouse === selectedHouse : p.house === selectedHouse,
  );

  return (
    <section
      id="kundli"
      aria-labelledby="kundli-heading"
      className="py-20 lg:py-24 bg-[#0D1B45] text-[#F8FAFD] border-y border-[#223675]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm text-[#E1B941] mb-2">
            निःशुल्क वैदिक गणना · लाहिड़ी अयनांश ({kundli.ayanamsa}°)
          </p>
          <h2
            id="kundli-heading"
            className="font-display text-3xl sm:text-4xl text-white leading-tight [text-wrap:balance]"
          >
            वैदिक जन्म कुंडली एवं ग्रह चक्र निर्माण
          </h2>
          <p className="mt-3 text-[#C8D4F5] text-base leading-relaxed">
            जन्म तिथि, समय और जन्म स्थान दर्ज करके तुरंत अपनी उत्तर भारतीय लग्न कुंडली, दक्षिण
            भारतीय चक्र, नवमांश कुंडली एवं विंशोत्तरी महादशा की गणना देखें।
          </p>
        </div>

        {/* Main 2-column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Birth Details Form */}
          <div className="lg:col-span-4 bg-[#152863] border border-[#2A428A] rounded-xl p-6 no-print">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#2A428A]">
              <h3 className="font-display text-xl text-white">जन्म विवरण प्रविष्टि</h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-[#C8D4F5] hover:text-[#EBD183] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="उदाहरण विवरण पुनः भरें"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                रीसेट करें
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="kundli-name" className="block text-sm text-[#E5ECFA] mb-1.5">
                  जातक का नाम
                </label>
                <input
                  id="kundli-name"
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  placeholder="उदा. योगेश शर्मा"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#0D1B45] border border-[#3450A3] text-white placeholder-[#839DEB]/60 text-sm focus:outline-none focus:border-[#E1B941]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="kundli-date" className="block text-sm text-[#E5ECFA] mb-1.5">
                    जन्म तिथि
                  </label>
                  <input
                    id="kundli-date"
                    type="date"
                    value={formState.date}
                    onChange={(e) => setFormState({...formState, date: e.target.value})}
                    className="w-full h-11 px-3 rounded-lg bg-[#0D1B45] border border-[#3450A3] text-white text-sm font-mono tabular-nums focus:outline-none focus:border-[#E1B941]"
                  />
                </div>
                <div>
                  <label htmlFor="kundli-time" className="block text-sm text-[#E5ECFA] mb-1.5">
                    जन्म समय (IST)
                  </label>
                  <input
                    id="kundli-time"
                    type="time"
                    value={formState.time}
                    onChange={(e) => setFormState({...formState, time: e.target.value})}
                    className="w-full h-11 px-3 rounded-lg bg-[#0D1B45] border border-[#3450A3] text-white text-sm font-mono tabular-nums focus:outline-none focus:border-[#E1B941]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="kundli-city" className="block text-sm text-[#E5ECFA] mb-1.5">
                  जन्म स्थान (शहर चुनें)
                </label>
                <select
                  id="kundli-city"
                  value={formState.cityName}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-[#0D1B45] border border-[#3450A3] text-white text-sm focus:outline-none focus:border-[#E1B941]"
                >
                  {INDIAN_CITIES.map((city) => (
                    <option key={city.name} value={city.name}>
                      {city.name} ({city.state})
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-[#839DEB] font-mono tabular-nums">
                  अक्षांश: {formState.lat.toFixed(2)}° N · देशांतर: {formState.lng.toFixed(2)}° E
                </p>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs text-[#EBD183] bg-[#0D1B45] border border-[#E1B941] rounded-lg px-3 py-2"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-11 px-5 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                कुंडली चक्र तैयार करें
              </button>
            </form>

            {/* Panchang Summary List */}
            <div className="mt-6 pt-5 border-t border-[#2A428A] space-y-2.5 text-sm">
              <h4 className="font-display text-base text-[#E1B941] mb-3">
                प्रमुख जन्म विवरण — {kundli.input.name}
              </h4>
              <div className="flex justify-between gap-4 py-1 border-b border-[#223675]">
                <span className="text-[#839DEB]">जन्म लग्न</span>
                <span className="text-white font-medium">
                  {kundli.lagnaRashiName} (स्वामी: {kundli.lagnaLord})
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-[#223675]">
                <span className="text-[#839DEB]">चंद्र राशि</span>
                <span className="text-white font-medium">{kundli.moonRashiName}</span>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-[#223675]">
                <span className="text-[#839DEB]">जन्म नक्षत्र</span>
                <span className="text-white font-medium">
                  {kundli.nakshatra.name} · चरण {kundli.nakshatraPada}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-[#223675]">
                <span className="text-[#839DEB]">गण / नाड़ी / योनि</span>
                <span className="text-white">
                  {kundli.nakshatra.gana} · {kundli.nakshatra.nadi} · {kundli.nakshatra.yoni}
                </span>
              </div>
              <div className="pt-2">
                <p className="text-xs text-[#E1B941] mb-1">मांगलिक विचार</p>
                <p className="text-xs text-[#E5ECFA] leading-relaxed">
                  {kundli.manglikStatus.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Kundli Chart + House Inspector + Tables */}
          <div className="lg:col-span-8 space-y-6">
            {/* Chart Container */}
            <div className="bg-white text-[#121C3A] rounded-xl border border-[#DCE3F2] p-5 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#DCE3F2]">
                <div>
                  <h3 className="font-display text-2xl text-[#121C3A]">
                    {chartMode === 'north' && 'उत्तर भारतीय लग्न कुंडली'}
                    {chartMode === 'south' && 'दक्षिण भारतीय राशि चक्र'}
                    {chartMode === 'navamsa' && 'नवमांश कुंडली (D-9 चक्र)'}
                  </h3>
                  <p className="text-xs text-[#4A5578] mt-1 font-mono tabular-nums">
                    {kundli.input.name} · {kundli.input.date} · {kundli.input.time} ·{' '}
                    {kundli.input.cityName}
                  </p>
                </div>

                {/* Chart View Switcher (Interactive Segmented Buttons) */}
                <div
                  role="tablist"
                  aria-label="कुंडली शैली चुनें"
                  className="inline-flex items-center p-1 bg-[#EEF2FB] rounded-lg border border-[#DCE3F2] no-print self-start"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'north'}
                    onClick={() => setChartMode('north')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      chartMode === 'north'
                        ? 'bg-[#4169E1] text-white'
                        : 'text-[#4A5578] hover:text-[#1D44B8]'
                    }`}
                  >
                    उत्तर भारतीय
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'south'}
                    onClick={() => setChartMode('south')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      chartMode === 'south'
                        ? 'bg-[#4169E1] text-white'
                        : 'text-[#4A5578] hover:text-[#1D44B8]'
                    }`}
                  >
                    दक्षिण भारतीय
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'navamsa'}
                    onClick={() => setChartMode('navamsa')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      chartMode === 'navamsa'
                        ? 'bg-[#4169E1] text-white'
                        : 'text-[#4A5578] hover:text-[#1D44B8]'
                    }`}
                  >
                    नवमांश (D-9)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Interactive SVG Chart */}
                <div className="md:col-span-7 flex justify-center">
                  {chartMode === 'south' ? (
                    <div className="w-full max-w-[380px] aspect-square grid grid-cols-4 grid-rows-4 border-2 border-[#1D44B8] bg-[#FCF8EB]">
                      {[0, 1, 2, 3].map((row) =>
                        [0, 1, 2, 3].map((col) => {
                          if ((row === 1 || row === 2) && (col === 1 || col === 2)) {
                            if (row === 1 && col === 1) {
                              return (
                                <div
                                  key="south-center"
                                  className="col-span-2 row-span-2 flex flex-col items-center justify-center p-3 text-center bg-[#EEF2FB] border border-[#DCE3F2]"
                                >
                                  <span className="font-display text-lg text-[#1D44B8]">
                                    राशि चक्र
                                  </span>
                                  <span className="text-xs text-[#4A5578] mt-1">
                                    लग्न: {kundli.lagnaRashiName}
                                  </span>
                                  <span className="text-xs text-[#4A5578]">
                                    राशि: {kundli.moonRashiName}
                                  </span>
                                </div>
                              );
                            }
                            return null;
                          }

                          const cell = SOUTH_SIGN_CELLS.find((c) => c.col === col && c.row === row);
                          if (!cell) return null;
                          const rashi = RASHIS[cell.rashiIdx];
                          const houseNum = ((cell.rashiIdx - kundli.lagnaRashiIndex + 12) % 12) + 1;
                          const cellPlanets = kundli.planets.filter(
                            (p) => p.rashiIndex === cell.rashiIdx,
                          );
                          const isLagna = cell.rashiIdx === kundli.lagnaRashiIndex;
                          const isSelected = selectedHouse === houseNum;

                          return (
                            <button
                              key={`${row}-${col}`}
                              type="button"
                              onClick={() => setSelectedHouse(houseNum)}
                              className={`p-1.5 border border-[#E1B941]/70 text-left flex flex-col justify-between transition-colors cursor-pointer ${
                                isSelected ? 'bg-[#4169E1]/15' : 'hover:bg-[#EEF2FB]'
                              }`}
                            >
                              <div className="flex items-center justify-between text-[10px] text-[#4A5578]">
                                <span>{rashi.name}</span>
                                {isLagna && (
                                  <span className="font-semibold text-[#1D44B8]">लग्न</span>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {cellPlanets.map((p) => (
                                  <span
                                    key={p.id}
                                    className="text-xs font-semibold text-[#121C3A]"
                                  >
                                    {p.abbr}
                                  </span>
                                ))}
                              </div>
                            </button>
                          );
                        }),
                      )}
                    </div>
                  ) : (
                    <svg
                      viewBox="0 0 400 400"
                      className="w-full max-w-[390px] h-auto select-none"
                      role="img"
                      aria-label="उत्तर भारतीय वैदिक जन्म कुंडली चक्र"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="396"
                        height="396"
                        fill="#FCF8EB"
                        stroke="#1D44B8"
                        strokeWidth="2.5"
                      />

                      {/* Clickable 12 House Polygons */}
                      {Object.entries(NORTH_HOUSE_CENTERS).map(([houseKey, cfg]) => {
                        const houseNum = Number(houseKey);
                        const rashiNum = ((baseLagnaIdx + houseNum - 1) % 12) + 1;
                        const isSelected = selectedHouse === houseNum;
                        const housePlanets = planetsByHouse[houseNum] || [];

                        return (
                          <g
                            key={houseNum}
                            onClick={() => setSelectedHouse(houseNum)}
                            className="cursor-pointer"
                          >
                            <polygon
                              points={cfg.polygon}
                              fill={isSelected ? 'rgba(65, 105, 225, 0.14)' : 'transparent'}
                              stroke="#B8921D"
                              strokeWidth="1.25"
                            />
                            {/* Rashi Number */}
                            <text
                              x={cfg.rashiPos[0]}
                              y={cfg.rashiPos[1]}
                              textAnchor="middle"
                              className="fill-[#8C6D11] text-[12px] font-mono font-medium"
                            >
                              {rashiNum}
                            </text>

                            {/* Planets in House */}
                            {housePlanets.length > 0 && (
                              <text
                                x={cfg.planetPos[0]}
                                y={cfg.planetPos[1]}
                                textAnchor="middle"
                                className="fill-[#121C3A] text-[13px] font-semibold"
                              >
                                {housePlanets.length <= 2 ? (
                                  housePlanets.join(' ')
                                ) : (
                                  <>
                                    <tspan x={cfg.planetPos[0]} dy="-6">
                                      {housePlanets.slice(0, 2).join(' ')}
                                    </tspan>
                                    <tspan x={cfg.planetPos[0]} dy="16">
                                      {housePlanets.slice(2).join(' ')}
                                    </tspan>
                                  </>
                                )}
                              </text>
                            )}

                            {/* Lagna Label in 1st House */}
                            {houseNum === 1 && (
                              <text
                                x={200}
                                y={60}
                                textAnchor="middle"
                                className="fill-[#1D44B8] text-[11px] font-semibold"
                              >
                                {chartMode === 'navamsa' ? 'नवमांश लग्न' : 'लग्न'}
                              </text>
                            )}
                          </g>
                        );
                      })}

                      {/* Crisp Royal Blue Outer & Diagonal Lines */}
                      <line x1="2" y1="2" x2="398" y2="398" stroke="#1D44B8" strokeWidth="1.5" />
                      <line x1="398" y1="2" x2="2" y2="398" stroke="#1D44B8" strokeWidth="1.5" />
                      <polygon
                        points="200,2 398,200 200,398 2,200"
                        fill="none"
                        stroke="#1D44B8"
                        strokeWidth="1.75"
                      />
                    </svg>
                  )}
                </div>

                {/* Interactive Bhava Inspector */}
                <div className="md:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <p className="text-xs font-medium text-[#8C6D11] mb-1">
                      कुंडली के किसी भी भाव पर क्लिक करके विवरण देखें
                    </p>
                    <h4 className="font-display text-xl text-[#1D44B8]">
                      {inspectedBhava.title}
                    </h4>
                    <p className="text-sm text-[#4A5578] mt-2 leading-relaxed">
                      {inspectedBhava.focus}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#DCE3F2] space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#4A5578]">स्थित राशि</span>
                        <span className="font-medium text-[#121C3A]">
                          {inspectedRashi.name} (अंक {inspectedRashi.num})
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#4A5578]">राशि स्वामी</span>
                        <span className="font-medium text-[#121C3A]">{inspectedRashi.lord}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#4A5578]">तत्व</span>
                        <span className="font-medium text-[#121C3A]">{inspectedRashi.element}</span>
                      </div>
                      <div className="pt-2">
                        <span className="text-[#4A5578] block mb-1">इस भाव में स्थित ग्रह:</span>
                        {inspectedPlanets.length > 0 ? (
                          <div className="space-y-1">
                            {inspectedPlanets.map((p) => (
                              <div
                                key={p.id}
                                className="flex items-center justify-between text-xs py-1 px-2.5 bg-[#EEF2FB] rounded"
                              >
                                <span className="font-semibold text-[#121C3A]">
                                  {p.name} {p.retrograde ? '(वक्री)' : ''}
                                </span>
                                <span className="font-mono tabular-nums text-[#4A5578]">
                                  {p.degreeFormatted} · {p.dignity}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-[#4A5578]">
                            इस भाव में कोई ग्रह स्थित नहीं है; इसका फल राशि स्वामी{' '}
                            <strong className="text-[#121C3A]">{inspectedRashi.lord}</strong> की
                            स्थिति पर निर्भर करता है।
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-[#DCE3F2] flex flex-wrap gap-3 no-print">
                    <button
                      type="button"
                      onClick={() =>
                        onBookWithDetails({
                          name: kundli.input.name,
                          birthDate: kundli.input.date,
                          birthTime: kundli.input.time,
                          birthPlace: kundli.input.cityName,
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      विस्तृत फलादेश बुक करें
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#DCE3F2] text-[#121C3A] hover:bg-[#EEF2FB] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      प्रिंट करें
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Planetary Positions & Vimshottari Mahadasha */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Planetary Degrees Table */}
              <div className="xl:col-span-8 bg-[#152863] border border-[#2A428A] rounded-xl p-5 overflow-x-auto">
                <h4 className="font-display text-lg text-white mb-4">
                  ग्रह स्थिति सारणी (निरयण लाहिड़ी)
                </h4>
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#2A428A] text-[#839DEB]">
                      <th className="py-2 pr-3 font-medium">ग्रह</th>
                      <th className="py-2 px-2 font-medium">राशि</th>
                      <th className="py-2 px-2 font-medium">अंश</th>
                      <th className="py-2 px-2 font-medium">नक्षत्र (चरण)</th>
                      <th className="py-2 px-2 font-medium">भाव</th>
                      <th className="py-2 pl-2 font-medium">स्थिति</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#223675]">
                    {kundli.planets.map((p) => (
                      <tr key={p.id} className="hover:bg-[#1D357A]/60 transition-colors">
                        <td className="py-2.5 pr-3 font-medium text-white whitespace-nowrap">
                          {p.name}
                          {p.retrograde && p.id !== 'rahu' && p.id !== 'ketu' ? ' (व)' : ''}
                        </td>
                        <td className="py-2.5 px-2 text-[#E5ECFA] whitespace-nowrap">
                          {p.rashiName}
                        </td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-[#EBD183] whitespace-nowrap">
                          {p.degreeFormatted}
                        </td>
                        <td className="py-2.5 px-2 text-[#C8D4F5] whitespace-nowrap">
                          {p.nakshatra} ({p.pada})
                        </td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-[#E5ECFA]">
                          {p.house}
                        </td>
                        <td className="py-2.5 pl-2 text-[#C8D4F5] whitespace-nowrap">
                          {p.dignity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Vimshottari Mahadasha */}
              <div className="xl:col-span-4 bg-[#152863] border border-[#2A428A] rounded-xl p-5">
                <h4 className="font-display text-lg text-white mb-4">विंशोत्तरी महादशा क्रम</h4>
                <div className="space-y-2">
                  {kundli.dashas.map((d) => (
                    <div
                      key={d.lord}
                      className={`flex items-center justify-between text-xs px-3 py-2 rounded-lg border ${
                        d.isCurrent
                          ? 'bg-[#4169E1]/30 border-[#E1B941] text-white'
                          : 'bg-[#0D1B45]/60 border-[#223675] text-[#C8D4F5]'
                      }`}
                    >
                      <span className="font-medium">
                        {d.lord} महादशा {d.isCurrent ? '· वर्तमान' : ''}
                      </span>
                      <span className="font-mono tabular-nums text-[#EBD183]">
                        {d.startYear}–{d.endYear}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

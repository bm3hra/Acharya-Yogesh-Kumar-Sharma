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
      className="py-16 sm:py-20 lg:py-24 bg-[#093275] text-[#FFFEF4] border-y-4 border-[#DAA520]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-base font-medium text-[#FFD700] mb-2">
            निःशुल्क वैदिक गणना · लाहिड़ी अयनांश ({kundli.ayanamsa}°)
          </p>
          <h2
            id="kundli-heading"
            className="font-display text-3xl sm:text-4xl text-white leading-tight [text-wrap:balance]"
          >
            वैदिक जन्म कुंडली एवं ग्रह चक्र निर्माण
          </h2>
          <div aria-hidden="true" className="flex items-center gap-2 mt-3">
            <span className="h-[2px] w-10 bg-[#FFD700] rounded-full" />
            <span className="h-2 w-2 rotate-45 bg-[#DAA520]" />
            <span className="h-[2px] w-16 bg-gradient-to-r from-[#F0E68C] to-transparent rounded-full" />
          </div>
          <p className="mt-3 text-[#FFFACD]/90 text-base sm:text-lg leading-relaxed">
            जन्म तिथि, समय और जन्म स्थान दर्ज करके तुरंत अपनी उत्तर भारतीय लग्न कुंडली, दक्षिण
            भारतीय चक्र, नवमांश कुंडली एवं विंशोत्तरी महादशा की गणना देखें।
          </p>
        </div>

        {/* Main 2-column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Birth Details Form */}
          <div className="lg:col-span-4 bg-[#0F52BA]/70 border border-[#DAA520]/60 rounded-xl p-5 sm:p-6 no-print">
            <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#DAA520]/40">
              <h3 className="font-display text-xl sm:text-2xl text-white">जन्म विवरण प्रविष्टि</h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-sm text-[#FFFACD] hover:text-[#FFD700] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="उदाहरण विवरण पुनः भरें"
              >
                <RotateCcw className="w-4 h-4" />
                रीसेट करें
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="kundli-name" className="block text-base text-[#FFFACD] mb-1.5">
                  जातक का नाम
                </label>
                <input
                  id="kundli-name"
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  placeholder="उदा. योगेश शर्मा"
                  className="w-full h-12 px-3.5 rounded-lg bg-[#093275] border border-[#DAA520]/65 text-white placeholder-[#F0E68C]/60 text-base focus:outline-none focus:border-[#FFD700]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="kundli-date" className="block text-base text-[#FFFACD] mb-1.5">
                    जन्म तिथि
                  </label>
                  <input
                    id="kundli-date"
                    type="date"
                    value={formState.date}
                    onChange={(e) => setFormState({...formState, date: e.target.value})}
                    className="w-full h-12 px-3 rounded-lg bg-[#093275] border border-[#DAA520]/65 text-white text-base font-mono tabular-nums focus:outline-none focus:border-[#FFD700]"
                  />
                </div>
                <div>
                  <label htmlFor="kundli-time" className="block text-base text-[#FFFACD] mb-1.5">
                    जन्म समय (IST)
                  </label>
                  <input
                    id="kundli-time"
                    type="time"
                    value={formState.time}
                    onChange={(e) => setFormState({...formState, time: e.target.value})}
                    className="w-full h-12 px-3 rounded-lg bg-[#093275] border border-[#DAA520]/65 text-white text-base font-mono tabular-nums focus:outline-none focus:border-[#FFD700]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="kundli-city" className="block text-base text-[#FFFACD] mb-1.5">
                  जन्म स्थान (शहर चुनें)
                </label>
                <select
                  id="kundli-city"
                  value={formState.cityName}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="w-full h-12 px-3 rounded-lg bg-[#093275] border border-[#DAA520]/65 text-white text-base focus:outline-none focus:border-[#FFD700]"
                >
                  {INDIAN_CITIES.map((city) => (
                    <option key={city.name} value={city.name}>
                      {city.name} ({city.state})
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-sm text-[#F0E68C] font-mono tabular-nums">
                  अक्षांश: {formState.lat.toFixed(2)}° N · देशांतर: {formState.lng.toFixed(2)}° E
                </p>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-sm text-[#FFFACD] bg-[#093275] border border-[#FFD700] rounded-lg px-3.5 py-2.5"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 px-5 rounded-lg bg-[#FFD700] hover:bg-[#F0E68C] text-[#0B1F44] text-base font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                कुंडली चक्र तैयार करें
              </button>
            </form>

            {/* Panchang Summary List */}
            <div className="mt-6 pt-5 border-t border-[#DAA520]/40 space-y-2.5 text-sm sm:text-base">
              <h4 className="font-display text-lg text-[#FFD700] mb-3">
                प्रमुख जन्म विवरण — {kundli.input.name}
              </h4>
              <div className="flex justify-between gap-3 py-1.5 border-b border-[#DAA520]/25">
                <span className="text-[#F0E68C]">जन्म लग्न</span>
                <span className="text-white font-medium text-right">
                  {kundli.lagnaRashiName} (स्वामी: {kundli.lagnaLord})
                </span>
              </div>
              <div className="flex justify-between gap-3 py-1.5 border-b border-[#DAA520]/25">
                <span className="text-[#F0E68C]">चंद्र राशि</span>
                <span className="text-white font-medium text-right">{kundli.moonRashiName}</span>
              </div>
              <div className="flex justify-between gap-3 py-1.5 border-b border-[#DAA520]/25">
                <span className="text-[#F0E68C]">जन्म नक्षत्र</span>
                <span className="text-white font-medium text-right">
                  {kundli.nakshatra.name} · चरण {kundli.nakshatraPada}
                </span>
              </div>
              <div className="flex justify-between gap-3 py-1.5 border-b border-[#DAA520]/25">
                <span className="text-[#F0E68C]">गण / नाड़ी / योनि</span>
                <span className="text-white text-right">
                  {kundli.nakshatra.gana} · {kundli.nakshatra.nadi} · {kundli.nakshatra.yoni}
                </span>
              </div>
              <div className="pt-2">
                <p className="text-sm text-[#FFD700] mb-1">मांगलिक विचार</p>
                <p className="text-sm text-[#FFFACD]/95 leading-relaxed">
                  {kundli.manglikStatus.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Kundli Chart + House Inspector + Tables */}
          <div className="lg:col-span-8 space-y-6">
            {/* Chart Container */}
            <div className="bg-white text-[#0B1F44] rounded-xl border-2 border-[#DAA520] p-4 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F0E68C]">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#0B1F44]">
                    {chartMode === 'north' && 'उत्तर भारतीय लग्न कुंडली'}
                    {chartMode === 'south' && 'दक्षिण भारतीय राशि चक्र'}
                    {chartMode === 'navamsa' && 'नवमांश कुंडली (D-9 चक्र)'}
                  </h3>
                  <p className="text-sm text-[#3A4E73] mt-1 font-mono tabular-nums">
                    {kundli.input.name} · {kundli.input.date} · {kundli.input.time} ·{' '}
                    {kundli.input.cityName}
                  </p>
                </div>

                {/* Chart View Switcher (Interactive Segmented Buttons) */}
                <div
                  role="tablist"
                  aria-label="कुंडली शैली चुनें"
                  className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#FFFACD] rounded-lg border border-[#DAA520] no-print w-full sm:w-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'north'}
                    onClick={() => setChartMode('north')}
                    className={`px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center cursor-pointer ${
                      chartMode === 'north'
                        ? 'bg-[#0F52BA] text-white'
                        : 'text-[#0B1F44] hover:text-[#0F52BA]'
                    }`}
                  >
                    उत्तर भारतीय
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'south'}
                    onClick={() => setChartMode('south')}
                    className={`px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center cursor-pointer ${
                      chartMode === 'south'
                        ? 'bg-[#0F52BA] text-white'
                        : 'text-[#0B1F44] hover:text-[#0F52BA]'
                    }`}
                  >
                    दक्षिण भारतीय
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={chartMode === 'navamsa'}
                    onClick={() => setChartMode('navamsa')}
                    className={`px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center cursor-pointer ${
                      chartMode === 'navamsa'
                        ? 'bg-[#0F52BA] text-white'
                        : 'text-[#0B1F44] hover:text-[#0F52BA]'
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
                    <div className="w-full max-w-[380px] aspect-square grid grid-cols-4 grid-rows-4 border-2 border-[#0F52BA] bg-[#FFFACD]">
                      {[0, 1, 2, 3].map((row) =>
                        [0, 1, 2, 3].map((col) => {
                          if ((row === 1 || row === 2) && (col === 1 || col === 2)) {
                            if (row === 1 && col === 1) {
                              return (
                                <div
                                  key="south-center"
                                  className="col-span-2 row-span-2 flex flex-col items-center justify-center p-3 text-center bg-[#FFFEF4] border border-[#DAA520]"
                                >
                                  <span className="font-display text-lg text-[#0F52BA]">
                                    राशि चक्र
                                  </span>
                                  <span className="text-xs text-[#3A4E73] mt-1">
                                    लग्न: {kundli.lagnaRashiName}
                                  </span>
                                  <span className="text-xs text-[#3A4E73]">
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
                              className={`p-1.5 border border-[#DAA520] text-left flex flex-col justify-between transition-colors cursor-pointer ${
                                isSelected ? 'bg-[#FFD700]/45' : 'hover:bg-[#F0E68C]/60'
                              }`}
                            >
                              <div className="flex items-center justify-between text-[10px] text-[#3A4E73]">
                                <span>{rashi.name}</span>
                                {isLagna && (
                                  <span className="font-bold text-[#0F52BA]">लग्न</span>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {cellPlanets.map((p) => (
                                  <span
                                    key={p.id}
                                    className="text-xs font-semibold text-[#0B1F44]"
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
                        fill="#FFFACD"
                        stroke="#0F52BA"
                        strokeWidth="3"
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
                              fill={isSelected ? 'rgba(255, 215, 0, 0.38)' : 'transparent'}
                              stroke="#DAA520"
                              strokeWidth="1.4"
                            />
                            {/* Rashi Number */}
                            <text
                              x={cfg.rashiPos[0]}
                              y={cfg.rashiPos[1]}
                              textAnchor="middle"
                              className="fill-[#8A650B] text-[13px] font-mono font-bold"
                            >
                              {rashiNum}
                            </text>

                            {/* Planets in House */}
                            {housePlanets.length > 0 && (
                              <text
                                x={cfg.planetPos[0]}
                                y={cfg.planetPos[1]}
                                textAnchor="middle"
                                className="fill-[#0B1F44] text-[14px] font-bold"
                              >
                                {housePlanets.length <= 2 ? (
                                  housePlanets.join(' ')
                                ) : (
                                  <>
                                    <tspan x={cfg.planetPos[0]} dy="-6">
                                      {housePlanets.slice(0, 2).join(' ')}
                                    </tspan>
                                    <tspan x={cfg.planetPos[0]} dy="17">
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
                                className="fill-[#0F52BA] text-[12px] font-bold"
                              >
                                {chartMode === 'navamsa' ? 'नवमांश लग्न' : 'लग्न'}
                              </text>
                            )}
                          </g>
                        );
                      })}

                      {/* Crisp Sapphire Blue Outer & Diagonal Lines */}
                      <line x1="2" y1="2" x2="398" y2="398" stroke="#0F52BA" strokeWidth="1.6" />
                      <line x1="398" y1="2" x2="2" y2="398" stroke="#0F52BA" strokeWidth="1.6" />
                      <polygon
                        points="200,2 398,200 200,398 2,200"
                        fill="none"
                        stroke="#0F52BA"
                        strokeWidth="1.9"
                      />
                    </svg>
                  )}
                </div>

                {/* Interactive Bhava Inspector */}
                <div className="md:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <p className="text-sm font-semibold text-[#8A650B] mb-1">
                      कुंडली के किसी भी भाव पर क्लिक करके विवरण देखें
                    </p>
                    <h4 className="font-display text-2xl text-[#0F52BA]">
                      {inspectedBhava.title}
                    </h4>
                    <p className="text-base text-[#3A4E73] mt-2 leading-relaxed">
                      {inspectedBhava.focus}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#F0E68C] space-y-2.5 text-base">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#3A4E73]">स्थित राशि</span>
                        <span className="font-semibold text-[#0B1F44]">
                          {inspectedRashi.name} (अंक {inspectedRashi.num})
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#3A4E73]">राशि स्वामी</span>
                        <span className="font-semibold text-[#0B1F44]">{inspectedRashi.lord}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#3A4E73]">तत्व</span>
                        <span className="font-semibold text-[#0B1F44]">{inspectedRashi.element}</span>
                      </div>
                      <div className="pt-2">
                        <span className="text-[#3A4E73] block mb-1.5">इस भाव में स्थित ग्रह:</span>
                        {inspectedPlanets.length > 0 ? (
                          <div className="space-y-1.5">
                            {inspectedPlanets.map((p) => (
                              <div
                                key={p.id}
                                className="flex items-center justify-between gap-2 text-sm py-1.5 px-3 bg-[#FFFACD] border border-[#F0E68C] rounded"
                              >
                                <span className="font-semibold text-[#0B1F44]">
                                  {p.name} {p.retrograde ? '(वक्री)' : ''}
                                </span>
                                <span className="font-mono tabular-nums text-[#3A4E73]">
                                  {p.degreeFormatted} · {p.dignity}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-[#3A4E73] leading-relaxed">
                            इस भाव में कोई ग्रह स्थित नहीं है; इसका फल राशि स्वामी{' '}
                            <strong className="text-[#0B1F44]">{inspectedRashi.lord}</strong> की
                            स्थिति पर निर्भर करता है।
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-[#F0E68C] flex flex-col sm:flex-row sm:flex-wrap gap-3 no-print">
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
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      विस्तृत फलादेश बुक करें
                      <ArrowRight className="w-4 h-4 text-[#FFD700]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-[#DAA520] bg-[#FFFACD] hover:bg-[#F0E68C] text-[#0B1F44] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-[#0F52BA]" />
                      प्रिंट करें
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Planetary Positions & Vimshottari Mahadasha */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Planetary Degrees Table */}
              <div className="xl:col-span-8 bg-[#0F52BA]/70 border border-[#DAA520]/60 rounded-xl p-4 sm:p-5 overflow-x-auto">
                <h4 className="font-display text-xl text-white mb-4">
                  ग्रह स्थिति सारणी (निरयण लाहिड़ी)
                </h4>
                <table className="w-full min-w-[540px] text-left text-sm sm:text-base border-collapse">
                  <thead>
                    <tr className="border-b border-[#DAA520]/50 text-[#FFD700]">
                      <th className="py-2.5 pr-3 font-medium">ग्रह</th>
                      <th className="py-2.5 px-2 font-medium">राशि</th>
                      <th className="py-2.5 px-2 font-medium">अंश</th>
                      <th className="py-2.5 px-2 font-medium">नक्षत्र (चरण)</th>
                      <th className="py-2.5 px-2 font-medium">भाव</th>
                      <th className="py-2.5 pl-2 font-medium">स्थिति</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DAA520]/25">
                    {kundli.planets.map((p) => (
                      <tr key={p.id} className="hover:bg-[#093275]/50 transition-colors">
                        <td className="py-2.5 pr-3 font-medium text-white whitespace-nowrap">
                          {p.name}
                          {p.retrograde && p.id !== 'rahu' && p.id !== 'ketu' ? ' (व)' : ''}
                        </td>
                        <td className="py-2.5 px-2 text-[#FFFACD] whitespace-nowrap">
                          {p.rashiName}
                        </td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-[#FFD700] whitespace-nowrap">
                          {p.degreeFormatted}
                        </td>
                        <td className="py-2.5 px-2 text-[#F0E68C] whitespace-nowrap">
                          {p.nakshatra} ({p.pada})
                        </td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-[#FFFACD]">
                          {p.house}
                        </td>
                        <td className="py-2.5 pl-2 text-[#F0E68C] whitespace-nowrap">
                          {p.dignity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Vimshottari Mahadasha */}
              <div className="xl:col-span-4 bg-[#0F52BA]/70 border border-[#DAA520]/60 rounded-xl p-4 sm:p-5">
                <h4 className="font-display text-xl text-white mb-4">विंशोत्तरी महादशा क्रम</h4>
                <div className="space-y-2">
                  {kundli.dashas.map((d) => (
                    <div
                      key={d.lord}
                      className={`flex items-center justify-between gap-2 text-sm px-3.5 py-2.5 rounded-lg border ${
                        d.isCurrent
                          ? 'bg-[#FFD700] border-[#FFD700] text-[#0B1F44] font-semibold'
                          : 'bg-[#093275]/75 border-[#DAA520]/40 text-[#FFFACD]'
                      }`}
                    >
                      <span>
                        {d.lord} महादशा {d.isCurrent ? '· वर्तमान' : ''}
                      </span>
                      <span
                        className={`font-mono tabular-nums shrink-0 ${
                          d.isCurrent ? 'text-[#0B1F44]' : 'text-[#FFD700]'
                        }`}
                      >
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

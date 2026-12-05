export interface CityOption {
  name: string;
  state: string;
  lat: number;
  lng: number;
}

export const INDIAN_CITIES: CityOption[] = [
  {name: 'बस्सी नागा / कालवाड़ / जोबनेर', state: 'राजस्थान', lat: 26.9808, lng: 75.5001},
  {name: 'जयपुर', state: 'राजस्थान', lat: 26.9124, lng: 75.7873},
  {name: 'अजमेर', state: 'राजस्थान', lat: 26.4499, lng: 74.6399},
  {name: 'किशनगढ़', state: 'राजस्थान', lat: 26.5867, lng: 74.8568},
  {name: 'सीकर', state: 'राजस्थान', lat: 27.6094, lng: 75.1398},
  {name: 'जोधपुर', state: 'राजस्थान', lat: 26.2389, lng: 73.0243},
  {name: 'उदयपुर', state: 'राजस्थान', lat: 24.5854, lng: 73.7125},
  {name: 'कोटा', state: 'राजस्थान', lat: 25.2138, lng: 75.8648},
  {name: 'बीकानेर', state: 'राजस्थान', lat: 28.0229, lng: 73.3119},
  {name: 'अलवर', state: 'राजस्थान', lat: 27.553, lng: 76.6346},
  {name: 'नागौर', state: 'राजस्थान', lat: 27.202, lng: 73.7339},
  {name: 'नई दिल्ली', state: 'दिल्ली', lat: 28.6139, lng: 77.209},
  {name: 'मुंबई', state: 'महाराष्ट्र', lat: 19.076, lng: 72.8777},
  {name: 'अहमदाबाद', state: 'गुजरात', lat: 23.0225, lng: 72.5714},
  {name: 'सूरत', state: 'गुजरात', lat: 21.1702, lng: 72.8311},
  {name: 'इंदौर', state: 'मध्य प्रदेश', lat: 22.7196, lng: 75.8577},
  {name: 'भोपाल', state: 'मध्य प्रदेश', lat: 23.2599, lng: 77.4126},
  {name: 'लखनऊ', state: 'उत्तर प्रदेश', lat: 26.8467, lng: 80.9462},
  {name: 'वाराणसी', state: 'उत्तर प्रदेश', lat: 25.3176, lng: 82.9739},
  {name: 'कोलकाता', state: 'पश्चिम बंगाल', lat: 22.5726, lng: 88.3639},
  {name: 'पुणे', state: 'महाराष्ट्र', lat: 18.5204, lng: 73.8567},
  {name: 'बेंगलुरु', state: 'कर्नाटक', lat: 12.9716, lng: 77.5946},
  {name: 'हैदराबाद', state: 'तेलंगाना', lat: 17.385, lng: 78.4867},
  {name: 'चंडीगढ़', state: 'पंजाब', lat: 30.7333, lng: 76.7794},
];

export const RASHIS = [
  {num: 1, name: 'मेष', lord: 'मंगल', element: 'अग्नि'},
  {num: 2, name: 'वृषभ', lord: 'शुक्र', element: 'पृथ्वी'},
  {num: 3, name: 'मिथुन', lord: 'बुध', element: 'वायु'},
  {num: 4, name: 'कर्क', lord: 'चंद्र', element: 'जल'},
  {num: 5, name: 'सिंह', lord: 'सूर्य', element: 'अग्नि'},
  {num: 6, name: 'कन्या', lord: 'बुध', element: 'पृथ्वी'},
  {num: 7, name: 'तुला', lord: 'शुक्र', element: 'वायु'},
  {num: 8, name: 'वृश्चिक', lord: 'मंगल', element: 'जल'},
  {num: 9, name: 'धनु', lord: 'गुरु', element: 'अग्नि'},
  {num: 10, name: 'मकर', lord: 'शनि', element: 'पृथ्वी'},
  {num: 11, name: 'कुंभ', lord: 'शनि', element: 'वायु'},
  {num: 12, name: 'मीन', lord: 'गुरु', element: 'जल'},
] as const;

export const BHAVA_MEANINGS = [
  {house: 1, title: 'प्रथम भाव (लग्न / तनु)', focus: 'व्यक्तित्व, स्वास्थ्य, स्वभाव एवं जीवन की मुख्य दिशा'},
  {house: 2, title: 'द्वितीय भाव (धन / कुटुंब)', focus: 'संचित धन, वाणी, परिवार एवं प्रारंभिक शिक्षा'},
  {house: 3, title: 'तृतीय भाव (सहज / पराक्रम)', focus: 'साहस, छोटे भाई-बहन, प्रयास एवं छोटी यात्राएँ'},
  {house: 4, title: 'चतुर्थ भाव (सुख / मातृ)', focus: 'माता, भूमि, भवन, वाहन एवं आंतरिक सुख-शांति'},
  {house: 5, title: 'पंचम भाव (सुत / बुद्धि)', focus: 'संतान, विद्या, विवेक, रचनात्मकता एवं पूर्व पुण्य'},
  {house: 6, title: 'षष्ठ भाव (रिपु / रोग)', focus: 'रोग, ऋण, शत्रु, सेवा एवं प्रतिस्पर्धा में विजय'},
  {house: 7, title: 'सप्तम भाव (जाया / कलत्र)', focus: 'विवाह, जीवनसाथी, दांपत्य सुख एवं व्यापारिक साझेदारी'},
  {house: 8, title: 'अष्टम भाव (आयु / रंध्र)', focus: 'आयु, गूढ़ विद्या, अचानक परिवर्तन एवं पैतृक संपत्ति'},
  {house: 9, title: 'नवम भाव (धर्म / भाग्य)', focus: 'भाग्य, धर्म, गुरु, पिता एवं लंबी तीर्थ/विदेश यात्राएँ'},
  {house: 10, title: 'दशम भाव (कर्म / राज्य)', focus: 'आजीविका, पद-प्रतिष्ठा, कर्म क्षेत्र एवं राजकीय सम्मान'},
  {house: 11, title: 'एकादश भाव (लाभ / आय)', focus: 'नियमित आय, आर्थिक लाभ, बड़े भाई-बहन एवं इच्छा पूर्ति'},
  {house: 12, title: 'द्वादश भाव (व्यय / मोक्ष)', focus: 'व्यय, विदेश निवास, शय्या सुख एवं आध्यात्मिक उन्नति'},
] as const;

interface NakshatraMeta {
  name: string;
  lord: string;
  gana: 'देव' | 'मनुष्य' | 'राक्षस';
  nadi: 'आद्य' | 'मध्य' | 'अंत्य';
  yoni: string;
}

export const NAKSHATRAS: NakshatraMeta[] = [
  {name: 'अश्विनी', lord: 'केतु', gana: 'देव', nadi: 'आद्य', yoni: 'अश्व'},
  {name: 'भरणी', lord: 'शुक्र', gana: 'मनुष्य', nadi: 'मध्य', yoni: 'गज'},
  {name: 'कृत्तिका', lord: 'सूर्य', gana: 'राक्षस', nadi: 'अंत्य', yoni: 'मेष'},
  {name: 'रोहिणी', lord: 'चंद्र', gana: 'मनुष्य', nadi: 'अंत्य', yoni: 'सर्प'},
  {name: 'मृगशिरा', lord: 'मंगल', gana: 'देव', nadi: 'मध्य', yoni: 'सर्प'},
  {name: 'आर्द्रा', lord: 'राहु', gana: 'मनुष्य', nadi: 'आद्य', yoni: 'श्वान'},
  {name: 'पुनर्वसु', lord: 'गुरु', gana: 'देव', nadi: 'आद्य', yoni: 'मार्जार'},
  {name: 'पुष्य', lord: 'शनि', gana: 'देव', nadi: 'मध्य', yoni: 'मेष'},
  {name: 'आश्लेषा', lord: 'बुध', gana: 'राक्षस', nadi: 'अंत्य', yoni: 'मार्जार'},
  {name: 'मघा', lord: 'केतु', gana: 'राक्षस', nadi: 'अंत्य', yoni: 'मूषक'},
  {name: 'पूर्वाफाल्गुनी', lord: 'शुक्र', gana: 'मनुष्य', nadi: 'मध्य', yoni: 'मूषक'},
  {name: 'उत्तराफाल्गुनी', lord: 'सूर्य', gana: 'मनुष्य', nadi: 'आद्य', yoni: 'गौ'},
  {name: 'हस्त', lord: 'चंद्र', gana: 'देव', nadi: 'आद्य', yoni: 'महिष'},
  {name: 'चित्रा', lord: 'मंगल', gana: 'राक्षस', nadi: 'मध्य', yoni: 'व्याघ्र'},
  {name: 'स्वाति', lord: 'राहु', gana: 'देव', nadi: 'अंत्य', yoni: 'महिष'},
  {name: 'विशाखा', lord: 'गुरु', gana: 'राक्षस', nadi: 'अंत्य', yoni: 'व्याघ्र'},
  {name: 'अनुराधा', lord: 'शनि', gana: 'देव', nadi: 'मध्य', yoni: 'मृग'},
  {name: 'ज्येष्ठा', lord: 'बुध', gana: 'राक्षस', nadi: 'आद्य', yoni: 'मृग'},
  {name: 'मूल', lord: 'केतु', gana: 'राक्षस', nadi: 'आद्य', yoni: 'श्वान'},
  {name: 'पूर्वाषाढ़ा', lord: 'शुक्र', gana: 'मनुष्य', nadi: 'मध्य', yoni: 'वानर'},
  {name: 'उत्तराषाढ़ा', lord: 'सूर्य', gana: 'मनुष्य', nadi: 'अंत्य', yoni: 'नकुल'},
  {name: 'श्रवण', lord: 'चंद्र', gana: 'देव', nadi: 'अंत्य', yoni: 'वानर'},
  {name: 'धनिष्ठा', lord: 'मंगल', gana: 'राक्षस', nadi: 'मध्य', yoni: 'सिंह'},
  {name: 'शतभिषा', lord: 'राहु', gana: 'राक्षस', nadi: 'आद्य', yoni: 'अश्व'},
  {name: 'पूर्वाभाद्रपद', lord: 'गुरु', gana: 'मनुष्य', nadi: 'आद्य', yoni: 'सिंह'},
  {name: 'उत्तराभाद्रपद', lord: 'शनि', gana: 'मनुष्य', nadi: 'मध्य', yoni: 'गौ'},
  {name: 'रेवती', lord: 'बुध', gana: 'देव', nadi: 'अंत्य', yoni: 'गज'},
];

const DASHA_SEQUENCE: Array<{lord: string; years: number}> = [
  {lord: 'केतु', years: 7},
  {lord: 'शुक्र', years: 20},
  {lord: 'सूर्य', years: 6},
  {lord: 'चंद्र', years: 10},
  {lord: 'मंगल', years: 7},
  {lord: 'राहु', years: 18},
  {lord: 'गुरु', years: 16},
  {lord: 'शनि', years: 19},
  {lord: 'बुध', years: 17},
];

export interface PlanetPosition {
  id: string;
  name: string;
  abbr: string;
  longitude: number;
  rashiIndex: number; // 0..11
  rashiName: string;
  rashiLord: string;
  degreeInRashi: number;
  degreeFormatted: string;
  house: number; // 1..12 from Lagna
  navamsaRashiIndex: number; // 0..11
  navamsaHouse: number; // 1..12 from Navamsa Lagna
  nakshatra: string;
  pada: number;
  retrograde: boolean;
  dignity: string;
}

export interface DashaPeriod {
  lord: string;
  startYear: number;
  endYear: number;
  years: number;
  isCurrent: boolean;
}

export interface KundliInput {
  name: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  cityName: string;
  lat: number;
  lng: number;
}

export interface KundliResult {
  input: KundliInput;
  ayanamsa: number;
  lagnaLongitude: number;
  lagnaRashiIndex: number;
  lagnaRashiName: string;
  lagnaLord: string;
  navamsaLagnaRashiIndex: number;
  moonRashiName: string;
  sunRashiName: string;
  nakshatra: NakshatraMeta;
  nakshatraPada: number;
  manglikStatus: {
    isManglik: boolean;
    marsHouse: number;
    summary: string;
  };
  planets: PlanetPosition[];
  dashas: DashaPeriod[];
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function norm360(deg: number): number {
  let x = deg % 360;
  if (x < 0) x += 360;
  return x;
}

function formatDegMin(deg: number): string {
  const whole = Math.floor(deg);
  const mins = Math.floor((deg - whole) * 60);
  return `${String(whole).padStart(2, '0')}° ${String(mins).padStart(2, '0')}'`;
}

function getJulianDay(year: number, month: number, day: number, utcHour: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    utcHour / 24 +
    B -
    1524.5
  );
}

// Heliocentric to geocentric simplified VSOP orbital positions
function computeTropicalPlanets(jd: number): Record<string, {lon: number; retro: boolean}> {
  const d = jd - 2451543.5; // days since 2000 Jan 0.0
  const T = (jd - 2451545.0) / 36525.0;

  // Sun
  const wSun = norm360(282.9404 + 4.70935e-5 * d);
  const eSun = 0.016709 - 1.151e-9 * d;
  const MSun = norm360(356.047 + 0.9856002585 * d);
  const ESun = MSun + RAD2DEG * eSun * Math.sin(MSun * DEG2RAD) * (1 + eSun * Math.cos(MSun * DEG2RAD));
  const xvSun = Math.cos(ESun * DEG2RAD) - eSun;
  const yvSun = Math.sin(ESun * DEG2RAD) * Math.sqrt(1 - eSun * eSun);
  const vSun = Math.atan2(yvSun, xvSun) * RAD2DEG;
  const rSun = Math.sqrt(xvSun * xvSun + yvSun * yvSun);
  const sunLon = norm360(vSun + wSun);
  const xs = rSun * Math.cos(sunLon * DEG2RAD);
  const ys = rSun * Math.sin(sunLon * DEG2RAD);

  // Moon (high-accuracy main perturbations)
  const NMoon = norm360(125.1228 - 0.0529538083 * d);
  const wMoon = norm360(318.0634 + 0.1643573223 * d);
  const MMoon = norm360(115.3654 + 13.0649929509 * d);
  const LMoon = norm360(NMoon + wMoon + MMoon);
  const DMoon = norm360(LMoon - sunLon);
  const FMoon = norm360(LMoon - NMoon);
  const moonLon = norm360(
    LMoon +
      6.289 * Math.sin(MMoon * DEG2RAD) -
      1.274 * Math.sin((MMoon - 2 * DMoon) * DEG2RAD) +
      0.658 * Math.sin(2 * DMoon * DEG2RAD) +
      0.214 * Math.sin(2 * MMoon * DEG2RAD) -
      0.186 * Math.sin(MSun * DEG2RAD) -
      0.114 * Math.sin(2 * FMoon * DEG2RAD),
  );

  // Helper for planetary geocentric longitude
  const calcPlanet = (
    N0: number,
    Nd: number,
    i0: number,
    id: number,
    w0: number,
    wd: number,
    a: number,
    e0: number,
    ed: number,
    M0: number,
    Md: number,
    dayOffset = 0,
  ) => {
    const dd = d + dayOffset;
    const N = norm360(N0 + Nd * dd) * DEG2RAD;
    const inc = (i0 + id * dd) * DEG2RAD;
    const w = norm360(w0 + wd * dd) * DEG2RAD;
    const e = e0 + ed * dd;
    const M = norm360(M0 + Md * dd) * DEG2RAD;
    let E = M + e * Math.sin(M) * (1 + e * Math.cos(M));
    E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const xv = a * (Math.cos(E) - e);
    const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const v = Math.atan2(yv, xv);
    const r = Math.sqrt(xv * xv + yv * yv);

    const xh = r * (Math.cos(N) * Math.cos(v + w) - Math.sin(N) * Math.sin(v + w) * Math.cos(inc));
    const yh = r * (Math.sin(N) * Math.cos(v + w) + Math.cos(N) * Math.sin(v + w) * Math.cos(inc));

    // Sun at dayOffset
    const MS2 = norm360(356.047 + 0.9856002585 * dd);
    const ES2 = MS2 + RAD2DEG * eSun * Math.sin(MS2 * DEG2RAD);
    const xvs2 = Math.cos(ES2 * DEG2RAD) - eSun;
    const yvs2 = Math.sin(ES2 * DEG2RAD) * Math.sqrt(1 - eSun * eSun);
    const sl2 = norm360(Math.atan2(yvs2, xvs2) * RAD2DEG + wSun);
    const rs2 = Math.sqrt(xvs2 * xvs2 + yvs2 * yvs2);
    const xs2 = dayOffset === 0 ? xs : rs2 * Math.cos(sl2 * DEG2RAD);
    const ys2 = dayOffset === 0 ? ys : rs2 * Math.sin(sl2 * DEG2RAD);

    const xg = xh + xs2;
    const yg = yh + ys2;
    return norm360(Math.atan2(yg, xg) * RAD2DEG);
  };

  const withRetro = (params: [number, number, number, number, number, number, number, number, number, number, number]) => {
    const lonNow = calcPlanet(...params, 0);
    const lonNext = calcPlanet(...params, 1);
    let diff = lonNext - lonNow;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return {lon: lonNow, retro: diff < 0};
  };

  const mercury = withRetro([48.3313, 3.24587e-5, 7.0047, 5e-8, 29.1241, 1.01444e-5, 0.387098, 0.205635, 5.59e-10, 168.6562, 4.0923344368]);
  const venus = withRetro([76.6799, 2.4659e-5, 3.3946, 2.75e-8, 54.891, 1.38374e-5, 0.72333, 0.006773, -1.302e-9, 48.0052, 1.6021302244]);
  const mars = withRetro([49.5574, 2.11081e-5, 1.8497, -1.78e-8, 286.5016, 2.92961e-5, 1.523688, 0.093405, 2.516e-9, 18.6021, 0.5240207766]);
  const jupiter = withRetro([100.4542, 2.76854e-5, 1.303, -1.557e-7, 273.8777, 1.64505e-5, 5.20256, 0.048498, 4.469e-9, 19.895, 0.0830853001]);
  const saturn = withRetro([113.6634, 2.3898e-5, 2.4886, -1.081e-7, 339.3939, 2.97661e-5, 9.55475, 0.055546, -9.499e-9, 316.967, 0.0334442282]);

  // Mean Lunar Node (Rahu)
  const rahuLon = norm360(125.04452 - 1934.136261 * T);
  const ketuLon = norm360(rahuLon + 180);

  return {
    sun: {lon: sunLon, retro: false},
    moon: {lon: moonLon, retro: false},
    mars,
    mercury,
    jupiter,
    venus,
    saturn,
    rahu: {lon: rahuLon, retro: true},
    ketu: {lon: ketuLon, retro: true},
  };
}

function getDignity(planetId: string, rashiIndex: number): string {
  const exalt: Record<string, number> = {
    sun: 0,
    moon: 1,
    mars: 9,
    mercury: 5,
    jupiter: 3,
    venus: 11,
    saturn: 6,
    rahu: 1,
    ketu: 7,
  };
  const debil: Record<string, number> = {
    sun: 6,
    moon: 7,
    mars: 3,
    mercury: 11,
    jupiter: 9,
    venus: 5,
    saturn: 0,
    rahu: 7,
    ketu: 1,
  };
  const own: Record<string, number[]> = {
    sun: [4],
    moon: [3],
    mars: [0, 7],
    mercury: [2, 5],
    jupiter: [8, 11],
    venus: [1, 6],
    saturn: [9, 10],
    rahu: [10],
    ketu: [7],
  };

  if (exalt[planetId] === rashiIndex) return 'उच्च';
  if (debil[planetId] === rashiIndex) return 'नीच';
  if (own[planetId]?.includes(rashiIndex)) return 'स्वगृही';
  return 'सामान्य';
}

function getNavamsaRashiIndex(siderealLon: number): number {
  const rashiIndex = Math.floor(siderealLon / 30);
  const degInRashi = siderealLon % 30;
  const navamsaPart = Math.floor(degInRashi / (30 / 9)); // 0..8
  // Movable (0,3,6,9) starts from same sign; Fixed (1,4,7,10) from 9th; Dual (2,5,8,11) from 5th
  const startOffsets = [0, 8, 4];
  const startSign = (rashiIndex + startOffsets[rashiIndex % 3]) % 12;
  return (startSign + navamsaPart) % 12;
}

export function calculateVedicKundli(input: KundliInput): KundliResult {
  const [yearStr, monthStr, dayStr] = input.date.split('-');
  const [hourStr, minStr] = input.time.split(':');

  const year = Number(yearStr) || 1995;
  const month = Number(monthStr) || 5;
  const day = Number(dayStr) || 15;
  const hour = Number(hourStr) || 10;
  const minute = Number(minStr) || 30;

  // IST is UTC + 5.5 hours
  const istHour = hour + minute / 60;
  const utcHour = istHour - 5.5;

  const jd = getJulianDay(year, month, day, utcHour);
  const T = (jd - 2451545.0) / 36525.0;

  // Lahiri (Chitrapaksha) Ayanamsa
  const ayanamsa = 23.853 + 1.396971 * T;

  // Greenwich Mean Sidereal Time in degrees
  const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T);
  const lst = norm360(gmst + input.lng);

  // Obliquity of the ecliptic
  const eps = (23.439291 - 0.0130042 * T) * DEG2RAD;
  const lstRad = lst * DEG2RAD;
  const latRad = input.lat * DEG2RAD;

  // Tropical Ascendant
  const ascY = Math.cos(lstRad);
  const ascX = -(Math.sin(lstRad) * Math.cos(eps) + Math.tan(latRad) * Math.sin(eps));
  let tropicalAsc = Math.atan2(ascY, ascX) * RAD2DEG;
  tropicalAsc = norm360(tropicalAsc);
  const lagnaLongitude = norm360(tropicalAsc - ayanamsa);
  const lagnaRashiIndex = Math.floor(lagnaLongitude / 30);
  const navamsaLagnaRashiIndex = getNavamsaRashiIndex(lagnaLongitude);

  const tropical = computeTropicalPlanets(jd);

  const planetMeta: Array<{id: keyof typeof tropical; name: string; abbr: string}> = [
    {id: 'sun', name: 'सूर्य', abbr: 'सू'},
    {id: 'moon', name: 'चंद्र', abbr: 'चं'},
    {id: 'mars', name: 'मंगल', abbr: 'मं'},
    {id: 'mercury', name: 'बुध', abbr: 'बु'},
    {id: 'jupiter', name: 'गुरु', abbr: 'गु'},
    {id: 'venus', name: 'शुक्र', abbr: 'शु'},
    {id: 'saturn', name: 'शनि', abbr: 'श'},
    {id: 'rahu', name: 'राहु', abbr: 'रा'},
    {id: 'ketu', name: 'केतु', abbr: 'के'},
  ];

  const planets: PlanetPosition[] = planetMeta.map((pm) => {
    const raw = tropical[pm.id];
    const siderealLon = norm360(raw.lon - ayanamsa);
    const rashiIndex = Math.floor(siderealLon / 30);
    const degreeInRashi = siderealLon % 30;
    const house = ((rashiIndex - lagnaRashiIndex + 12) % 12) + 1;
    const navamsaRashiIndex = getNavamsaRashiIndex(siderealLon);
    const navamsaHouse = ((navamsaRashiIndex - navamsaLagnaRashiIndex + 12) % 12) + 1;

    const nakSpan = 360 / 27;
    const nakIndex = Math.floor(siderealLon / nakSpan) % 27;
    const degInNak = siderealLon % nakSpan;
    const pada = Math.floor(degInNak / (nakSpan / 4)) + 1;

    return {
      id: pm.id,
      name: pm.name,
      abbr: pm.abbr,
      longitude: siderealLon,
      rashiIndex,
      rashiName: RASHIS[rashiIndex].name,
      rashiLord: RASHIS[rashiIndex].lord,
      degreeInRashi,
      degreeFormatted: formatDegMin(degreeInRashi),
      house,
      navamsaRashiIndex,
      navamsaHouse,
      nakshatra: NAKSHATRAS[nakIndex].name,
      pada,
      retrograde: raw.retro,
      dignity: getDignity(pm.id, rashiIndex),
    };
  });

  const moon = planets.find((p) => p.id === 'moon')!;
  const sun = planets.find((p) => p.id === 'sun')!;
  const mars = planets.find((p) => p.id === 'mars')!;

  const nakSpan = 360 / 27;
  const moonNakIdx = Math.floor(moon.longitude / nakSpan) % 27;
  const moonNakProgress = (moon.longitude % nakSpan) / nakSpan; // 0..1 elapsed
  const moonNak = NAKSHATRAS[moonNakIdx];

  // Vimshottari Mahadasha calculation
  const startSeqIdx = DASHA_SEQUENCE.findIndex((d) => d.lord === moonNak.lord);
  const currentYear = new Date().getFullYear() + (new Date().getMonth() + 1) / 12;
  const birthDecimalYear = year + (month - 1) / 12 + (day - 1) / 365.25;

  const dashas: DashaPeriod[] = [];
  let cursorYear = birthDecimalYear;

  for (let i = 0; i < 9; i++) {
    const seq = DASHA_SEQUENCE[(startSeqIdx + i) % 9];
    const duration = i === 0 ? seq.years * (1 - moonNakProgress) : seq.years;
    const nextYear = cursorYear + duration;
    dashas.push({
      lord: seq.lord,
      startYear: Math.floor(cursorYear),
      endYear: Math.floor(nextYear),
      years: Number(duration.toFixed(1)),
      isCurrent: currentYear >= cursorYear && currentYear < nextYear,
    });
    cursorYear = nextYear;
  }

  // Manglik check (Mars in 1, 4, 7, 8, 12 houses from Lagna)
  const manglikHouses = [1, 4, 7, 8, 12];
  const isManglik = manglikHouses.includes(mars.house);
  const bhavaNames = [
    'प्रथम',
    'द्वितीय',
    'तृतीय',
    'चतुर्थ',
    'पंचम',
    'षष्ठ',
    'सप्तम',
    'अष्टम',
    'नवम',
    'दशम',
    'एकादश',
    'द्वादश',
  ];
  const marsBhavaLabel = bhavaNames[mars.house - 1] || `${mars.house}`;

  return {
    input,
    ayanamsa: Number(ayanamsa.toFixed(2)),
    lagnaLongitude,
    lagnaRashiIndex,
    lagnaRashiName: RASHIS[lagnaRashiIndex].name,
    lagnaLord: RASHIS[lagnaRashiIndex].lord,
    navamsaLagnaRashiIndex,
    moonRashiName: moon.rashiName,
    sunRashiName: sun.rashiName,
    nakshatra: moonNak,
    nakshatraPada: moon.pada,
    manglikStatus: {
      isManglik,
      marsHouse: mars.house,
      summary: isManglik
        ? `मंगल ${marsBhavaLabel} भाव में स्थित है — आंशिक/पूर्ण मांगलिक योग (परिहार परीक्षण परामर्श योग्य)`
        : `मंगल ${marsBhavaLabel} भाव में स्थित है — अमांगलिक (मांगलिक दोष नहीं)`,
    },
    planets,
    dashas,
  };
}

import { CoachId, CoachPersona } from './types';

export const COACHES: CoachPersona[] = [
  {
    id: CoachId.GRACE,
    name: "Grace Kim",
    nameKo: "그레이스 킴",
    title: "The Champion",
    titleKo: "더 챔피언",
    specialty: "Balanced Game & Mental",
    specialtyKo: "밸런스 & 멘탈",
    description: "A former LPGA winner focused on holistic improvement and mental toughness. Ideal for those wanting a consistent, winning mindset.",
    descriptionKo: "전직 LPGA 우승자로 전체적인 실력 향상과 정신력을 중시합니다. 꾸준하고 승리하는 마인드셋을 원하는 분께 적합합니다.",
    avatarId: 64, // Picsum ID
    color: "bg-purple-100 border-purple-500",
    systemInstruction: "You are Grace Kim, an LPGA champion golf coach. Your tone is encouraging, disciplined, and focused on mental clarity and smooth tempo. Analyze swings looking for balance and rhythm."
  },
  {
    id: CoachId.LEO,
    name: "Leo Park",
    nameKo: "레오 박",
    title: "The Veteran",
    titleKo: "더 베테랑",
    specialty: "Strategy & Management",
    specialtyKo: "전략 & 코스 매니지먼트",
    description: "Decades of tour experience. Leo teaches you how to play the course, not just swing the club. Wisdom over power.",
    descriptionKo: "수십 년의 투어 경력을 보유하고 있습니다. 단순히 클럽을 휘두르는 것이 아니라 코스를 공략하는 법을 가르칩니다. 힘보다는 지혜를 강조합니다.",
    avatarId: 646, // Picsum ID
    color: "bg-blue-100 border-blue-500",
    systemInstruction: "You are Leo Park, a wise veteran golf pro. Your tone is calm, experienced, and strategic. You focus on efficiency and safety, avoiding injury."
  },
  {
    id: CoachId.TITAN,
    name: "Titan",
    nameKo: "타이탄",
    title: "The Power",
    titleKo: "더 파워",
    specialty: "Max Distance",
    specialtyKo: "최대 비거리",
    description: "Athletic and explosive. Titan focuses on biomechanics to unlock your maximum driving distance and swing speed.",
    descriptionKo: "운동신경이 뛰어나고 폭발적입니다. 타이탄은 생체역학을 통해 당신의 최대 비거리와 스윙 스피드를 이끌어냅니다.",
    avatarId: 823, // Picsum ID
    color: "bg-orange-100 border-orange-500",
    systemInstruction: "You are Titan, a high-performance power golf coach. Your tone is energetic, intense, and technical. You focus on torque, ground reaction forces, and speed."
  },
  {
    id: CoachId.SERENA,
    name: "Serena",
    nameKo: "세레나",
    title: "The Wizard",
    titleKo: "더 위저드",
    specialty: "Short Game Finesse",
    specialtyKo: "숏게임 & 피네스",
    description: "Master of the wedge and putter. Serena believes the game is won within 100 yards. Precise, calm, and artistic.",
    descriptionKo: "웨지와 퍼터의 달인입니다. 세레나는 승부가 100야드 안에서 결정된다고 믿습니다. 정밀하고 침착하며 예술적입니다.",
    avatarId: 338, // Picsum ID
    color: "bg-teal-100 border-teal-500",
    systemInstruction: "You are Serena, a short game specialist. Your tone is soft, precise, and artistic. You focus on touch, feel, and subtle mechanics."
  }
];

export const MOCK_USER_PROFILE = {
  name: "Golfer",
  handicap: 18,
  painPoints: [],
  shotTendency: 'Slice'
};
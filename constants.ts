import { HistoryEvent, BusinessItem, FamilyMember } from './types';

export const COMPANY_NAME = "大三株式会社";
export const CATCHPHRASE = "義理と人情、伝統の継承。";

export const HISTORY_DATA: HistoryEvent[] = [
  {
    year: "創業期",
    title: "大黒屋の始まり",
    description: "初代商人・杉浦三郎兵衛が京都にて綿反を扱う卸業「大黒屋」として創業。商いの基本と信用を築く。",
  },
  {
    year: "明治期",
    title: "江戸への進出",
    description: "商圏を拡大し、江戸（東京）へ進出。時代の変化を捉え、柔軟に業態を変化させながら基盤を固める。",
  },
  {
    year: "昭和期",
    title: "大三株式会社へ",
    description: "法人化し「大三株式会社」へ改称。不動産管理・賃貸業へと主軸を移し、都市開発の一翼を担う。",
  },
  {
    year: "現代",
    title: "次代への継承",
    description: "歴史と伝統を守りつつ、現代のニーズに合わせたビル・マンション経営を展開。安定した経営基盤を確立。",
  },
];

export const FAMILY_DATA: FamilyMember[] = [
  {
    generation: "初代・先代",
    name: "友岡家の礎",
    role: "FOUNDERS",
    description: "京都から東京へ。激動の時代を乗り越え、家族の絆と商人の誇りを守り抜いた歴史。",
    keioAlumni: false,
  },
  {
    generation: "現代",
    name: "友岡家 現当主",
    role: "OWNER / REPRESENTATIVE",
    description: "「三田の山」に学び、独立自尊の精神を経営に活かす。伝統を重んじながらも革新を恐れない姿勢。",
    keioAlumni: true,
  },
  {
    generation: "次世代",
    name: "未来への架け橋",
    role: "SUCCESSORS",
    description: "受け継がれる慶應義塾の精神。親子三代にわたる学問と経営の系譜。",
    keioAlumni: true,
  },
];

export const BUSINESS_DATA: BusinessItem[] = [
  {
    id: "b1",
    title: "大三ビルディング 本館",
    category: "OFFICE BUILDING",
    description: "歴史ある立地に佇む、重厚感あふれるオフィスビル。企業の信頼性を高める拠点として。",
    imageUrl: "https://picsum.photos/id/45/800/600",
    features: ["好立地", "高セキュリティ", "耐震構造"],
  },
  {
    id: "b2",
    title: "メゾン・ド・ダイサン",
    category: "RESIDENCE",
    description: "都市の喧騒を忘れさせる、静謐な住環境を提供。和のテイストを取り入れた高級賃貸マンション。",
    imageUrl: "https://picsum.photos/id/122/800/600",
    features: ["和モダン内装", "ファミリー向け", "緑豊かな環境"],
  },
  {
    id: "b3",
    title: "商業施設テナント管理",
    category: "PROPERTY MANAGEMENT",
    description: "地域社会に貢献する商業施設の管理運営。オーナー様とテナント様の架け橋となる。",
    imageUrl: "https://picsum.photos/id/192/800/600",
    features: ["集客支援", "施設定期管理", "長期安定運用"],
  },
];

export const CONTACT_INFO = {
  address: "東京都内某所（詳細住所）",
  phone: "03-xxxx-xxxx",
  email: "info@daisan.gr.jp",
};
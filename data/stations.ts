export interface Station {
  id: string;
  name: string;
  name_jp: string;
  name_uz: string;
  line: string;
}

export const stations: Station[] = [
  { id: 'shinjuku', name: 'Shinjuku', name_jp: '新宿', name_uz: 'Shinjuku', line: 'JR Yamanote Line' },
  { id: 'shibuya', name: 'Shibuya', name_jp: '渋谷', name_uz: 'Shibuya', line: 'JR Yamanote Line' },
  { id: 'tokyo', name: 'Tokyo', name_jp: '東京', name_uz: 'Tokyo', line: 'JR Yamanote Line' },
  { id: 'ikebukuro', name: 'Ikebukuro', name_jp: '池袋', name_uz: 'Ikebukuro', line: 'JR Yamanote Line' },
  { id: 'ueno', name: 'Ueno', name_jp: '上野', name_uz: 'Ueno', line: 'JR Yamanote Line' },
  { id: 'ginza', name: 'Ginza', name_jp: '銀座', name_uz: 'Ginza', line: 'Tokyo Metro Ginza Line' },
  { id: 'akihabara', name: 'Akihabara', name_jp: '秋葉原', name_uz: 'Akihabara', line: 'JR Yamanote Line' },
  { id: 'roppongi', name: 'Roppongi', name_jp: '六本木', name_uz: 'Roppongi', line: 'Tokyo Metro Hibiya Line' },
  { id: 'omotesando', name: 'Omotesando', name_jp: '表参道', name_uz: 'Omotesando', line: 'Tokyo Metro Ginza Line' },
  { id: 'yokohama', name: 'Yokohama', name_jp: '横浜', name_uz: 'Yokohama', line: 'JR Tokaido Line' },
  { id: 'osaka', name: 'Osaka', name_jp: '大阪', name_uz: 'Osaka', line: 'JR Tokaido Line' },
  { id: 'kyoto', name: 'Kyoto', name_jp: '京都', name_uz: 'Kyoto', line: 'JR Tokaido Line' },
  { id: 'sapporo', name: 'Sapporo', name_jp: '札幌', name_uz: 'Sapporo', line: 'JR Hakodate Main Line' },
  { id: 'fukuoka', name: 'Fukuoka', name_jp: '福岡', name_uz: 'Fukuoka', line: 'JR Kagoshima Main Line' },
];

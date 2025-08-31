export interface Country {
  name: string;
  name_ja: string;
  name_uz: string;
  code: string;
  flag: string;
}

export const countries: Country[] = [
  { name: 'Japan', name_ja: '日本', name_uz: 'Yaponiya', code: 'JP', flag: '🇯🇵' },
  { name: 'Uzbekistan', name_ja: 'ウズベキスタン', name_uz: 'O\'zbekiston', code: 'UZ', flag: '🇺🇿' },
  { name: 'United States', name_ja: 'アメリカ合衆国', name_uz: 'Amerika Qo\'shma Shtatlari', code: 'US', flag: '🇺🇸' },
  { name: 'United Kingdom', name_ja: 'イギリス', name_uz: 'Buyuk Britaniya', code: 'GB', flag: '🇬🇧' },
  { name: 'China', name_ja: '中国', name_uz: 'Xitoy', code: 'CN', flag: '🇨🇳' },
  { name: 'South Korea', name_ja: '韓国', name_uz: 'Janubiy Koreya', code: 'KR', flag: '🇰🇷' },
  { name: 'Vietnam', name_ja: 'ベトナム', name_uz: 'Vyetnam', code: 'VN', flag: '🇻🇳' },
  { name: 'Philippines', name_ja: 'フィリピン', name_uz: 'Filippin', code: 'PH', flag: '🇵🇭' },
  { name: 'Nepal', name_ja: 'ネパール', name_uz: 'Nepal', code: 'NP', flag: '🇳🇵' },
  { name: 'Indonesia', name_ja: 'インドネシア', name_uz: 'Indoneziya', code: 'ID', flag: '🇮🇩' },
  { name: 'Brazil', name_ja: 'ブラジル', name_uz: 'Braziliya', code: 'BR', flag: '🇧🇷' },
  { name: 'Peru', name_ja: 'ペルー', name_uz: 'Peru', code: 'PE', flag: '🇵🇪' },
];

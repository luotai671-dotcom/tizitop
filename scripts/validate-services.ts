import fs from 'node:fs';
import path from 'node:path';

interface ServiceRecord {
  id: string;
  name: string;
  rank: number;
  displayOrder: number;
  isFeatured: boolean;
  officialUrl: string;
  couponCode: string;
  startingPrice: string;
  lineType: string;
  protocol: string;
  reviewUrl: string;
  profileUrl: string;
  description: string;
  dataStatus: string;
  lastVerified: string;
}

const CANONICAL_23: Array<{
  rank: number;
  name: string;
  officialUrl: string;
  couponCode: string;
  startingPrice: string;
  lineType: string;
  protocol: string;
  isFeatured: boolean;
}> = [
  { rank: 1, name: '闪电鼠', officialUrl: 'https://chenpin.shandianshuaff.com/#/?code=m28TvPVX', couponCode: 'sd88', startingPrice: '8元/月', lineType: 'IEPL+内网专线', protocol: 'VLESS', isFeatured: true },
  { rank: 2, name: '大佬云', officialUrl: 'https://chenpin01.dalaoyunaff.com/#/?code=GQ6CL6Km', couponCode: 'dly88', startingPrice: '8元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 3, name: '环球梯', officialUrl: 'https://chenpingan01.huanqiutiaff.com/#/?code=FGCcYdFo', couponCode: 'hq66', startingPrice: '8元/月', lineType: '内网专线+IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 4, name: '榴莲云', officialUrl: 'https://chenpingan.liulianyunaff.com/#/?code=7pdjs9zt', couponCode: 'll88', startingPrice: '8元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 5, name: '神行加速', officialUrl: 'https://chenpingan01.shenxingaff.com/#/?code=RZ48f9wP', couponCode: 'sx0077', startingPrice: '15元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 6, name: '云界线', officialUrl: 'https://chenpinga.yunjiexianaff.com/#/?code=rTCMGvQT', couponCode: 'yjx888', startingPrice: '15元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 7, name: '极连云', officialUrl: 'https://haozevpn.jlyvipaff.com/#/?code=6h2TMD5b', couponCode: 'jly888', startingPrice: '18元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 8, name: '光年梯', officialUrl: 'https://gnt001.gntvipaff.cc/#/?code=rN3ybxa7', couponCode: '未提供', startingPrice: '10元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 9, name: '二猫云', officialUrl: 'https://server.ermaotztz3.homes/#/?code=Vf45aB7S', couponCode: '未提供', startingPrice: '25元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 10, name: '暮光加速', officialUrl: 'https://njn.twilightaff.com/#/?code=AwUDlUfF', couponCode: 'mm88', startingPrice: '20元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 11, name: '速界', officialUrl: 'https://pygllc.speedworldaff.cc/#/?code=ll8LjYBJ', couponCode: 'sujie80', startingPrice: '15元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 12, name: '光速云', officialUrl: 'https://hu8jnfv.gsyvipaff.com/#/?code=vELLETdq', couponCode: '未提供', startingPrice: '15元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 13, name: '闪跃', officialUrl: 'https://koolykh88.flashleapaff.com/#/?code=vIqdvntr', couponCode: 'shanyue', startingPrice: '24元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 14, name: '隐形人', officialUrl: 'https://lw.invisibleaff.com/#/?code=8msgQBgl', couponCode: 'yxr888', startingPrice: '24元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 15, name: '鲲鹏加速', officialUrl: 'https://kunpengjiasu.com/#/register?code=oBWoiCcv', couponCode: '未提供', startingPrice: '15元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 16, name: '飞V', officialUrl: 'https://xz.flyvaff.com/#/?code=MfoDYZhb', couponCode: 'fly1111', startingPrice: '25元/月', lineType: 'IEPL', protocol: 'VLESS', isFeatured: false },
  { rank: 17, name: '瞬云', officialUrl: 'https://ddd.jichang.best/#/register?code=weN73kGq', couponCode: '未提供', startingPrice: '20元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 18, name: '浪网', officialUrl: 'https://sa.wavenetaff.com/#/?code=SYKgKyc7', couponCode: 'lw888', startingPrice: '30元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 19, name: '梯子云', officialUrl: 'https://hz.ladderaff.com/#/?code=F0toRraB', couponCode: '2hy85', startingPrice: '25元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 20, name: '灵动云', officialUrl: 'https://xv.lingdongaff.com/#/?code=o90hdEVFl', couponCode: 'ld888', startingPrice: '20元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 21, name: '边缘节点', officialUrl: 'https://wep.edgenovaaff.com/#/?code=papME7sh', couponCode: 'xk808', startingPrice: '22元/月', lineType: '未提供', protocol: 'VLESS', isFeatured: false },
  { rank: 22, name: '星岛梦', officialUrl: 'https://rweqr.xdmttt4.click/#/?code=lSVhHFnY', couponCode: '未提供', startingPrice: '20元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
  { rank: 23, name: '云图', officialUrl: 'https://super.ytjcok.org/#/register?code=BKvuyYJI', couponCode: '未提供', startingPrice: '20元/月', lineType: 'IPLC专线', protocol: 'VLESS', isFeatured: false },
];

const filePath = path.resolve(process.cwd(), 'src/data/services.json');
const services = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as ServiceRecord[];

const errors: string[] = [];

if (services.length !== 23) {
  errors.push(`Expected 23 services, found ${services.length}`);
}

const seenIds = new Set<string>();
const seenNames = new Set<string>();
const seenUrls = new Set<string>();
let featuredCount = 0;

services.forEach((s, idx) => {
  const expected = CANONICAL_23[idx];
  if (!expected) return;

  if (s.rank !== expected.rank || s.displayOrder !== expected.rank) {
    errors.push(`Index ${idx} (${s.name}): rank=${s.rank}, displayOrder=${s.displayOrder}, expected=${expected.rank}`);
  }
  if (s.name !== expected.name) {
    errors.push(`Rank ${expected.rank}: name="${s.name}", expected="${expected.name}"`);
  }
  if (s.officialUrl !== expected.officialUrl) {
    errors.push(`Rank ${expected.rank} (${s.name}): officialUrl mismatch! Got "${s.officialUrl}", expected "${expected.officialUrl}"`);
  }
  if (s.couponCode !== expected.couponCode) {
    errors.push(`Rank ${expected.rank} (${s.name}): couponCode="${s.couponCode}", expected="${expected.couponCode}"`);
  }
  if (s.startingPrice !== expected.startingPrice) {
    errors.push(`Rank ${expected.rank} (${s.name}): startingPrice="${s.startingPrice}", expected="${expected.startingPrice}"`);
  }
  if (s.lineType !== expected.lineType) {
    errors.push(`Rank ${expected.rank} (${s.name}): lineType="${s.lineType}", expected="${expected.lineType}"`);
  }
  if (s.protocol !== expected.protocol) {
    errors.push(`Rank ${expected.rank} (${s.name}): protocol="${s.protocol}", expected="${expected.protocol}"`);
  }
  if (s.isFeatured !== expected.isFeatured) {
    errors.push(`Rank ${expected.rank} (${s.name}): isFeatured=${s.isFeatured}, expected=${expected.isFeatured}`);
  }
  if (s.isFeatured) featuredCount++;

  if (seenIds.has(s.id)) errors.push(`Duplicate id: ${s.id}`);
  seenIds.add(s.id);

  if (seenNames.has(s.name)) errors.push(`Duplicate name: ${s.name}`);
  seenNames.add(s.name);

  if (seenUrls.has(s.officialUrl)) errors.push(`Duplicate officialUrl: ${s.officialUrl}`);
  seenUrls.add(s.officialUrl);
});

if (featuredCount !== 1) {
  errors.push(`Expected exactly 1 featured brand (闪电鼠), found ${featuredCount}`);
}

if (errors.length > 0) {
  console.error('validate-services FAILED:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log('PASS: 23 services validated. Fixed rank 1..23, displayOrder, unique names, single featured (闪电鼠), and exact URLs/coupons verified.');

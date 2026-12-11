import servicesRaw from '../data/services.json';

export interface AirportService {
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

/**
 * 返回严格按 displayOrder 固定排序的 23 家机场数据中心列表。
 * 禁止动态随机排序。
 */
export function getAllServices(): AirportService[] {
  return [...(servicesRaw as AirportService[])].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFeaturedService(): AirportService {
  const featured = getAllServices().find((s) => s.isFeatured);
  if (!featured) {
    throw new Error('No featured service found in services.json');
  }
  return featured;
}

export function getServiceById(id: string): AirportService | undefined {
  return getAllServices().find((s) => s.id === id);
}

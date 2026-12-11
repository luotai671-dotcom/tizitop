import type { AirportService } from '../lib/services';
import type { BrandProfileExtra } from './profiles/types';
import { PROFILES_PART_1 } from './profiles/part1';
import { PROFILES_PART_2 } from './profiles/part2';
import { PROFILES_PART_3 } from './profiles/part3';
import { PROFILES_PART_4 } from './profiles/part4';

export type { BrandProfileExtra };

const ALL_PROFILES: Record<string, BrandProfileExtra> = {
  ...PROFILES_PART_1,
  ...PROFILES_PART_2,
  ...PROFILES_PART_3,
  ...PROFILES_PART_4,
};

export function getBrandProfileExtra(service: AirportService): BrandProfileExtra {
  const found = ALL_PROFILES[service.id];
  if (!found) {
    throw new Error(`Brand profile content missing for id="${service.id}"`);
  }
  return found;
}

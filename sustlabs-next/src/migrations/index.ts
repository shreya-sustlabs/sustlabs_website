import * as migration_20260807_053904_initial from './20260807_053904_initial';
import * as migration_20260812_143154_lead_utm from './20260812_143154_lead_utm';
import * as migration_20260812_160000_lead_utm_extra from './20260812_160000_lead_utm_extra';
import * as migration_20261203_120000_lead_looking_for from './20261203_120000_lead_looking_for';

export const migrations = [
  {
    up: migration_20260807_053904_initial.up,
    down: migration_20260807_053904_initial.down,
    name: '20260807_053904_initial'
  },
  {
    up: migration_20260812_143154_lead_utm.up,
    down: migration_20260812_143154_lead_utm.down,
    name: '20260812_143154_lead_utm'
  },
  {
    up: migration_20260812_160000_lead_utm_extra.up,
    down: migration_20260812_160000_lead_utm_extra.down,
    name: '20260812_160000_lead_utm_extra'
  },
  {
    up: migration_20261203_120000_lead_looking_for.up,
    down: migration_20261203_120000_lead_looking_for.down,
    name: '20261203_120000_lead_looking_for'
  },
];

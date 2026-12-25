import type { JLPTLevel, LevelPack } from '../types/curriculum';
export { KANA_DATA, KANA_CONFUSIONS, STROKE_RULES } from './kana';
export { PARTICLES_VISUAL } from './particles';
export { LEVEL_BLUEPRINTS, MILESTONES } from './milestones';

const cache: Partial<Record<JLPTLevel, LevelPack>> = {};
const inflight: Partial<Record<JLPTLevel, Promise<LevelPack>>> = {};

/**
 * Lazy-loads each JLPT level pack as its own code-split chunk.
 * Keeps initial app startup blazingly fast while caching loaded levels in memory.
 */
export async function loadLevelPack(level: JLPTLevel): Promise<LevelPack> {
  if (cache[level]) return cache[level]!;
  if (inflight[level]) return inflight[level]!;

  const promise = (async () => {
    let mod: { default: LevelPack };
    switch (level) {
      case 'N5':
        mod = await import('./levels/n5');
        break;
      case 'N4':
        mod = await import('./levels/n4');
        break;
      case 'N3':
        mod = await import('./levels/n3');
        break;
      case 'N2':
        mod = await import('./levels/n2');
        break;
      case 'N1':
        mod = await import('./levels/n1');
        break;
    }
    cache[level] = mod.default;
    delete inflight[level];
    return mod.default;
  })();

  inflight[level] = promise;
  return promise;
}

export function getCachedLevelPack(level: JLPTLevel): LevelPack | undefined {
  return cache[level];
}

export async function loadAllLevelPacks(): Promise<Record<JLPTLevel, LevelPack>> {
  const levels: JLPTLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
  const packs = await Promise.all(levels.map((l) => loadLevelPack(l)));
  return {
    N5: packs[0],
    N4: packs[1],
    N3: packs[2],
    N2: packs[3],
    N1: packs[4],
  };
}

// key = pack_format number (string), value = minimum Minecraft version label
// "+" suffix means the pack_format covers that version and later patch versions
// To add a new version: prepend a new entry { "N": "x.y+" }
export const FORMAT_VERSIONS: Record<string, string> = {
  "88": "26.2",
  "84": "26.1 - 26.1.2",
  "75": "1.21.11",
  "69": "1.21.9 - 1.21.10",
  "64": "1.21.7 - 1.21.8",
  "63": "1.21.6",
  "55": "1.21.5",
  "46": "1.21.4",
  "42": "1.21.2 - 1.21.3",
  "34": "1.21 - 1.21.1",
  "32": "1.20.5 - 1.20.6",
  "22": "1.20.3 - 1.20.4",
  "18": "1.20.2",
  "15": "1.20 - 1.20.1",
};

export const DEFAULT_VERSION = Object.keys(FORMAT_VERSIONS).sort(
  (a, b) => Number(b) - Number(a),
)[0];
export const DEFAULT_VOLUME = 20;

export const BLANK_SOUNDS_OBJ = {
  "music.creative": { sounds: [{ name: "bgm", type: "event" }] },
  "music.credits": { sounds: [{ name: "bgm", type: "event" }] },
  "music.dragon": { sounds: [{ name: "bgm", type: "event" }] },
  "music.end": { sounds: [{ name: "bgm", type: "event" }] },
  "music.game": { sounds: [{ name: "bgm", type: "event" }] },
  "music.menu": { sounds: [{ name: "bgm", type: "event" }] },
  "music.nether.basalt_deltas": { sounds: [{ name: "bgm", type: "event" }] },
  "music.nether.crimson_forest": { sounds: [{ name: "bgm", type: "event" }] },
  "music.nether.nether_wastes": { sounds: [{ name: "bgm", type: "event" }] },
  "music.nether.soul_sand_valley": { sounds: [{ name: "bgm", type: "event" }] },
  "music.nether.warped_forest": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.badlands": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.bamboo_jungle": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.cherry_grove": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.deep_dark": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.desert": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.dripstone_caves": {
    sounds: [{ name: "bgm", type: "event" }],
  },
  "music.overworld.flower_forest": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.forest": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.frozen_peaks": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.grove": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.jagged_peaks": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.jungle": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.lush_caves": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.meadow": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.old_growth_taiga": {
    sounds: [{ name: "bgm", type: "event" }],
  },
  "music.overworld.snowy_slopes": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.sparse_jungle": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.stony_peaks": { sounds: [{ name: "bgm", type: "event" }] },
  "music.overworld.swamp": { sounds: [{ name: "bgm", type: "event" }] },
  "music.under_water": { sounds: [{ name: "bgm", type: "event" }] },
  bgm: {},
};

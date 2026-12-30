/**
 * The SHTM placements map (pages/htm.astro): media/htm/world-map.svg is the
 * world in the Equal Earth projection, drawn from Natural Earth's 1:110m
 * countries (world-atlas countries-110m.json, public domain), Antarctica left
 * out, with France, Switzerland, the UAE, the USA (not Alaska), Kuwait and India
 * picked out in brass. worldPoint() is the same projection, so a pin placed with it sits
 * on the place it names. The numbers below come from the script that drew the
 * map; change one and the map has to be drawn again.
 */
export const worldMap = { w: 1440, h: 644 };

const K = 266.0134574496934; // svg units per projected unit
const OY = 359.2615391675212; // where the equator falls
const [A1, A2, A3, A4] = [1.340264, -0.081106, 0.000893, 0.003796];
const M = Math.sqrt(3) / 2;

/** A longitude and latitude, in the map's svg units. */
export function worldPoint(lon: number, lat: number) {
  const l = (lon * Math.PI) / 180;
  const t = Math.asin(M * Math.sin((lat * Math.PI) / 180));
  const t2 = t * t;
  const t6 = t2 * t2 * t2;
  const x = (2 * Math.sqrt(3) * l * Math.cos(t)) / (3 * (9 * A4 * t6 * t2 + 7 * A3 * t6 + 3 * A2 * t2 + A1));
  const y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return { x: x * K + worldMap.w / 2, y: -y * K + OY };
}

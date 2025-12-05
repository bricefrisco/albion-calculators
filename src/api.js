import {
  cities,
  getAllAPINames,
  getResourceAPIName,
  materials,
  resources,
  tiers,
} from "./util.js";

export const fetchPrices = async () => {
  const res = await fetch(
    `https://west.albion-online-data.com/api/v2/stats/prices/${getAllAPINames().join(",")}?locations=FortSterling,Thetford,Bridgewatch,Lymhurst,Martlock&qualities=1`,
  );

  const items = await res.json();

  console.log("1", items);
  console.log("2", getResourceAPIName("BAR", "2"));
  console.log(
    "3",
    items.find((item) => item["item_id"] === getResourceAPIName("BAR", "2")),
  );

  const prices = {};
  for (const resource of resources) {
    for (const tier of tiers) {
      prices[resource][tier] = items.find(
        (item) => item["item_id"] === getResourceAPIName(resource, tier),
        // && item["city"] === cities[resource],
      );
    }
  }

  console.log(prices);
  return prices;
};

/*
 * {
 *   "CLOTH": {
 *     "2":  [sell_price_min],
 *     "3":  ...,
 *     "4":  ...,
 *     "4.1": ...,
 *     "4.2": ...,
 * }
 */

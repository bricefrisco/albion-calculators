export const tiers = [
  "2",
  "3",
  "4",
  "4.1",
  "4.2",
  "4.3",
  "4.4",
  "5",
  "5.1",
  "5.2",
  "5.3",
  "5.4",
  "6",
  "6.1",
  "6.2",
  "6.3",
  "6.4",
  "7",
  "7.1",
  "7.2",
  "7.3",
  "7.4",
  "8",
  "8.1",
  "8.2",
  "8.3",
  "8.4",
];

export const getMaterialAPIName = (resource, tier) => {
  return `T${tier.split(".")[0]}_${getMaterialSuffix(resource)}${getLevelSuffix(tier)}`;
};

export const getResourceAPIName = (resource, tier) => {
  return `T${tier.split(".")[0]}_${getResourceSuffix(resource)}${getLevelSuffix(tier)}`;
};

export const getMaterialPrettyName = (resource) => {
  switch (resource) {
    case "BAR":
      return "Ores";
    case "CLOTH":
      return "Fiber";
    case "LEATHER":
      return "Hide";
    case "PLANK":
      return "Logs";
    case "STONE":
      return "Rocks";
  }
};

export const getResourcePrettyName = (resource) => {
  switch (resource) {
    case "BAR":
      return "Bars";
    case "CLOTH":
      return "Cloth";
    case "LEATHER":
      return "Leather";
    case "PLANK":
      return "Planks";
    case "STONE":
      return "Stone";
  }
};

const getLevelSuffix = (tier) => {
  const [_, e] = tier.split(".");
  if (!e) {
    return ``;
  }

  return `_LEVEL${e}@${e}`;
};

const getMaterialSuffix = (material) => {
  switch (material) {
    case "BAR":
      return "ORE";
    case "CLOTH":
      return "FIBER";
    case "LEATHER":
      return "HIDE";
    case "PLANK":
      return "WOOD";
    case "STONE":
      return "ROCK";
  }
};

const getResourceSuffix = (resource) => {
  switch (resource) {
    case "BAR":
      return "METALBAR";
    case "CLOTH":
      return "CLOTH";
    case "LEATHER":
      return "LEATHER";
    case "PLANK":
      return "PLANKS";
    case "STONE":
      return "STONEBLOCK";
  }
};

export const resources = ["BAR", "CLOTH", "LEATHER", "PLANK", "STONE"];
export const materials = ["ORE", "FIBER", "HIDE", "WOOD", "ROCK"];

export const cities = {
  BAR: "FortSterling",
  CLOTH: "Lymhurst",
  LEATHER: "Martlock",
  PLANK: "FortSterling",
  STONE: "Bridgewatch",
  ORE: "FortSterling",
  FIBER: "Thetford",
  HIDE: "Bridgewatch",
  WOOD: "Lymhurst",
  ROCK: "Martlock",
};

export const getAllAPINames = () => {
  const result = [];

  for (const resource of resources) {
    for (const tier of tiers) {
      result.push(getMaterialAPIName(resource, tier));
      result.push(getResourceAPIName(resource, tier));
    }
  }

  return result;
};

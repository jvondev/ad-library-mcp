export const BRIDGE_TOOLS = [
  {
    name: "search_meta_ads",
    actorSlug: "jvon~facebook-ads-scraper",
    standbyToolName: "search_meta_ads",
    profile: "ads",
    description: "Extract active Meta Ad Library ads across Facebook, Instagram, Messenger, and Threads with copy hooks, media creatives, EU reach, and Winner Score.",
    inputSchema: {
      "type": "object",
      "properties": {
        "targets": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Keywords, domains, or Page URLs"
        },
        "country": {
          "type": "string",
          "default": "US",
          "description": "Two-letter country code (US, GB, ALL)"
        },
        "maxAds": {
          "type": "integer",
          "default": 25,
          "description": "Maximum ads to return"
        }
      },
      "required": [
        "targets"
      ]
    },
    mapArguments: (args) => ({
            targets: Array.isArray(args.targets) ? args.targets : [String(args.targets || "nike")],
            country: String(args.country || "US"),
            maxAds: Number(args.maxAds || 25),
        }),
    canUseStandby: (args) => Number(args.maxAds || 25) <= 50
  }
];

export function filterToolsByProfile() {
  return BRIDGE_TOOLS;
}

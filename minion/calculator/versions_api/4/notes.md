<style>
p:has(+ ul) {
  margin-bottom: 0;
}
p + ul {
  margin-top: 0;
}
</style>
# Version Data Notes
Comments about the data.

If data has been checked, there is "correct" behind it with the date of the test.<br>
- If date of test is missing, it was confirmed by an old test and might need to be checked again.

If data has been checked but still isn't a logical value, then there is "correct inaccuracy" behind it with the date of the test.<br>
- These are inaccuracies from Hypixel and they can correct them at any point in time, so they should be checked regularly.

## templates.json
- Solo Wisdom: consists of non-random sources of wisdom that can be achieved alone on the private island, excluding pets
  - mining_wisdom:
    - Actually Blue™ Abicase (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Refined Divine drill with Compact X (10 + 10)
    - Dimensional Mythic armor (4 * 3)
    - Cavern Wisdom (6.5)
    - Blue Omelette Seasoned Mineman (15.1)
  - combat wisdom:
    - Hunter Ring (5)
    - Blue™ but Red Abicase (1.5)
    - Bubba Blister (2)
    - Rift Necklace (1)
    - Booster Cookie (25)
    - God Pot (30)
    - Celestial Mason Jar (3)
    - Veteran (10)
    - unique slayer tier kills (6 + 6 + 6 + 12 + 6)  # known outdated: wolf t5
  - farming_wisdom:
    - Agarimoo Artifact (1)
    - Blue™ but Yellow Abicase (1.5)
    - Lunar Legendary Pelt Belt (1 + 3)
    - Lunar Mythic Zorro's Cape during Contest (2 * (1 + 4))
    - Lunar Mythic Rift Necklace (1 + 6)  # known outdated: it can be divine now
    - Lunar Mythic Gillsplash Gloves (4)
    - Blessed Legendary Mk. III farming tool with Cultivating X (3 + 5 + 10)
    - Mythic Sunny armor (4 * 6)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Very Moldy Bread (30 + 5)
    - Garden Wisdom (6.5)
    - Sowledge Chip (30)
    - Fruit Bowl (1)
  - fishing_wisdom:
    - Agarimoo Artifact (1)
    - Chumming Talisman (1)
    - Lighter Blue™ Abicase (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Moby-Duck (30 + 1)
    - Sea Wisdom (6.5)
    - Ship Parts (1.5)
    - Ship Crew (0.5)
    - Mysterious Package (1)
  - foraging_wisdom:
    - Blue™ but Green Abicase (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - David's Cloak (5)
    - Foraging Wisdom Boosters armor and equipment (4 + 2)
    - Moonglade Legendary Axe with Absorb X, Foraging Wisdom Boosters and essence shop perk Axed I ((5 + 10 + 1) * 1.02)
    - Efficient Forager (15)
    - Foraging Wisdom (6.5)
  - alchemy_wisdom:
    - Witch's Artifact (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Spider Slayer VIII (5)
- Full Coop Wisdom: effective wisdom of 8 players, for each player same sources as above, but no tools, armor or equipment. Calculated as `total_multiplier = 8 * (1 + W / 100) = (1 + (700 + 8 * W) / 100) => effective_wisdom = 700 + 8 * W`
  - mining_wisdom:
    - Actually Blue™ Abicase (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Cavern Wisdom (6.5)
    - Seasoned Mineman (15)
  - combat wisdom:
    - Hunter Ring (5)
    - Blue™ but Red Abicase (1.5)
    - Bubba Blister (2)
    - Booster Cookie (25)
    - God Pot (30)
    - Celestial Mason Jar (3)
    - Veteran (10)
    - unique slayer tier kills (6 + 6 + 6 + 12 + 6)  # known outdated: wolf t5
  - farming_wisdom:
    - Agarimoo Artifact (1)
    - Blue™ but Yellow Abicase (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Very Moldy Bread (30 + 5)
    - Garden Wisdom (6.5)
    - Sowledge Chip (30)
    - Fruit Bowl (1)
  - fishing_wisdom:
    - Agarimoo Artifact (1)
    - Chumming Talisman (1)
    - Lighter Blue™ Abicase (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Moby-Duck (30 + 1)
    - Sea Wisdom (6.5)
    - Ship Parts (1.5)
    - Ship Crew (0.5)
    - Mysterious Package (1)
  - foraging_wisdom:
    - Blue™ but Green Abicase (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Efficient Forager (15)
    - Foraging Wisdom (6.5)
  - alchemy_wisdom:
    - Witch's Artifact (1.5)
    - Booster Cookie (25)
    - God Potion (20)
    - Celestial Mason Jar (3)
    - Spider Slayer VIII (5)
- Combat Pet Leveling.pet_growth: Taming (60), Pet Growth Potion (10), Beastmaster Crest (5), Jacobus Register (1), Streamer's Century Cake (1)
- Farming Pet Levelling (Diana).pet_growth: Taming (60), Diana (25), Pet Growth Potion (10), Beastmaster Crest (5), Jacobus Register (1), Streamer's Century Cake (1)

## calculator_data.json
### Minions
- LAPIS_MINION.drops: correct
- HARD_STONE_MINION.drops: correct (2026-7-27)
- WHEAT_MINION.drops: correct
- NETHER_WART_MINION.drops: correct (2025-10-18)
- FLOWER_MINION.drops: needs testing (TODO)
- FLOWER_MINION.tags: correct
- FISHING_MINION.drops: good average (2025-10-24)
- ZOMBIE_MINION.drops: correct
- SPIDER_MINION.tags: correct inaccuracy (2026-6-23)
- SKELETON_MINION.drops: correct
- RABBIT_MINION.drops: correct
- COW_MINION.minion_costs.12: correct

### Minion Modifiers
- INFERNO_FUEL: exact item ID does not exist
- MITHRIL_WINTER_CRYSTAL: exact item ID does not exist
- MITHRIL_WINTER_CRYSTAL.speed_boost: correct
- AUTO_SMELTER,DWARVEN_COMPACTOR.replacement_list.CLAY_BALL: correct inaccuracy (2026-1-29)
- COMPACTOR.compacting_list: does not make Hay Bales anymore
- SUPER_COMPACTOR_3000,DWARVEN_COMPACTOR.compacting_list: correct that they do not compact the following items
  - WHEAT -> ENCHANTED_BREAD
  - CHILI_PEPPER -> STUFFED_CHILI_PEPPER
  - HEMOGLASS -> HEMOBOMB
  - ENCHANTED_GHAST_TEAR -> SILVER_FANG (2026-7-27)  
- ENCHANTED_SHEARS.upgrade_effects: While online, base drop wool gets set to 0, but its possible that the sheep regrow their wool which gives the base drop wool back, making it average to 3 wool per spawn and harvest, needs testing. While offline, upgrade effects gets replaced by a 2x drop multiplier on wool
- LESSER_SOULFLOW_ENGINE,SOULFLOW_ENGINE,BERBERIS_FUEL_INJECTOR.upgrade_effects.cooldown.offline_cooldown: not confirmed

### Prices and Recipes
- WOOD_PICKAXE.prices: Lumber Merchant
- WOOD_SPADE.prices: Lumber Merchant
- WOOD_HOE.prices: Lumber Merchant
- WOOD_SWORD.prices: Lumber Merchant
- WOOD_AXE.prices: Lumber Merchant
- FISHING_ROD.recipe: +/- 3 sticks
- INFERNO_FUEL.prices: this custom price will be automatically updated by the calculator based on grade and distillate
- FLINT_SHOVEL.recipe: +/- 2 sticks
- HUNTER_KNIFE.prices: Rusty
- PET_ITEM_MINING_SKILL_BOOST_COMMON.prices: Zog
- PET_ITEM_FARMING_SKILL_BOOST_COMMON.prices: Zog
- PET_ITEM_FARMING_SKILL_BOOST_RARE.prices: 100 brass at 1250 coins per brass
- PET_ITEM_FARMING_SKILL_BOOST_EPIC.prices: Duncan
- PET_ITEM_FISHING_SKILL_BOOST_COMMON.prices: Zog
- PET_ITEM_COMBAT_SKILL_BOOST_COMMON.prices: Zog
- PET_ITEM_COMBAT_SKILL_BOOST_UNCOMMON.prices: Zog
- PET_ITEM_FORAGING_SKILL_BOOST_COMMON.prices: Zog
- PET_ITEM_ALL_SKILLS_BOOST_COMMON.prices: Zog
- SUPER_SCRUBBER.prices: Plumber Joe

### Compacting Recipes
- GLOWSTONE.compacting.compact: correct
- SNOW_BALL.compacting.compact: check per and amount (TODO)
- SNOW_BLOCK.compacting.compact: check per and amount (TODO)
- ENCHANTED_RED_MUSHROOM.compacting.compact: correct (2025-12-22)
- ENCHANTED_BROWN_MUSHROOM.compacting.compact: correct (2025-12-22)
- CACTUS.compacting.compact: correct (2025-12-17)
- ENCHANTED_COCOA.compacting.compact: correct (2025-12-19)
- CRUDE_GABAGOOL.compacting.compact: correct
- SUPER_EGG.compacting.compact: correct
- POISONOUS_POTATO.compacting.compact: correct (2026-7-29)

### Collection:
- IRON_ORE.collection: correct (2026-12-7)
- GOLD_ORE.collection: correct (2026-12-7)
- HUGE_MUSHROOM_1.collection_amount: correct inaccuracy (2026-12-7)
- HUGE_MUSHROOM_2.collection_amount: correct inaccuracy (2026-12-7)
- FLINT.collection: correct (2026-12-7)
- ENCHANTED_FLINT.collection: correct (2026-12-7)

### Stack Sizes:
The following items are normally only stackable to 16, while in the minions they can stack up to 64, even when it visually does not look like it:
- EGG
- ENCHANTED_EGG
- ENDER_PEARL
- ENCHANTED_ENDER_PEARL

### Miscellaneous
The following items are not in Hypixel's Item API:
- FRENCH_FRIES
- ENCHANTED_SHEARS
- SLEEPY_HOLLOW

## input_options.json
- minion: FISHING_MINION not an option
- levelingpet: PET_GOLEM display name is Iron Golem, so correct alphabetic order
class H_data_M {
    constructor(huim) {
        this.huim = huim;

        this.standard_storage = { 1: 1, 2: 3, 3: 3, 4: 6, 5: 6, 6: 9, 7: 9, 8: 12, 9: 12, 10: 15, 11: 15, 12: 15 };

        this.standard_collection_amounts = {0: 1, 1: 160, 2: 25600};

        this.instance_data = {
            "CUSTOM.prices.npc": 1,
            "CUSTOM.xp.alchemy": 0,
            "CUSTOM.xp.combat": 1,
            "CUSTOM.xp.farming": 0,
            "CUSTOM.xp.fishing": 0,
            "CUSTOM.xp.foraging": 0,
            "CUSTOM.xp.mining": 0,
            "CUSTOM.compacting.block.amount": 2,
            "CUSTOM.compacting.block.per": 8,
            "CUSTOM.compacting.compact.amount": 1,
            "CUSTOM.compacting.compact.per": 160,
            "CUSTOM.max_collection": 10000,
            "CUSTOM.collection_amount": 1,
            "CUSTOM_BLOCK.prices.npc": 4,
            "CUSTOM_BLOCK.xp.alchemy": 0,
            "CUSTOM_BLOCK.xp.combat": 4,
            "CUSTOM_BLOCK.xp.farming": 0,
            "CUSTOM_BLOCK.xp.fishing": 0,
            "CUSTOM_BLOCK.xp.foraging": 0,
            "CUSTOM_BLOCK.xp.mining": 0,
            "CUSTOM_BLOCK.compacting.compact.amount": 4,
            "CUSTOM_BLOCK.compacting.compact.per": 160,
            "CUSTOM_BLOCK.collection_amount": 4,
            "ENCHANTED_CUSTOM.prices.npc": 160,
            "ENCHANTED_CUSTOM.xp.alchemy": 0,
            "ENCHANTED_CUSTOM.xp.combat": 160,
            "ENCHANTED_CUSTOM.xp.farming": 0,
            "ENCHANTED_CUSTOM.xp.fishing": 0,
            "ENCHANTED_CUSTOM.xp.foraging": 0,
            "ENCHANTED_CUSTOM.xp.mining": 0,
            "ENCHANTED_CUSTOM.compacting.compact.amount": 1,
            "ENCHANTED_CUSTOM.compacting.compact.per": 160,
            "ENCHANTED_CUSTOM.collection_amount": 160,
            "ENCHANTED_CUSTOM_BLOCK.prices.npc": 25600,
            "ENCHANTED_CUSTOM_BLOCK.xp.alchemy": 0,
            "ENCHANTED_CUSTOM_BLOCK.xp.combat": 25600,
            "ENCHANTED_CUSTOM_BLOCK.xp.farming": 0,
            "ENCHANTED_CUSTOM_BLOCK.xp.fishing": 0,
            "ENCHANTED_CUSTOM_BLOCK.xp.foraging": 0,
            "ENCHANTED_CUSTOM_BLOCK.xp.mining": 0,
            "ENCHANTED_CUSTOM_BLOCK.collection_amount": 25600,
            "CUSTOM_MINION.drops": { "CUSTOM": 1 },
            "CUSTOM_MINION.speed.1": 1,
            "CUSTOM_MINION.speed.2": 2,
            "CUSTOM_MINION.speed.3": 3,
            "CUSTOM_MINION.speed.4": 4,
            "CUSTOM_MINION.speed.5": 5,
            "CUSTOM_MINION.speed.6": 6,
            "CUSTOM_MINION.speed.7": 7,
            "CUSTOM_MINION.speed.8": 8,
            "CUSTOM_MINION.speed.9": 9,
            "CUSTOM_MINION.speed.10": 10,
            "CUSTOM_MINION.speed.11": 11,
            "CUSTOM_MINION.speed.12": 12,
            "CUSTOM_MINION.storage.1": 15,
            "CUSTOM_MINION.storage.2": 15,
            "CUSTOM_MINION.storage.3": 15,
            "CUSTOM_MINION.storage.4": 15,
            "CUSTOM_MINION.storage.5": 15,
            "CUSTOM_MINION.storage.6": 15,
            "CUSTOM_MINION.storage.7": 15,
            "CUSTOM_MINION.storage.8": 15,
            "CUSTOM_MINION.storage.9": 15,
            "CUSTOM_MINION.storage.10": 15,
            "CUSTOM_MINION.storage.11": 15,
            "CUSTOM_MINION.storage.12": 15,
            "CUSTOM_MINION.afkcorrupt": 2,
            "PET_CUSTOM_PET.pet_type": "farming",
            "CUSTOM_RARITY.max_lvl_pet_xp_amount": 25353230,
            "PET_CUSTOM_PET.pet_prices.CUSTOM_RARITY.min": 0,
            "PET_CUSTOM_PET.pet_prices.CUSTOM_RARITY.max": 20000000,
            // "CUSTOM_UPGRADE.toggle": false,
            "CUSTOM_UPGRADE.speed_boost": 0,
            "CUSTOM_UPGRADE.drop_multiplier": 1,
            "CUSTOM_UPGRADE.xp_multiplier": 1,
            "CUSTOM_UPGRADE.upgrade_effects.spreading": {},
            "CUSTOM_UPGRADE.upgrade_effects.adding": {},
            "CUSTOM_UPGRADE.upgrade_effects.cooldown.items": {},
            "CUSTOM_UPGRADE.upgrade_effects.cooldown.online_cooldown": 60,
            "CUSTOM_UPGRADE.upgrade_effects.cooldown.offline_cooldown": 60,
        };

        this.custom_inputs_edit_tree = {
            "Cancel": "Object to edit",
            "Materials": {
                "Cancel": "Material to edit",
                "Base Custom": {
                    "CUSTOM.prices.npc": {"dtype": "string", "display": "Base Custom NPC price", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.xp.alchemy": {"dtype": "string", "display": "Base Custom Alchemy XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.xp.combat": {"dtype": "string", "display": "Base Custom Combat XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.xp.farming": {"dtype": "string", "display": "Base Custom Farming XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.xp.fishing": {"dtype": "string", "display": "Base Custom Fishing XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.xp.foraging": {"dtype": "string", "display": "Base Custom Foraging XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.xp.mining": {"dtype": "string", "display": "Base Custom Mining XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.compacting.block.per": {"dtype": "string", "display": "Base Custom per Custom Block craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.compacting.block.amount": {"dtype": "string", "display": "Custom Block amount from craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.compacting.compact.per": {"dtype": "string", "display": "Base Custom per Enchanted Custom craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.compacting.compact.amount": {"dtype": "string", "display": "Enchanted Custom amount from craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.collection_amount": {"dtype": "string", "display": "Base Custom Collection Amount", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM.max_collection": {"dtype": "string", "display": "Max Custom Collection", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                },
                "Custom Block": {
                    "CUSTOM_BLOCK.prices.npc": {"dtype": "string", "display": "Custom Block NPC price", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.xp.alchemy": {"dtype": "string", "display": "Custom Block Alchemy XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.xp.combat": {"dtype": "string", "display": "Custom Block Combat XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.xp.farming": {"dtype": "string", "display": "Custom Block Farming XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.xp.fishing": {"dtype": "string", "display": "Custom Block Fishing XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.xp.foraging": {"dtype": "string", "display": "Custom Block Foraging XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.xp.mining": {"dtype": "string", "display": "Custom Block Mining XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.compacting.compact.per": {"dtype": "string", "display": "Custom Block per Enchanted Custom craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.compacting.compact.amount": {"dtype": "string", "display": "Enchanted Custom amount from craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_BLOCK.collection_amount": {"dtype": "string", "display": "Custom Block Collection Amount", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                },
                "Enchanted Custom": {
                    "ENCHANTED_CUSTOM.prices.npc": {"dtype": "string", "display": "Enchanted Custom NPC price", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.xp.alchemy": {"dtype": "string", "display": "Enchanted Custom Alchemy XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.xp.combat": {"dtype": "string", "display": "Enchanted Custom Combat XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.xp.farming": {"dtype": "string", "display": "Enchanted Custom Farming XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.xp.fishing": {"dtype": "string", "display": "Enchanted Custom Fishing XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.xp.foraging": {"dtype": "string", "display": "Enchanted Custom Foraging XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.xp.mining": {"dtype": "string", "display": "Enchanted Custom Mining XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.compacting.compact.per": {"dtype": "string", "display": "Enchanted Custom per Enchanted Custom Block craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.compacting.compact.amount": {"dtype": "string", "display": "Enchanted Custom Block amount from craft", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM.collection_amount": {"dtype": "string", "display": "Enchanted Custom Collection Amount", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                },
                "Enchanted Custom Block": {
                    "ENCHANTED_CUSTOM_BLOCK.prices.npc": {"dtype": "string", "display": "Enchanted Custom Block NPC price", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM_BLOCK.xp.alchemy": {"dtype": "string", "display": "Enchanted Custom Block Alchemy XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM_BLOCK.xp.combat": {"dtype": "string", "display": "Enchanted Custom Block Combat XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM_BLOCK.xp.farming": {"dtype": "string", "display": "Enchanted Custom Block Farming XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM_BLOCK.xp.fishing": {"dtype": "string", "display": "Enchanted Custom Block Fishing XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM_BLOCK.xp.foraging": {"dtype": "string", "display": "Enchanted Custom Block Foraging XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM_BLOCK.xp.mining": {"dtype": "string", "display": "Enchanted Custom Block Mining XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "ENCHANTED_CUSTOM_BLOCK.collection_amount": {"dtype": "string", "display": "Enchanted Custom Block Collection Amount", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                }
            },
            "Custom Minion": {
                "Cancel": "Attribute to edit",
                "Drops": {
                    "CUSTOM_MINION.drops": {"dtype": "object", "display": "Minion drops"}
                },
                "Action Time": {
                    "CUSTOM_MINION.speed.1": {"dtype": "string", "display": "Action time (s) t1", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.2": {"dtype": "string", "display": "Action time (s) t2", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.3": {"dtype": "string", "display": "Action time (s) t3", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.4": {"dtype": "string", "display": "Action time (s) t4", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.5": {"dtype": "string", "display": "Action time (s) t5", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.6": {"dtype": "string", "display": "Action time (s) t6", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.7": {"dtype": "string", "display": "Action time (s) t7", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.8": {"dtype": "string", "display": "Action time (s) t8", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.9": {"dtype": "string", "display": "Action time (s) t9", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.10": {"dtype": "string", "display": "Action time (s) t10", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.11": {"dtype": "string", "display": "Action time (s) t11", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.speed.12": {"dtype": "string", "display": "Action time (s) t12", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                },
                "Storage": {
                    "CUSTOM_MINION.storage.1": {"dtype": "string", "display": "Storage (slots) t1", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.2": {"dtype": "string", "display": "Storage (slots) t2", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.3": {"dtype": "string", "display": "Storage (slots) t3", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.4": {"dtype": "string", "display": "Storage (slots) t4", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.5": {"dtype": "string", "display": "Storage (slots) t5", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.6": {"dtype": "string", "display": "Storage (slots) t6", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.7": {"dtype": "string", "display": "Storage (slots) t7", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.8": {"dtype": "string", "display": "Storage (slots) t8", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.9": {"dtype": "string", "display": "Storage (slots) t9", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.10": {"dtype": "string", "display": "Storage (slots) t10", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.11": {"dtype": "string", "display": "Storage (slots) t11", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_MINION.storage.12": {"dtype": "string", "display": "Storage (slots) t12", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                },
                "AFK corrupt multiplier": {
                    "CUSTOM_MINION.afkcorrupt": {"dtype": "string", "display": "AFK corrupt multiplier", "options": null, "parsing": x => this.huim.format_str_to_number(x)}
                }
            },
            "Custom Upgrade": {
                "Cancel": "Attribute to edit",
                "General": {
                    "CUSTOM_UPGRADE.toggle": {"dtype": "boolean", "display": "Apply Custom Upgrade", "options": null, "parsing": (x) => [this.huim.main.custom_upgrade_toggle.set(x), x][1]},
                    "CUSTOM_UPGRADE.speed_boost": {"dtype": "string", "display": "Custom Upgrade Speed boost", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_UPGRADE.drop_multiplier": {"dtype": "string", "display": "Custom Upgrade Drop multiplier", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_UPGRADE.xp_multiplier": {"dtype": "string", "display": "Custom Upgrade XP multiplier", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_UPGRADE.upgrade_effects.cooldown.online_cooldown": {"dtype": "string", "display": "Custom Upgrade Online Cooldown", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                    "CUSTOM_UPGRADE.upgrade_effects.cooldown.offline_cooldown": {"dtype": "string", "display": "Custom Upgrade Offline Cooldown", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                },
                "Spreading effect": {
                    "CUSTOM_UPGRADE.upgrade_effects.spreading": {"dtype": "object", "display": "Spreading drops"}
                },
                "Adding effect": {
                    "CUSTOM_UPGRADE.upgrade_effects.adding": {"dtype": "object", "display": "Adding drops"}
                },
                "Cooldown effect": {
                    "CUSTOM_UPGRADE.upgrade_effects.cooldown.items": {"dtype": "object", "display": "Cooldown drops"}
                }
            },
            "Custom Pet": {
                "PET_CUSTOM_PET.pet_type": {"dtype": "string", "display": "Pet Type", "options": ["all", "alchemy", "combat", "enchanting", "farming", "fishing", "foraging", "mining"]},
                "CUSTOM_RARITY.max_lvl_pet_xp_amount": {"dtype": "string", "display": "Custom Rarity max Pet XP", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                "PET_CUSTOM_PET.pet_prices.CUSTOM_RARITY.min": {"dtype": "string", "display": "Custom Pet lvl 1 cost", "options": null, "parsing": x => this.huim.format_str_to_number(x)},
                "PET_CUSTOM_PET.pet_prices.CUSTOM_RARITY.max": {"dtype": "string", "display": "Custom Pet max lvl cost", "options": null, "parsing": x => this.huim.format_str_to_number(x)}
            }
        };
    };
    
    async init(calculator_version, initial_data_version) {
        // self.huim.check_json(self.instance_data_file, self.instance_data)
        // self.instance_data.update(self.huim.read_json(self.instance_data_file))
        this.versions_data = await this.huim.call_API("./versions_api/ranges.json", "Herodirk Github Data Version Ranges");
        this.data_versions_range = this.versions_data[calculator_version];
        this.active_data_version = 0;
        if (!([-1, 0].includes(initial_data_version)) && (initial_data_version < this.data_versions_range["min"] || initial_data_version > this.data_versions_range["max"])) {
            console.log("WARNING: Initial data version not compatible with Calculator version. Defaulting to max data version");
            initial_data_version = this.data_versions_range["max"];
        };
        if (this.versions_data["latest"] > this.data_versions_range["max"]) {
            console.log("WARNING: Hard refresh page for new Calculator version to be able to use the latest data version");
        };
        await this.set_data_version(initial_data_version);
        console.debug("Calculator Data loaded")

        this.reverse_affected_minions = {
            "afkpet": {},
            "crystal": {}
        };
        for (let modifier_key of Object.keys(this.reverse_affected_minions)) {
            for (let modifier_id of this.input_options[modifier_key]) {
                if (modifier_id === "NONE") {
                    continue;
                };
                for (let affected_minion of this.calculator_data[modifier_id]["affected_minions"]) {
                    if (affected_minion in this.calculator_data) {
                        this.reverse_affected_minions[modifier_key][affected_minion] = modifier_id;
                        continue;
                    };
                    for (let minion_id of this.input_options["minion"]) {
                        if (this.has_data_tag(minion_id, affected_minion)) {
                            this.reverse_affected_minions[modifier_key][minion_id] = modifier_id;
                        };
                    };
                };
            };
        };

        this.mayor_perks = {};
        for (let [data_id, data] of Object.entries(this.calculator_data)) {
            if ("mayor" in data) {
                this.mayor_perks[data_id] = this.get_display(data_id);
            };
        };
    };
    
    async set_data_version(version) {
        if (version === 0) {
            version = this.data_versions_range["max"];
        };
        if (version === -1) {
            await this.dev_data_version()
            return
        }
        if (version < this.data_versions_range["min"] || version > this.data_versions_range["max"]) {
            return;
        };
        const input_options_promise = this.huim.call_API(`./versions_api/${version}/input_options.json`, "Herodirk Github Input Options");
        const id_order_promise = this.huim.call_API(`./versions_api/${version}/id_order.json`, "Herodirk Github ID Order");
        const calculator_data_promise = this.huim.call_API(`./versions_api/${version}/calculator_data.json`, "Herodirk Github Calculator Data");
        const templates_promise = this.huim.call_API(`./versions_api/${version}/templates.json`, "Herodirk Github Templates");
        await Promise.all([input_options_promise, id_order_promise, calculator_data_promise, templates_promise]).then((resolves) => {
            this.input_options = resolves[0];
            this.id_order = resolves[1];
            this.calculator_data = resolves[2];
            this.templates = resolves[3];
        });
        await this.init_calculator_data();
        this.active_data_version = version
    };
    
    async init_calculator_data() {
        // calls to Hypixel's Item API,
        // uses that data to get NPC prices and XP amounts
        
        const item_api_promise = this.huim.call_API("https://api.hypixel.net/resources/skyblock/items", "Hypixel Item API");
        const collection_api_promise = this.huim.call_API("https://api.hypixel.net/resources/skyblock/collections", "Hypixel Collection API");
        let raw_item_data, raw_collection_data; 
        await Promise.all([item_api_promise, collection_api_promise]).then((resolves) => {
            raw_item_data = resolves[0];
            raw_collection_data = resolves[1];
        });
        if (!("success" in raw_item_data) || raw_item_data["success"] === false) {
            console.log("ERROR - init_calculator_data - Hypixel Item API call was unsuccessful");
            return;
        };
        if (!("success" in raw_collection_data) || raw_collection_data["success"] === false) {
            console.log("ERROR - init_calculator_data - Hypixel Collection API call was unsuccessful");
            return;
        };
        let dict_item_data = {};
        for (let item_data of raw_item_data["items"]) {
            dict_item_data[item_data["id"]] = item_data;
        };
        let dict_collection_data = {};
        for (let section_data of Object.values(raw_collection_data["collections"])) {
            for (let [collection_key, collection_data] of Object.entries(section_data["items"])) {
                dict_collection_data[collection_key] = collection_data;
            };
        };
        for (let item_id of Object.keys(this.calculator_data)) {
            if (item_id in dict_collection_data) {
                this.set_data(item_id + ".max_collection", dict_collection_data[item_id]["tiers"][dict_collection_data[item_id]["maxTiers"] - 1]["amountRequired"]);
            };
            if (!(item_id in dict_item_data)) {
                continue;
            };
            if ("npc_sell_price" in dict_item_data[item_id]) {
                this.set_data(item_id + ".prices.npc", dict_item_data[item_id]["npc_sell_price"]);
            } else {
                this.set_data(item_id + ".prices.npc", 0);
            };
            if (!(this.check_data(item_id + ".display")) && "name" in dict_item_data[item_id]) {
                this.set_data(item_id + ".display", dict_item_data[item_id]["name"]);
            };
            if (!("experience" in dict_item_data[item_id])) {
                continue;
            };
            for (let [skill, xp_data] of Object.entries(dict_item_data[item_id]["experience"])) {
                if ("MINION_STORAGE" in xp_data) {
                    this.set_data(item_id + ".xp." + skill, xp_data["MINION_STORAGE"]);
                };
            };
        };
        for (let [data_loc, data_val] of Object.entries(this.instance_data)) {
            this.set_data(data_loc, data_val); 
        };
    };

    get_display_options(input_options) {
        let options = {};
        for (let option_id of input_options) {
            options[this.get_display(option_id)] = option_id;
        };
        return options;
    };

    async dev_data_version() {
        const input_options_promise = this.huim.call_API(`./versions_api/dev_data_version/input_options.json`, "Herodirk Github Input Options");
        const id_order_promise = this.huim.call_API(`./versions_api/dev_data_version/id_order.json`, "Herodirk Github ID Order");
        const calculator_data_promise = this.huim.call_API(`./versions_api/dev_data_version/calculator_data.json`, "Herodirk Github Calculator Data");
        const templates_promise = this.huim.call_API(`./versions_api/dev_data_version/templates.json`, "Herodirk Github Templates");
        await Promise.all([input_options_promise, id_order_promise, calculator_data_promise, templates_promise]).then((resolves) => {
            this.input_options = resolves[0];
            this.id_order = resolves[1];
            this.calculator_data = resolves[2];
            this.templates = resolves[3];
        });
        await this.init_calculator_data();
        this.active_data_version = -1
        return;
    };

    has_data_tag(data_ID, tag) {
        if (!(data_ID in this.calculator_data)) {
            console.log(`ERROR - has_data_tag - data ID ${data_ID} not in calculator data`);
            return false;
        };
        if (tag === null) {
            return false
        }
        if (tag.length === 0) {
            return true
        }
        if (data_ID === tag || tag.includes(data_ID)) {
            return true;
        };
        if (!("tags" in this.calculator_data[data_ID])) {
            return false;
        };
        if (typeof tag === "string" && this.calculator_data[data_ID]["tags"].includes(tag)) {
            return true;
        };
        if (!(tag instanceof Array)) {
            return false;
        };
        for (const search_tag of tag) {
            if (this.calculator_data[data_ID]["tags"].includes(search_tag)) {
                return true;
            };
        };
        return false;
    };

    minion_cost_sum(minion_type, final_tier) {
        let final_cost = {};
        for (let tier = 1; tier <= final_tier; tier++) {
            for (let [item, amount] of Object.entries(this.calculator_data[minion_type]["minion_costs"][String(tier)])) {
                if (!(item in final_cost)) {
                    final_cost[item] = 0;
                }
                final_cost[item] += amount;
            };
        };
        return JSON.parse(JSON.stringify(final_cost));
    };

    get_data(data_location, fallback=null) {
        let data_pointer = this.calculator_data;
        let data_location_keys = data_location.split(".");
        for (let key of data_location_keys) {
            if (!(key in data_pointer)) {
                console.debug(`get_data - Could not find ${key} in calculator data for ${data_location}, fallback used: ${fallback}`)
                return fallback;
            };
            data_pointer = data_pointer[key];
        };
        return data_pointer;
    };

    get_display(data_ID) {
        return this.get_data(`${data_ID}.display`, this.huim.toTitleCase(data_ID.replace(/_/g, ' ')));
    };

    check_data(data_location) {
        let data_pointer = this.calculator_data;
        let data_location_keys = data_location.split(".");
        for (let key of data_location_keys) {
            if (!(key in data_pointer)) {
                return false;
            };
            data_pointer = data_pointer[key];
        };
        return true;
    };

    set_data(data_location, data_value) {
        let data_pointer = this.calculator_data;
        let data_location_keys = data_location.split(".");
        let set_location = data_location_keys.slice(-1)[0];
        for (let key of data_location_keys) {
            if (key === set_location) {
                data_pointer[key] = data_value;
            } else {
                if (!(key in data_pointer)) {
                    data_pointer[key] = {};
                };
                data_pointer = data_pointer[key];
            };
        };
        return;
    };

    save_instance_data() {
        return;
    };

    create_custom_inputs_edit_vars(option_tree, choice_layer) {
        if ("Cancel" in option_tree) {
            this.huim.new_edit_vars("custom_input_" + choice_layer, {"custom_input_edit_choice": {"dtype": "string", "display": option_tree["Cancel"], "initial": "Cancel", "options": Object.keys(option_tree)}}, (results) => this.huim.edit_vars.bind(this.huim)("custom_input_" + results["custom_input_edit_choice"]));
            for (let next_layer of Object.keys(option_tree)) {
                if (next_layer === "Cancel") {
                    continue;
                };
                this.create_custom_inputs_edit_vars.bind(this)(option_tree[next_layer], next_layer);
            };
            return;
        };
        let input_variables = {};
        for (let [data_loc, custom_input_options] of Object.entries(option_tree)) {
            input_variables[data_loc] = custom_input_options;
            if (custom_input_options === null) {
                continue;
            };
            input_variables[data_loc]["initial"] = this.get_data(data_loc);
        };
        this.huim.new_edit_vars("custom_input_" + choice_layer, input_variables, (results) => this.set_custom_inputs.bind(this)(results));
        return;
    };

    set_custom_inputs(edited_data_locs) {
        for (let [data_loc, data_value] of Object.entries(edited_data_locs)) {
            if (data_value instanceof Object) {
                for (let [item_id, value] of Object.entries(data_value)) {
                    if (!(typeof value === "number") || !(item_id in this.calculator_data)) {
                        delete data_value[item_id];
                        this.huim.fill_list_box(data_loc + "_listbox", Array.from(Object.entries(data_value), (entry) => `${entry[0]}: ${entry[1]}`));
                    };
                };
            };
            this.set_data(data_loc, data_value);
        };
        return;
    };

    crystal_and_pet(minion_id) {
        let outputs = {};
        for (let modifier_key of Object.keys(this.reverse_affected_minions)) {
            let result = "NONE";
            if (minion_id in this.reverse_affected_minions[modifier_key]) {
                result = this.reverse_affected_minions[modifier_key][minion_id];
            };
            if (modifier_key === "afkpet") {
                let afkpet_level = 100;
                if (result === "NONE") {
                    afkpet_level = 0;
                };
                outputs["afkpet_lvl"] = afkpet_level;
            };
            outputs[modifier_key] = result;
        };
        return outputs;
    };

    max_tier_minion(minion_id) {
        return Number(Object.keys(this.calculator_data[minion_id]["speed"]).slice(-1)[0]);
    };
};

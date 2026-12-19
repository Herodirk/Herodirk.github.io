class Calculator {
    constructor() {
        this.version = "1.3";
        this.external_add_on_classes = {"official": Calc_add_ons};
        this.external_templates = {};
    };

    async init() {
        this.var_dict = {}
        this.huim = new GUI_creator(this);
        console.debug("H_UI_M defined");
        this.md = new H_data_M(this.huim);
        console.debug("H_data_M defined");
        await this.md.init(this.version, 0);
        console.debug("H_data_M init done");
        this.frames = {
            "inputs_minion_grid": document.getElementById("inputs_minion_grid"),
            "inputs_player_grid": document.getElementById("inputs_player_grid"),
            "outputs_setup_grid": document.getElementById("outputs_setup_grid"),
            "outputs_profit_grid": document.getElementById("outputs_profit_grid"),
            "controls": document.getElementById("controls"),
            "add_ons_buttons_grid": document.getElementById("add_ons_buttons_grid"),
            "add_ons_output_grid": document.getElementById("add_ons_output_grid"),
        };

        Object.assign(this.md.templates, this.external_templates);

        this.data_version = new Hvar({"huim": this.huim, "key": "data_version", "vtype": "storage", "dtype": "number", "display": "Data Version", "initial": 0});
        this.number_shorthand = new Hvar({"huim": this.huim, "key": "number_shorthand", "vtype": "setting", "dtype": "boolean", "display": "Number Shorthand", "initial": true});
        this.API_auto_update = new Hvar({"huim": this.huim, "key": "API_auto_update", "vtype": "setting", "dtype": "boolean", "display": "API Auto Update", "initial": true});
        this.API_cooldown = new Hvar({"huim": this.huim, "key": "API_cooldown", "vtype": "setting", "dtype": "number", "display": "API Cooldown (s)", "initial": 120});
        this.pet_API_cooldown = new Hvar({"huim": this.huim, "key": "pet_API_cooldown", "vtype": "setting", "dtype": "number", "display": "Pet API Cooldown (s)", "initial": 1800});
        this.compact_tolerance = new Hvar({"huim": this.huim, "key": "compact_tolerance", "vtype": "setting", "dtype": "number", "display": "Over-compacting (coin)", "initial": 10000});
        this.output_to_clipboard = new Hvar({"huim": this.huim, "key": "output_to_clipboard", "vtype": "setting", "dtype": "boolean", "display": "Output to Clipboard", "initial": true});
        this.color_palette = new Hvar({"huim": this.huim, "key": "color_palette", "vtype": "setting", "dtype": "string", "display": "Color Palette", "initial": "Dark Red", "options": Object.keys(this.huim.color_palettes_names)});
        this.template = new Hvar({"huim": this.huim, "key": "template", "vtype": "input", "display": "Templates", "initial": "Choose Template", "dtype": "string", "frame": "inputs_minion_grid", "options": Object.keys(this.md.templates), "command": this.load_template.bind(this)});
        this.load_ID = new Hvar({"huim": this.huim, "key": "load_id", "vtype": "input", "dtype": "string", "frame": "inputs_minion_grid", "display": "Load ID", "initial": ""});
        this.minion = new Hvar({"huim": this.huim, "key": "minion", "vtype": "input", "dtype": "string", "display": "Minion", "frame": "inputs_minion_grid", "initial": "CUSTOM_MINION", "options": this.md.get_display_options(this.md.input_options["minion"]), "command": () => this.multiswitch('minion')});
        this.miniontier = new Hvar({"huim": this.huim, "key": "miniontier", "vtype": "input", "dtype": "number", "display": "Tier", "frame": "inputs_minion_grid", "initial": 12, "options": this.md.input_options["miniontier"], "command": () => this.multiswitch('tier')});
        this.amount = new Hvar({"huim": this.huim, "key": "amount", "vtype": "input", "dtype": "string", "display": "Amount", "frame": "inputs_minion_grid", "initial": 1, "options": null, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.fuel = new Hvar({"huim": this.huim, "key": "fuel", "vtype": "input", "dtype": "string", "display": "Fuel", "frame": "inputs_minion_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["fuel"]), "command": () => this.multiswitch('fuel')});
        this.inferno_grade = new Hvar({"huim": this.huim, "key": "inferno_grade", "vtype": "input", "dtype": "string", "display": "Grade", "frame": "inputs_minion_grid", "initial": "HYPERGOLIC_GABAGOOL", "options": this.md.get_display_options(this.md.input_options["inferno_grade"])});
        this.inferno_distillate = new Hvar({"huim": this.huim, "key": "inferno_distillate", "vtype": "input", "dtype": "string", "display": "Distillate", "frame": "inputs_minion_grid", "initial": "CRUDE_GABAGOOL_DISTILLATE", "options": this.md.get_display_options(this.md.input_options["inferno_distillate"])});
        this.inferno_eyedrops = new Hvar({"huim": this.huim, "key": "inferno_eyedrops", "vtype": "input", "dtype": "boolean", "display": "Eyedrops", "frame": "inputs_minion_grid", "initial": false});
        this.hopper = new Hvar({"huim": this.huim, "key": "hopper", "vtype": "input", "dtype": "string", "display": "Hopper", "frame": "inputs_minion_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["hopper"])});
        this.upgrade1 = new Hvar({"huim": this.huim, "key": "upgrade1", "vtype": "input", "dtype": "string", "display": "Upgrade 1", "frame": "inputs_minion_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["upgrade"])});
        this.upgrade2 = new Hvar({"huim": this.huim, "key": "upgrade2", "vtype": "input", "dtype": "string", "display": "Upgrade 2", "frame": "inputs_minion_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["upgrade"])});
        this.chest = new Hvar({"huim": this.huim, "key": "chest", "vtype": "input", "dtype": "string", "display": "Chest", "frame": "inputs_minion_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["chest"])});
        this.beacon = new Hvar({"huim": this.huim, "key": "beacon", "vtype": "input", "dtype": "string", "display": "Beacon", "frame": "inputs_minion_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["beacon"]), "command": this.huim.create_switch_call("beacon", "beacon")});
        this.beacon_fuel = new Hvar({"huim": this.huim, "key": "beacon_fuel", "vtype": "input", "dtype": "string", "display": "Beacon Fuel", "frame": "inputs_minion_grid", "initial": "POWER_CRYSTAL", "options": this.md.get_display_options(this.md.input_options["beacon_fuel"])});
        this.free_fuel_beacon = new Hvar({"huim": this.huim, "key": "free_fuel_beacon", "vtype": "input", "dtype": "boolean", "display": "Free Fuel Beacon", "frame": "inputs_minion_grid", "initial": false});
        this.infusion = new Hvar({"huim": this.huim, "key": "infusion", "vtype": "input", "dtype": "boolean", "display": "Infusion", "frame": "inputs_minion_grid", "initial": false, "tags": ["key_replace_bool"]});
        this.crystal = new Hvar({"huim": this.huim, "key": "crystal", "vtype": "input", "dtype": "string", "display": "Crystal", "frame": "inputs_minion_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["crystal"]), "command": this.huim.create_switch_call("cornucopia_bonus", "crystal")});
        this.unique_farming_minions = new Hvar({"huim": this.huim, "key": "unique_farming_minions", "vtype": "input", "dtype": "string", "display": "Uniques", "fancy_display": "Unique Farming Minions", "frame": "inputs_minion_grid", "initial": 1, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.free_will = new Hvar({"huim": this.huim, "key": "free_will", "vtype": "input", "dtype": "boolean", "display": "Free Will", "frame": "inputs_minion_grid", "initial": false, "command": this.huim.create_switch_call("optimal_free_will", "free_will"), "tags": ["key_replace_bool"]});
        this.postcard = new Hvar({"huim": this.huim, "key": "postcard", "vtype": "input", "dtype": "boolean", "display": "Postcard", "frame": "inputs_minion_grid", "initial": false, "tags": ["key_replace_bool"]});
        this.afk = new Hvar({"huim": this.huim, "key": "afk", "vtype": "input", "dtype": "boolean", "display": "AFK", "frame": "inputs_player_grid", "initial": false, "command": () => this.multiswitch("afk")});
        this.afkpet = new Hvar({"huim": this.huim, "key": "afkpet", "vtype": "input", "dtype": "string", "display": "AFK Pet", "frame": "inputs_player_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["afkpet"]), "command": () => this.afkpet_rarity.update_option_list(Object.keys(this.md.calculator_data[this.afkpet.parsing_function(this.afkpet.get_ui(true))]["boosting_pet"]))});
        this.afkpet_rarity = new Hvar({"huim": this.huim, "key": "afkpet_rarity", "vtype": "input", "dtype": "string", "display": "AFK Pet Rarity", "frame": "inputs_player_grid", "initial": "LEGENDARY", "options": this.md.get_display_options(this.md.input_options["pet_rarity"])});
        this.afkpet_lvl = new Hvar({"huim": this.huim, "key": "afkpet_lvl", "vtype": "input", "dtype": "string", "display": "AFK Pet level", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.enchanted_clock = new Hvar({"huim": this.huim, "key": "enchanted_clock", "vtype": "input", "dtype": "boolean", "display": "Enchanted Clock", "frame": "inputs_player_grid", "initial": false});
        this.special_layout = new Hvar({"huim": this.huim, "key": "special_layout", "vtype": "input", "dtype": "boolean", "display": "Special Layout", "frame": "inputs_player_grid", "initial": false});
        this.potato_accessory = new Hvar({"huim": this.huim, "key": "potato_accessory", "vtype": "input", "dtype": "string", "display": "Potato Accessory", "frame": "inputs_player_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["potato_accessory"])});
        this.combat_wisdom = new Hvar({"huim": this.huim, "key": "combat_wisdom", "vtype": "input", "dtype": "string", "display": "Combat wisdom", "fancy_display": "Combat", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.mining_wisdom = new Hvar({"huim": this.huim, "key": "mining_wisdom", "vtype": "input", "dtype": "string", "display": "Mining wisdom", "fancy_display": "Mining", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.farming_wisdom = new Hvar({"huim": this.huim, "key": "farming_wisdom", "vtype": "input", "dtype": "string", "display": "Farming wisdom", "fancy_display": "Farming", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.fishing_wisdom = new Hvar({"huim": this.huim, "key": "fishing_wisdom", "vtype": "input", "dtype": "string", "display": "Fishing wisdom", "fancy_display": "Fishing", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.foraging_wisdom = new Hvar({"huim": this.huim, "key": "foraging_wisdom", "vtype": "input", "dtype": "string", "display": "Foraging wisdom", "fancy_display": "Foraging", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.alchemy_wisdom = new Hvar({"huim": this.huim, "key": "alchemy_wisdom", "vtype": "input", "dtype": "string", "display": "Alchemy wisdom", "fancy_display": "Alchemy", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        for (let [perk_key, perk_label] of Object.entries(this.md.mayor_perks)) {
            if (perk_key == "PERK_SHARING_IS_CARING") {
                new Hvar({"huim": this.huim, "key": perk_key, "vtype": "input", "dtype": "boolean", "display": perk_label, "frame": "inputs_player_grid", "initial": false, "tags": ["key_replace_bool"], "command": () => this.multiswitch("PERK_SHARING_IS_CARING", this.var_dict["PERK_SHARING_IS_CARING"].get_ui(true))});
                continue;
            };
            new Hvar({"huim": this.huim, "key": perk_key, "vtype": "input", "dtype": "boolean", "display": perk_label, "frame": "inputs_player_grid", "initial": false, "tags": ["key_replace_bool"]});
        };
        this.levelingpet = new Hvar({"huim": this.huim, "key": "levelingpet", "vtype": "input", "dtype": "string", "display": "Leveling pet", "frame": "inputs_player_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["levelingpet"]), "command": () => this.multiswitch("pet_leveling")});
        this.levelingpet_rarity = new Hvar({"huim": this.huim, "key": "levelingpet_rarity", "vtype": "input", "dtype": "string", "display": "Leveling pet Rarity", "frame": "inputs_player_grid", "initial": "LEGENDARY", "options": this.md.get_display_options(this.md.input_options["pet_rarity"])});
        this.pet_growth = new Hvar({"huim": this.huim, "key": "pet_growth", "vtype": "input", "dtype": "string", "display": "Pet Growth", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.taming = new Hvar({"huim": this.huim, "key": "taming", "vtype": "input", "dtype": "string", "display": "Taming", "frame": "inputs_player_grid", "initial": 0.0, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.falcon_attribute = new Hvar({"huim": this.huim, "key": "falcon_attribute", "vtype": "input", "dtype": "number", "display": "Battle Experience", "frame": "inputs_player_grid", "initial": 0, "options": this.md.input_options["attribute"]});
        this.toucan_attribute = new Hvar({"huim": this.huim, "key": "toucan_attribute", "vtype": "input", "dtype": "number", "display": "Why Not More", "frame": "inputs_player_grid", "initial": 0, "options": this.md.input_options["attribute"]});
        this.pet_exp_boost = new Hvar({"huim": this.huim, "key": "pet_exp_boost", "vtype": "input", "dtype": "string", "display": "Pet XP boost", "frame": "inputs_player_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["pet_exp_boost"])});
        this.expsharepet = new Hvar({"huim": this.huim, "key": "expsharepet", "vtype": "input", "dtype": "string", "display": "Exp Share pet", "frame": "inputs_player_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["levelingpet"]), "command": () => this.expsharepet_rarity.update_option_list(this.md.calculator_data[this.expsharepet.parsing_function(this.expsharepet.get_ui(true))]["pet_rarities"])});
        this.expsharepet_rarity = new Hvar({"huim": this.huim, "key": "expsharepet_rarity", "vtype": "input", "dtype": "string", "display": "Exp Share pet Rarity", "frame": "inputs_player_grid", "initial": "LEGENDARY", "options": this.md.get_display_options(this.md.input_options["pet_rarity"])});
        this.expsharepetslot2 = new Hvar({"huim": this.huim, "key": "expsharepetslot2", "vtype": "input", "dtype": "string", "display": "Exp Share pet 2", "frame": "inputs_player_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["levelingpet"]), "command": () => this.expsharepetslot2_rarity.update_option_list(this.md.calculator_data[this.expsharepetslot2.parsing_function(this.expsharepetslot2.get_ui(true))]["pet_rarities"])});
        this.expsharepetslot2_rarity = new Hvar({"huim": this.huim, "key": "expsharepetslot2_rarity", "vtype": "input", "dtype": "string", "display": "Exp Share pet Rarity", "frame": "inputs_player_grid", "initial": "LEGENDARY", "options": this.md.get_display_options(this.md.input_options["pet_rarity"])});
        this.expsharepetslot3 = new Hvar({"huim": this.huim, "key": "expsharepetslot3", "vtype": "input", "dtype": "string", "display": "Exp Share pet 3", "frame": "inputs_player_grid", "initial": "NONE", "options": this.md.get_display_options(this.md.input_options["levelingpet"]), "command": () => this.expsharepetslot3_rarity.update_option_list(this.md.calculator_data[this.expsharepetslot3.parsing_function(this.expsharepetslot3.get_ui(true))]["pet_rarities"])});
        this.expsharepetslot3_rarity = new Hvar({"huim": this.huim, "key": "expsharepetslot3_rarity", "vtype": "input", "dtype": "string", "display": "Exp Share pet Rarity", "frame": "inputs_player_grid", "initial": "LEGENDARY", "options": this.md.get_display_options(this.md.input_options["pet_rarity"])});
        this.expshareitem = new Hvar({"huim": this.huim, "key": "expshareitem", "vtype": "input", "dtype": "boolean", "display": "Exp Share pet item", "frame": "inputs_player_grid", "initial": false});
        this.scale_time = new Hvar({"huim": this.huim, "key": "scale_time", "vtype": "input", "dtype": "boolean", "display": "Scale Time", "frame": "inputs_player_grid", "initial": false, "command": this.huim.create_switch_call("scaled_time_switch", "scale_time")});
        this.sell_loc = new Hvar({"huim": this.huim, "key": "sell_loc", "vtype": "input", "dtype": "string", "display": "Sell Location", "frame": "inputs_player_grid", "initial": "Best (NPC/Bazaar)", "options": this.md.input_options["sell_loc"], "command": this.huim.create_switch_call("NPC_Bazaar", "sell_loc")});
        this.bazaar_sell_type = new Hvar({"huim": this.huim, "key": "bazaar_sell_type", "vtype": "input", "dtype": "string", "display": "Bazaar sell type", "frame": "inputs_player_grid", "initial": "buyPrice", "options": this.md.input_options["bazaar_sell_type"]});
        this.bazaar_buy_type = new Hvar({"huim": this.huim, "key": "bazaar_buy_type", "vtype": "input", "dtype": "string", "display": "Bazaar buy type", "frame": "inputs_player_grid", "initial": "sellPrice", "options": this.md.input_options["bazaar_buy_type"]});
        this.bazaar_taxes = new Hvar({"huim": this.huim, "key": "bazaar_taxes", "vtype": "input", "dtype": "boolean", "display": "Taxes", "frame": "inputs_player_grid", "initial": true, "command": this.huim.create_switch_call("bazaar_tax", "bazaar_taxes")});
        this.bazaar_flipper = new Hvar({"huim": this.huim, "key": "bazaar_flipper", "vtype": "input", "dtype": "number", "display": "Bazaar Flipper", "frame": "inputs_player_grid", "initial": 1, "options": this.md.input_options["bazaar_flipper"]});
        this.sell_form = new Hvar({"huim": this.huim, "key": "sell_form", "vtype": "input", "dtype": "string", "display": "Sell Form", "frame": "inputs_player_grid", "initial": 1, "options": this.md.input_options["sell_form"]})
        this.calculated_ID = new Hvar({"huim": this.huim, "key": "calculated_ID", "vtype": "output", "dtype": "string", "display": "Setup ID", "frame": "outputs_setup_grid", "initial": "", "switch_initial": true});
        this.ID_container = new Hvar({"huim": this.huim, "key": "ID_container", "vtype": "output", "dtype": "object", "display": "ID", "frame": "outputs_setup_grid", "widget_width": 35, "widget_height": 1, "initial": [], "switch_initial": null});
        this.scaled_time = new Hvar({"huim": this.huim, "key": "scaled_time", "vtype": "output", "dtype": "string", "display": "Scaled Time", "frame": "outputs_setup_grid", "initial": [1, "Days"], "switch_initial": true, "formatting_function": (L) => `${this.huim.format_number_to_string(L[0])} ${L[1]}`});
        this.time_seconds = new Hvar({"huim": this.huim, "key": "time_seconds", "vtype": "storage", "dtype": "number", "display": "Time (s)", "initial": 86400.0});
        this.empty_time = new Hvar({"huim": this.huim, "key": "empty_time", "vtype": "output", "dtype": "string", "display": "Empty Time", "fancy_display": "Empty every", "frame": "outputs_setup_grid", "initial": [1, "Days"], "switch_initial": true, "formatting_function": (L) => `${this.huim.format_number_to_string(L[0])} ${L[1]}`});
        this.actiontime = new Hvar({"huim": this.huim, "key": "actiontime", "vtype": "output", "dtype": "number", "display": "Action time (s)", "frame": "outputs_setup_grid", "initial": 0.0, "switch_initial": false});
        this.harvests = new Hvar({"huim": this.huim, "key": "harvests", "vtype": "output", "dtype": "string", "display": "Harvests", "frame": "outputs_setup_grid", "initial": 0.0, "switch_initial": false, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.items = new Hvar({"huim": this.huim, "key": "items", "vtype": "output", "dtype": "object", "display": "Item amounts", "frame": "outputs_setup_grid", "widget_width": 35, "widget_height": 10, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [this.md.get_display(entry[0]) + ":", this.huim.format_number_to_string(entry[1])])});
        this.collections = new Hvar({"huim": this.huim, "key": "collections", "vtype": "output", "dtype": "object", "display": "Collection amounts", "frame": "outputs_setup_grid", "widget_width": 35, "widget_height": 5, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [this.md.get_display(entry[0]) + ":", this.huim.format_number_to_string(entry[1])])});
        this.item_sell_loc = new Hvar({"huim": this.huim, "key": "item_sell_loc", "vtype": "output", "dtype": "object", "display": "Sell locations", "frame": "outputs_profit_grid", "widget_width": 35, "widget_height": 10, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [this.md.get_display(entry[0]) + ":", entry[1]])});
        this.filltime = new Hvar({"huim": this.huim, "key": "filltime", "vtype": "output", "dtype": "number", "display": "Fill time", "frame": "outputs_setup_grid", "initial": 0.0, "switch_initial": null});  // turned off output switch until variable is used
        this.used_storage = new Hvar({"huim": this.huim, "key": "used_storage", "vtype": "output", "dtype": "number", "display": "Used Storage", "frame": "outputs_setup_grid", "initial": 0, "switch_initial": false});
        this.itemtype_profit = new Hvar({"huim": this.huim, "key": "itemtype_profit", "vtype": "output", "dtype": "object", "display": "Itemtype profits", "fancy_display": "Profits per item type", "frame": "outputs_profit_grid", "widget_width": 35, "widget_height": 10, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [this.md.get_display(entry[0]) + ":", this.huim.format_number_to_string(entry[1])])});
        this.item_profit = new Hvar({"huim": this.huim, "key": "item_profit", "vtype": "output", "dtype": "string", "display": "Total item profit", "frame": "outputs_profit_grid", "initial": 0.0, "switch_initial": false, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.xp = new Hvar({"huim": this.huim, "key": "xp", "vtype": "output", "dtype": "object", "display": "XP amounts", "frame": "outputs_setup_grid", "widget_width": 35, "widget_height": 3, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [entry[0] + ":", this.huim.format_number_to_string(entry[1])])});
        this.pets_levelled = new Hvar({"huim": this.huim, "key": "pets_levelled", "vtype": "output", "dtype": "object", "display": "Pets Levelled", "frame": "outputs_setup_grid", "widget_width": 35, "widget_height": 4, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [`${this.var_dict[entry[0] + "_rarity"].get(true)} ${this.var_dict[entry[0]].get(true)}` + ":", this.huim.format_number_to_string(entry[1])])});
        this.pet_profit = new Hvar({"huim": this.huim, "key": "pet_profit", "vtype": "output", "dtype": "string", "display": "Pet profit", "frame": "outputs_profit_grid", "initial": 0.0, "switch_initial": false, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.pet_cost = new Hvar({"huim": this.huim, "key": "pet_cost", "vtype": "output", "dtype": "string", "display": "Pet cost", "frame": "outputs_profit_grid", "initial": 0.0, "switch_initial": false, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.fuelcost = new Hvar({"huim": this.huim, "key": "fuelcost", "vtype": "output", "dtype": "string", "display": "Fuel cost", "frame": "outputs_profit_grid", "initial": 0.0, "switch_initial": false, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.fuelamount = new Hvar({"huim": this.huim, "key": "fuelamount", "vtype": "output", "dtype": "string", "display": "Fuel amount", "frame": "outputs_setup_grid", "initial": 0.0, "switch_initial": false, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.total_profit = new Hvar({"huim": this.huim, "key": "total_profit", "vtype": "output", "dtype": "string", "display": "Total profit", "frame": "outputs_profit_grid", "initial": 0.0, "switch_initial": true, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.notes = new Hvar({"huim": this.huim, "key": "notes", "vtype": "output", "dtype": "object", "display": "Notes", "frame": "outputs_setup_grid", "widget_width": 50, "widget_height": 4, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [entry[0] + ":", entry[1]])});
        this.bazaar_update_txt = new Hvar({"huim": this.huim, "key": "bazaar_update_txt", "vtype": "output", "dtype": "string", "display": "Bazaar data", "frame": "outputs_profit_grid", "initial": "Not Loaded", "switch_initial": true});
        this.setupcost = new Hvar({"huim": this.huim, "key": "setupcost", "vtype": "output", "dtype": "string", "display": "Setup cost", "frame": "outputs_profit_grid", "initial": 0.0, "switch_initial": true, "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.setupcost_breakdown = new Hvar({"huim": this.huim, "key": "setupcost_breakdown", "vtype": "output", "dtype": "object", "display": "Setup part costs", "frame": "outputs_profit_grid", "widget_width": 35, "widget_height": 8, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [this.var_dict[entry[0]].get_display(false) + ":", this.huim.format_number_to_string(entry[1])])});
        this.extracost = new Hvar({"huim": this.huim, "key": "extracost", "vtype": "output", "dtype": "string", "display": "Extra cost", "frame": "outputs_profit_grid", "initial": {}, "switch_initial": true, "formatting_function": (L) => this.huim.get_length(L) === 0 ? "None" : Array.from(Object.entries(L), (entry) => `${this.huim.format_number_to_string(entry[1])} ${this.md.get_display(entry[0])}`).join(", ")});
        this.optimal_tier_free_will = new Hvar({"huim": this.huim, "key": "optimal_tier_free_will", "vtype": "output", "dtype": "number", "display": "Tier Free Will", "fancy_display": "Optimal tier Free Will", "frame": "outputs_profit_grid", "initial": 0, "switch_initial": true});
        this.available_storage = new Hvar({"huim": this.huim, "key": "available_storage", "vtype": "output", "dtype": "number", "display": "Available Storage", "frame": "outputs_setup_grid", "initial": 0, "switch_initial": false});
        this.add_ons_output_container = new Hvar({"huim": this.huim, "key": "add_ons_output_container", "vtype": "output", "dtype": "object", "display": "Add-on Outputs", "frame": "add_ons_output_grid", "widget_width": 65, "widget_height": 20, "initial": {}, "switch_initial": false, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [entry[0] + ":", entry[1]])});
        this.empty_time_amount = new Hvar({"huim": this.huim, "key": "empty_time_amount", "vtype": "input", "dtype": "string", "display": "Empty Time span", "initial": 1.0, "frame": "inputs_player_grid", "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.empty_time_unit = new Hvar({"huim": this.huim, "key": "empty_time_unit", "vtype": "input", "dtype": "string", "display": "Empty Time unit", "initial": "Days", "frame": "inputs_player_grid", "options": this.md.input_options["time_unit"]});
        this.scaled_time_amount = new Hvar({"huim": this.huim, "key": "scaled_time_amount", "vtype": "input", "dtype": "string", "display": "Scaled Time span", "initial": 1.0, "frame": "inputs_player_grid", "formatting_function": x => this.huim.format_number_to_string(x), "parsing_function": x => this.huim.format_str_to_number(x)});
        this.scaled_time_unit = new Hvar({"huim": this.huim, "key": "scaled_time_unit", "vtype": "input", "dtype": "string", "display": "Scaled Time unit", "initial": "Days", "frame": "inputs_player_grid", "options": this.md.input_options["time_unit"]});
        this.rising_celsius_override = new Hvar({"huim": this.huim, "key": "rising_celsius_override", "vtype": "input", "dtype": "boolean", "display": "Force Rising Celsius", "initial": false, "frame": "inputs_minion_grid"});
        this.used_pet_prices = new Hvar({"huim": this.huim, "key": "used_pet_prices", "vtype": "output", "dtype": "object", "display": "Used Pet Prices", "initial": {}, "frame": "outputs_profit_grid", "widget_width": 35, "widget_height": 4, "switch_initial": true, "formatting_function": (L) => Array.from(Object.entries(L), (entry) => [Array.from(entry[0].split("."), x => this.md.get_display(x)).join(" ") + ":", this.huim.get_length(entry[1]) == 0 ? "Price not found" : `${this.huim.format_number_to_string(entry[1][0], 3)} - ${this.huim.format_number_to_string(entry[1][1], 3)} (Taxed: ${this.huim.format_number_to_string(entry[1][2], 3)})`])});
        this.custom_upgrade_toggle = new Hvar({"huim": this.huim, "key": "custom_upgrade_toggle", "vtype": "storage", "dtype": "boolean", "display": "Custom Upgrade", "initial": false});

        console.debug("Variables initialized");
        this.empty_time_amount.widget.push(this.empty_time_unit.widget[this.empty_time_unit.widget.length - 1]);
        this.scaled_time_amount.widget.push(this.scaled_time_unit.widget[this.scaled_time_unit.widget.length - 1]);
        this.afkpet.widget.push(this.afkpet_rarity.widget[this.afkpet_rarity.widget.length - 1])
        this.levelingpet.widget.push(this.levelingpet_rarity.widget[this.levelingpet_rarity.widget.length - 1])
        this.expsharepet.widget.push(this.expsharepet_rarity.widget[this.expsharepet_rarity.widget.length - 1])
        this.expsharepetslot2.widget.push(this.expsharepetslot2_rarity.widget[this.expsharepetslot2_rarity.widget.length - 1])
        this.expsharepetslot3.widget.push(this.expsharepetslot3_rarity.widget[this.expsharepetslot3_rarity.widget.length - 1])

        this.notesAnchor = this.huim.genLabel("notesAnchor", "");
        this.notesAnchor.className = "notes_anchor";

        let settings_dict = {};
        for (let [var_key, var_data] of Object.entries(this.var_dict)) {
            if (var_data.vtype == "setting") {
                settings_dict[var_key] = {
                    "dtype": var_data.dtype,
                    "display": var_data.get_display(),
                    "initial": var_data.get(true),
                    "options": var_data.formatted_options,
                    "parsing": var_data.parsing_function
                };
            };
        };
        this.huim.new_edit_vars("settings", settings_dict, this.edit_settings.bind(this));
        this.md.create_custom_inputs_edit_vars(this.md.custom_inputs_edit_tree, "start");

        let calcB = this.huim.create_button("Calculate", () => this.calculate.bind(this)(true), true);
        this.statusC = document.createElement("div");
        Object.assign(this.statusC, {innerText: "\n", className: "status_div", id: "status_div", style: "background: green;"});
        let text_outputB = this.huim.create_button('Text Output', () => this.text_output.bind(this)(null, null, null, false), true);
        let markdown_outputB = this.huim.create_button('Markdown Output', () => this.text_output.bind(this)(null, null, null, true), true);
        let pricesB = this.huim.create_button("Update Prices", this.update_prices.bind(this), true);
        let settingsB = this.huim.create_button('Edit Settings', () => this.huim.edit_vars.bind(this.huim)("settings"), true);
        let add_onsB = this.huim.create_button("Add-ons Menu", () => document.getElementById("add_ons_menu").scrollIntoView({ behavior: "smooth", block: "start", inline: "center" }), true);
        let custom_inputsB = this.huim.create_button("Custom Inputs", () => this.huim.edit_vars.bind(this.huim)("custom_input_start"), true);
        let emptyspaceLB = this.huim.genLabel("control_frame_filler", "");
        let creditLB = this.huim.genLabel("credit_label", `Minion Calculator v${this.version}\nMade by Herodirk`);
        let API_creditLB = this.huim.genLabel("API_credit_label", `Bazaar data from <a href="https://api.hypixel.net">Hypixel API</a>,<br>AH data from <a href="https://sky.coflnet.com/data">SkyCofl API</a> `, true);
        let manualLB = this.huim.genLabel("manual_label", `Online Manual:<br><a href="https://herodirk.github.io/minion/index.html">Calculator Manual</a>`, true);
        API_creditLB.className = "control_label";
        creditLB.className = "control_label";
        manualLB.className = "control_label";
        
        let controlsGrid = [calcB, this.statusC, text_outputB, markdown_outputB, pricesB, add_onsB, settingsB, custom_inputsB, emptyspaceLB, API_creditLB, manualLB, creditLB];
        this.huim.fill_arr(controlsGrid, this.frames["controls"]);
        
        let miniontitleLB = this.huim.genLabel("miniontitleLB", "\nMinion options");
        let islandtitleLB = this.huim.genLabel("islandtitleLB", "\nIsland options");
        let playertitleLB = this.huim.genLabel("playertitleLB", "Player options");
        let wisdomLB = this.huim.genLabel("wisdomLB", "Wisdoms:");
        let mayorLB = this.huim.genLabel("mayorLB", "Mayor Perks:");
        let timingtitleLB = this.huim.genLabel("timingtitleLB", "\nTime options");
        let markettitleLB = this.huim.genLabel("markettitleLB", "\nMarket options");
        let setupoutputsLB = this.huim.genLabel("setupoutputsLB", "Setup Information");
        let setupprintLB = this.huim.genLabel("setupprintLB", "Share");
        let minionoutputsLB = this.huim.genLabel("minionoutputsLB", "Minion Outputs");
        let minionprintLB = this.huim.genLabel("minionprintLB", "Share");
        let profitoutputsLB = this.huim.genLabel("profitoutputsLB", "Profit Outputs");
        let profitprintLB = this.huim.genLabel("profitprintLB", "Share");
        let add_onsprintLB = this.huim.genLabel("add_onsprintLB", "Share")
        let add_onsoutputsLB = this.huim.genLabel("add_onsoutputsLB", "Add-on Outputs")
        
        let afk_options_button = this.huim.create_show_hide_toggle("afking");
        this.afk.widget.push(afk_options_button);
        let beacon_options_button = this.huim.create_show_hide_toggle("beacon");
        this.beacon.widget.push(beacon_options_button);
        
        this.grids = {
            "inputs_minion_grid": {
                "template": null,
                "load_id": null,
                "minion_label": [null, miniontitleLB],
                "minion": null,
                "miniontier": null,
                "amount": null,
                "fuel": null,
                "inferno_grade": null,
                "inferno_distillate": null,
                "inferno_eyedrops": null,
                "rising_celsius_override": null,
                "hopper": null,
                "upgrade1": null,
                "upgrade2": null,
                "chest": null,
                "infusion": null,
                "free_will": null,
                "island_label": [null, islandtitleLB],
                "beacon": null,
                "beacon_fuel": null,
                "free_fuel_beacon": null,
                "crystal": null,
                "unique_farming_minions": null,
                "postcard": null,
            },
            "inputs_player_grid": {
                "player_label": [null, playertitleLB],
                "afk": null,
                "afkpet": null,
                "afkpet_lvl": null,
                "enchanted_clock": null,
                "special_layout": null,
                "potato_accessory": null,
                "wisdom_label": [wisdomLB, this.huim.create_show_hide_toggle("wisdom_inputs")],
                "combat_wisdom": null,
                "mining_wisdom": null,
                "farming_wisdom": null,
                "fishing_wisdom": null,
                "foraging_wisdom": null,
                "alchemy_wisdom": null,
                "mayor_label": [mayorLB, this.huim.create_show_hide_toggle("mayor_perk_inputs")],
                ...Object.fromEntries(Array.from(Object.keys(this.md.mayor_perks), (perk_key) => [perk_key, null])),
                "levelingpet": null,
                "toggle_levelingpet_options": [null, this.huim.create_show_hide_toggle(() => this.multiswitch("pet_leveling", true))],
                "pet_growth": null,
                "falcon_attribute": null,
                "pet_exp_boost": null,
                "expsharepet": null,
                "expsharepetslot2": null,
                "expsharepetslot3": null,
                "taming": null,
                "toucan_attribute": null,
                "expshareitem": null,
                "timing_label": [null, timingtitleLB],
                "empty_time_amount": null,
                "scale_time": null,
                "scaled_time_amount": null,
                "market_label": [null, markettitleLB],
                "sell_loc": null,
                "bazaar_sell_type": null,
                "bazaar_buy_type": null,
                "bazaar_taxes": null,
                "bazaar_flipper": null,
                "sell_form": null
            },
            "outputs_setup_grid": {
                "labels": [null, setupoutputsLB, setupprintLB],
                "setup_ID": [this.calculated_ID.widget[0], this.ID_container.widget[1], this.calculated_ID.widget[2]],
                "empty_time": null,
                "scaled_time": null,
                "actiontime": null,
                "fuelamount": null,
                "available_storage": null,
                "notes": [this.notes.widget[0], null, this.notes.widget[2]],
                "notes_anchor": [this.notesAnchor],
                "notes_space_1": [null],
                "notes_space_2": [null],
                "notes_space_3": [null],
                "minions_labels": [null, minionoutputsLB, minionprintLB],
                "harvests": null,
                "items": null,
                "used_storage": null,
                "collections": null,
                "xp": null,
                "pets_levelled": null,
            },
            "outputs_profit_grid": {
                "labels": [null, profitoutputsLB, profitprintLB],
                "bazaar_update_txt": null,
                "setupcost": null,
                "setupcost_breakdown_toggle": [null, this.huim.create_show_hide_toggle("setup_cost_breakdown", "Toggle breakdown")],
                "setupcost_breakdown": null,
                "extracost": null,
                "optimal_tier_free_will": null,
                "item_sell_loc": null,
                "itemtype_profit": null,
                "item_profit": null,
                "used_pet_prices": null,
                "pet_profit": null,
                "pet_cost": null,
                "fuelcost": null,
                "total_profit": null
            },
            "add_ons_output_grid": {
                "labels": [add_onsoutputsLB, add_onsprintLB],
                "add_ons_output_container": [this.add_ons_output_container.widget[1], this.add_ons_output_container.widget[2]]
            },
        };
        for (let grid_key of Object.keys(this.grids)) {
            this.huim.fill_grid(this.huim.create_grid(this.grids[grid_key]), this.frames[grid_key]);
        };

        this.notes.widget[1].className = "notes_box";
        this.notesAnchor.appendChild(this.notes.widget[1]);

        // Add-ons buttons
        this.add_ons_list = {};
        this.add_ons_classes = {};
        for (let [add_ons_class_key, add_ons_class] of Object.entries(this.external_add_on_classes)) {
            this.add_ons_classes[add_ons_class_key] = new add_ons_class(this);
            Object.assign(this.add_ons_list, this.add_ons_classes[add_ons_class_key].add_ons_data);
        };
        this.add_ons_widgets = {};
        this.add_ons_auto_run = {
            "pre": [],
            "post": [],
            "replace": []
        };
        for (const [add_on_name, add_on_data] of Object.entries(this.add_ons_list)) {
            this.add_ons_widgets[add_on_name] = [];
            let button_function = () => add_on_data["function"]()
            this.add_ons_auto_run[add_on_data["auto_run"]].push(add_on_name)
            this.add_ons_widgets[add_on_name].push(this.huim.create_button(add_on_name, button_function, false))
            this.add_ons_widgets[add_on_name].push(this.huim.def_input_var(`${add_on_name}_auto_run`, "boolean", null, false))
        };
        this.huim.fill_grid(Object.entries(this.add_ons_widgets), this.frames["add_ons_buttons_grid"]);

        console.debug("Widgets placed");

        this.huim.def_switch("wisdom_inputs", ["combat_wisdom", "mining_wisdom", "farming_wisdom", "fishing_wisdom", "foraging_wisdom", "alchemy_wisdom"], null, false, false)
        this.huim.def_switch("mayor_perk_inputs", Object.keys(this.md.mayor_perks), null, false, false)
        this.huim.def_switch("pet_leveling", ["taming", "pet_exp_boost", "pet_growth", "expsharepet", "expsharepet_rarity", "expshareitem", "pets_levelled", "pet_profit", "pet_cost", "falcon_attribute", "toucan_attribute", "used_pet_prices"], "None", true, false);
        this.huim.def_switch("exp_share_diana", ["expsharepetslot2", "expsharepetslot3", "expsharepetslot2_rarity", "expsharepetslot3_rarity"], true, false, false);
        this.huim.def_switch("NPC_Bazaar", ["item_sell_loc"], "Best (NPC/Bazaar)", false, true);
        this.huim.def_switch("infernofuel", ["inferno_grade", "inferno_distillate", "inferno_eyedrops"], "Inferno Minion Fuel", false, false);
        this.huim.def_switch("rising_celsius", ["rising_celsius_override"], "Inferno", false, false);
        this.huim.def_switch("beacon", ["beacon_fuel", "free_fuel_beacon"], "None", true, false);
        this.huim.def_switch("potato_accessory_switch", ["potato_accessory"], "Potatotrue", false, false);
        this.huim.def_switch("bazaar_tax", ["bazaar_flipper"], true, false, true);
        this.huim.def_switch("afking", ["afkpet", "afkpet_rarity", "afkpet_lvl", "enchanted_clock", "special_layout"], true, false, false);
        this.huim.def_switch("fuel_amount", ["fuelamount"], -1, true, false);
        this.huim.def_switch("scaled_time_switch", ["scaled_time_amount", "scaled_time_unit", "scaled_time"], true, false, false);
        this.huim.def_switch("optimal_free_will", ["optimal_tier_free_will"], true, false, false);
        this.huim.def_switch("setup_cost_breakdown", ["setupcost_breakdown"], null, false, false)
        this.huim.def_switch("cornucopia_bonus", ["unique_farming_minions"], "Cornucopia Crystal", false, false);

        console.debug("Switches activated");

        this.dependent_variables = {
            "afkpet_rarity": "afkpet",
            "afkpet_lvl": "afkpet",
            "empty_time": "scale_time",
            "optimal_tier_free_will": "free_will",
            "expshareitem": "expsharepet",
            "pets_levelled": "levelingpet",
            "used_pet_prices": "levelingpet",
            "pet_profit": "levelingpet",
            "pet_cost": "levelingpet",
            "levelingpet_rarity": "levelingpet",
            "expsharepet_rarity": "expsharepet",
            "expsharepetslot2_rarity": "expsharepetslot2",
            "expsharepetslot3_rarity": "expsharepetslot3",
            "beacon_fuel": "beacon",
            "free_fuel_beacon": "beacon"
        };

        this.standard_output_order = {
            "### ": {"$": ["amount"], "$x ": ["minion"], "$ t": ["miniontier"]},
            "**Minion Upgrades**": {
                "\n> Internal: ": new Set(["fuel", "hopper", "upgrade1", "upgrade2"]),
                "\n> External: ": new Set(["chest", "beacon", "crystal", "postcard"]),
                "\n-# ": ["unique_farming_minions", "custom_upgrade_toggle"],
                "\n> Permanent: ": new Set(["infusion", "free_will"])
            },
            "Beacon Info": { "\n> ": ["beacon_fuel", "free_fuel_beacon"] },
            "Inferno Info": { "\n> ": ["inferno_grade", "inferno_distillate", "inferno_eyedrops", "rising_celsius_override"] },
            "afk": {
                "%\n> ": [["afkpet_rarity", "afkpet"]],
                " lvl ": new Set(["afkpet_lvl"]),
                "\n> ": ["enchanted_clock", "special_layout", "potato_accessory"]
            },
            "Wisdoms": {"\n> ": ["combat_wisdom", "mining_wisdom", "farming_wisdom", "fishing_wisdom", "foraging_wisdom", "alchemy_wisdom"]},
            "Mayor Perks": {"\n> ": Object.keys(this.md.mayor_perks)},
            "Leveling pet: ": {
                "%": [["levelingpet_rarity", "levelingpet"]],
                "\n> ": ["pet_growth", "falcon_attribute", "pet_exp_boost", "taming", "toucan_attribute", "expshareitem"],
                "%\n> Exp Share Pets: ": [["expsharepet_rarity", "expsharepet"], ["expsharepetslot2_rarity", "expsharepetslot2"], ["expsharepetslot3_rarity", "expsharepetslot3"]]
            },
            "used_pet_prices": null,
            "**Setup Information**\n": {
                "> ": ["calculated_ID"],
                "\n> ": ["actiontime", "fuelamount", "available_storage", "optimal_tier_free_will", "setupcost", "extracost"]
            },
            "setupcost_breakdown": null,
            "Market Info": { "\n> ": ["sell_loc", "bazaar_update_txt", "bazaar_sell_type", "bazaar_buy_type", "bazaar_taxes", "bazaar_flipper", "sell_form"] },
            "notes": null,
            "empty_time": null,
            "**Outputs** for ": { "": new Set(["scaled_time"]) },
            "harvests": null,
            "used_storage": null,
            "items": null,
            "collections": null,
            "item_sell_loc": null,
            "item_profit": null,
            "itemtype_profit": null,
            "xp": null,
            "pet_profit": null,
            "pet_cost": null,
            "pets_levelled": null,
            "fuelcost": null,
            "total_profit": null,
            "add_ons_output_container": null
        };

        console.debug("Output orders defined");

        this.API_timer = 0;
        this.bazaar_items = [];
        this.AH_items = [];
        this.recipe_items = [];
        await this.init_prices();
        console.debug("Sorted prices");
        await this.update_prices(false, true);
        console.debug("Ready");
    };

    multiswitch(multi_ID, force=false) {
        if (multi_ID === "minion") {
            let minion = this.minion.get_ui(true);
            this.miniontier.set_ui(this.md.max_tier_minion(this.minion.parsing_function(minion)))
            this.huim.toggle_switch("potato_accessory_switch", minion + String(this.afk.get_ui(true)));
            this.huim.toggle_switch("rising_celsius", minion);
        } else if (multi_ID === "tier") {
            let minion = this.minion.parsing_function(this.minion.get_ui(true));
            if (!(this.md.check_data(`${minion}.speed.${this.miniontier.get_ui(true)}`))) {
                this.miniontier.set_ui(this.md.max_tier_minion(minion))
            };
        } else if (multi_ID === "fuel") {
            let control = this.fuel.get_ui(true);
            this.huim.toggle_switch("infernofuel", control);
            this.huim.toggle_switch("fuel_amount", this.md.calculator_data[this.fuel.parsing_function(control)]["fuel_duration"]);
        } else if (multi_ID === "afk") {
            let afk_state = this.afk.get_ui(true);
            let minion = this.minion.get_ui(true);
            this.huim.toggle_switch("afking", afk_state);
            this.huim.toggle_switch("potato_accessory_switch", minion + String(afk_state));
        } else if (multi_ID === "pet_leveling") {
            let control;
            if (force) {
                control = null;
            } else {
                control = this.levelingpet.get_ui(true);
            };
            this.huim.toggle_switch("pet_leveling", control);
            let mayor = this.var_dict["PERK_SHARING_IS_CARING"].get_ui(true);
            let pet_leveling_state = this.huim.switches["pet_leveling"]["state"];
            this.huim.toggle_switch("exp_share_diana", mayor && pet_leveling_state);
            if (control !== null) {
                this.levelingpet_rarity.update_option_list(this.md.calculator_data[this.levelingpet.parsing_function(control)]["pet_rarities"]);
            };
        } else if (multi_ID === "PERK_SHARING_IS_CARING") {
            let mayor = this.var_dict["PERK_SHARING_IS_CARING"].get_ui(true);
            let pet_leveling_state = this.huim.switches["pet_leveling"]["state"];
            this.huim.toggle_switch("exp_share_diana", mayor && pet_leveling_state);
        };
        return;
    };

    load_template() {
        let template_name = this.template.get_ui(true);
        if (template_name === "Choose Template") {
            return;
        };
        this.template.set_ui("Choose Template")
        let template;
        if (template_name === "Load ID") {
            template = this.decode_id(this.load_ID.get_ui(true));
        } else if (template_name === "Clean") {
            template = {};
            for (let var_key of this.md.id_order) {
                if (!(["minion", "miniontier", "amount"].includes(var_key))) {
                    template[var_key] = this.var_dict[var_key].initial;
                };
            };
        } else if (template_name == "Crystal and Pet") {
            template = this.md.crystal_and_pet(this.minion.parsing_function(this.minion.get_ui(true)));
        } else {
            template = this.md.templates[template_name];
        };
        this.huim.shorthand_number_outputs = false;
        for (let [var_key, val] of Object.entries(template)) {
            if (var_key == "force_switch_on") {
                if (typeof val === "string") {
                    this.huim.force_switch(val, true);
                } else {
                    for (let switch_name of val) {
                        this.huim.force_switch(switch_name, true);
                    };
                };
                continue;
            };
            if (this.var_dict[var_key].formatting_function !== null) {
                val = this.var_dict[var_key].formatting_function(val);
            };
            this.var_dict[var_key].set_ui(val);
            if (this.var_dict[var_key].command !== null) {
                this.var_dict[var_key].command();
            };
        };
        this.huim.shorthand_number_outputs = this.number_shorthand.get();
        return;
    };

    data_to_text(var_key, calculation_data, output_switches, markdown=true, display=true, newline=false) {
        if (!(var_key in calculation_data)) {
            return null;
        };
        let data;
        if (var_key in this.dependent_variables) {
            if (["None", "0", "0.0", "", false].includes(calculation_data[this.dependent_variables[var_key]])) {
                return null;
            };
        } else if (["expsharepetslot2", "expsharepetslot3"].includes(var_key)) {
            if (calculation_data["PERK_SHARING_IS_CARING"] !== true) {
                return null;
            };
        } else if (["inferno_grade", "inferno_distillate", "inferno_eyedrops"].includes(var_key)) {  // special case: fuel attributes only relevant for Inferno Minion Fuel
            if (calculation_data["fuel"] !== "Inferno Minion Fuel") {
                return null;
            };
        } else if (var_key === "rising_celsius_override") {  // special case: Rising Celsius only applies to Inferno minions
            if (calculation_data["minion"] !== "Inferno") {
                return null;
            };
        } else if (var_key === "unique_farming_minions") {  // special case: Unique Farming Minions only matters for Cornucopia Crystal
            if (calculation_data["crystal"] !== "Cornucopia Crystal") {
                return null;
            };
        } else if (var_key === "scaled_time" && calculation_data["scale_time"] === false && output_switches["empty_time"] === false) {  // special case: scale time is off and empty time is off
            return null;
        };

        let force = false;
        let output_switch_val = null;
        if (var_key in output_switches) {
            output_switch_val = output_switches[var_key];
        };
        if (output_switch_val === false) {
            return null;
        } else if (output_switch_val === true) {
            force = true;
        };

        if (this.var_dict[var_key].has_tag("key_replace_bool") && calculation_data[var_key] === true) {
            data = this.var_dict[var_key].get_display(true);
        } else if (var_key === "special_layout" && calculation_data[var_key] === true) {
            data = this.md.get_data(this.minion.parsing_function(calculation_data["minion"]) + ".notes.Special Layout", "None");
        } else if (var_key === "custom_upgrade_toggle" && calculation_data[var_key]) {
            data = `Speed boost: ${this.md.calculator_data["CUSTOM_UPGRADE"]["speed_boost"]}, Drop multiplier: ${this.md.calculator_data["CUSTOM_UPGRADE"]["drop_multiplier"]}, XP multiplier: ${this.md.calculator_data["CUSTOM_UPGRADE"]["xp_multiplier"]}`
        } else if (this.var_dict[var_key].dtype === "object") {
            data = calculation_data[var_key];
        } else if (this.var_dict[var_key].dtype === "boolean") {
            data = {"true": "True", "false": "False"}[`${calculation_data[var_key]}`];
        } else {
            data = `${calculation_data[var_key]}`;
        };
        
        if ((["None", "0", "0.0", "", "False"].includes(data) || this.huim.get_length(data) === 0) && force === false) {
            return null;
        };
        
        let return_str = "";
        if (display) {
            return_str += `${this.var_dict[var_key].get_display(true)}: `;
        };
        let markdown_formatting_function = x => `${x}`;
        if (markdown) {
            markdown_formatting_function = x => "`" + `${x}` + "`";
        };
        if (data instanceof Array) {
            return_str += "\n> ";
            let formatted_list = [];
            for (let [list_key, list_val] of data) {
                formatted_list.push(list_key + ": " + markdown_formatting_function(list_val));
            };
            return_str += formatted_list.join(", ");
        } else if (markdown && var_key === "calculated_ID") {
            return_str += `||${data}||`.replace("\\", "\\\\");
        } else {
            return_str += markdown_formatting_function(data);
        };

        if (newline) {
            return_str += "\n";
        };
        return return_str;
    };
    
    text_output(calculation_data=null, output_switches=null, output_order=null, markdown=true, to_terminal=true) {
        if (calculation_data === null) {
            this.huim.shorthand_number_outputs = true;
            calculation_data = this.huim.mass_get(Object.keys(this.var_dict), true, false);
            this.huim.shorthand_number_outputs = this.number_shorthand.get();
        };
        if (output_switches === null) {
            output_switches = {};
            for (const var_key in this.var_dict) {
                output_switches[var_key] = this.var_dict[var_key].get_output_switch();
            };
        };
        if (output_order === null) {
            output_order = this.standard_output_order;
        };

        let crafted_string = "";
        for (let section_key of Object.keys(output_order)) {
            if (section_key === "Inferno Info" && calculation_data["minion"] !== "Inferno" && calculation_data["fuel"] !== "Inferno Minion Fuel") {
                continue;
            };
            if (section_key === "Market Info" && "bazaar_update_txt" in output_switches && output_switches["bazaar_update_txt"] === false) {
                continue;
            };
            let line_str = "";
            let header = "";
            let force_line = false;
            if (section_key in this.var_dict) {
                header = this.data_to_text(section_key, calculation_data, output_switches, markdown);
                force_line = true;
            } else {
                header = section_key;
                if (!(markdown)) {
                    header = header.replaceAll("*", "");
                    header = header.replaceAll("### ", "");
                    header = header.replaceAll("-# ", "- ");
                };
            };
            if (header === null) {
                continue;
            };

            if (output_order[section_key] instanceof Object) {
                for (let [sub_key, key_arr] of Object.entries(output_order[section_key])) {
                    if (!(markdown)) {
                        sub_key = sub_key.replaceAll("*", "");
                        sub_key = sub_key.replaceAll("### ", "");
                        sub_key = sub_key.replaceAll("-# ", "- ");
                    };
                    let line_data = "";
                    if (sub_key.includes("$")) {
                        sub_key = sub_key.substring(1);
                        line_data += Array.from(key_arr, var_key => this.data_to_text(var_key, calculation_data, output_switches, false, false)).filter(x => x !== null).join(", ");
                    } else if (sub_key.includes("%")) {
                        sub_key = sub_key.substring(1)
                        line_data += Array.from(key_arr, key_group => Array.from(key_group, var_key => this.data_to_text(var_key, calculation_data, output_switches, markdown, false)).filter(x => x !== null).join(" ")).filter(x => x !== "").join(", ")
                    } else if (sub_key.includes("!")) {
                        sub_key = sub_key.substring(1);
                        line_data += Array.from(key_arr, var_key => this.data_to_text(var_key, calculation_data, output_switches, markdown)).filter(x => x !== null).join(sub_key);
                    } else if (key_arr instanceof Array) {
                        line_data += Array.from(key_arr, var_key => this.data_to_text(var_key, calculation_data, output_switches, markdown)).filter(x => x !== null).join(", ");
                    } else if (key_arr instanceof Set) {
                        line_data += Array.from(key_arr, var_key => this.data_to_text(var_key, calculation_data, output_switches, markdown, false)).filter(x => x !== null).join(", ");
                    };
                    if (line_data === "") {
                        continue;
                    };
                    line_str += sub_key + line_data;
                };
            };
            if (line_str !== "" || force_line === true) {
                crafted_string += "\n" + header + line_str;
            };
        };
        if (this.output_to_clipboard.get()) {
            try {
                navigator.clipboard.writeText(crafted_string);
            } catch(error) {
                if (error.name === "NotAllowedError") {
                    console.log("Not allowed to write to clipboard, outputting output here instead:");
                } else {
                    console.log("Unknown Error", error);
                };
                console.log(crafted_string);
                to_terminal = false
            };
        };
        if (to_terminal) {
            console.log(crafted_string, "\n")
            return;
        } else {
            return crafted_string;
        };
    };
    
    construct_id(setup_data) {
        let val;
        let index;
        let setup_id = String(this.md.active_data_version) + "!";
        this.huim.shorthand_number_outputs = false;
        for (const var_key of this.md.id_order) {
            if (!(var_key in setup_data)) {
                console.log(`WARNING: ${var_key} key not in setup_data, assuming default value`);
                val = this.var_dict[var_key].initial;
            } else {
                val = setup_data[var_key];
            };
            let var_options = this.var_dict[var_key].options
            if (var_options === null) {
                if (this.var_dict[var_key].formatting_function !== null) {
                    val = this.var_dict[var_key].formatting_function(val);
                };
                setup_id += "!" + String(val) + "!";
            } else if (this.huim.get_length(var_options) > 79) {
                index = var_options.indexOf(val);
                setup_id += "!" + String(index) + "!";
            } else {
                index = var_options.indexOf(val);
                setup_id += String.fromCharCode(48 + index);
            };
        };
        this.huim.shorthand_number_outputs = this.number_shorthand.get();
        return setup_id;
    };

    decode_id(setup_id) {
        if (!(setup_id instanceof String)) {
            setup_id = String(setup_id);
        };
        let setup_data = {};
        let end_ver = setup_id.indexOf("!");
        let ID_version, end_val, val;
        if (end_ver === -1) {
            console.log("WARNING: Invalid setup ID, could not find version number");
            return setup_data;
        };
        try {
            ID_version = Number(setup_id.slice(0, end_ver));
        } catch(Exception) {
            console.log("WARNING: Invalid setup ID, could not find version number");
            return setup_data;
        };
        let ID_index = end_ver + 1;
        if (ID_version !== this.md.active_data_version) {
            console.log("WARNING: Invalid setup ID, Incompatible version");
            return setup_data;
        };
        try {
            for (const var_key of this.md.id_order) {
                let var_options = this.var_dict[var_key].options
                if (var_options === null) {
                    if (setup_id[ID_index] !== "!") {
                        console.log(`WARNING: did not find ${var_key}`);
                        return {};
                    };
                    end_val = setup_id.indexOf("!", ID_index + 1);
                    val = setup_id.slice(ID_index + 1, end_val);
                    if (this.var_dict[var_key].parsing_function !== null) {
                        val = this.var_dict[var_key].parsing_function(val);
                    } else {
                        val = {"string": String, "number": Number, "boolean": Boolean}[this.var_dict[var_key].dtype](val);
                    };
                    setup_data[var_key] = val;
                    ID_index = end_val + 1;
                } else if (this.huim.get_length(var_options) > 79) {
                    if (setup_id[ID_index] !== "!") {
                        console.log(`WARNING: did not find ${var_key}`);
                        return {};
                    };
                    end_val = setup_id.indexOf("!", ID_index + 1);
                    setup_data[var_key] = var_options[Number(setup_id.slice(ID_index + 1, end_val))];
                    ID_index = end_val + 1;
                } else {
                    setup_data[var_key] = var_options[setup_id.charCodeAt(ID_index) - 48];
                    ID_index += 1;
                };
            };
        } catch(error) {
            console.log("WARNING: Invalid setup ID, ID incomplete");
            return {};
        };
        return setup_data;
    };

    get_price(item_ID, setup_data, action="buy", location="bazaar", force=false) {
        if (!(item_ID in this.md.calculator_data)) {
            console.log("ERROR: " + item_ID + " not in calculator data");
            return 0
        }
        if (!("prices" in this.md.calculator_data[item_ID])) {
            console.log("ERROR: no price found for " + item_ID);
            return 0
        }

        let price_point = location;
        if (price_point === "bazaar") {
            if (action === "buy") {
                price_point = setup_data["bazaar_buy_type"];
            } else if (action === "sell") {
                price_point = setup_data["bazaar_sell_type"];
            };
        };

        let price = 0;
        if (price_point in this.md.calculator_data[item_ID]["prices"]) {
            price = this.md.calculator_data[item_ID]["prices"][price_point];
        } else if (force) {
            console.log("WARNING: no forced cost found for " + item_ID);
        } else {
            for (let backup_price_point of ["sellPrice", "buyPrice", "ah", "custom", "npc", "warn"]) {
                if (backup_price_point in this.md.calculator_data[item_ID]["prices"]) {
                    price = this.md.calculator_data[item_ID]["prices"][backup_price_point];
                    price_point = backup_price_point;
                    break;
                };
                if (backup_price_point === "warn") {
                    console.log("WARNING: no cost found for " + item_ID);
                };
            };
        };

        if (["sellPrice", "buyPrice"].includes(price_point) && action === "sell") {
            price = this.apply_bazaar_tax(price, setup_data);
        } else if (price_point === "ah" && action === "sell") {
            price = this.apply_ah_tax(price, setup_data);
        } else if (price_point === "npc" && action === "buy") {
            price = 2 * price;
        };
        return price;
    };

    apply_bazaar_tax(price, setup_data) {
        if (!(setup_data["bazaar_taxes"])) {
            return price;
        };
        let bazaar_tax = 0.0125 - 0.00125 * setup_data["bazaar_flipper"];
        bazaar_tax *= this.get_mayor_boosts("tax_multiplier", setup_data);
        return price * (1 - bazaar_tax);
    };

    apply_ah_tax(price, setup_data) {
        if (!(setup_data["bazaar_taxes"])) {
            return price;
        };
        let starting_fee_tax;
        if (price > 10000000) {
            starting_fee_tax = 0.025;
        } else if (price > 1000000) {
            starting_fee_tax = 0.02;
        } else {
            starting_fee_tax = 0.01;
        };
        if (price > 1000000) {
            price = Math.max(1000000, price * 0.99);
        };
        return price * (1 - starting_fee_tax);
    };

    get_mayor_boosts(boost_type, setup_data) {
        let boosts = [];
        for (let perk_key of Object.keys(this.md.mayor_perks)) {
            if (perk_key in setup_data && setup_data[perk_key] === true && this.md.has_data_tag(setup_data["minion"], this.md.calculator_data[perk_key]["affected_minions"])) {
                boosts.push(this.md.get_data(perk_key + "." + boost_type));
            };
        };
        if (boost_type == "speed_boost") {
            return boosts.reduce((a, b) => a + b, 0);
        } else {
            return boosts.reduce((a, b) => a * b, 1);
        };
    };

    get_speed_boosts(minion, upgrade_ids, upgrade_effects, afk_toggle, clock_override, setup_data) {
        let speed_boost = 0;
        for (let upgrade of upgrade_ids) {
            speed_boost += this.md.calculator_data[upgrade]["speed_boost"];
        };
        speed_boost += this.md.calculator_data[setup_data["beacon"]]["speed_boost"] + this.md.calculator_data["MITHRIL_INFUSION"]["speed_boost"] * setup_data["infusion"];
        speed_boost += this.md.calculator_data["FREE_WILL"]["speed_boost"] * setup_data["free_will"] + this.md.calculator_data["POSTCARD"]["speed_boost"] * setup_data["postcard"];
        if (setup_data["crystal"] !== "NONE") {
            if (this.md.has_data_tag(minion, this.md.calculator_data[setup_data["crystal"]]["affected_minions"])) {
                speed_boost += this.md.calculator_data[setup_data["crystal"]]["speed_boost"];
                if (setup_data["crystal"] === "CORNUCOPIA_CRYSTAL") {
                    speed_boost += setup_data["unique_farming_minions"];
                };
            };
        };
        if (setup_data["beacon"] !== "NONE") {
            speed_boost += this.md.calculator_data[setup_data["beacon_fuel"]]["speed_boost"];
        };
        if (minion == "INFERNO_MINION") {
            if (setup_data["rising_celsius_override"]) {
                speed_boost += 180;
            } else {
                speed_boost += 18 * Math.min(10, setup_data["amount"]);
            };
        };
        for (let [item_ID, effect_data] of Object.entries(upgrade_effects["speed_bonus"])) {
            if (this.md.has_data_tag(minion, effect_data["affected_minions"])) {
                speed_boost += effect_data["amount"];
            };
        };
        speed_boost += this.get_mayor_boosts("speed_boost", setup_data);
        if (!(afk_toggle || clock_override)) {
            return speed_boost;
        };
        if (this.md.has_data_tag(minion, this.md.calculator_data[setup_data["potato_accessory"]]["affected_minions"])) {
            speed_boost += this.md.calculator_data[setup_data["potato_accessory"]]["speed_boost"];
        };
        const afkpet = setup_data["afkpet"];
        const afkpet_rarity = setup_data["afkpet_rarity"];
        if (this.md.has_data_tag(minion, this.md.calculator_data[afkpet]["affected_minions"]) && afkpet_rarity in this.md.calculator_data[afkpet]["boosting_pet"]) {
            speed_boost += this.md.calculator_data[afkpet]["boosting_pet"][afkpet_rarity][0] + setup_data["afkpet_lvl"] * this.md.calculator_data[afkpet]["boosting_pet"][afkpet_rarity][1];
        };
        return speed_boost;
    };

    
    get_drop_multiplier(upgrade_ids, afk_toggle, setup_data) {
        let drop_multiplier = 1;
        for (let upgrade of upgrade_ids) {
            drop_multiplier *= this.md.calculator_data[upgrade]["drop_multiplier"];
            if (afk_toggle && drop_multiplier > 1) {
                // drop multiplier greater than 1 is rounded down while online
                drop_multiplier = Math.floor(drop_multiplier);
            };
        };
        drop_multiplier *= this.get_mayor_boosts("drop_multiplier", setup_data);
        return drop_multiplier;
    };
    
    get_actions_per_harvest(minion, upgrade_ids, afk_toggle, setup_data) {
        let actions_per_harvest = 2;
        if (this.md.has_data_tag(minion, "only_harvests")) {
            actions_per_harvest = 1;
        };
        if (afk_toggle) {
            if (["PUMPKIN_MINION", "MELON_MINION"].includes(minion)) {
                // pumpkins and melons are forced to regrow for minion to harvest
                actions_per_harvest = 1;
            };
            if (setup_data["special_layout"]) {
                if (["COBBLESTONE_MINION", "MYCELIUM_MINION", "ICE_MINION"].includes(minion)) {
                    // cobblestone generator, regrowing mycelium, freezing water
                    actions_per_harvest = 1;
                };
                if (minion == "FLOWER_MINION" && !(upgrade_ids.includes("THORNY_VINES"))) {
                    // harvests through natural means: water flushing
                    actions_per_harvest = 1;
                    // speedBonus -= 10  # only spawning has 10% action speed reduction, not confirmed yet.
                }
                if (["SAND_MINION", "RED_SAND_MINION", "GRAVEL_MINION"].includes(minion)) {
                    // harvests through natural means: gravity
                    actions_per_harvest = 1;
                    // speedBonus -= 10  # only spawning has 10% action speed reduction, not confirmed yet.
                };
            };
        };
        return actions_per_harvest;
    };

    update_loot_table(minion, upgrade_ids, upgrade_effects, afk_toggle, setup_data) {
        if (this.md.has_data_tag(minion, "wood_minion")) {
            if (afk_toggle) {
                // chopped trees have 4 blocks of wood, unknown why offline gives 3
                this.add_replacing_effect(upgrade_effects["loot_table_change"], {
                    "LOG": {"LOG": 4 / 3},
                    "LOG:1": {"LOG:1": 4 / 3},
                    "LOG:2": {"LOG:2": 4 / 3},
                    "LOG_2:1": {"LOG_2:1": 4 / 3},
                    "LOG_2": {"LOG_2": 4 / 3},
                    "LOG:3": {"LOG:3": 4 / 3},
                }, true);
            };
        } else if (minion == "GRAVEL_MINION") {
            if (!(afk_toggle)) {
                // vanilla minecraft chance for gravel to become flint does not happen offline
                this.add_replacing_effect(upgrade_effects["loot_table_change"], {"FLINT": {"GRAVEL": 1}}, true);
            };
        } else if (minion == "SHEEP_MINION" && upgrade_ids.includes("ENCHANTED_SHEARS")) {
            if (afk_toggle) {
                // Enchanted shears remove base drops in exchange for upgrade drops
                this.add_replacing_effect(upgrade_effects["loot_table_change"], {"WOOL": {"WOOL": 0}}, true);
            } else {
                // Enchanted shears doubles base drops
                delete upgrade_effects["adding"]["ENCHANTED_SHEARS"];
                this.add_replacing_effect(upgrade_effects["replacing"], {"WOOL": {"WOOL": 2}}, true);
            };
        } else if (minion == "FLOWER_MINION") {
            if (afk_toggle && setup_data["special_layout"] && !(upgrade_ids.includes("THORNY_VINES"))) {
                // tall flowers blocked by low ceiling
                this.add_replacing_effect(upgrade_effects["loot_table_change"], {
                    "RED_ROSE:1": {"RED_ROSE:1": 11 / 8},
                    "RED_ROSE:2": {"RED_ROSE:2": 11 / 8},
                    "RED_ROSE:3": {"RED_ROSE:3": 11 / 8},
                    "RED_ROSE:4": {"RED_ROSE:4": 11 / 8},
                    "RED_ROSE:5": {"RED_ROSE:5": 11 / 8},
                    "RED_ROSE:6": {"RED_ROSE:6": 11 / 8},
                    "RED_ROSE:7": {"RED_ROSE:7": 11 / 8},
                    "RED_ROSE:8": {"RED_ROSE:8": 11 / 8},
                    "DOUBLE_PLANT:1": {},
                    "DOUBLE_PLANT:4": {},
                    "DOUBLE_PLANT:5": {}
                }, true);
            };
        } else if (upgrade_ids.includes("SLAYER_PROMOTION")) {
            this.add_replacing_effect(upgrade_effects["replacing"], {
                "SLAYER_TOKEN_DROP": this.md.get_data(`SLAYER_TOKEN_DROP.conditional_replacements.${minion}`, {})
            });
        };
        return;
    };

    get_seconds_per_action(minion, minion_tier, minion_fuel_id, speed_boost, setup_data) {
        let base_speed = this.md.calculator_data[minion]["speed"][minion_tier];
        let seconds_per_action = base_speed / (1 + speed_boost / 100);
        if (minion_fuel_id == "INFERNO_FUEL") {
            seconds_per_action /= 1 + this.md.get_data("INFERNO_FUEL.data.grades." + setup_data["inferno_grade"]);
        };
        seconds_per_action = Math.floor(seconds_per_action * 20) / 20;
        if (seconds_per_action < 0.05) {
            seconds_per_action = 0.05;
        };
        return seconds_per_action;
    };

    get_time_constants(seconds_per_action, actions_per_harvest, setup_data) {
        let empty_time_seconds = this.huim.time_number(setup_data["empty_time_unit"], setup_data["empty_time_amount"], seconds_per_action * actions_per_harvest);
        let empty_time = [setup_data["empty_time_amount"], setup_data["empty_time_unit"]];
        let scaled_time = [setup_data["empty_time_amount"], setup_data["empty_time_unit"]];
        let timeratio = 1;
        if (setup_data["scale_time"]) {
            let scaled_time_seconds = this.huim.time_number(setup_data["scaled_time_unit"], setup_data["scaled_time_amount"], seconds_per_action * actions_per_harvest);
            scaled_time = [setup_data["scaled_time_amount"], setup_data["scaled_time_unit"]];
            timeratio = scaled_time_seconds / empty_time_seconds;
        };
        return [empty_time_seconds, timeratio, empty_time, scaled_time];
    };

    get_harvests_per_time(empty_time_seconds, actions_per_harvest, seconds_per_action, setup_data) {
        let harvests_per_time;
        if (setup_data["empty_time_unit"] == "Harvests") {
            harvests_per_time = setup_data["empty_time_amount"];
        } else {
            harvests_per_time = empty_time_seconds / (actions_per_harvest * seconds_per_action);
        };
        return harvests_per_time;
    };

    get_upgrade_info(minion_fuel_id, drops_list, setup_data) {
        let upgrade_effects = {
            "replacing": {},  // old item: {new item: ratio = (new item / old item)}, or {} (empty dict) to remove old item
            "loot_table_change": {},  // old item: {new item: ratio = (new item / old item)}, or {} (empty dict) to remove old item
            "spreading": {},  // item: average per drop
            "adding": {},  // "ID": {item: amount}
            "cooldown": {},  // "ID": {items: {item: amount}, online_cooldown: seconds, offline_cooldown: seconds}
            "speed_bonus": {},  // "ID": {amount: +%, affected_minions: [affected minion tags and IDs]}
            "compacting": {},  // "ID": {item: compacting recipes}
            "expanding": 0,
            "replace_with_xp": {
                "additive_removed_harvests": 0,
                "additive_xp_multiplier": 0
            }
        };
        let upgrade_ids = [minion_fuel_id, setup_data["upgrade1"], setup_data["upgrade2"]];
        if (setup_data["custom_upgrade_toggle"]) {
            upgrade_ids.push("CUSTOM_UPGRADE");
        };
        for (const upgrade of upgrade_ids) {
            if (!("upgrade_effects" in this.md.calculator_data[upgrade])) {
                continue;
            };
            for (let [effect_type, upgrade_effect_data] of Object.entries(this.md.calculator_data[upgrade]["upgrade_effects"])) {
                if (["replacing", "loot_table_change"].includes(effect_type)) {
                    Object.assign(upgrade_effects[effect_type], upgrade_effect_data)
                } else if ("spreading" === effect_type) {
                    for (let [item, amount] of Object.entries(upgrade_effect_data)) {
                        upgrade_effects["spreading"][item] = amount;
                        drops_list[item] = 0;
                    };
                } else if (effect_type === "expanding") {
                    upgrade_effects[effect_type] += upgrade_effect_data;
                } else if (effect_type === "replace_with_xp") {
                    for (let [effect_property, amount] of Object.entries(upgrade_effect_data)) {
                        upgrade_effects[effect_type][effect_property] += amount;
                    };
                } else {
                    upgrade_effects[effect_type][upgrade] = upgrade_effect_data;
                };
            };
        };
        return [upgrade_ids, upgrade_effects];
    };

    add_replacing_effect(replacing_info, new_effect, priority=false, return_result=false) {
        let first_effect, second_effect;
        if (priority) {
            first_effect = new_effect;
            second_effect = replacing_info;
        } else {
            first_effect = replacing_info;
            second_effect = new_effect;
        };
        if (first_effect === null) {
            first_effect = {};
        };
        if (second_effect === null) {
            second_effect = {};
        };

        let combined_effect = {...second_effect};
        for (let [first_input, first_outputs] of Object.entries(first_effect)) {
            combined_effect[first_input] = {};
            for (let [first_output, first_ratio] of Object.entries(first_outputs)) {
                if (first_output in second_effect) {
                    for (let [second_output, second_ratio] of Object.entries(second_effect[first_output])) {
                        combined_effect[first_input][second_output] = first_ratio * second_ratio;
                    };
                } else {
                    combined_effect[first_input][first_output] = first_ratio;
                };
            };
        };
        if (return_result) {
            return combined_effect;
        } else {
            Object.assign(replacing_info, combined_effect);
            return;
        };
    };

    add_drops(item, amount, drops_list, spreading_info=null, replacing_info=null) {
        if (replacing_info !== null && item in replacing_info) {
            for (let [new_item, ratio] of Object.entries(replacing_info[item])) {
                this.add_drops(new_item, amount * ratio, drops_list, spreading_info, null);
            };
            return;
        };
        if (!(item in drops_list)) {
            drops_list[item] = 0;
        };
        drops_list[item] += amount;
        if (spreading_info !== null) {
            for (let [spreading_item, spreading_average] of Object.entries(spreading_info)) {
                drops_list[spreading_item] += amount * spreading_average;
            };
        };
        return;
    };

    get_base_drops(drops_list, upgrade_effects, minion, harvests_per_time, drop_multiplier) {
        let combined_replacing_effect = this.add_replacing_effect(upgrade_effects["replacing"], upgrade_effects["loot_table_change"], true, true);
        for (let [item, amount] of Object.entries(this.md.calculator_data[minion]["drops"])) {
            this.add_drops(item, harvests_per_time * amount * drop_multiplier, drops_list, upgrade_effects["spreading"], combined_replacing_effect);
        };
        return;
    };

    get_upgrade_drops(drops_list, upgrade_effects, minion, minion_tier, drop_multiplier, upgrade_ids, harvests_per_time, afk_toggle, empty_time_seconds, seconds_per_action, setup_data) {
        if (upgrade_effects["replace_with_xp"]["additive_removed_harvests"] !== 0) {
            // Lazulian Brain
            let removed_harvests = harvests_per_time * upgrade_effects["replace_with_xp"]["additive_removed_harvests"];
            if (afk_toggle) {
                // spreadings do not trigger from removed drops, so remove them too
                this.get_base_drops(drops_list, upgrade_effects, minion, - removed_harvests, drop_multiplier);
            } else {
                // spreadings do trigger from removed drops, so dont remove them
                this.get_base_drops(drops_list, {"spreading": null, "replacing": upgrade_effects["replacing"], "loot_table_change": upgrade_effects["loot_table_change"]}, minion, - removed_harvests, drop_multiplier);
            };
            // gives xp for the non-replaced base drops, loot table changes still apply
            let removed_base_drops = {};
            this.get_base_drops(removed_base_drops, {"spreading": null, "replacing": null, "loot_table_change": upgrade_effects["loot_table_change"]}, minion, removed_harvests, drop_multiplier);
            let removed_xp = this.get_skill_xp(removed_base_drops, {"combat_wisdom": 0, "mining_wisdom": 0, "farming_wisdom": 0, "fishing_wisdom": 0, "foraging_wisdom": 0, "alchemy_wisdom": 0, "custom_upgrade_toggle": false});
            const skill_items = {
                "combat": "COMBAT_XP",
                "farming": "FARMING_XP",
                "fishing": "FISHING_XP",
                "mining": "MINING_XP",
                "foraging": "FORAGING_XP",
                "alchemy": "ALCHEMY_XP"
            };
            for (let [skill, amount] of Object.entries(removed_xp)) {
                drops_list[skill_items[skill]] = (1 + upgrade_effects["replace_with_xp"]["additive_xp_multiplier"]) * amount;
            };
        };
        let specific_multiplier, effective_cooldown;
        for (let [upgrade, effect_data] of Object.entries(upgrade_effects["adding"])) {
            // adding upgrades are like Corrupt Soils
            specific_multiplier = 1;
            if (afk_toggle) {
                if ("CORRUPT_SOIL" == upgrade) {
                    if ("afkcorrupt" in this.md.calculator_data[minion]) {
                        // Certain mob minions get more corrupt drops when afking
                        // It is not a constant multiplier, it is equivalent in chance to the main drops of the minion
                        specific_multiplier = this.md.calculator_data[minion]["afkcorrupt"];
                    };
                    if (minion == "CHICKEN_MINION" && !(upgrade_ids.includes("ENCHANTED_EGG"))) {
                        // Online Chicken minion without Enchanted Egg does not make corrupt drops
                        specific_multiplier = 0;
                    };
                };
                if ("ENCHANTED_EGG" == upgrade) {
                    // Enchanted Eggs make one laid egg and one egg on kill while AFKing
                    // the egg on spawn is affected by drop multipliers and spreadings
                    this.add_drops("EGG", harvests_per_time * drop_multiplier, drops_list, upgrade_effects["spreading"], upgrade_effects["replacing"]);
                };
                for (let [item, amount] of Object.entries(effect_data)) {
                    this.add_drops(item, harvests_per_time * amount * specific_multiplier, drops_list, null, upgrade_effects["replacing"]);
                };
            } else {
                for (let [item, amount] of Object.entries(effect_data)) {
                    this.add_drops(item, harvests_per_time * amount * specific_multiplier, drops_list, upgrade_effects["spreading"], upgrade_effects["replacing"]);
                };
            };
        };
        for (let [upgrade, effect_data] of Object.entries(upgrade_effects["cooldown"])) {
            // cooldown upgrades are like Soulflow Engines
            // formula for effective_cooldown still in research
            specific_multiplier = 1;
            if (afk_toggle && upgrade === "LESSER_SOULFLOW_ENGINE" && upgrade_ids.includes("SOULFLOW_ENGINE")) {
                continue;  // Soulflow Engine overrides Lesser Soulflow Engine while online
            };
            if (afk_toggle) {
                effective_cooldown = 2 * seconds_per_action * (1 + Math.floor(Math.ceil(effect_data["online_cooldown"] / seconds_per_action) / 2));
            } else {
                effective_cooldown = effect_data["offline_cooldown"];
            };
            if ("SOULFLOW_ENGINE" === upgrade && minion === "VOIDLING_MINION") {
                specific_multiplier = 1 + 0.03 * minion_tier;  // correct most likely, needs testing
            };
            for (let [cooldown_item, cooldown_amount] of Object.entries(effect_data["items"])) {
                if (cooldown_item === "RAW_SOULFLOW") {
                    let no_engine_upgrade_ids = [];
                    for (let upgrade_id of upgrade_ids) {
                        if (!(["LESSER_SOULFLOW_ENGINE", "SOULFLOW_ENGINE"].includes(upgrade_id))) {
                            no_engine_upgrade_ids.push(upgrade_id);
                        };
                    };
                    specific_multiplier *= this.get_drop_multiplier(no_engine_upgrade_ids, afk_toggle, setup_data);
                };
                this.add_drops(cooldown_item, specific_multiplier * cooldown_amount * empty_time_seconds / effective_cooldown, drops_list);
            };
        };
        return;
    };

    get_inferno_drops(drops_list, upgrade_ids, upgrade_effects, minion, minion_tier, minion_fuel, drop_multiplier, harvests_per_time, empty_time_seconds, afk_toggle, setup_data) {
        if (minion_fuel != "INFERNO_FUEL") {
            return;
        };
        // distillate drops
        const distillate = setup_data["inferno_distillate"];
        const distillate_data = this.md.get_data("INFERNO_FUEL.data.distillates." + distillate)
        const distillate_item = distillate_data[0];
        const amount_per = distillate_data[1];
        const distillate_chance = this.md.get_data("INFERNO_FUEL.data.distillate_chance")
        let distillate_harvests = harvests_per_time * distillate_chance;
        let lazulian_multiplier = 1;
        if (upgrade_effects["replace_with_xp"]["additive_removed_harvests"] !== 0) {
            if (afk_toggle) {
                // While online, Lazulian Brain only reduces base drops
                lazulian_multiplier = 1 - upgrade_effects["replace_with_xp"]["additive_removed_harvests"];
            } else {
                // While offline, Lazulian Brain reduces both base and distillate drops
                distillate_harvests *= 1 - upgrade_effects["replace_with_xp"]["additive_removed_harvests"];
            };
        };
        if (afk_toggle) {
            // While online, spreading upgrades do not trigger from distillate harvests, so remove those too
            this.get_base_drops(drops_list, upgrade_effects, minion, - distillate_harvests * lazulian_multiplier, drop_multiplier);
        } else {
            // While online, spreading upgrades do trigger from base drops of distillate harvests, so do not remove those
            this.get_base_drops(drops_list, {"spreading": null, "replacing": upgrade_effects["replacing"], "loot_table_change": upgrade_effects["loot_table_change"]}, minion, - distillate_harvests * lazulian_multiplier, drop_multiplier);
        };
        if (upgrade_ids.includes("SLAYER_PROMOTION") && this.md.has_data_tag(minion, "slayer_minion")) {
            // Drops from Slayer Promotion can be replaced by distillate drops
            let token_drop = Object.keys(this.md.get_data(`SLAYER_TOKEN_DROP.conditional_replacements.${minion}`))[0]
            this.add_drops(distillate_item, drops_list[token_drop] * distillate_chance * amount_per, drops_list)
            this.add_drops(token_drop, - drops_list[token_drop] * distillate_chance, drops_list)
        }
        this.add_drops(distillate_item, distillate_harvests * amount_per, drops_list);

        // Hypergolic drops
        if (setup_data["inferno_grade"] == "HYPERGOLIC_GABAGOOL") { // hypergolic fuel stuff
            let multiplier = 1;
            if (setup_data["inferno_eyedrops"] === true) {  // Capsaicin Eyedrops
                multiplier = 1.3;
            };
            for (let [item, chance] of Object.entries(this.md.get_data("INFERNO_FUEL.data.drops"))) {
                if (item == "INFERNO_APEX" && minion_tier >= 10) {  // Apex Minion perk
                    chance *= 2;
                };
                this.add_drops(item, multiplier * chance * harvests_per_time, drops_list);
            };
            this.add_drops("HYPERGOLIC_IONIZED_CERAMICS", empty_time_seconds / this.md.calculator_data[minion_fuel]["fuel_duration"], drops_list);
        };
        
        // calculate fuel cost
        let infernofuel_components = {
            "INFERNO_FUEL_BLOCK": 2,  // 2 inferno fuel blocks
            "CAPSAICIN_EYEDROPS_NO_CHARGES": Number(setup_data["inferno_eyedrops"])  // capsaicin eyedrops
        };
        infernofuel_components[distillate] = 6;  // 6 times distillate item
        infernofuel_components[setup_data["inferno_grade"]] = 1;  // 1 gabagool core
        let costPerInfernofuel = 0;
        for (let [component_ID, amount] of Object.entries(infernofuel_components)) {
            costPerInfernofuel += amount * this.get_price(component_ID, setup_data, "buy", "bazaar");
        };
        this.md.set_data("INFERNO_FUEL.prices.custom", costPerInfernofuel);
        // the fuel cost is put into the item data to be used later in the general fuel cost calculator
        return;
    };

    apply_compactor(drops_list, compacting_list) {
        let compacted_items = [];
        let compactables = Object.keys(drops_list);
        let item, amount, compacting_data, per_compacted, compacted_name, compacted_amount, left_over;
        while (compactables.length) {
            item = compactables.pop();
            if (!(item in compacting_list)) {
                continue;
            };
            amount = drops_list[item];
            compacting_data = this.md.calculator_data[item]["compacting"][compacting_list[item]]
            per_compacted = compacting_data["per"];
            if (amount < per_compacted) {
                continue;
            };
            compacted_name = compacting_data["makes"];
            compacted_amount = Math.floor(amount / per_compacted);
            if ("amount" in compacting_data) {
                compacted_amount *= compacting_data["amount"];
            };
            left_over = amount % per_compacted;
            drops_list[item] = left_over;
            drops_list[compacted_name] = compacted_amount;
            compacted_items.push({"from": item, ...compacting_data});
            if (compacted_name in compacting_list) {
                compactables.push(compacted_name);
            };
        };
        return compacted_items;
    };

    get_compacted_drops(drops_list, upgrade_effects, afk_toggle) {
        let compacted_items = [];
        let compactor_loop;
        if (afk_toggle) {
            compactor_loop = ["COMPACTOR", "SUPER_COMPACTOR_3000", "DWARVEN_COMPACTOR"];
        } else {
            compactor_loop = ["SUPER_COMPACTOR_3000", "DWARVEN_COMPACTOR", "COMPACTOR"];
        };
        for (let compactor of compactor_loop) {
            if (!(compactor in upgrade_effects["compacting"])) {
                continue;
            };
            compacted_items.push(...this.apply_compactor(drops_list, upgrade_effects["compacting"][compactor]));
        };
        return compacted_items;
    }

    get_available_storage(minion, minion_tier, setup_data) {
        let available_storage = this.md.calculator_data[setup_data["chest"]]["storage_slots"];
        if ("storage" in this.md.calculator_data[minion] && String(minion_tier) in this.md.calculator_data[minion]["storage"]) {
            available_storage += this.md.calculator_data[minion]["storage"][String(minion_tier)];
        } else {
            available_storage += this.md.standard_storage[minion_tier];
        };
        return available_storage;
    };

    get_used_storage(drops_list) {
        let used_storage_slots = 0;
        for (let [item, amount] of Object.entries(drops_list)) {
            let stack_size = this.md.get_data(item + ".stack_size", 64);
            if (stack_size == 0) {
                used_storage_slots += 1;
            } else {
                used_storage_slots += Math.ceil(amount / stack_size);
            };
        };
        return used_storage_slots;
    };

    get_fill_time(minion, available_storage) {
        // WIP
        return;
    };

    get_sell_location(setup_data) {
        let sellto = "NPC";
        let hopper_multiplier = 1;
        let minion_sell_loc = setup_data["sell_loc"];
        if (minion_sell_loc == "Bazaar") {
            sellto = "bazaar";
        } else if (minion_sell_loc == "Best (NPC/Bazaar)") {
            sellto = "best";
        } else if (minion_sell_loc == "Hopper") {
            hopper_multiplier = this.md.calculator_data[setup_data["hopper"]]["hopper_selling_rate"];
        };
        return [sellto, hopper_multiplier];
    };

    get_collections(drops_list) {
        let collections = {};
        for (let [item_id, amount] of Object.entries(drops_list)) {
            if (this.md.check_data(item_id + ".collection")) {
                let collection = this.md.get_data(item_id + ".collection");
                if (!(collection in collections)) {
                    collections[collection] = 0;
                };
                collections[collection] += amount * this.md.get_data(item_id + ".collection_amount", this.md.standard_collection_amounts[this.md.get_data(item_id + ".compact_tier", 0)]);
            };
        };
        return collections;
    };

    get_item_profit(sell_location, hopper_multiplier, drops_list, setup_data) {
        let item_profit = 0.0;
        let per_item_profit = {};
        let per_item_sell_location = {};
        let item_prices = {};
        let compacting_data, sell_itemtype, price_ratio, effective_per_compacted;
        for (let [itemtype, amount] of Object.entries(drops_list)) {
            sell_itemtype = itemtype;
            price_ratio = 1;
            if (setup_data["sell_form"] !== 0) {
                for (let compacted_tier = 1; compacted_tier < setup_data["sell_form"] + 1; compacted_tier++) {
                    if (this.md.get_data(sell_itemtype + ".compact_tier", 0) >= compacted_tier) {
                        continue;
                    };
                    if ("compacting" in this.md.calculator_data[sell_itemtype] && "compact" in this.md.calculator_data[sell_itemtype]["compacting"]) {
                        compacting_data = this.md.calculator_data[sell_itemtype]["compacting"]["compact"]
                        effective_per_compacted = compacting_data["per"];
                        if ("amount" in compacting_data) {
                            effective_per_compacted /= compacting_data["amount"];
                        };
                        price_ratio /= effective_per_compacted;
                        sell_itemtype = compacting_data["makes"];
                    };
                };
            };
            this.huim.clear_object(item_prices);
            item_prices["NPC"] = this.get_price(sell_itemtype, setup_data, "sell", "npc");
            item_prices["bazaar"] = this.get_price(sell_itemtype, setup_data, "sell", "bazaar");
            // item_prices["custom"] = this.get_price(sell_itemtype, setup_data, "sell", "custom", true)  // might use later
            if (sell_location in item_prices) {
                per_item_sell_location[itemtype] = sell_location;
            } else {
                per_item_sell_location[itemtype] = Object.keys(item_prices).reduce((a, b) => item_prices[a] > item_prices[b] ? a : b);  // https://stackoverflow.com/a/27376421
            };
            let final_price = item_prices[per_item_sell_location[itemtype]] * price_ratio;
            per_item_profit[itemtype] = amount * final_price * hopper_multiplier;
            item_profit += amount * final_price;
        };
        item_profit *= hopper_multiplier;
        return [item_profit, per_item_profit, per_item_sell_location];
    };
    
    get_skill_xp(drops_list, setup_data) {
        let skill_xp = {};
        for (let [itemtype, amount] of Object.entries(drops_list)) {
            if (!("xp" in this.md.calculator_data[itemtype])) {
                continue;
            };
            for (let [xptype, value] of Object.entries(this.md.calculator_data[itemtype]["xp"])) {
                if (value === 0) {
                    continue;
                };
                if (!(xptype in skill_xp)) {
                    skill_xp[xptype] = 0;
                };
                skill_xp[xptype] += amount * value * (1 + setup_data[xptype + "_wisdom"] / 100);
            };
        };
        this.huim.deepmultiply(skill_xp, this.get_mayor_boosts("xp_multiplier", setup_data));
        if (setup_data["custom_upgrade_toggle"]) {
            this.huim.deepmultiply(skill_xp, this.md.calculator_data["CUSTOM_UPGRADE"]["xp_multiplier"]);
        };
        return skill_xp;
    };

    get_over_compacting(sell_location, compacted_items, per_item_sell_location, setup_notes, setup_data) {
        if (!(["best", "bazaar"].includes(sell_location))) {
            return;
        };
        let over_compacting = [];
        for (let item_data of compacted_items) {
            let item = item_data["from"];
            let compact_item = item_data["makes"];
            let per_compact = item_data["per"];
            let compact_amount = 1;
            if ("amount" in item_data) {
                compact_amount = item_data["amount"];
            };
            let cost = this.get_price(item, setup_data, "sell", per_item_sell_location[item]) * per_compact;
            let compact_cost = this.get_price(compact_item, setup_data, "sell", per_item_sell_location[compact_item]) * compact_amount;
            if (cost - compact_cost > this.compact_tolerance.get()) {
                over_compacting.push(this.md.get_display(item));
            };
        };
        if (this.huim.get_length(over_compacting) != 0) {
            setup_notes["Over-compacting"] = over_compacting.join(', ');
        };
        return;
    };

    get_pet_xp_boosts(pet, xp_type, setup_data, exp_share=false, dragon_pet_avg=true) {
        let base = 1;
        if (exp_share) {
            base = 0;
        };
        let pet_xp_boost_multiplicative = 1;
        if (this.md.calculator_data[pet]["pet_type"] !== "all" && this.md.calculator_data[pet]["pet_type"] !== xp_type) {
            pet_xp_boost_multiplicative *= 1 / 3;
        };
        if (["fishing"].includes(xp_type)) {
            pet_xp_boost_multiplicative *= 1.5;
        };
        if (["alchemy", "enchanting"].includes(xp_type)) {
            pet_xp_boost_multiplicative *= 0.25;
        };

        let pet_xp_boost_additive;
        if (exp_share) {
            pet_xp_boost_additive = 0.2 * setup_data["taming"] + 10 * setup_data["PERK_SHARING_IS_CARING"] + setup_data["toucan_attribute"];
        } else {
            pet_xp_boost_additive = setup_data["pet_growth"];
            if (xp_type === "combat") {
                pet_xp_boost_additive += setup_data["falcon_attribute"];
            };
        };

        if (exp_share && this.md.has_data_tag(pet, "dragon_pet") && pet_xp_boost_additive === 0) {
            // Cannot apply pet item, so if no other exp share, dragon pets cannot level up
            return 0;
        };

        let pet_item = 0;
        if (!(this.md.has_data_tag(pet, "dragon_egg_pet"))) {
            if (exp_share) {
                pet_item = 15 * setup_data["expshareitem"];  // TODO: put 15 in calculator data
            } else if ([xp_type, "all"].includes(this.md.calculator_data[setup_data["pet_exp_boost"]]["exp_boost_type"])) {
                pet_item = this.md.calculator_data[setup_data["pet_exp_boost"]]["exp_boost_amount"];
            };
        };

        if (this.md.has_data_tag(pet, "dragon_pet") && dragon_pet_avg) {
            let dragon_pet_xp_lvl_200 = this.md.calculator_data["DRAGON"]["max_lvl_pet_xp_amount"];
            let dragon_pet_xp_lvl_100 = this.md.calculator_data["LEGENDARY"]["max_lvl_pet_xp_amount"];
            pet_xp_boost_multiplicative *= dragon_pet_xp_lvl_200 / (dragon_pet_xp_lvl_200 + dragon_pet_xp_lvl_100 * (pet_item / (100 * base + pet_xp_boost_additive)));
        };
        return pet_xp_boost_multiplicative * (base + (pet_xp_boost_additive + pet_item) / 100);
    };

    get_pets_levelled(skill_xp, setup_data) {
        let main_pet = setup_data["levelingpet"];
        if (main_pet == "NONE") {
            return {};
        };

        // Creating setup_pets
        let setup_pets = { "levelingpet": { "pet": main_pet, "rarity": setup_data["levelingpet_rarity"], "pet_xp": {}, "levelled_pets": 0.0 } };
        for (const var_key of ["expsharepet", "expsharepetslot2", "expsharepetslot3"]) {
            if (setup_data[var_key] == "NONE" || (setup_data["PERK_SHARING_IS_CARING"] === false && ["expsharepetslot2", "expsharepetslot3"].includes(var_key))) {
                continue;
            };
            setup_pets[var_key] = { "pet": setup_data[var_key], "rarity": setup_data[var_key + "_rarity"], "pet_xp": { "exp_share": 0.0 }, "levelled_pets": 0.0 };
        };

        // Main pet
        let main_pet_xp = setup_pets["levelingpet"]["pet_xp"];
        for (let [skill, amount] of Object.entries(skill_xp)) {
            main_pet_xp[skill] = amount * this.get_pet_xp_boosts(main_pet, skill, setup_data, false);
        };

        // Exp Share
        for (let [pet_slot, pet_info] of Object.entries(setup_pets)) {
            if (pet_slot == "levelingpet") {
                continue;
            };
            for (let [skill, amount] of Object.entries(main_pet_xp)) {
                pet_info["pet_xp"]["exp_share"] += amount * this.get_pet_xp_boosts(pet_info["pet"], skill, setup_data, true);
            };  
        };

        // Calculate levelled pets
        let pets_levelled;
        for (let [pet_slot, pet_info] of Object.entries(setup_pets)) {
            let max_lvl_pet_xp;
            if (this.md.has_data_tag(pet_info["pet"], "dragon_pet")) {
                max_lvl_pet_xp = this.md.calculator_data["DRAGON"]["max_lvl_pet_xp_amount"];
            } else if (this.md.has_data_tag(pet_info["pet"], "hatched_dragon_pet")) {
                max_lvl_pet_xp = this.md.calculator_data["DRAGON"]["max_lvl_pet_xp_amount"] - this.md.calculator_data["LEGENDARY"]["max_lvl_pet_xp_amount"];
            } else {
                max_lvl_pet_xp = this.md.calculator_data[pet_info["rarity"]]["max_lvl_pet_xp_amount"];
            };
            pets_levelled = Object.values(pet_info["pet_xp"]).reduce((partialSum, a) => partialSum + a, 0) / max_lvl_pet_xp;
            pet_info["levelled_pets"] = pets_levelled;
        };
        return setup_pets;
    };

    get_pet_profit(setup_pets, setup_data) {
        let pet_profit = 0.0;
        let pet_cost = 0.0;
        let used_pet_prices = {};
        let super_scrubber_price = this.get_price("SUPER_SCRUBBER", setup_data, "buy", "custom", true);
        let combined_pet_id;
        for (let [pet_slot, pet_info] of Object.entries(setup_pets)) {
            combined_pet_id = pet_info['rarity'] + "." + pet_info["pet"];
            if (!(combined_pet_id in used_pet_prices)) {
                used_pet_prices[combined_pet_id] = [];
            };
            let pet_price_max = this.md.get_data(`${pet_info["pet"]}.pet_prices.${pet_info["rarity"]}.max`, 0)
            let pet_price_min = this.md.get_data(`${pet_info["pet"]}.pet_prices.${pet_info["rarity"]}.min`, 0)
            if (pet_info["rarity"] != "CUSTOM_RARITY" && (pet_price_min === 0 || pet_price_max === 0)) {
                continue;
            };
            pet_profit += pet_info["levelled_pets"] * this.apply_ah_tax(pet_price_max, setup_data);
            pet_cost += pet_info["levelled_pets"] * pet_price_min;
            used_pet_prices[combined_pet_id] = [pet_price_min, pet_price_max, this.apply_ah_tax(pet_price_max, setup_data)];
            if (this.md.has_data_tag(pet_info["pet"], "dragon_egg_pet")) {
                continue;
            };
            if (pet_slot == "levelingpet" && setup_data["pet_exp_boost"] != "NONE") {
                pet_cost += pet_info["levelled_pets"] * (this.md.calculator_data[this.md.calculator_data[setup_data["pet_exp_boost"]]["rarity"]]["pet_item_scrub_cost"] + super_scrubber_price);
            };
            if (pet_slot != "levelingpet" && setup_data["expshareitem"]) {
                pet_cost += pet_info["levelled_pets"] * (this.md.calculator_data[this.md.calculator_data["PET_ITEM_EXP_SHARE"]["rarity"]]["pet_item_scrub_cost"] + super_scrubber_price);
            };
        };
        return [pet_profit, pet_cost, used_pet_prices];
    };

    get_finite_fuel_cost(minion_amount, minion_fuel, empty_time_seconds, setup_data) {
        let fuel_cost = 0.0;
        let needed_fuel = 0.0;
        if (setup_data["beacon"] != "NONE") {
            let cost_per_crystal = this.get_price(setup_data["beacon_fuel"], setup_data, "buy", "bazaar");
            fuel_cost += empty_time_seconds * cost_per_crystal / this.md.calculator_data[setup_data["beacon_fuel"]]["fuel_duration"] * Number(!(setup_data["free_fuel_beacon"]));
        };
        if (this.md.calculator_data[minion_fuel]["fuel_duration"] != -1) {
            let cost_per_fuel = this.get_price(minion_fuel, setup_data, "buy", "bazaar");
            needed_fuel = minion_amount * empty_time_seconds / this.md.calculator_data[minion_fuel]["fuel_duration"];
            fuel_cost += needed_fuel * cost_per_fuel;
        };
        return [fuel_cost, needed_fuel];
    };

    get_setup_cost(minion_type, minion_tier, minion_amount, minion_fuel, setup_pets, setup_data) {
        let cost_per_part = {};
        let extra_cost = {};

        // Single minion cost
        let cost_cache = {};
        let tiered_coin_cost = {};
        let tiered_extra_cost = {};
        let tier_loop = [...Array(minion_tier).keys()].map(x => x + 1);
        for (const tier of tier_loop) {
            tiered_coin_cost[tier] = 0.0;
            for (let [item, amount] of Object.entries(this.md.calculator_data[minion_type]["minion_costs"][String(tier)])) {
                if (!(item in this.md.calculator_data)) {
                    if (!(tier in tiered_extra_cost)) {
                        tiered_extra_cost[tier] = {};
                    };
                    tiered_extra_cost[tier][item] = amount;
                    continue;
                };
                if (!(item in cost_cache)) {
                    cost_cache[item] = this.get_price(item, setup_data, "buy", "bazaar");
                };
                tiered_coin_cost[tier] += amount * cost_cache[item];
            };
            if (tier != 1) {
                tiered_coin_cost[tier] += tiered_coin_cost[tier - 1];
            };
            if (tier - 1 in tiered_extra_cost) {
                if (!(tier in tiered_extra_cost)) {
                    tiered_extra_cost[tier] = {};
                };
                for (let [material, amount] of Object.entries(tiered_extra_cost[tier - 1])) {
                    if (!(material in tiered_extra_cost[tier])) {
                        tiered_extra_cost[tier][material] = 0;
                    };
                    tiered_extra_cost[tier][material] += amount;
                };
            };
        };
        if (this.huim.get_length(tiered_extra_cost) != 0) {
            extra_cost = tiered_extra_cost[minion_tier]
        };
        cost_per_part["minion"] = tiered_coin_cost[minion_tier];

        // Infinite fuel cost
        if (minion_fuel !== "NONE" && this.md.calculator_data[minion_fuel]["fuel_duration"] === -1) {
            cost_per_part["fuel"] = this.get_price(minion_fuel, setup_data, "buy", "bazaar");
        };

        // Hopper cost
        if (setup_data["hopper"] !== "NONE") {
            cost_per_part["hopper"] = this.get_price(setup_data["hopper"], setup_data, "buy", "bazaar");
        };

        // Internal minion upgrades cost
        if (setup_data["upgrade1"] !== "NONE") {
            cost_per_part["upgrade1"] = this.get_price(setup_data["upgrade1"], setup_data, "buy", "bazaar");
        };
        if (setup_data["upgrade2"] !== "NONE") {
            cost_per_part["upgrade2"] = this.get_price(setup_data["upgrade2"], setup_data, "buy", "bazaar");
        };

        // Infusion cost
        if (setup_data["infusion"]) {
            cost_per_part["infusion"] = this.get_price("MITHRIL_INFUSION", setup_data, "buy", "bazaar");
        };

        // Free Will costs
        let free_will_optimal_tier = 0;
        if (setup_data["free_will"]) {
            let free_will_price = this.get_price("FREE_WILL", setup_data, "buy", "bazaar");
            let postcard_sell_price = this.get_price("POSTCARD", setup_data, "sell", "ah");
            let tiered_free_will = {};
            for (const tier of tier_loop) {
                let free_wills_needed = 1 / (0.5 + 0.04 * (tier - 1));
                // for each failed Free Will we need another minion and we get a postcard
                // the last Free Will will not give a post card
                let free_wills_failed = free_wills_needed - 1;
                tiered_free_will[tier] = free_wills_failed * (tiered_coin_cost[tier] - postcard_sell_price) + free_wills_needed * free_will_price;
            };
            free_will_optimal_tier = Number(Object.keys(tiered_free_will).reduce((a, b) => tiered_free_will[a] < tiered_free_will[b] ? a : b));
            cost_per_part["free_will"] = tiered_free_will[free_will_optimal_tier];
        };

        // Storage Chest cost
        if (setup_data["chest"] != "NONE") {
            cost_per_part["chest"] = this.get_price(setup_data["chest"], setup_data, "buy", "bazaar");
        };
        
        // multiply by minion amount
        this.huim.deepmultiply(cost_per_part, minion_amount);
        this.huim.deepmultiply(extra_cost, minion_amount);

        // Beacon cost
        if (setup_data["beacon"] != "NONE") {
            cost_per_part["beacon"] = this.get_price(setup_data["beacon"], setup_data, "buy", "bazaar");
        };

        // Floating Crystal cost
        if (setup_data["crystal"] != "NONE") {
            cost_per_part["crystal"] = this.get_price(setup_data["crystal"], setup_data, "buy", "bazaar");
        };

        // Postcard cost
        if (setup_data["postcard"]) {
            cost_per_part["postcard"] = this.get_price("POSTCARD", setup_data, "buy", "ah");
        };

        // Potato Talisman cost
        if (setup_data["potato_accessory"] != "NONE") {
            cost_per_part["potato_accessory"] = this.get_price(setup_data["potato_accessory"], setup_data, "buy", "ah");
        };

        // Pet Item costs
        for (let pet_slot of Object.keys(setup_pets)) {
            if (this.md.has_data_tag(setup_pets[pet_slot]["pet"], "dragon_egg_pet")) {
                continue;
            };
            if (pet_slot == "levelingpet" && setup_data["pet_exp_boost"] !== "NONE") {
                cost_per_part["pet_exp_boost"] = this.get_price(setup_data["pet_exp_boost"], setup_data, "buy", "ah");
            } else if (setup_data["expshareitem"]) {
                if (!("expshareitem" in cost_per_part)) {
                    cost_per_part["expshareitem"] = 0;
                };
                cost_per_part["expshareitem"] += this.get_price("PET_ITEM_EXP_SHARE", setup_data, "buy", "bazaar");
            };
        };

        // Attribute costs
        if (setup_data["toucan_attribute"] != 0) {
            cost_per_part["toucan_attribute"] = this.md.calculator_data["EPIC"]["attribute_shards"][String(setup_data["toucan_attribute"])] * this.get_price("SHARD_TOUCAN", setup_data, "buy", "bazaar");
        };
        if (setup_data["falcon_attribute"] != 0) {
            cost_per_part["falcon_attribute"] = this.md.calculator_data["RARE"]["attribute_shards"][String(setup_data["falcon_attribute"])] * this.get_price("SHARD_FALCON", setup_data, "buy", "bazaar");
        };


        let total_cost = Object.values(cost_per_part).reduce((partialSum, a) => partialSum + a, 0);
        return [total_cost, extra_cost, free_will_optimal_tier, cost_per_part];
    };

    async calculate(inGUI=false, setup_data=null, return_outputs=false) {
        if (inGUI === true) {
            this.statusC.style.background = "yellow";

            this.huim.clear_object(this.add_ons_output_container.get());
            this.add_ons_output_container.set_ui();
            for (let add_on_name of this.add_ons_auto_run["pre"]) {
                if (this.huim.get_value(`${add_on_name}_auto_run`)) {
                    await this.add_ons_list[add_on_name]["function"]();
                };
            };
            for (let add_on_name of this.add_ons_auto_run["replace"]) {
                if (this.huim.get_value(`${add_on_name}_auto_run`)) {
                    await this.add_ons_list[add_on_name]["function"]();
                    this.statusC.style.background = "green";
                    return;
                };
            };
        };
        if (setup_data === null) {
            setup_data = this.huim.mass_get(this.md.id_order, false, true);
        };
        if (inGUI === true && this.API_auto_update.get()) {
            // auto update API
            await this.update_prices(false, inGUI);
            for (const pet_slot of ["levelingpet", "expsharepet", "expsharepetslot2", "expsharepetslot3"]) {
                await this.update_pet_price(setup_data[pet_slot], setup_data[pet_slot + "_rarity"]);
            };
        };


        // extracting often used minion constants
        let minion_type = setup_data["minion"];
        let minion_tier = setup_data["miniontier"];
        let minion_amount = setup_data["amount"];
        let minion_fuel = setup_data["fuel"];
        let afk_toggle = setup_data["afk"];

        // create shared lists
        let setup_notes = {};
        let drops_list = {};
        let outputs = {};

        if (setup_data["custom_upgrade_toggle"]) {
            setup_notes["Custom Inputs"] = "Custom Upgrade is active";
        };

        // Enchanted Clock uses offline calculations, but you can be on the island when using it to apply boosts that require a loaded island.
        // This clock_override replaces afk_toggle for these boosts
        let clock_override = false;
        if (setup_data["enchanted_clock"] && afk_toggle) {
            afk_toggle = false;
            clock_override = true;
        };

        // get upgrade info
        let [upgrades, upgrade_effects] = this.get_upgrade_info(minion_fuel, drops_list, setup_data);

        // adding up minion speed bonus
        let speed_boost = this.get_speed_boosts(minion_type, upgrades, upgrade_effects, afk_toggle, clock_override, setup_data);

        // multiply up minion drop bonus
        let drop_multiplier = this.get_drop_multiplier(upgrades, afk_toggle, setup_data);

        // AFKing and Special Layouts influences
        let actions_per_harvest = this.get_actions_per_harvest(minion_type, upgrades, afk_toggle, setup_data);

        // AFK loot table changes
        this.update_loot_table(minion_type, upgrades, upgrade_effects, afk_toggle, setup_data);

        // calculate final minion speed
        let seconds_per_action = this.get_seconds_per_action(minion_type, minion_tier, minion_fuel, speed_boost, setup_data);

        // time calculations
        let [empty_time_seconds, timeratio, empty_time, scaled_time] = this.get_time_constants(seconds_per_action, actions_per_harvest, setup_data);

        // harvests per time
        let harvests_per_time = this.get_harvests_per_time(empty_time_seconds, actions_per_harvest, seconds_per_action, setup_data);
        outputs["harvests"] = minion_amount * harvests_per_time
        // drop multiplier online/offline mode
        if (!(afk_toggle)) {
            harvests_per_time *= drop_multiplier;
            drop_multiplier = 1;
        };

        // base drops
        this.get_base_drops(drops_list, upgrade_effects, minion_type, harvests_per_time, drop_multiplier);

        // upgrade drops
        this.get_upgrade_drops(drops_list, upgrade_effects, minion_type, minion_tier, drop_multiplier, upgrades, harvests_per_time, afk_toggle, empty_time_seconds, seconds_per_action, setup_data);

        // Inferno minion fuel drops
        this.get_inferno_drops(drops_list, upgrades, upgrade_effects, minion_type, minion_tier, minion_fuel, drop_multiplier, harvests_per_time, empty_time_seconds, afk_toggle, setup_data);

        // Apply compactors
        let compacted_items = this.get_compacted_drops(drops_list, upgrade_effects, afk_toggle);

        // storage calculations
        let available_storage = this.get_available_storage(minion_type, minion_tier, setup_data);
        let used_storage = this.get_used_storage(drops_list);
        let fill_time = this.get_fill_time(minion_type, available_storage);
        
        // multiply drops by minion amount
        // all processes as calculated above should be linear with minion amount
        this.huim.deepmultiply(drops_list, minion_amount);

        // convert items into coins and xp
        // while keeping track where items get sold
        // it makes a list of all prices and takes the one that matches the choice of sellLoc
        let [sell_location, hopper_multiplier] = this.get_sell_location(setup_data);
        // Collection
        let collections = this.get_collections(drops_list);
        // Coins
        let [item_profit, per_item_profit, per_item_sell_location] = this.get_item_profit(sell_location, hopper_multiplier, drops_list, setup_data);
        // XP
        let skill_xp = this.get_skill_xp(drops_list, setup_data);

        // Check for over-compacting
        this.get_over_compacting(sell_location, compacted_items, per_item_sell_location, setup_notes, setup_data);

        // Pet leveling
        let setup_pets = this.get_pets_levelled(skill_xp, setup_data)
        let [pet_profit, pet_cost, used_pet_prices] = this.get_pet_profit(setup_pets, setup_data);

        // calculating beacon and limited fuel cost
        let [fuel_cost, needed_fuel] = this.get_finite_fuel_cost(minion_amount, minion_fuel, empty_time_seconds, setup_data);

        // total profit
        let total_profit = item_profit + pet_profit - pet_cost - fuel_cost;

        // Setup cost
        let [total_cost, extra_cost, free_will_optimal_tier, cost_per_part] = this.get_setup_cost(minion_type, minion_tier, minion_amount, minion_fuel, setup_pets, setup_data);

        // Construct ID
        let setup_ID = this.construct_id(setup_data);

        // Get minion notes
        if ("notes" in this.md.calculator_data[minion_type]) {
            Object.assign(setup_notes, this.md.calculator_data[minion_type]["notes"]);
        };

        // collect outputs
        Object.assign(outputs, {
            "pet_profit": pet_profit,
            "pet_cost": pet_cost,
            "itemtype_profit": per_item_profit,
            "items": drops_list,
            "collections": collections,
            "item_profit": item_profit,
            "xp": skill_xp,
            "fuelcost": fuel_cost,
            "total_profit": total_profit,
            "fuelamount": needed_fuel,
            "pets_levelled": {},
            "time_seconds": empty_time_seconds
        });
        for (let pet_slot of Object.keys(setup_pets)) {
            outputs["pets_levelled"][pet_slot] = setup_pets[pet_slot]["levelled_pets"];
        };

        this.huim.deepmultiply(outputs, timeratio);
        outputs["fuelamount"] = Math.ceil(outputs["fuelamount"] / minion_amount) * minion_amount;
        Object.assign(outputs, {
            "available_storage": available_storage,
            "item_sell_loc": per_item_sell_location,
            "ID_container": [setup_ID],
            "calculated_ID": setup_ID,
            "extracost": extra_cost,
            "setupcost": total_cost,
            "setupcost_breakdown": cost_per_part,
            "filltime": fill_time,
            "used_storage": used_storage,
            "empty_time": empty_time,
            "scaled_time": scaled_time,
            "actiontime": seconds_per_action,
            "notes": setup_notes,
            "used_pet_prices": used_pet_prices,
            "optimal_tier_free_will": free_will_optimal_tier,
        });

        // Update GUI
        if (inGUI === true) {
            this.huim.mass_set(outputs, false, true);
            for (let add_on_name of this.add_ons_auto_run["post"]) {
                if (this.huim.get_value(`${add_on_name}_auto_run`)) {
                    this.add_ons_list[add_on_name]["function"]();
                };
            };
            this.statusC.style.background = "green";
        };
        if (return_outputs) {
            return outputs;
        };
        return;
    };

    async init_prices() {
        let raw_bazaar_data = await this.huim.call_API("https://api.hypixel.net/v2/skyblock/bazaar", "Hypixel Bazaar API");
        if (!("success" in raw_bazaar_data) || raw_bazaar_data["success"] === false) {
            console.log("ERROR: Hypixel Bazaar API call was unsuccessful");
            return;
        };

        for (let item_id in this.md.calculator_data) {
            if (item_id in raw_bazaar_data["products"]) {
                this.bazaar_items.push(item_id);
            } else if ("recipe" in this.md.calculator_data[item_id]) {
                this.recipe_items.push(item_id);
            } else if (this.md.has_data_tag(item_id, "auction_price")) {
                this.AH_items.push(item_id);
            };
        };
    };

    async update_bazaar_prices() {
        this.bazaar_update_txt.set_ui("Loading...");
        let raw_bazaar_data = await this.huim.call_API("https://api.hypixel.net/v2/skyblock/bazaar", "Hypixel Bazaar API");
        if (!("success" in raw_bazaar_data) || raw_bazaar_data["success"] === false) {
            console.log("ERROR: Hypixel Bazaar API call was unsuccessful");
            return;
        };
        let top_percent = 0.1;
        for (const item_id of this.bazaar_items) {
            if (!(item_id in raw_bazaar_data["products"])) {
                continue;
            };
            for (let action of ["buy", "sell"]) {
                let top_amount = top_percent * raw_bazaar_data["products"][item_id][`${action}_summary`].map(x => x["amount"]).reduce((partialSum, a) => partialSum + a, 0);
                if (top_amount === 0) {
                    this.md.set_data(item_id + `.prices.${action}Price`, 0);
                    if (!("npc" in this.md.calculator_data[item_id]["prices"])) {
                        console.log(`BAZAAR: no ${action} supply for ${item_id}`);
                    };
                    continue;
                };
                let counter = top_amount;
                let top_sum = 0;
                for (let order of raw_bazaar_data["products"][item_id][`${action}_summary`]) {
                    if (counter <= 0) {
                        break;
                    };
                    if (counter >= order["amount"]) {
                        top_sum += order["amount"] * order["pricePerUnit"];
                        counter -= order["amount"];
                    } else {
                        top_sum += counter * order["pricePerUnit"];
                        counter = 0;
                        break;
                    };
                };
                let top_percent_avg_price = top_sum / top_amount;
                let top_price = raw_bazaar_data["products"][item_id][`${action}_summary`][0]["pricePerUnit"];
                if (top_price / top_percent_avg_price >= 2.5) {
                    this.md.set_data(`${item_id}.prices.${action}Price`, top_price);
                    console.log(`BAZAAR: bottom heavy ${action} supply for ${item_id}, taking top order price`);
                } else {
                    this.md.set_data(`${item_id}.prices.${action}Price`, top_percent_avg_price);
                };
            };
        };
        this.bazaar_update_txt.set(this.huim.format_date(raw_bazaar_data["lastUpdated"]));
        this.bazaar_update_txt.set_ui()
    };

    update_recipe_price(item_id) {
        if (!(item_id in this.md.calculator_data)) {
            console.log(`ERROR: ${item_id} not in calculator data`);
            return;
        };
        if (!("recipe" in this.md.calculator_data[item_id])) {
            console.log(`ERROR: ${item_id} is not a recipe item`);
            return;
        };
        this.md.set_data(item_id + ".prices.buyPrice", 0);
        this.md.set_data(item_id + ".prices.sellPrice", 0);
        for (let [material_id, amount] of Object.entries(this.md.calculator_data[item_id]["recipe"])) {
            if (this.md.has_data_tag(material_id, "auction_price")) {
                this.md.calculator_data[item_id]["prices"]["buyPrice"] += amount * this.md.calculator_data[material_id]["prices"]["ah"];
                this.md.calculator_data[item_id]["prices"]["sellPrice"] += amount * this.md.calculator_data[material_id]["prices"]["ah"];
                continue;
            };
            this.md.calculator_data[item_id]["prices"]["buyPrice"] += amount * this.md.calculator_data[material_id]["prices"]["buyPrice"];
            this.md.calculator_data[item_id]["prices"]["sellPrice"] += amount * this.md.calculator_data[material_id]["prices"]["sellPrice"];
        };
        return;
    };

    async update_auction_prices() {
        let raw_auction_data = await this.huim.call_API("https://sky.coflnet.com/api/prices/neu", "SkyCofl AH API");
        for (const item_id of this.AH_items) {
            let price = 0;
            if (item_id in raw_auction_data) {
                price = raw_auction_data[item_id];
            } else {
                let raw_auction_bin_data = await this.huim.call_API("https://sky.coflnet.com/api/item/price/" + item_id + "/bin", `SkyCofl AH BIN API: ${item_id}`);
                price = (raw_auction_bin_data["lowest"] + raw_auction_bin_data["secondLowest"]) / 2;
            };
            this.md.set_data(item_id + ".prices.ah", price);
        };
        return;
    };

    async update_prices(cooldown_warning=true, in_gui=true) {
        if (Date.now() - this.API_timer < this.API_cooldown.get() * 1000 && this.API_timer !== 0) {
            if (cooldown_warning) {
                console.log("API: API is on cooldown");
            };
            return;
        };
        this.API_timer = Date.now();  // milliseconds
        console.log("API: Updating Bazaar prices");
        let background_color_storage;
        if (in_gui) {
            background_color_storage = this.statusC.style.background;
            this.statusC.style.background = "aqua";
        };
        await this.update_bazaar_prices();
        console.log("API: Updating Auction House prices");
        await this.update_auction_prices();
        console.log("API: Updating Recipe prices");
        for (const item_id of this.recipe_items) {
            this.update_recipe_price(item_id);
        };
        if (in_gui) {
            this.statusC.style.background = background_color_storage;
        };
        return;
    };

    async update_pet_price(pet_ID, rarity) {
        if (this.md.has_data_tag(pet_ID, "no_ah_api")) {
            return;
        };
        if (Date.now() - this.md.get_data(pet_ID + ".pet_prices." + rarity + ".last_updated", 0) < this.pet_API_cooldown.get() * 1000) {
            console.log(`${pet_ID} ${rarity} price update is on cooldown`);
            return;
        };
        let level_ranges = { "min": "1", "max": "100" };
        let api_end_point = "https://sky.coflnet.com/api/item/price/";
        let api_pet_id;
        if (this.md.has_data_tag(pet_ID, "dragon_egg_pet")) {
            api_pet_id = pet_ID.replaceAll("_EGG", "");
            level_ranges["max"] = "100-103";
        } else if (this.md.has_data_tag(pet_ID, "hatched_dragon_pet")) {
            api_pet_id = pet_ID.replaceAll("_HATCHED", "");
            level_ranges["min"] = "100-103";
            level_ranges["max"] = "200";
        } else {
            api_pet_id = pet_ID;
        };
        if (this.md.has_data_tag(pet_ID, "dragon_pet")) {
            level_ranges["max"] = "200";
        };
        let api_bin = "/bin";
        let api_static_filters = "?filters[Rarity]=" + rarity + "&filters[Candy]=0&filters[PetItem]=NOT_TIER_BOOST&filters[PetLevel]=";
        let results = {"min": 0, "max": 0};
        for (let [level_type, level_range] of Object.entries(level_ranges)) {
            let raw_auction_data = await this.huim.call_API(api_end_point + api_pet_id + api_bin + api_static_filters + level_range, `SkyCofl pet AH BIN API: ${api_pet_id}`);
            let lowest_price = raw_auction_data["lowest"];
            let second_lowest_price = raw_auction_data["secondLowest"];
            if (lowest_price === 0 || second_lowest_price === 0) {
                // fall back to average of last 2 days if not enough BINs are found
                raw_auction_data = await this.huim.call_API(api_end_point + api_pet_id + api_static_filters + level_range, `SkyCofl pet AH API: ${api_pet_id}`);
                results[level_type] = raw_auction_data["mean"]
            } else {
                results[level_type] = (lowest_price + second_lowest_price) / 2;
            };
        };
        if (results["min"] != 0) {
            this.md.set_data(`${pet_ID}.pet_prices.${rarity}.min`, results["min"]);
        };
        if (results["max"] != 0) {
            this.md.set_data(`${pet_ID}.pet_prices.${rarity}.max`, results["max"]);
        };
        this.md.calculator_data[pet_ID]["pet_prices"][rarity]["last_updated"] = Date.now();
        this.md.instance_data[`${pet_ID}.pet_prices.${rarity}`] = null;
        return;
    };

    collect_add_on_output(output_name, output_str) {
        this.add_ons_output_container.get()[output_name] = output_str;
        this.add_ons_output_container.set_ui();
        return;
    };

    edit_settings(new_settings) {
        for (let [setting, setting_val] of Object.entries(new_settings)) {
            this.var_dict[setting].set(setting_val);
        };
        this.huim.update_color_palette();
        if (new_settings["API_cooldown"] < 60) {
            console.log("WARNING: API Cooldown may not be lower than 60 seconds");
            this.API_cooldown.set(60);
        };
        if (new_settings["pet_API_cooldown"] < 60) {
            this.pet_API_cooldown.set(60);
            console.log("WARNING: Pet API Cooldown may not be lower than 60 seconds");
        };
        this.huim.shorthand_number_outputs = new_settings["number_shorthand"];
    };

    save_calculator_data() {
        return;
    };
};

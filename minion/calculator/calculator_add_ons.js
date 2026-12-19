
class Calc_add_ons {
    constructor(calculator) {
        this.calc = calculator;

        let collections_list = Object.fromEntries(Object.values(this.calc.md.calculator_data).filter((item_data) => "collection" in item_data).map((item_data) => [this.calc.md.get_display(item_data["collection"]), item_data["collection"]]));

        this.calc.huim.new_edit_vars("basic_minion_loop", {
            "setup_cost_limit": {"dtype": "string", "display": "Setup Cost Limit", "initial": 0, "options": null, "parsing": x => this.calc.huim.format_str_to_number(x)},
            "auto_crystal": {"dtype": "boolean", "display": "Automatic Crystal", "initial": true, "options": null},
            "auto_afkpet": {"dtype": "boolean", "display": "Automatic AFK Pet", "initial": true, "options": null},
            "markdown_output": {"dtype": "boolean", "display": "Markdown Output", "initial": true, "options": null}
        }, (results) => this.basic_minion_loop.bind(this)(results));
        this.calc.huim.new_edit_vars("inferno_minion_loop", {
            "setup_cost_limit": {"dtype": "string", "display": "Setup Cost Limit", "initial": 0, "options": null, "parsing": x => this.calc.huim.format_str_to_number(x)},
            "amount_limit": {"dtype": "string", "display": "Minion Amount Limit", "initial": 33, "options": null, "parsing": this.calc.huim.function_composition(Math.floor, x => this.calc.huim.format_str_to_number(x))},
            "markdown_output": {"dtype": "boolean", "display": "Markdown Output", "initial": true, "options": null}
        }, (results) => this.inferno_minion_loop.bind(this)(results));
        this.calc.huim.new_edit_vars("collection_maxing", {
            "collection": {"dtype": "string", "display": "Collection", "initial": "Cobblestone", "options": Object.keys(collections_list), "parsing": (col) => collections_list[col]},
            "collection_amount": {"dtype": "string", "display": "Collection amount", "initial": "max", "options": null, "parsing": (text) => text.toLowerCase() === "max" ? "max" : this.calc.huim.format_str_to_number(text)},
            "sort_by": {"dtype": "string", "display": "Sort By", "initial": "Fastest Time", "options": ["Fastest Time", "Lowest Setup Cost", "Lowest Total Cost"]},
            "time_limit": {"dtype": "string", "display": "Time Limit", "initial": 0, "options": null, "parsing": x => this.calc.huim.format_str_to_number(x)},
            "time_limit_unit": {"dtype": "string", "display": "Time Limit Unit", "initial": "Days", "options": this.calc.md.input_options["time_unit"]},
            "setup_cost_limit": {"dtype": "string", "display": "Setup Cost Limit", "initial": 0, "options": null, "parsing": x => this.calc.huim.format_str_to_number(x)},
            "amount_limit": {"dtype": "string", "display": "Minion Amount Limit", "initial": 33, "options": null, "parsing": this.calc.huim.function_composition(Math.floor, x => this.calc.huim.format_str_to_number(x))},
            "markdown_output": {"dtype": "boolean", "display": "Markdown Output", "initial": true, "options": null}
        }, (results) => this.collection_maxing.bind(this)(results));
        this.calc.huim.new_edit_vars("partial_setup_cost", Object.fromEntries(Array.from(Object.entries({"minion": "Minion", "fuel": "Fuel", "hopper": "Hopper", "upgrade1": "Upgrade 1", "upgrade2": "Upgrade 2", "infusion": "Infusion", "free_will": "Free Will", "chest": "Chest", "beacon": "Beacon", "crystal": "Crystal", "postcard": "Postcard", "potato_accessory": "Potato Accessory","pet_exp_boost": "Pet EXP Boost","expshareitem": "EXP Share Item","toucan_attribute": "Toucan Shards","falcon_attribute": "Falcon Shards"}), entry => [entry[0], {"dtype": "boolean", "display": entry[1], "initial": true, "options": null}])), (results) => this.partial_setup_cost.bind(this)(results));
        this.calc.huim.new_edit_vars("manual_harvesting", {"magic_find": {"dtype": "string", "display": "Magic Find", "initial": 0, "options": null, "parsing": x => this.calc.huim.format_str_to_number(x)}}, (results) => this.manual_harvesting.bind(this)(results))

        this.output_order_inputs = {
            "Upgrades: ": { "": new Set(["fuel", "hopper", "upgrade1", "upgrade2", "chest", "beacon", "crystal", "postcard", "infusion", "free_will"])},
            "-# ": ["unique_farming_minions", "custom_upgrade_toggle"],
            "Beacon Info": {"\n> ": ["beacon_fuel", "free_fuel_beacon"]},
            "Inferno Info": {"\n> ": ["inferno_grade", "inferno_distillate", "inferno_eyedrops", "rising_celsius_override"]},
            "afk": {"%\n> ": [["afkpet_rarity", "afkpet"]],
                    " lvl ": new Set(["afkpet_lvl"]),
                    "\n> ": ["enchanted_clock", "special_layout", "potato_accessory"]},
            "Wisdoms": {"\n> ": ["combat_wisdom", "mining_wisdom", "farming_wisdom", "fishing_wisdom", "foraging_wisdom", "alchemy_wisdom"]},
            "Mayor Perks": {"\n> ": Object.keys(this.calc.md.mayor_perks)},
            "Leveling pet: ": {
                "%": [["levelingpet_rarity", "levelingpet"]],
                "\n> ": ["pet_growth", "falcon_attribute", "pet_exp_boost", "taming", "toucan_attribute", "expshareitem"],
                "%\n> Exp Share Pets: ": [["expsharepet_rarity", "expsharepet"], ["expsharepetslot2_rarity", "expsharepetslot2"], ["expsharepetslot3_rarity", "expsharepetslot3"]]
            },
            "used_pet_prices": null,
            "": {"": ["sell_loc", "bazaar_update_txt", "bazaar_sell_type", "bazaar_buy_type", "bazaar_taxes", "bazaar_flipper", "sell_form"]},
        };

        this.add_ons_data = {
            "Minion Crafting": {"function": this.craft_material_amount.bind(this), "auto_run": "post"},
            "Crystal and Pet": {"function": () => {this.calc.template.set_ui("Crystal and Pet"); this.calc.load_template()}, "auto_run": "pre"},
            "Dragon Pet Source Prices": {"function": this.dragon_source_prices.bind(this), "auto_run": "pre"},
            "Partial Setup Cost": {"function": this.partial_setup_cost_inputs.bind(this), "auto_run": "post"},
            "Days to Repay Setup": {"function": this.setup_repay_time.bind(this), "auto_run": "post"},
            "Basic Minion Loop": {"function": this.basic_minion_loop_inputs.bind(this), "auto_run": "replace"},
            "Bad Luck Inferno": {"function": this.bad_luck_inferno.bind(this), "auto_run": "post"},
            "Inferno Minion Loop": {"function": this.inferno_minion_loop_inputs.bind(this), "auto_run": "replace"},
            "Collection Maxing": {"function": this.collection_maxing_inputs.bind(this), "auto_run": "replace"},
            "Manual Harvesting": {"function": this.manual_harvesting_inputs.bind(this), "auto_run": "replace"},
        };
    };

    craft_material_amount() {
        let setup_data = this.calc.huim.mass_get(["minion", "miniontier", "amount"]);
        const materials = this.calc.md.minion_cost_sum(setup_data["minion"], setup_data["miniontier"]);
        const extra_costs_string = this.calc.extracost.get(true);
        let materials_string = Object.keys(materials).filter(material => material in this.calc.md.calculator_data).map(material => `${materials[material] * setup_data["amount"]} ${this.calc.md.get_display(material)}`).join(", ");
        if (extra_costs_string !== "None") {
            materials_string += ", " + extra_costs_string;
        };
        this.calc.collect_add_on_output("Minion Crafting Materials", materials_string);
        return;
    };

    async dragon_source_prices() {
        let dragon_pet_recipes = {
            "PET_GOLDEN_DRAGON": {
                "COIN": 500000000,
                "ENCHANTED_GOLD_BLOCK": 50,
                "PERFECT_AMETHYST_GEM": 1,
                "PERFECT_JADE_GEM": 1,
                "PERFECT_SAPPHIRE_GEM": 1,
                "PERFECT_AMBER_GEM": 1,
                "PERFECT_TOPAZ_GEM": 1
            },
            "PET_JADE_DRAGON": {
                "COIN": 500000000,
                "STARLYN_PRIZE": 20,
                "FIGSTONE": 64,
                "MANGCORE": 64,
                "HELIXIS": 64,
            },
            "PET_ROSE_DRAGON": {
                "COIN": 500000000,
                "COPPER": 20000,
                "CONDENSED_HELIANTHUS": 5,
                "GLASSCORN": 1,
                "DEVOURER": 1,
                "ALL_IN_ALOE": 1,
                "PHANTOMLEAF": 1,
                "TIMESTALK": 1,
            }
        };
        let setup_data = this.calc.huim.mass_get(this.calc.md.id_order, false, true);
        let coins_per_copper = [];
        for (let [mutation, base_copper] of Object.entries({ "ALL_IN_ALOE": 2300, "PHANTOMLEAF": 1500, "ZOMBUD": 500, "FLESHTRAP": 180 })) {
            coins_per_copper.push((this.calc.get_price(mutation, setup_data, "buy", "bazaar") + base_copper * 2000) / (base_copper * 1.6));
        };
        this.calc.md.calculator_data["COPPER"]["prices"]["custom"] = Math.min(...coins_per_copper);

        let updated_pets = [];
        for (let pet_slot of ["levelingpet", "expsharepet", "expsharepetslot2", "expsharepetslot3"]) {
            if (!(this.calc.md.has_data_tag(setup_data[pet_slot], ["dragon_pet", "dragon_egg_pet"]))) {
                continue;
            };
            if (updated_pets.includes(setup_data[pet_slot])) {
                continue;
            };
            await this.calc.update_pet_price(setup_data[pet_slot], setup_data[pet_slot + "_rarity"]);
            updated_pets.push(setup_data[pet_slot]);
            let dragon_base_id = setup_data[pet_slot].replaceAll("_EGG", "");
            let source_cost = 0;
            for (let [item_id, amount] of Object.entries(dragon_pet_recipes[dragon_base_id])) {
                source_cost += amount * this.calc.get_price(item_id, setup_data, "buy", "bazaar");
            };
            this.calc.md.calculator_data[setup_data[pet_slot]]["pet_prices"][setup_data[pet_slot + "_rarity"]]["min"] = source_cost;
        };
        return;
    };

    setup_repay_time() {
        // Outputs the time (in days) it take for a setup to repay itself
        let setup_data = this.calc.huim.mass_get(["time_seconds", "setupcost", "total_profit"]);
        let setupcost = setup_data["setupcost"];
        let profit = setup_data["total_profit"];
        if (profit < 0) {
            this.calc.collect_add_on_output("Setup Repay Time", "Negative profit, cannot repay");
            return;
        };
        let profitpersecond = profit / setup_data["time_seconds"];
        let repay_time_s = setupcost / profitpersecond;
        if (profitpersecond === Infinity || repay_time_s === Infinity) {
            this.calc.collect_add_on_output("Setup Repay Time", "Division by zero");
            return;
        };
        let repay_time = GUI.round_number(repay_time_s / 86400);
        this.calc.collect_add_on_output("Setup Repay Time", `${repay_time} Days`);
        return;
    };

    async basic_minion_loop(results) {
        let setup_data = this.calc.huim.mass_get(this.calc.md.id_order, false, true);
        let cost_filter = results["setup_cost_limit"];
        if (cost_filter === 0) {
            cost_filter = Infinity;
        };
        let auto_crystal = results["auto_crystal"];
        let auto_afkpet = results["auto_afkpet"];
        let markdown_output = results["markdown_output"];
        let calculated_setup_profits = {};
        let calculated_setup_costs = {};
        const loop_minion_skip = ["CUSTOM_MINION"];
        const loop_minion_smelting = ["IRON_MINION", "GOLD_MINION", "CACTUS_MINION"];
        let super_compactor = false;
        if (["SUPER_COMPACTOR_3000", "DWARVEN_COMPACTOR"].includes(setup_data["upgrade1"])) {
            super_compactor = true;
        };
        if (["SUPER_COMPACTOR_3000", "DWARVEN_COMPACTOR"].includes(setup_data["upgrade2"])) {
            super_compactor = true;
            setup_data["upgrade2"] = setup_data["upgrade1"];
            setup_data["upgrade1"] = "SUPER_COMPACTOR_3000";
        };
        
        const upgrades = [setup_data["upgrade1"], setup_data["upgrade2"]]
        let outputs;
        for (const loop_minion of this.calc.md.input_options["minion"]) {
            if (loop_minion_skip.includes(loop_minion)) {
                continue;
            };
            if (upgrades.includes("CORRUPT_SOIL") && !(this.calc.md.has_data_tag(loop_minion, "mob_minion"))) {
                continue;
            };
            setup_data["minion"] = loop_minion;
            setup_data["miniontier"] = this.calc.md.max_tier_minion(setup_data["minion"]);
            if (super_compactor) {
                if (loop_minion_smelting.includes(loop_minion)) {
                    setup_data["upgrade1"] = "DWARVEN_COMPACTOR";
                } else {
                    setup_data["upgrade1"] = "SUPER_COMPACTOR_3000";
                };
            };
            let auto_crystal_and_pet;
            if (auto_crystal || auto_afkpet) {
                auto_crystal_and_pet = this.calc.md.crystal_and_pet(setup_data["minion"], true);
            };
            if (auto_crystal) {
                setup_data["crystal"] = auto_crystal_and_pet["crystal"];
            };
            if (auto_afkpet) {
                setup_data["afkpet"] = auto_crystal_and_pet["afkpet"];
                setup_data["afkpet_lvl"] = auto_crystal_and_pet["afkpet_lvl"];
            };
            outputs = await this.calc.calculate(false, setup_data, true);
            if (outputs["setupcost"] < cost_filter) {
                calculated_setup_profits[loop_minion] = outputs["total_profit"];
                calculated_setup_costs[loop_minion] = outputs["setupcost"];
            };
        };
        if (this.calc.huim.get_length(calculated_setup_profits) === 0) {
            this.calc.collect_add_on_output("Basic Minion Loop", "No setups pass the cost filter");
            return;
        };
        Object.assign(setup_data, Object.fromEntries(Array.from(Object.entries(this.calc.decode_id(outputs["calculated_ID"])), (entry) => [entry[0], this.calc.var_dict[entry[0]].formatting_function === null ? entry[1] : this.calc.var_dict[entry[0]].formatting_function(entry[1])])));
        setup_data["used_pet_prices"] = this.calc.used_pet_prices.formatting_function(outputs["used_pet_prices"]);
        setup_data["bazaar_update_txt"] = this.calc.bazaar_update_txt.get();
        let text_output_order = JSON.parse(JSON.stringify(this.output_order_inputs));
        if (auto_crystal) {
            text_output_order["Upgrades: "][""].delete("crystal");
        };
        if (auto_afkpet) {
            text_output_order["afk"]["%\n> "][0].splice(1, 1);
        };
        let output_str = this.calc.text_output(setup_data, {}, text_output_order, markdown_output, false);
        if (markdown_output) {
            if (auto_crystal) {
                output_str += "\nAutomatic Crystal: `True`";
            };
            if (auto_afkpet) {
                output_str += "\nAutomatic AFK Pet: `True`";
            };
            output_str += "\n```";
        } else {
            if (auto_crystal) {
                output_str += "\nAutomatic Crystal: True";
            };
            if (auto_afkpet) {
                output_str += "\nAutomatic AFK Pet: True";
            };
            output_str += "\n";
        };
        output_str += `\nMinion: profit, setup cost (limit: ${this.calc.huim.format_number_to_string(cost_filter)})`;
        for (let i = 1; i <= 10; i++) {
            if (this.calc.huim.get_length(calculated_setup_profits) === 0) {
                break;
            };
            let top_minion = Object.keys(calculated_setup_profits).reduce((a, b) => calculated_setup_profits[a] > calculated_setup_profits[b] ? a : b);
            output_str += "\n" + this.calc.md.get_display(top_minion) + ": " + this.calc.huim.format_number_to_string(calculated_setup_profits[top_minion]) + ", " + this.calc.huim.format_number_to_string(calculated_setup_costs[top_minion]);
            delete calculated_setup_profits[top_minion];
        };
        if (markdown_output) {
            output_str += "\n```";
        };
        output_str += "\n";
        if (this.calc.output_to_clipboard.get()) {
            try {
                navigator.clipboard.writeText(output_str);
            } catch (error) {
                if (error.name === "NotAllowedError") {
                    console.log("Not allowed to write to clipboard.");
                } else {
                    console.log("Unknown Error", error);
                };
            };
        };
        console.log(output_str);
        this.calc.collect_add_on_output("Basic Minion Loop", "See console (F12)");
        return;
    };

    bad_luck_inferno(setup_data=null, outputs=null, return_value=false) {
        // Outputs the profit of the common Hypergolic drops and the price per Inferno Vertex
        if (setup_data === null) {
            setup_data = this.calc.huim.mass_get(["fuel", "inferno_grade", "bazaar_buy_type", "bazaar_sell_type", "bazaar_taxes", "bazaar_flipper", ...Object.keys(this.calc.md.mayor_perks)]);
            outputs = this.calc.huim.mass_get(["total_profit", "itemtype_profit", "harvests"]);
        };
        if (setup_data["fuel"] != "INFERNO_FUEL") {
            this.calc.collect_add_on_output("Bad Luck Inferno", "No Inferno Minion Fuel Found");
            return;
        };
        let total_profit = outputs["total_profit"];
        if (setup_data["inferno_grade"] != "HYPERGOLIC_GABAGOOL") {
            if (return_value) {
                return total_profit;
            };
            this.calc.collect_add_on_output("Bad Luck Inferno", "No Hypergolic Items Found");
            return;
        };
        let item_type_profit = outputs["itemtype_profit"];
        let no_rng_profit_average = total_profit - item_type_profit["INFERNO_APEX"] - item_type_profit["REAPER_PEPPER"] - item_type_profit["GABAGOOL_THE_FISH"];
        if (return_value) {
            return no_rng_profit_average;
        };
        const prediction_interval_size = 1.96;  // for 95% of cases within the interval, https://en.wikipedia.org/wiki/Prediction_interval#Known_mean,_known_variance
        let interval_radius_vertex_amount = prediction_interval_size * Math.sqrt(outputs["harvests"] * this.calc.md.get_data("INFERNO_FUEL.data.drops.INFERNO_VERTEX") * (1 - this.calc.md.get_data("INFERNO_FUEL.data.drops.INFERNO_VERTEX")));
        let per_vertex = this.calc.get_price("INFERNO_VERTEX", setup_data, "sell", "bazaar");
        let interval_min = no_rng_profit_average - per_vertex * interval_radius_vertex_amount
        let interval_max = no_rng_profit_average + per_vertex * interval_radius_vertex_amount
        this.calc.collect_add_on_output("Bad Luck Inferno Profit", `average: ${this.calc.huim.format_number_to_string(no_rng_profit_average)}, 95% of cases: ${this.calc.huim.format_number_to_string(interval_min)} -- ${this.calc.huim.format_number_to_string(interval_max)}, average (no Vertexes): ${this.calc.huim.format_number_to_string(no_rng_profit_average - item_type_profit["INFERNO_VERTEX"])}`);
        return;
    };

    async inferno_minion_loop(results) {
        let setup_data = this.calc.huim.mass_get(this.calc.md.id_order, false, true);
        let calculated_setup_profits = {};
        let calculated_setup_bad_luck_profits = {};
        let calculated_setup_costs = {};
    
        let cost_filter = results["setup_cost_limit"];
        if (cost_filter === 0) {
            cost_filter = Infinity;
        };
        let minion_amount_limit = results["amount_limit"];
        if (minion_amount_limit < 1) {
            this.calc.collect_add_on_output("Inferno Minion Loop", "Positive minion amount limit is required");
            return;
        };
        let markdown_output = results["markdown_output"];
        setup_data["minion"] = "INFERNO_MINION";
        setup_data["fuel"] = "INFERNO_FUEL";
        if (setup_data["inferno_grade"] === "HYPERGOLIC_GABAGOOL") {
            setup_data["chest"] = "XXLARGE_ENCHANTED_CHEST";
        };
        setup_data["rising_celsius_override"] = true;
    
        const loop_tiers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
        const loop_amounts = [...Array(minion_amount_limit + 1).keys()].splice(1);
        let outputs;
        for (const loop_tier of loop_tiers) {
            setup_data["miniontier"] = loop_tier;
            for (const loop_amount of loop_amounts) {
                setup_data["amount"] = loop_amount;
                outputs = await this.calc.calculate(false, setup_data, true);
                let bad_luck_profit = this.bad_luck_inferno(setup_data, outputs, true);
                let cost = outputs["setupcost"];
                if (cost < cost_filter) {
                    calculated_setup_costs[`${loop_tier}, ${loop_amount}`] = cost;
                    calculated_setup_profits[`${loop_tier}, ${loop_amount}`] = outputs["total_profit"];
                    calculated_setup_bad_luck_profits[`${loop_tier}, ${loop_amount}`] = bad_luck_profit;
                };
            };
        };
        if (this.calc.huim.get_length(calculated_setup_bad_luck_profits) === 0) {
            this.calc.collect_add_on_output("Inferno Minion Loop", "No setups pass the cost filter");
            return;
        };
        Object.assign(setup_data, Object.fromEntries(Array.from(Object.entries(this.calc.decode_id(outputs["calculated_ID"])), (entry) => [entry[0], this.calc.var_dict[entry[0]].formatting_function === null ? entry[1] : this.calc.var_dict[entry[0]].formatting_function(entry[1])])));
        setup_data["used_pet_prices"] = this.calc.used_pet_prices.formatting_function(outputs["used_pet_prices"]);
        setup_data["bazaar_update_txt"] = this.calc.bazaar_update_txt.get();
        let output_str = this.calc.text_output(setup_data, {}, this.output_order_inputs, markdown_output, false);
        if (markdown_output) {
            output_str += "\n```";
        } else {
            output_str += "\n";
        };
        output_str += `\nTier, Amount (limit: ${this.calc.huim.format_number_to_string(minion_amount_limit)}): bad luck profit, setup cost (limit: ${this.calc.huim.format_number_to_string(cost_filter)}), true average profit`;
        for (let i = 1; i <= 10; i++) {
            if (this.calc.huim.get_length(calculated_setup_bad_luck_profits) === 0) {
                break;
            };
            let top_minion = Object.keys(calculated_setup_bad_luck_profits).reduce((a, b) => calculated_setup_bad_luck_profits[a] > calculated_setup_bad_luck_profits[b] ? a : b);
            output_str += "\n" + top_minion + ": " + this.calc.huim.format_number_to_string(calculated_setup_bad_luck_profits[top_minion]) + ", " + this.calc.huim.format_number_to_string(calculated_setup_costs[top_minion]) + ", " + this.calc.huim.format_number_to_string(calculated_setup_profits[top_minion]);
            delete calculated_setup_bad_luck_profits[top_minion];
        };
        if (markdown_output) {
            output_str += "\n```";
        };
        output_str += "\n";
        if (this.calc.output_to_clipboard.get()) {
            try {
                navigator.clipboard.writeText(output_str);
            } catch(error) {
                if (error.name === "NotAllowedError") {
                    console.log("Not allowed to write to clipboard, outputting output here instead:");
                } else {
                    console.log("Unknown Error", error);
                };
                console.log(output_str);
            };
        };
        console.log(output_str);
        this.calc.collect_add_on_output("Inferno Minion Loop", "See console (F12)");
    };

    basic_minion_loop_inputs() {
        this.calc.huim.edit_vars("basic_minion_loop");
        return;
    };

    inferno_minion_loop_inputs() {
        this.calc.huim.edit_vars("inferno_minion_loop");
        return;
    };

    collection_maxing_inputs() {
        this.calc.huim.edit_vars("collection_maxing");
        return;
    };

    async collection_maxing(results) {
        let collection = results["collection"];
        let display_name = `${this.calc.md.get_display(collection)} Collection Maxing`;
        let setup_data = this.calc.huim.mass_get(this.calc.md.id_order, false, true);
        let calculated_setup_profits = {};
        let calculated_setup_costs = {};
        let calculated_collection_max_cost = {};
        let calculated_needed_time = {};
    
        let ordering = results["sort_by"];
        let ordering_data = {"Fastest Time": calculated_needed_time, "Lowest Setup Cost": calculated_setup_costs, "Lowest Total Cost": calculated_collection_max_cost}[ordering];

        let collection_amount = results["collection_amount"];
        if (collection_amount == "max") {
            collection_amount = this.calc.md.get_data(collection + ".max_collection");
        };
        
        let cost_filter = results["setup_cost_limit"];
        let time_filter = results["time_limit"];
        if (cost_filter === 0) {
            cost_filter = Infinity;
        };
        if (time_filter === 0) {
            time_filter = Infinity;
        };
        let minion_amount_limit = results["amount_limit"];
        if (minion_amount_limit < 1) {
            this.calc.collect_add_on_output(display_name, "Positive minion amount limit is required");
            return;
        };
        let markdown_output = results["markdown_output"];
        setup_data["scale_time"] = false;
        setup_data["empty_time_unit"] = results["time_limit_unit"];

        // check run
        let outputs = await this.calc.calculate(false, setup_data, true);
        if (!(collection in outputs["collections"])) {
            this.calc.collect_add_on_output(display_name, `This setup does not make ${this.calc.md.get_display(collection)} Collection`);
            return;
        };
        
        const loop_tiers = [...Array(this.calc.md.max_tier_minion(setup_data["minion"]) + 1).keys()].splice(1);
        const loop_amounts = [...Array(minion_amount_limit + 1).keys()].splice(1);
        for (const loop_tier of loop_tiers) {
            setup_data["miniontier"] = loop_tier;
            for (const loop_amount of loop_amounts) {
                setup_data["amount"] = loop_amount;
                outputs = await this.calc.calculate(false, setup_data, true);
                let cost = outputs["setupcost"];
                let needed_time_scaling = collection_amount / outputs["collections"][collection];
                let needed_time = setup_data["empty_time_amount"] * needed_time_scaling;
                if (cost < cost_filter && needed_time < time_filter) {
                    calculated_setup_costs[`${loop_tier}, ${loop_amount}`] = cost;
                    calculated_setup_profits[`${loop_tier}, ${loop_amount}`] = needed_time_scaling * outputs["total_profit"];
                    calculated_collection_max_cost[`${loop_tier}, ${loop_amount}`] = cost - needed_time_scaling * outputs["total_profit"]
                    calculated_needed_time[`${loop_tier}, ${loop_amount}`] = needed_time
                };
            };
        };
        if (this.calc.huim.get_length(calculated_collection_max_cost) === 0) {
            this.calc.collect_add_on_output(display_name, "No setups pass the filters");
            return;
        };
        Object.assign(setup_data, Object.fromEntries(Array.from(Object.entries(this.calc.decode_id(outputs["calculated_ID"])), (entry) => [entry[0], this.calc.var_dict[entry[0]].formatting_function === null ? entry[1] : this.calc.var_dict[entry[0]].formatting_function(entry[1])])));
        setup_data["used_pet_prices"] = this.calc.used_pet_prices.formatting_function(outputs["used_pet_prices"]);
        setup_data["bazaar_update_txt"] = this.calc.bazaar_update_txt.get();
        let output_str;
        if (markdown_output) {
            output_str = "\n### " + display_name + " (Goal: `" + this.calc.huim.format_number_to_string(collection_amount) + "`)\nMinion: `" + this.calc.md.get_display(setup_data["minion"]) + "`";
        } else {
            output_str = "\n" + display_name + " (Goal: " + this.calc.huim.format_number_to_string(collection_amount) + ")\nMinion: " + this.calc.md.get_display(setup_data["minion"]);
        };
        output_str += this.calc.text_output(setup_data, {}, this.output_order_inputs, markdown_output, false);
        if (markdown_output) {
            output_str += "\n```";
        } else {
            output_str += "\n";
        };
        output_str += `\nTier, Amount (limit: ${this.calc.huim.format_number_to_string(minion_amount_limit)}): max collection cost, time (limit: ${this.calc.huim.format_number_to_string(time_filter)} ${setup_data["empty_time_unit"]}), setup cost (limit: ${this.calc.huim.format_number_to_string(cost_filter)}), profit`;

        for (let i = 1; i <= 10; i++) {
            if (this.calc.huim.get_length(ordering_data) === 0) {
                break;
            };
            let top_minion = Object.keys(ordering_data).reduce((a, b) => ordering_data[a] < ordering_data[b] ? a : b);
            output_str += "\n" + top_minion + ": " + this.calc.huim.format_number_to_string(calculated_collection_max_cost[top_minion]) + ", " + `${this.calc.huim.format_number_to_string(calculated_needed_time[top_minion])} ${setup_data["empty_time_unit"]}` + ", " + this.calc.huim.format_number_to_string(calculated_setup_costs[top_minion]) + ", " + this.calc.huim.format_number_to_string(calculated_setup_profits[top_minion]);
            delete ordering_data[top_minion];
        };
        output_str += "\n";
        if (markdown_output) {
            output_str += "```";
        };
        output_str += `Ordered by: ${ordering}`;
        if (this.calc.output_to_clipboard.get()) {
            try {
                navigator.clipboard.writeText(output_str);
            } catch(error) {
                if (error.name === "NotAllowedError") {
                    console.log("Not allowed to write to clipboard, outputting output here instead:");
                } else {
                    console.log("Unknown Error", error);
                };
                console.log(output_str);
            };
        };
        console.log(output_str);
        this.calc.collect_add_on_output(display_name, "See console (F12)");
        return;
    };

    partial_setup_cost_inputs() {
        this.calc.huim.edit_vars("partial_setup_cost");
        return;
    };

    partial_setup_cost(results) {
        let outputs = this.calc.huim.mass_get(["setupcost_breakdown"]);
        let partial_cost = 0;
        let used_parts = [];
        for (let [setup_part, state] of Object.entries(results)) {
            if (state && setup_part in outputs["setupcost_breakdown"]) {
                partial_cost += outputs["setupcost_breakdown"][setup_part];
                used_parts.push(this.calc.var_dict[setup_part].get_display());
            };
        };
        if (used_parts.length === 0) {
            this.calc.collect_add_on_output("Partial Setup Cost", "No setup parts pass the filter");
            return;
        };
        this.calc.collect_add_on_output("Partial Setup Cost", this.calc.huim.format_number_to_string(partial_cost) + " for " + used_parts.join(", "));
        return;
    };

    manual_harvesting_inputs() {
        this.calc.huim.edit_vars("manual_harvesting");
        return;
    };

    manual_harvesting(results) {
        let magic_find = results["magic_find"];
        let setup_data = this.calc.huim.mass_get(this.calc.md.id_order, false, true);
        
        let minion_type = setup_data["minion"];
        let minion_tier = setup_data["miniontier"];
        let minion_amount = setup_data["amount"];
        let minion_fuel = setup_data["fuel"];
        let afk_toggle = true;
        setup_data["afk"] = true;
        let clock_override = false;
        setup_data["enchanted_clock"] = false;
        
        if (this.calc.md.has_data_tag(minion_type, "only_harvests")) {
            this.calc.collect_add_on_output("Manual Harvesting", "Cannot manually harvest Fishing Minion");
            return;
        };
        
        // create shared lists
        let manual_harvesting_notes = [`Magic Find: ${magic_find}`];
        let setup_notes = {};
        let drops_list = {};
        let outputs = {};
        
        if (setup_data["custom_upgrade_toggle"]) {
            setup_notes["Custom Inputs"] = "Custom Upgrade is active";
        };
        
        // get upgrade info
        let [upgrades, upgrade_effects] = this.calc.get_upgrade_info(minion_fuel, drops_list, setup_data);
        
        // adding up minion speed bonus
        let speed_boost = this.calc.get_speed_boosts(minion_type, upgrades, upgrade_effects, afk_toggle, clock_override, setup_data);
        
        // multiply up minion drop bonus
        let drop_multiplier = 1;
        if (this.calc.md.has_data_tag(minion_type, "mob_minion")) {
            drop_multiplier *= 1 + magic_find / 100;
        };
        
        // AFKing, Special Layouts and Player Harvests influences
        let actions_per_harvest = 1;
        if (minion_type in ["GRAVEL_MINION"]) {
            this.calc.add_replacing_effect(upgrade_effects["replacing"], {"GRAVEL": { "FLINT": 1 }}, true);
            manual_harvesting_notes.push("assuming Player is using Flint Shovel");
        };
        if (minion_type in ["ICE_MINION"]) {
            manual_harvesting_notes.push("assuming Player is using Silk Touch");
        };
        
        // AFK loot table changes
        this.calc.update_loot_table(minion_type, upgrades, upgrade_effects, afk_toggle, setup_data);
        
        // calculate final minion speed
        let seconds_per_action = this.calc.get_seconds_per_action(minion_type, minion_tier, minion_fuel, speed_boost, setup_data);
        
        // time calculations
        let [empty_time_seconds, timeratio, empty_time_str, scaled_time_str] = this.calc.get_time_constants(seconds_per_action, actions_per_harvest, setup_data);
        
        // harvests per time
        let harvests_per_time = this.calc.get_harvests_per_time(empty_time_seconds, actions_per_harvest, seconds_per_action, setup_data);
        outputs["harvests"] = minion_amount * harvests_per_time
        
        // base drops
        this.calc.get_base_drops(drops_list, upgrade_effects, minion_type, harvests_per_time, drop_multiplier);
        
        // Inferno minion fuel drops  // TODO: confirm that it doesnt apply
        // this.calc.get_inferno_drops(drops_list, upgrades, upgrade_effects, minion_type, minion_tier, minion_fuel, drop_multiplier, harvests_per_time, empty_time_seconds, afk_toggle, setup_data)
        
        // multiply drops by minion amount
        // all processes as calculated above should be linear with minion amount
        this.calc.huim.deepmultiply(drops_list, minion_amount);
        
        let [sell_location, hopper_multiplier] = this.calc.get_sell_location(setup_data);
        // Collection
        let collections = this.calc.get_collections(drops_list);
        // Coins
        let [item_profit, per_item_profit, per_item_sell_location] = this.calc.get_item_profit(sell_location, hopper_multiplier, drops_list, setup_data);
        // XP
        let skill_xp = this.calc.get_skill_xp(drops_list, setup_data);
        if ("combat" in skill_xp) {
            delete skill_xp["combat"];
        };
        
        // Pet leveling
        let setup_pets = this.calc.get_pets_levelled(skill_xp, setup_data);
        let [pet_profit, pet_cost, used_pet_prices] = this.calc.get_pet_profit(setup_pets, setup_data);
        
        // calculating beacon and limited fuel cost
        let [fuel_cost, needed_fuel] = this.calc.get_finite_fuel_cost(minion_amount, minion_fuel, empty_time_seconds, setup_data);
        
        // total profit
        let total_profit = item_profit + pet_profit - pet_cost - fuel_cost;
        
        // Setup cost
        let [total_cost, extra_cost, free_will_optimal_tier, cost_per_part] = this.calc.get_setup_cost(minion_type, minion_tier, minion_amount, minion_fuel, setup_pets, setup_data);
        
        // Construct ID
        let setup_ID = this.calc.construct_id(setup_data);
        
        // Get minion notes
        if ("notes" in this.calc.md.calculator_data[minion_type]) {
            Object.assign(setup_notes, this.calc.md.calculator_data[minion_type]["notes"]);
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
        
        this.calc.huim.deepmultiply(outputs, timeratio)
        outputs["fuelamount"] = Math.ceil(outputs["fuelamount"] / minion_amount) * minion_amount
        Object.assign(outputs, {
            "available_storage": 0,
            "item_sell_loc": per_item_sell_location,
            "ID_container": [setup_ID],
            "calculated_ID": setup_ID,
            "extracost": extra_cost,
            "setupcost": total_cost,
            "setupcost_breakdown": cost_per_part,
            "filltime": 0,
            "used_storage": 0,
            "empty_time": empty_time_str,
            "scaled_time": scaled_time_str,
            "actiontime": seconds_per_action,
            "notes": setup_notes,
            "used_pet_prices": used_pet_prices,
            "optimal_tier_free_will": free_will_optimal_tier,
        })
        this.calc.huim.mass_set(outputs, false, true)
        this.calc.collect_add_on_output("Manual Harvesting", manual_harvesting_notes.join(", "))
        return
    };
};
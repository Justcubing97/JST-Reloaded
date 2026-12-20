addLayer("cb", {
    name: "cb", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "CBT", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 3, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),

        e1: new Decimal(1),
        e2: new Decimal(1),
        e3: new Decimal(1),
        e4: new Decimal(1),
        e5: new Decimal(1),
    }},
    color: "rgb(153,255,0)",
    requires() {
        if (inChallenge("ar", 23)) return new Decimal.tetrate(10, "1e308")
        if (getClickableState("pf", 113)) return new Decimal.tetrate(10, "1e308")
        return new Decimal("1e520")
    }, // Can be a function that takes requirement increases into account
    resource: "Core Boosters", // Name of prestige currency
    baseResource: "Number Cores", // Name of resource prestige is based on
    baseAmount() {return player.nc.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent() {
        let exp = new Decimal(5)

        if (hasUpgrade("cb", 14)) exp = exp.sub(1) //gives 4
        if (hasUpgrade("ar", 35)) exp = exp.sub(0.5) //gives 3.5
        if (hasAchievement("pf", 13)) exp = exp.sub(0.1) //gives 3.4
        if (player.d.points.gte(5)) exp = exp.sub(0.2) //gives 3.2
        if (hasMilestone("pf", 21)) exp = exp.sub(0.2) //gives 3

        return exp
    }, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        //to lower the cost of cb, use the RECIP function so mul -> div, do 1/pow, etc.
        let layer;
        let mult = new Decimal(1)
        //add
        //mul
        layer = "ar"
        if (hasMilestone(layer, 15)) mult = mult.div(player.ar.functionE10)
        if (hasChallenge(layer, 23)) mult = mult.div("1e50000")

        layer = "poly"
        if (player.poly.area.gte(9641)) mult = mult.div(player.poly.areaEffect5)
        if (hasMilestone(layer, 15)) mult = mult.div("1e500")

        layer = "d"
        if (player.d.points.gte(4)) mult = mult.div("1e200")

        layer = "pf"
        if (hasMilestone(layer, 3)) mult = mult.div(milestoneEffect(layer, 3))
        if (hasMilestone(layer, 5)) mult = mult.div("1e1000")
        if (hasMilestone(layer, 15)) mult = mult.div("1e10000")

        layer = "cb"
        if (hasUpgrade(layer, 22)) mult = mult.div(upgradeEffect(layer, 22))
        //exp 
        //other hypers
        //time dilations/chals
        //final
        return mult
    }, //primary multi
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [ //use shift for currencies, regulars for minigames
        {key: "c", description: "C: Reset for Core Boosters", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){
        if (inChallenge("ar", 23)) return false
        if (hasUpgrade("sub", 27)) player.cb.unlocked = true
        return player.cb.unlocked
    },
    autoPrestige() {return hasUpgrade("pf", 121)}, //use autoPrestige() if static!
    resetsNothing() {return hasUpgrade("pf", 121)},
    canBuyMax() {return hasUpgrade("pf", 121)},
    doReset(resettingLayer) {
        // Stage 1, almost always needed, makes resetting this layer not delete your progress
        if (resettingLayer == "cb") doReset("poly", true)
        if (layers[resettingLayer].row <= this.row) return;

        // Stage 2, track which specific subfeatures you want to keep, e.g. Upgrade 11, Challenge 32, Buyable 12
        let keptUpgrades = []

        if (hasMilestone("pf", 13)){
            for (const id of [24, 25, 26, 27]) {
                if (hasUpgrade("cb", id)) {
                    keptUpgrades.push(id)
                }
            }
        }

        let keptBuyables = []

        // Stage 3, track which main features you want to keep - all upgrades, total points, specific toggles, etc.
        let keep = ["points", "upgrades"];

        if (layers[resettingLayer].row > 4){
            keep = []
        }

        // Stage 4, do the actual data reset
        layerDataReset(this.layer, keep);

        // Stage 5, add back in the specific subfeatures you saved earlier
        player[this.layer].upgrades.push(...keptUpgrades)
    }, //THANK YOU ESCAPEE FROM THE TMT SERVER
    tabFormat: {
        "Main": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(153,255,0); text-shadow: 0px 0px 10px rgb(153,255,0)">${format(player.cb.points)}</h2> Core Boosters (CB)`}],
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.nc.points)} Number Cores.`}],
                "blank",
                "h-line",
                "blank",
                ["display-text", `Resetting for Core Boosters will cause a Polygon reset!`],
                "blank",
                ["display-text", `Core Booster effects:`],
                ["display-text", function(){if (hasUpgrade("cb", 11)) return `Core Boosters multiply Shapes and Division by x${format(player.cb.e1)}`}],
                ["display-text", function(){
                    let extra = ""
                    if (hasUpgrade("cb", 14)) extra = " and Straightedge"
                    if (hasUpgrade("cb", 13)) return `Core Boosters add to the Compass${extra} level by +${format(player.cb.e2)}`
                }],
                ["display-text", function(){if (hasUpgrade("cb", 15)) return `Core Boosters multiply Edges and CS by x${format(player.cb.e3)}`}],
                ["display-text", function(){if (hasAchievement("pf", 13)) return `Core Boosters multiply Stone-Emerald gain by x${format(player.cb.e4)}`}],
                ["display-text", function(){if (hasMilestone("pb", 3)) return `Core Boosters add to the base of \"Multi Boost\" and \"Inversion\" by +${format(player.cb.e5)}`}],
                "blank",
                "h-line",
                "blank",
                "upgrades",
            ],
        },
    },
    upgrades: {
        11: {
            title: "Another Static Layer?",
            description: "^1.05 OP and Nums after softcap. Unlock an effect of Core Boosters.",
            cost: new Decimal("2"),
        },
        12: {
            title: "UNDER/OVER OPERATIONS",
            description: "Add crazy amounts to the bases of the operation buyables.",
            tooltip: "More specifically, \"Multi Boost\", \"Inversion\", \"Distributive Property\", and \"Timewall Bypass\".",
            cost: new Decimal("4"),
        },
        13: {
            title: "Degrees, Minutes, Seconds",
            description: "Unlock an effect of Core Boosters. x2.5 CS. Unlock the 8th row of TMT.",
            cost: new Decimal("5"),
        },
        14: {
            title: "SI Units",
            description: "The second effect of CBs is improved, and also affects the Straightedge. -1 to Core Booster cost exponent.",
            cost: new Decimal("6"),
        },
        15: {
            title: "Unlock Unlock Unlock",
            description: "Unlock an effect of Core Boosters, a meta-effect of Functions, and a 2nd row of Division upgrades.",
            cost: new Decimal("9"),
        },
        16: {
            title: "Speed Booster",
            description: "Time in Division passes by x25 faster, and -0.00001 to Division time scaling.",
            cost: new Decimal("10"),
        },
        17: {
            title: "Super Construction",
            description: "^1.15 Hexagons. x100 Pentagons as well.",
            cost: new Decimal("15"),
        },
        
        21: {
            title: "Effect Affection I",
            description: "Improve the first three Core Booster effects.",
            cost: new Decimal("18"),
            unlocked(){return hasMilestone("pf", 3)},
        },
        22: {
            title: "Nothing is Useless!",
            effect() {
                let base = player.sub.negativity.add(1)
                
                base = base.pow(5)

                return base
            },
            effectDisplay() {
                let text = "÷" + format(upgradeEffect(this.layer, this.id)) + " to cost"
                return text
            },
            description: "Negativity divides the Core Booster cost.",
            cost: new Decimal("20"),
            unlocked(){return hasMilestone("pf", 3)},
        },
        23: {
            title: "Effect Affection II",
            description: "Improve the 2nd and 4th Core Booster effects.",
            cost: new Decimal("23"),
            unlocked(){return hasMilestone("pf", 3)},
        },
        24: {
            title: "Booster Affect Booster",
            effect() {
                let base = player.cb.points.add(1)
                
                base = base.pow(0.67)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to chance"
                return text
            },
            description: "Core Boosters multiply the chance to get Standard or Neutral.",
            cost: new Decimal("38"),
            unlocked(){return hasMilestone("pf", 14)},
        },
        25: {
            title: "Quadratic Improvement",
            description: "Square the third and fourth CB effects.",
            cost: new Decimal("41"),
            unlocked(){return hasMilestone("pf", 14)},
        },
        26: {
            title: "Effect Affection III",
            description: "Improve the first and second CB effects.",
            cost: new Decimal("43"),
            unlocked(){return hasMilestone("pf", 14)},
        },
        27: {
            title: "Effect Affection IV",
            description: "Cube the last three CB effects.",
            cost: new Decimal("45"),
            unlocked(){return hasMilestone("pf", 14)},
        },
    },

    update(diff){
        let mult = new Decimal(1)

        //e1
        mult = player.cb.points.add(1)

        mult = mult.pow(new Decimal(1).div(3))
        if (hasUpgrade("ar", 35)) mult = mult.pow(5)
        if (hasUpgrade("cb", 21)) mult = mult.pow(2)
        if (hasUpgrade("f", 53)) mult = mult.pow(3)
        if (hasMilestone("pf", 11)) mult = mult.pow(5)
        if (hasUpgrade("cb", 26)) mult = mult.pow(1.75)
        if (hasMilestone("pb", 15)) mult = mult.pow(player.pb.e6)

        if (!hasUpgrade("cb", 11)) mult = new Decimal(1)
        player.cb.e1 = mult
        //e2
        mult = player.cb.points.add(1)

        mult = mult.log(4).div(4)
        if (hasUpgrade("cb", 14)) mult = mult.mul(3)
        if (hasUpgrade("cb", 21)) mult = mult.mul(5)
        if (hasUpgrade("cb", 23)) mult = mult.mul(2)
        if (hasUpgrade("cb", 26)) mult = mult.mul(3)
        if (hasMilestone("pb", 15)) mult = mult.pow(player.pb.e6)

        if (!hasUpgrade("cb", 13)) mult = new Decimal(1)
        player.cb.e2 = mult
        //e3
        mult = player.cb.points.add(1)

        mult = mult.pow(2.5).mul(mult.log(2).add(1))
        if (hasUpgrade("cb", 21)) mult = mult.pow(1.5)
        if (hasUpgrade("cb", 25)) mult = mult.pow(2)
        if (hasUpgrade("cb", 27)) mult = mult.pow(3)
        if (hasMilestone("pb", 15)) mult = mult.pow(player.pb.e6)

        if (!hasUpgrade("cb", 15)) mult = new Decimal(1)
        player.cb.e3 = mult
        //e4
        mult = player.cb.points.add(1)

        mult = mult.pow(0.25).mul(5)
        if (hasUpgrade("cb", 23)) mult = mult.pow(2)
        if (hasUpgrade("cb", 25)) mult = mult.pow(2)
        if (hasUpgrade("cb", 27)) mult = mult.pow(3)
        if (hasMilestone("pb", 15)) mult = mult.pow(player.pb.e6)

        if (!hasAchievement("pf", 13)) mult = new Decimal(1)
        player.cb.e4 = mult
        //e5
        mult = player.cb.points.add(1)

        mult = mult.pow(0.05)
        if (hasUpgrade("cb", 27)) mult = mult.pow(3)
        if (hasMilestone("pb", 15)) mult = mult.pow(player.pb.e6)

        if (!hasMilestone("pb", 3)) mult = new Decimal(0)
        player.cb.e5 = mult

        //automation
        let automationBoolean = false

        if (hasUpgrade("pf", 133)) automationBoolean = true

        if (automationBoolean){
            let list = [11, 12, 13, 14, 15, 16, 17]
            if (hasMilestone("pf", 11)) list.push(21, 22, 23)
            for (const id of list){
                if (!hasUpgrade("cb", id) && canAffordUpgrade("cb", id) && tmp.cb.upgrades[id].unlocked) buyUpgrade("cb", id)
            }
        }
    },

    tooltip() {
        if (getClickableState("pf", 113)) return "No Core Boosters - prepared PC3"
        if (!canReset("cb")) return format(player.cb.points) + " Core Boosters (next at " + format(getNextAt("cb")) + " Number Cores)"
        return format(player.cb.points) + " Core Boosters (+" + format(getResetGain("cb")) + " Core Boosters)"
    },
})
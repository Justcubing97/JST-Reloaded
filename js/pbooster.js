addLayer("pb", {
    name: "pb", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "PBT", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        highest: new Decimal(0),

        bonusExponent: new Decimal(2),

        bonusChance: new Decimal(1),
        standardChance: new Decimal(1),
        neutralChance: new Decimal(1),

        gain: new Decimal(1),
        bonusMultiplier: new Decimal(3),
        chosen: "",

        e1: new Decimal(1),
        e2: new Decimal(1),
        e3: new Decimal(1),
    }},
    color: "rgb(102, 153, 255)",
	nodeStyle() {
		const style = {};
		style.background = "linear-gradient( rgb(51,102,204), rgb(102,153,255))";
		return style;
	},
    requires() {
        return new Decimal("1e1400")
    }, // Can be a function that takes requirement increases into account
    resource: "Planetary Boosters", // Name of prestige currency
    baseResource: "Shapes", // Name of resource prestige is based on
    baseAmount() {return player.poly.points}, // Get the current amount of baseResource
    type: "none", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    row: 5, // Row the layer is in on the tree (0 is the first row)
    layerShown(){
        if (hasUpgrade("pf", 27)) player.pb.unlocked = true
        return player.pb.unlocked
    },
    doReset(resettingLayer) {
        // Stage 1, almost always needed, makes resetting this layer not delete your progress
        if (resettingLayer == "cb") doReset("poly", true)
        if (layers[resettingLayer].row <= this.row) return;

        // Stage 2, track which specific subfeatures you want to keep, e.g. Upgrade 11, Challenge 32, Buyable 12
        let keptUpgrades = []

        let keptBuyables = []

        // Stage 3, track which main features you want to keep - all upgrades, total points, specific toggles, etc.
        let keep = [];

        // Stage 4, do the actual data reset
        layerDataReset(this.layer, keep);

        // Stage 5, add back in the specific subfeatures you saved earlier
    }, //THANK YOU ESCAPEE FROM THE TMT SERVER
    tabFormat: {
        "Main": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(102, 153, 255); text-shadow: 0px 0px 10px rgb(102, 153, 255)">${format(player.pb.points)}</h2> Planetary Boosters (PB)`}],
                "blank",
                "h-line",
                "blank",
                ["display-text", `Your current chances:`],
                ["display-text", function(){return `Bonus: 1/(PB+1)<sup>${format(player.pb.bonusExponent)}</sup> - (${format(player.pb.bonusChance.mul(100))}%) - +${format(player.pb.gain.mul(player.pb.bonusMultiplier))} PB`}],
                ["display-text", function(){return `Standard: 1/(PB+1) - (${format(player.pb.standardChance.mul(100))}%) - +${format(player.pb.gain)} PB`}],
                ["display-text", function(){
                    if (hasMilestone("pb", 8)) return `Neutral: 1/(PB+1)<sup>1.5</sup> - (${format(player.pb.neutralChance.mul(100))}%) - +2.000 PB`
                    return `Neutral: 1/(PB+1)<sup>1.5</sup> - (${format(player.pb.neutralChance.mul(100))}%) - nothing`
                }],
                ["display-text", function(){return `Subtraction: 1-(B+S+N) - (${format(Decimal.max(0, new Decimal(1).sub(player.pb.bonusChance).sub(player.pb.standardChance).sub(player.pb.neutralChance).mul(100)))}%) - -2 PB, restricted at zero`}],
                "blank",
                ["display-text", function(){return `Your previous test: ${player.pb.chosen}`}],
                "blank",
                ["display-text", `Planetary Booster effects:`],
                ["display-text", function(){return `<i>Your highest PB count is ${format(player.pb.highest)}</i>`}],
                ["display-text", `<i>PB effects use highest PB count instead of current PB count</i>`],
                "blank",
                ["display-text", function(){if (hasMilestone("pb", 1)) return `Planetary Boosters multiply terrestrial Planet Generator powers by x${format(player.pb.e1)}`}],
                ["display-text", function(){if (hasMilestone("pb", 2)) return `Planetary Boosters speed up Expedition time by x${format(player.pb.e2)}`}],
                ["display-text", function(){
                    if (hasMilestone("pb", 8)) return `Planetary Boosters multiply rare resources (Diamond-Ametrine) by x${format(player.pb.e3)}`
                    if (hasMilestone("pb", 6)) return `Planetary Boosters multiply Diamond-Ruby by x${format(player.pb.e3)}`
                }],
                "blank",
                "h-line",
                "blank",
                ["clickable", [11]],
                "blank",
                "milestones",
            ],
        },
    },

    testingChances_PBT(){
        //check bonus
        let mult = new Decimal(0)
        if (new Decimal(Math.random()).lte(player.pb.bonusChance)){
            mult = player.pb.gain.mul(player.pb.bonusMultiplier)
            player.pb.chosen = "Bonus"
        }
        else if (new Decimal(Math.random()).lte(player.pb.standardChance)){
            mult = player.pb.gain
            player.pb.chosen = "Standard"
        }
        else if (new Decimal(Math.random()).lte(player.pb.neutralChance)){
            mult = new Decimal(0)
            if (hasMilestone("pb", 8)) mult = new Decimal(2)
            player.pb.chosen = "Neutral"
        }
        else {
            mult = new Decimal(-2)
            player.pb.chosen = "Subtraction"
        }

        player.pb.points = Decimal.max(0, player.pb.points.add(mult))
    },

    upgrades: {

    },

    milestones: {
        1: {
            requirementDescription: "1: 5 Planetary Boosters",
            effectDescription: "More boosters! Unlock an effect of Planetary Boosters. You are twice as likely to achieve Bonus or Standard.",
            done() { return player.pb.highest.gte(5) },
            unlocked() {return true},
        },
        2: {
            requirementDescription: "2: 8 Planetary Boosters",
            effectDescription: "You are thrice as likely to achieve Neutral, and +1 to PB gain.",
            done() { return player.pb.highest.gte(6) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        3: {
            requirementDescription: "3: 12 Planetary Boosters",
            effectDescription: "Unlock an effect of Core Boosters and Planetary Boosters.",
            done() { return player.pb.highest.gte(12) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        4: {
            requirementDescription: "4: 21 Planetary Boosters",
            effectDescription: "First PB effect is improved.",
            done() { return player.pb.highest.gte(21) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        5: {
            requirementDescription: "5: 30 Planetary Boosters",
            effectDescription: "Unlock <b>Arithmetic Challenge 6</b> and keep AC5 completed.",
            done() { return player.pb.highest.gte(30) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        6: {
            requirementDescription: "6: 52 Planetary Boosters",
            effectDescription: "Unlock an effect of Planetary Boosters. Add a completion to Constructor Sacrifice.",
            done() { return player.pb.highest.gte(52) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        7: {
            requirementDescription: "7: 140 Planetary Boosters",
            effectDescription: "Improve the second effect of Planetary Boosters.",
            done() { return player.pb.highest.gte(140) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        8: {
            requirementDescription: "8: 200 Planetary Boosters",
            effectDescription: "+2 Planetary Boosters. Neutral now gives +2 PB instead of nothing. Improve the third effect of PBs, and it now boosts Ametrine.",
            done() { return player.pb.highest.gte(200) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        9: {
            requirementDescription: "9: 400 Planetary Boosters",
            effectDescription: "Unlock an effect of Planetary Boosters.",
            done() { return player.pb.highest.gte(400) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
    },

    clickables: {
        11: {
            title() {
                return "Test your chances"
            },
            canClick() {return true},
            onClick() {
                tmp.pb.testingChances_PBT()
            },
            style() {
                return {
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
        },
    },

    update(diff){
        let mult = new Decimal(1)

        if (hasMilestone("pf", 10)) player.pb.bonusExponent = new Decimal(1.25)
        else player.pb.bonusExponent = new Decimal(2)

        //chances
        mult = player.pb.points
        mult = Decimal.div(1, mult.add(1).pow(player.pb.bonusExponent))
        //put boosts here
        if (hasMilestone("pb", 1)) mult = mult.mul(2)
        if (hasUpgrade("pf", 136)) mult = mult.mul(upgradeEffect("pf", 136))
        if (hasMilestone("div", 16) && player.pb.points.gte(40)) mult = mult.mul(10)
        mult = mult.mul(buyableEffect("nc", 23))
        
        player.pb.bonusChance = Decimal.min(1, mult)
        
        mult = player.pb.points
        mult = Decimal.div(1, mult.add(1))
        //put boosts here
        if (hasMilestone("pb", 1)) mult = mult.mul(2)
        if (hasUpgrade("poly", 31)) mult = mult.mul(3)
        mult = mult.mul(buyableEffect("nc", 23))
        
        player.pb.standardChance = Decimal.min(1, mult)
        
        mult = player.pb.points
        mult = Decimal.div(1, mult.add(1).pow(1.5))
        //put boosts here
        if (hasMilestone("pb", 2)) mult = mult.mul(3)
        if (hasUpgrade("pf", 136)) mult = mult.mul(upgradeEffect("pf", 136))
        if (hasUpgrade("poly", 31)) mult = mult.mul(3)
        mult = mult.mul(buyableEffect("nc", 23))
        
        player.pb.neutralChance = Decimal.min(1, mult)

        //gain + bonus mult
        mult = new Decimal(1)
        
        if (hasMilestone("pb", 2)) mult = mult.add(1)
        if (hasMilestone("pf", 10)) mult = mult.add(1)
        mult = mult.add(getBuyableAmount("pf", 122))
        if (hasMilestone("pb", 8)) mult = mult.add(2)

        player.pb.gain = mult
        //================================
        mult = new Decimal(3)
        
        if (hasUpgrade("ar", 103)) mult = new Decimal(4)

        player.pb.bonusMultiplier = mult

        //highest
        player.pb.highest = Decimal.max(player.pb.highest, player.pb.points)
        //=====================================================
        //e1
        mult = player.pb.highest.add(1)

        mult = mult.pow(2.5)
        if (hasMilestone("pb", 4)) mult = mult.mul(new Decimal(125).pow(mult.pow(0.00001)))

        if (!hasMilestone("pb", 1)) mult = new Decimal(1)
        player.pb.e1 = mult
        //e2
        mult = player.pb.highest.add(1)

        mult = mult.pow(0.3333).mul(3)
        if (hasMilestone("pb", 7)) mult = mult.pow(1.5)

        if (!hasMilestone("pb", 3)) mult = new Decimal(1)
        player.pb.e2 = mult
        //e3
        mult = player.pb.highest.add(1)

        mult = mult.pow(0.5)

        if (!hasMilestone("pb", 6)) mult = new Decimal(1)
        player.pb.e3 = mult
    },

    tooltip() {
        return format(player.pb.points) + " Planetary Boosters"
    },
})
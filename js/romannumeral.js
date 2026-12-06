addLayer("rn", {
    name: "rn", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "RMN", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 4, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),

        nullaExponent: new Decimal(1),
        nullaExponentGain: new Decimal(0),

        softcap1: new Decimal(0.25),
        softcap1Start: new Decimal("1e1000"), //defaults for normal layers
    }},
    color: "rgb(51,102,153)",
	nodeStyle() {
		const style = {};
		style.background = "linear-gradient( rgb(0,51,102), rgb(51,102,153))";
		return style;
	},
    requires: new Decimal("1e20600"), // Can be a function that takes requirement increases into account
    resource: "Roman Essence", // Name of prestige currency
    baseResource: "Fundamentality", // Name of resource prestige is based on
    baseAmount() {return player.f.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent() {
        let exp = new Decimal(0.0005)
        return exp
    }, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        let layer;
        let mult = new Decimal(1)
        //add
        //mul
        mult = mult.mul(player.points.add(1).log(10).add(1).log(10).add(1).log(10).add(1))
        if (hasUpgrade("rn", 13)) mult = mult.mul(5)
        mult = mult.mul(buyableEffect("ar", 11))
        mult = mult.mul(challengeEffect("rn", 11)[0])
        if (hasMilestone("rn", 1)) mult = mult.mul(25)
        if (hasUpgrade("rn", 21)) mult = mult.mul(upgradeEffect("rn", 21))
        if (hasUpgrade("rn", 25)) mult = mult.mul(upgradeEffect("rn", 25))
        if (hasMilestone("rn", 4)) mult = mult.mul(milestoneEffect("rn", 4))
        if (hasUpgrade("rn", 27)) mult = mult.mul(500)
        if (hasUpgrade("rn", 35)) mult = mult.mul("1e10")
        //exp 
        if (hasMilestone("rn", 2)) mult = mult.pow(1.25)
        if (hasMilestone("rn", 7)) mult = mult.pow(1.1)
        mult = mult.pow(player.rn.nullaExponent)
        //other hypers
        //time dilations/chals
        //final
        return mult
    }, //primary multi
    getResetGain() {
        if (!inChallenge("ar", 23)) return decimalZero
        let layer = "rn"
		if (tmp[layer].baseAmount.lt(tmp[layer].requires)) return decimalZero
		let gain = tmp[layer].baseAmount.div(tmp[layer].requires).pow(tmp[layer].exponent).times(tmp[layer].gainMult).pow(tmp[layer].gainExp)

        if (gain.gte(player[layer].softcap1Start)) gain = gain.pow(player[layer].softcap1).mul(new Decimal(player[layer].softcap1Start).pow(decimalOne.sub(player[layer].softcap1)))
        //put after first softcap things after this line
            
		gain = gain.times(tmp[layer].directMult)
		return gain.floor().max(0);
    },
    canReset() {
        if (!inChallenge("ar", 23)) return false
        if (getResetGain("rn").eq(decimalZero)) return false
        return true
    },
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [ //use shift for currencies, regulars for minigames
        {key: "r", description: "R: Reset for Roman Essence", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){
        if (inChallenge("ar", 23)) player.rn.unlocked = true
        else player.rn.unlocked = false
        return player.rn.unlocked
    },
    passiveGeneration() {return hasAchievement("pf", 31)}, //use autoPrestige() if static!
    doReset(resettingLayer) {
        // Stage 1, almost always needed, makes resetting this layer not delete your progress
        if (layers[resettingLayer].row <= this.row) return;

        // Stage 2, track which specific subfeatures you want to keep, e.g. Upgrade 11, Challenge 32, Buyable 12
        let keptUpgrades = []

        let keptBuyables = []

        let keptNE = player.rn.nullaExponent

        // Stage 3, track which main features you want to keep - all upgrades, total points, specific toggles, etc.
        let keep = ["upgrades", "points", "buyables", "milestones", "challenges"];

        // Stage 4, do the actual data reset
        layerDataReset(this.layer, keep);

        // Stage 5, add back in the specific subfeatures you saved earlier
        player.rn.nullaExponent = keptNE
    }, //THANK YOU ESCAPEE FROM THE TMT SERVER
    
    tabFormat: {
        "Main": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(51,102,153); text-shadow: 0px 0px 10px rgb(51,102,153)">${format(player.rn.points)}</h2> Roman Essence (RE)`}],
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.f.points)} Fundamentality.`}],
                "blank",
                "buyables",
                "blank",
                "upgrades",
                "blank",
                "milestones",
            ],
        },
        "Vinculum Tier": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(51,102,153); text-shadow: 0px 0px 10px rgb(51,102,153)">${format(player.rn.points)}</h2> Roman Essence (RE)`}],
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.f.points)} Fundamentality.`}],
                "blank",
                "challenges",
                "blank",
                "clickables",
                "blank",
                ["display-text", function(){if (hasUpgrade("rn", 34)) return `Your Nulla Exponent is ^${format(player.rn.nullaExponent)} (NE).`}],
                ["display-text", function(){if (hasUpgrade("rn", 34)) return `Sacrificing now will add +${format(player.rn.nullaExponentGain)} to your NE.`}],
                ["display-text", function(){if (hasUpgrade("rn", 34)) return `NE is based on your Vinculum Tier.`}],
                ["display-text", function(){if (hasUpgrade("rn", 34)) return `NE boosts Roman Essence, and AC6 Points.`}],
            ],
            unlocked() {return hasUpgrade("rn", 17)},
        },
    },

    upgrades: {
        11: {
            title: "Primitive Counting",
            description: "Unlock the \"I\" buyable.",
            cost: new Decimal("1"),
        },
        12: {
            title: "Condensed Notation",
            description: "Unlock the \"V\" buyable.",
            cost: new Decimal("100"),
            unlocked(){return hasUpgrade("rn", 11)},
        },
        13: {
            title: "Static Multiplier",
            description: "x5 Roman Essence.",
            cost: new Decimal("2500"),
            unlocked(){return hasUpgrade("rn", 12)},
        },
        14: {
            title: "Dynamic Multiplier",
            effect() {
                let base = player.rn.points.add(1)
                base = base.pow(200)
                return base
            },
            effectDisplay() {
                let text =  "x" + format(upgradeEffect(this.layer, this.id)) + " to Points"
                return text
            },
            description: "Roman Essence boosts Points after first softcap.",
            cost: new Decimal("5e4"),
            unlocked(){return hasUpgrade("rn", 13)},
        },
        15: {
            title: "Decimal System?",
            description: "Unlock the \"X\" buyable.",
            cost: new Decimal("15e6"),
            unlocked(){return hasUpgrade("rn", 14)},
        },
        16: {
            title: "III -> 3",
            description: "Automate and bulk-buy the \"I\" buyable.",
            cost: new Decimal("1e11"),
            unlocked(){return hasUpgrade("rn", 15)},
        },
        17: {
            title: "Pushing Limits",
            description: "Unlock Vinculum Tier and milestones.",
            cost: new Decimal("1e14"),
            unlocked(){return hasUpgrade("rn", 16)},
        },
        
        21: {
            title: "Continuous Change",
            effect() {
                let base = player.poly.points.add(1)
                base = base.pow(0.0005)
                return base
            },
            effectDisplay() {
                let text =  "x" + format(upgradeEffect(this.layer, this.id)) + " to RE"
                return text
            },
            description: "Shapes boost Roman Essence.",
            cost: new Decimal("1e20"),
            unlocked(){return hasUpgrade("rn", 17)},
        },
        22: {
            title: "Half Century Value",
            description: "Unlock the \"L\" buyable.",
            cost: new Decimal("5e22"),
            unlocked(){return hasUpgrade("rn", 21)},
        },
        23: {
            title: "Duality",
            description: "\"Dynamic Multiplier\" boosts Fundamentality. x1,000,000 AC6 Points.",
            cost: new Decimal("1e26"),
            unlocked(){return hasUpgrade("rn", 22)},
        },
        24: {
            title: "Hectometer Measurement",
            description: "Unlock the \"C\" buyable.",
            cost: new Decimal("1e28"),
            unlocked(){return hasUpgrade("rn", 23)},
        },
        25: {
            title: "Proliferation",
            effect() {
                let base = player.rn.points.add(1)
                base = base.pow(0.05)

                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("500")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap
                
                return base
            },
            effectDisplay() {
                let text =  "x" + format(upgradeEffect(this.layer, this.id)) + " to RE"
                return text
            },
            description: "Roman Essence boosts itself.",
            cost: new Decimal("1e30"),
            unlocked(){return hasUpgrade("rn", 24)},
        },
        26: {
            title: "Do Exponents Exist With the Romans?",
            description: "^1.1 Shapes and AC6 Points.",
            cost: new Decimal("1e42"),
            unlocked(){return hasUpgrade("rn", 25)},
        },
        27: {
            title: "SemiKilo Buyable",
            description: "Unlock the \"D\" buyable. x500 RE.",
            cost: new Decimal("1e57"),
            unlocked(){return hasUpgrade("rn", 26)},
        },
        
        31: {
            title: "LCD - Least Common Demoninator",
            description: "Divide the costs for the \"L\", \"C\", and \"D\" buyables by ÷1,000,000.",
            cost: new Decimal("1e66"),
            unlocked(){return hasUpgrade("rn", 27)},
        },
        32: {
            title: "Thousands of Tens",
            description: "Vinculum Tier now gives free \"X\" buyables.",
            cost: new Decimal("1e73"),
            unlocked(){return hasUpgrade("rn", 31)},
        },
        33: {
            title: "The 3000 in 3999",
            description: "Unlock the \"M\" buyable.",
            cost: new Decimal("1e81"),
            unlocked(){return hasUpgrade("rn", 32)},
        },
        34: {
            title: "Nulla as Zero",
            description: "Unlock Nulla Sacrifice.",
            cost: new Decimal("1e91"),
            unlocked(){return hasUpgrade("rn", 33)},
        },
        35: {
            title: "Simplistic Multiplier",
            description: "x1e10 RE.",
            cost: new Decimal("1e105"),
            unlocked(){return hasUpgrade("rn", 34)},
        },
        36: {
            title: "Higher Numbers!!!",
            description: "Weaken the third scaling of Vinculum Tier.",
            cost: new Decimal("1e129"),
            unlocked(){return hasUpgrade("rn", 34)},
        },
    },

    buyables: {
        11: {
            base() {return new Decimal("5")},
            exponentialBase() {
                let init = new Decimal("3")
                return init
            },
            cost(x) {
                let base = tmp[this.layer].buyables[this.id].base
                let expbase = tmp[this.layer].buyables[this.id].exponentialBase
                let multi = new Decimal(expbase).pow(x)

                let final = base.mul(multi)

                return final //if you add anything to the cost formula, make sure to update the buymax()!
                //do this by using the reciprocoal function, and right after let timesBought
                //also, after the line after initializing totalCost, use it with same function
            },
            title: "I",
            display() {
                let val = new Decimal(challengeEffect("rn", 11)[1])
                let added = ""
                if (hasMilestone("rn", 6)) val = val.add(challengeEffect("rn", 11)[1])
                if (challengeCompletions("rn", 11) > 0) added = `+${format(val)}`
                return "Multiplies Fundamentality and Points by x" + format(tmp[this.layer].buyables[this.id].effectBase) + " each purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasUpgrade("rn", 16)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal("1e500")
                base = base.mul(buyableEffect("rn", 12))
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase
                amt = amt.add(challengeEffect("rn", 11)[1])
                if (hasMilestone("rn", 6)) amt = amt.add(challengeEffect("rn", 11)[1])

                let effect = base.pow(amt)

                effect = effect.pow(buyableEffect("rn", 31))
                
                let softcap1 = new Decimal(0.25)
                let softcap1Start = new Decimal("1e100000")

                if (effect.gte(softcap1Start)) effect = effect.pow(softcap1).mul(new Decimal(softcap1Start).pow(decimalOne.sub(softcap1))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("e1e6")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return hasUpgrade("rn", 11)},
            buyMax() {
                let timesBought = player[this.layer].points
                //insert cost effects here

                timesBought = timesBought.mul(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].base)
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))
                timesBought = timesBought.add(1).log(tmp[this.layer].buyables[this.id].exponentialBase)
                timesBought = timesBought.floor()

                let totalCost = tmp[this.layer].buyables[this.id].base
                totalCost = totalCost.mul(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))

                //insert cost effects here

                let polynomial = new Decimal(tmp[this.layer].buyables[this.id].exponentialBase)
                polynomial = polynomial.pow(timesBought).sub(1)
                polynomial = polynomial.div(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                totalCost = totalCost.mul(polynomial)
                return [totalCost, timesBought]
            },
        },
        12: {
            base() {return new Decimal("25")},
            exponentialBase() {
                let init = new Decimal("8")
                return init
            },
            cost(x) {
                let base = tmp[this.layer].buyables[this.id].base
                let expbase = tmp[this.layer].buyables[this.id].exponentialBase
                let multi = new Decimal(expbase).pow(x)

                let final = base.mul(multi)

                return final //if you add anything to the cost formula, make sure to update the buymax()!
                //do this by using the reciprocoal function, and right after let timesBought
                //also, after the line after initializing totalCost, use it with same function
            },
            title: "V",
            display() {
                let added = ""
                if (challengeCompletions("rn", 11) > 0 && hasMilestone(this.layer, 3)) added = `+${format(challengeEffect("rn", 11)[1])}`
                return "Multiplies the \"I\" buyable base effect by x" + format(tmp[this.layer].buyables[this.id].effectBase) + " each purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("rn", 5)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal("1e250")
                base = base.mul(buyableEffect("rn", 13))
                return base
            },
            effect(x) {
                if (inChallenge("rn", 11)) return new Decimal(1)
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase
                if (hasMilestone(this.layer, 3)) amt = amt.add(challengeEffect("rn", 11)[1])

                let effect = base.pow(amt)

                effect = effect.pow(buyableEffect("rn", 31))

                if (hasMilestone("rn", 6)) effect = effect.pow(1.1)
                
                let softcap1 = new Decimal(0.25)
                let softcap1Start = new Decimal("1e10000")

                if (effect.gte(softcap1Start)) effect = effect.pow(softcap1).mul(new Decimal(softcap1Start).pow(decimalOne.sub(softcap1))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("e1e5")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return hasUpgrade("rn", 12)},
            buyMax() {
                let timesBought = player[this.layer].points
                //insert cost effects here

                timesBought = timesBought.mul(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].base)
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))
                timesBought = timesBought.add(1).log(tmp[this.layer].buyables[this.id].exponentialBase)
                timesBought = timesBought.floor()

                let totalCost = tmp[this.layer].buyables[this.id].base
                totalCost = totalCost.mul(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))

                //insert cost effects here

                let polynomial = new Decimal(tmp[this.layer].buyables[this.id].exponentialBase)
                polynomial = polynomial.pow(timesBought).sub(1)
                polynomial = polynomial.div(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                totalCost = totalCost.mul(polynomial)
                return [totalCost, timesBought]
            },
        },
        13: {
            base() {return new Decimal("1e6")},
            exponentialBase() {
                let init = new Decimal("16")
                return init
            },
            cost(x) {
                let base = tmp[this.layer].buyables[this.id].base
                let expbase = tmp[this.layer].buyables[this.id].exponentialBase
                let multi = new Decimal(expbase).pow(x)

                let final = base.mul(multi)

                return final //if you add anything to the cost formula, make sure to update the buymax()!
                //do this by using the reciprocoal function, and right after let timesBought
                //also, after the line after initializing totalCost, use it with same function
            },
            title: "X",
            display() {
                let added = ""
                if (challengeCompletions("rn", 11) > 0 && hasUpgrade(this.layer, 32)) added = `+${format(challengeEffect("rn", 11)[1])}`
                return "Multiplies the \"V\" buyable base effect by x" + format(tmp[this.layer].buyables[this.id].effectBase) + " each purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("rn", 5)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal("1e10")
                base = base.mul(buyableEffect("rn", 21))
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase
                if (hasUpgrade(this.layer, 32)) amt = amt.add(challengeEffect("rn", 11)[1])

                let effect = base.pow(amt)

                effect = effect.pow(buyableEffect("rn", 31))

                if (hasMilestone("rn", 6)) effect = effect.pow(1.1)
                
                let softcap1 = new Decimal(0.25)
                let softcap1Start = new Decimal("1e250")

                if (effect.gte(softcap1Start)) effect = effect.pow(softcap1).mul(new Decimal(softcap1Start).pow(decimalOne.sub(softcap1))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("1e5000")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return hasUpgrade("rn", 15)},
            buyMax() {
                let timesBought = player[this.layer].points
                //insert cost effects here

                timesBought = timesBought.mul(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].base)
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))
                timesBought = timesBought.add(1).log(tmp[this.layer].buyables[this.id].exponentialBase)
                timesBought = timesBought.floor()

                let totalCost = tmp[this.layer].buyables[this.id].base
                totalCost = totalCost.mul(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))

                //insert cost effects here

                let polynomial = new Decimal(tmp[this.layer].buyables[this.id].exponentialBase)
                polynomial = polynomial.pow(timesBought).sub(1)
                polynomial = polynomial.div(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                totalCost = totalCost.mul(polynomial)
                return [totalCost, timesBought]
            },
        },
        21: {
            base() {return new Decimal("1e22")},
            exponentialBase() {
                let init = new Decimal("250")
                return init
            },
            cost(x) {
                let base = tmp[this.layer].buyables[this.id].base
                let expbase = tmp[this.layer].buyables[this.id].exponentialBase
                let multi = new Decimal(expbase).pow(x)

                let final = base.mul(multi)
                if (hasUpgrade("rn", 31)) final = final.div("1e6")

                return final //if you add anything to the cost formula, make sure to update the buymax()!
                //do this by using the reciprocoal function, and right after let timesBought
                //also, after the line after initializing totalCost, use it with same function
            },
            title: "L",
            display() {
                let added = ""
                return "Multiplies the \"X\" buyable base effect by x" + format(tmp[this.layer].buyables[this.id].effectBase) + " each purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("rn", 7)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal("10000")
                base = base.mul(buyableEffect("rn", 22))
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt)

                effect = effect.pow(buyableEffect("rn", 31))
                
                let softcap1 = new Decimal(0.25)
                let softcap1Start = new Decimal("1e25")

                if (effect.gte(softcap1Start)) effect = effect.pow(softcap1).mul(new Decimal(softcap1Start).pow(decimalOne.sub(softcap1))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("1e200")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return hasUpgrade("rn", 22)},
            buyMax() {
                let timesBought = player[this.layer].points
                //insert cost effects here
                if (hasUpgrade("rn", 31)) timesBought = timesBought.mul("1e6")

                timesBought = timesBought.mul(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].base)
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))
                timesBought = timesBought.add(1).log(tmp[this.layer].buyables[this.id].exponentialBase)
                timesBought = timesBought.floor()

                let totalCost = tmp[this.layer].buyables[this.id].base
                totalCost = totalCost.mul(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))

                //insert cost effects here
                if (hasUpgrade("rn", 31)) totalCost = totalCost.div("1e6")

                let polynomial = new Decimal(tmp[this.layer].buyables[this.id].exponentialBase)
                polynomial = polynomial.pow(timesBought).sub(1)
                polynomial = polynomial.div(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                totalCost = totalCost.mul(polynomial)
                return [totalCost, timesBought]
            },
        },
        22: {
            base() {return new Decimal("1e28")},
            exponentialBase() {
                let init = new Decimal("2500")
                return init
            },
            cost(x) {
                let base = tmp[this.layer].buyables[this.id].base
                let expbase = tmp[this.layer].buyables[this.id].exponentialBase
                let multi = new Decimal(expbase).pow(x)

                let final = base.mul(multi)
                if (hasUpgrade("rn", 31)) final = final.div("1e6")

                return final //if you add anything to the cost formula, make sure to update the buymax()!
                //do this by using the reciprocoal function, and right after let timesBought
                //also, after the line after initializing totalCost, use it with same function
            },
            title: "C",
            display() {
                let added = ""
                return "Multiplies the \"L\" buyable base effect by x" + format(tmp[this.layer].buyables[this.id].effectBase) + " each purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("rn", 7)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal("100")
                base = base.mul(buyableEffect("rn", 23))
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt)

                effect = effect.pow(buyableEffect("rn", 31))
                
                let softcap1 = new Decimal(0.25)
                let softcap1Start = new Decimal("1e10")

                if (effect.gte(softcap1Start)) effect = effect.pow(softcap1).mul(new Decimal(softcap1Start).pow(decimalOne.sub(softcap1))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("1e75")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return hasUpgrade("rn", 24)},
            buyMax() {
                let timesBought = player[this.layer].points
                //insert cost effects here
                if (hasUpgrade("rn", 31)) timesBought = timesBought.mul("1e6")

                timesBought = timesBought.mul(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].base)
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))
                timesBought = timesBought.add(1).log(tmp[this.layer].buyables[this.id].exponentialBase)
                timesBought = timesBought.floor()

                let totalCost = tmp[this.layer].buyables[this.id].base
                totalCost = totalCost.mul(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))

                //insert cost effects here
                if (hasUpgrade("rn", 31)) totalCost = totalCost.div("1e6")

                let polynomial = new Decimal(tmp[this.layer].buyables[this.id].exponentialBase)
                polynomial = polynomial.pow(timesBought).sub(1)
                polynomial = polynomial.div(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                totalCost = totalCost.mul(polynomial)
                return [totalCost, timesBought]
            },
        },
        23: {
            base() {return new Decimal("1e55")},
            exponentialBase() {
                let init = new Decimal("1e5")
                return init
            },
            cost(x) {
                let base = tmp[this.layer].buyables[this.id].base
                let expbase = tmp[this.layer].buyables[this.id].exponentialBase
                let multi = new Decimal(expbase).pow(x)

                let final = base.mul(multi)
                if (hasUpgrade("rn", 31)) final = final.div("1e6")

                return final //if you add anything to the cost formula, make sure to update the buymax()!
                //do this by using the reciprocoal function, and right after let timesBought
                //also, after the line after initializing totalCost, use it with same function
            },
            title: "D",
            display() {
                let added = ""
                return "Multiplies the \"C\" buyable base effect by x" + format(tmp[this.layer].buyables[this.id].effectBase) + " each purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("rn", 7)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal("25")
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt)

                effect = effect.pow(buyableEffect("rn", 31))
                
                let softcap1 = new Decimal(0.25)
                let softcap1Start = new Decimal("2500")

                if (effect.gte(softcap1Start)) effect = effect.pow(softcap1).mul(new Decimal(softcap1Start).pow(decimalOne.sub(softcap1))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("1e10")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return hasUpgrade("rn", 27)},
            buyMax() {
                let timesBought = player[this.layer].points
                //insert cost effects here
                if (hasUpgrade("rn", 31)) timesBought = timesBought.mul("1e6")

                timesBought = timesBought.mul(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].base)
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))
                timesBought = timesBought.add(1).log(tmp[this.layer].buyables[this.id].exponentialBase)
                timesBought = timesBought.floor()

                let totalCost = tmp[this.layer].buyables[this.id].base
                totalCost = totalCost.mul(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))

                //insert cost effects here
                if (hasUpgrade("rn", 31)) totalCost = totalCost.div("1e6")

                let polynomial = new Decimal(tmp[this.layer].buyables[this.id].exponentialBase)
                polynomial = polynomial.pow(timesBought).sub(1)
                polynomial = polynomial.div(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                totalCost = totalCost.mul(polynomial)
                return [totalCost, timesBought]
            },
        },
        31: {
            base() {return new Decimal("1e80")},
            exponentialBase() {
                let init = new Decimal("1e10")
                return init
            },
            cost(x) {
                let base = tmp[this.layer].buyables[this.id].base
                let expbase = tmp[this.layer].buyables[this.id].exponentialBase
                let multi = new Decimal(expbase).pow(x)

                let final = base.mul(multi)

                return final //if you add anything to the cost formula, make sure to update the buymax()!
                //do this by using the reciprocoal function, and right after let timesBought
                //also, after the line after initializing totalCost, use it with same function
            },
            title: "M",
            display() {
                let added = ""
                return "Raises the above buyable effects by ^" + format(tmp[this.layer].buyables[this.id].effectBase) + " each purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: ^" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (false){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal("1.01")
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt)
                
                let softcap1 = new Decimal(0.25)
                let softcap1Start = new Decimal("2500")

                if (effect.gte(softcap1Start)) effect = effect.pow(softcap1).mul(new Decimal(softcap1Start).pow(decimalOne.sub(softcap1))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("1e10")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return hasUpgrade("rn", 33)},
            buyMax() {
                let timesBought = player[this.layer].points
                //insert cost effects here

                timesBought = timesBought.mul(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].base)
                timesBought = timesBought.div(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))
                timesBought = timesBought.add(1).log(tmp[this.layer].buyables[this.id].exponentialBase)
                timesBought = timesBought.floor()

                let totalCost = tmp[this.layer].buyables[this.id].base
                totalCost = totalCost.mul(tmp[this.layer].buyables[this.id].exponentialBase.pow(getBuyableAmount(this.layer, this.id)))

                //insert cost effects here

                let polynomial = new Decimal(tmp[this.layer].buyables[this.id].exponentialBase)
                polynomial = polynomial.pow(timesBought).sub(1)
                polynomial = polynomial.div(tmp[this.layer].buyables[this.id].exponentialBase.sub(1))
                totalCost = totalCost.mul(polynomial)
                return [totalCost, timesBought]
            },
        },
    },

    challenges: {
        11: {
            name: "Vinculum Tier",
            challengeDescription: "<i>\"You don't like the tiny limit of Roman Numerals, so you expanded them. Simple, right?\"</i><br><br>^0.25 Points and Fundamentality. The \"V\" buyable does not work.",
            goalDescription() {return `Have ${format(tmp.rn.challenges[11].goal)} Fundamentality.<br>You are at Vinculum Tier ${challengeCompletions(this.layer, this.id)}.`},
            rewardDescription() {return `x2 Roman Essence and +1 free \"I\" buyable per completion.<br>Currently: x${format(challengeEffect("rn", 11)[0])} RE, +${format(challengeEffect("rn", 11)[1])} buyables`},
            completionLimit() {
                let value = 50
                return value
            },
            rewardEffect() {
                let base = challengeCompletions(this.layer, this.id)

                final1 = Decimal.pow(2, base)
                final2 = base

                return [final1, final2]
            },
            canComplete: function() {return player.f.points.gte(tmp[this.layer].challenges[this.id].goal)},
            goal() {
                let base = new Decimal("1e17300")

                base = base.pow(new Decimal(challengeCompletions(this.layer, this.id)).div(10).add(1))
                if (challengeCompletions(this.layer, this.id) >= 15){
                    if (hasUpgrade("ar", 104)) base = base.pow(1.0333)
                    else base = base.pow(1.1)
                }

                if (challengeCompletions(this.layer, this.id) >= 30){
                    if (hasUpgrade("ar", 46)) base = base.pow(1.4)
                    else base = base.pow(1.5)
                }
                
                if (challengeCompletions(this.layer, this.id) >= 40){
                    if (hasUpgrade("rn", 36)) base = base.pow(1.05)
                    else base = base.pow(2)
                }
                
                if (challengeCompletions(this.layer, this.id) >= 49){
                    base = base.pow(1.5)
                }

                return base
            },
            style() {
                if (!hasChallenge(this.layer, this.id)) return {
                    "width": "400px",
                }
                if (hasChallenge(this.layer, this.id)) return {
                    "width": "400px",
                    "background": "#77bf5f",
                }
            },
            unlocked() {return hasUpgrade("rn", 17)},

        },
    },

    milestones: {
        1: {
            requirementDescription: "1: 1e90,000 Points in AC6",
            effectDescription: "x25 Roman Essence.",
            done() { return inChallenge("ar", 23) && player.points.gte("1e90000") },
            unlocked() { return hasUpgrade("rn", 17) },
        },
        2: {
            requirementDescription: "2: 1e105,000 Points in AC6",
            effectDescription: "^1.25 Shapes and RE inside AC6.",
            done() { return inChallenge("ar", 23) && player.points.gte("1e105000") },
            unlocked() { return hasMilestone("rn", this.id - 1) },
        },
        3: {
            requirementDescription: "3: 1e122,000 Points in AC6",
            effect(){
                let base = player.points.add(1)

                base = base.log(10).add(1).pow(15)

                return base
            },
            effectDescription() { return "Vinculum Tier now gives free \"V\" buyables. Points boost Shapes after softcap. Currently: x" + format(milestoneEffect(this.layer, this.id)) + " to Shapes" },
            done() { return inChallenge("ar", 23) && player.points.gte("1e122000") },
            unlocked() { return hasMilestone("rn", this.id - 1) },
        },
        4: {
            requirementDescription: "4: 1e144,000 Points in AC6",
            effect(){
                let base = player.add.points.add(1)

                base = base.log(10).div(100).add(1)

                return base
            },
            effectDescription() { return "Addition boosts Roman Essence. Currently: x" + format(milestoneEffect(this.layer, this.id)) + " to RE" },
            done() { return inChallenge("ar", 23) && player.points.gte("1e144000") },
            unlocked() { return hasMilestone("rn", this.id - 1) },
        },
        5: {
            requirementDescription: "5: 1e215,000 Points in AC6",
            effectDescription: "Automatically bulk-buy the \"V\" and \"X\" buyables.",
            done() { return inChallenge("ar", 23) && player.points.gte("1e215000") },
            unlocked() { return hasMilestone("rn", this.id - 1) },
        },
        6: {
            requirementDescription: "6: 1e275,000 Points in AC6",
            effectDescription: "Raise \"V\" and \"X\" buyable effects to ^1.1. Double the free \"I\" buyables given from Vinculum Tier.",
            done() { return inChallenge("ar", 23) && player.points.gte("1e275000") },
            unlocked() { return hasMilestone("rn", this.id - 1) },
        },
        7: {
            requirementDescription: "7: 1e382,000 Points in AC6",
            effectDescription: "Automate and bulk-buy the \"L\", \"C\", and \"D\" buyables. ^1.1 Roman Essence.",
            done() { return inChallenge("ar", 23) && player.points.gte("1e382000") },
            unlocked() { return hasMilestone("rn", this.id - 1) },
        },
        8: {
            requirementDescription: "8: 1e530,000 Points in AC6",
            effectDescription: "The base of \"IXCM Repetition\" is now 5.",
            done() { return inChallenge("ar", 23) && player.points.gte("1e530000") },
            unlocked() { return hasMilestone("rn", this.id - 1) },
        },
    },

    clickables: {
        11: {
            title() {
                return "Nulla Sacrifice"
            },
            canClick() {return true},
            onClick() {
                player.rn.nullaExponent = player.rn.nullaExponent.add(player.rn.nullaExponentGain)
                player.rn.challenges[11] = 0
            },
            style() {
                return {
                    "width": "150px",
                    "height": "100px",
                }
            },
            unlocked() {return hasUpgrade("rn", 34)},
        },
    },

    update(diff){
        //automation
        let automationBoolean = false

        if (hasUpgrade("rn", 16)) automationBoolean = true

        if (automationBoolean){
            let layer = "rn"
            let list = [11]
            if (hasMilestone("rn", 5)) list.push(12, 13)
            if (hasMilestone("rn", 7)) list.push(21, 22, 23)
            for (const id of list){
                if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                    tmp[layer].buyables[id].buy()
                }
            }
        }

        //arithmetic upgrade 26
        if (player.f.points.gte(tmp.rn.challenges[11].goal) && player.rn.challenges[11] < 50 && inChallenge("ar", 23) && hasUpgrade("ar", 45)) player.rn.challenges[11] += 1

        //ne
        if (hasUpgrade("rn", 34)){
            let mult = new Decimal(player.rn.challenges[11]).add(1)
            mult = mult.log("1e10").add(1)
            player.rn.nullaExponentGain = Decimal.max(0, mult.sub(player.rn.nullaExponent))
        }
    },

    glowColor() {
        let layer = "rn"
        if (tmp.rn.challenges[11].canComplete && inChallenge(layer, 11)) return "red"
        for (const id of [11, 12, 13, 21, 22, 23, 31]) {
            if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                return "cyan"
            }
        }

        return ""
    },
    shouldNotify() {
        let layer = "rn"
        if (tmp.rn.challenges[11].canComplete && inChallenge(layer, 11)) return true
        for (const id of [11, 12, 13, 21, 22, 23, 31]) {
            if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                return true
            }
        }
        return false
    },

    branches: [["ar", 1]],
    tooltip() {return format(player.rn.points) + " Roman Essence (+" + format(getResetGain("rn")) + " Roman Essence on reset)"},
})
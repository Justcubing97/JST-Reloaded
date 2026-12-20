addLayer("f", {
    name: "f", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "FND", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),

        softcap1: new Decimal(0.25),
        softcap1Start: new Decimal("1e1000"),
        softcap2: new Decimal(0.25),
        softcap2Start: new Decimal("1e50000"),
    }},
    color: "rgb(255, 204, 0)",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "Fundamentality", // Name of prestige currency
    baseResource: "Points", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        let layer;
        let mult = new Decimal(1)
        //add
        layer = "f"
        if (!getClickableState("sub", 1001) || (getClickableState("sub", 1001) && !getClickableState("sub", 24))){
            if (hasUpgrade(layer, 21)) mult = mult.add(3)
            if (hasUpgrade(layer, 27)) mult = mult.add(25)
        }

        mult = mult.add(player.add.additionTypeFunda.pow(5))

        layer = "p"
        if (hasMilestone(layer, 1)) mult = mult.add(10)
        //mul
        layer = "f"
        if (!getClickableState("sub", 1001) || (getClickableState("sub", 1001) && !getClickableState("sub", 24))){
            if (hasUpgrade(layer, 15)) mult = mult.mul(2)
            if (hasUpgrade(layer, 16)) mult = mult.mul(8)
            if (hasUpgrade(layer, 22)) mult = mult.mul(upgradeEffect(layer, 22))
            if (hasUpgrade(layer, 24)) mult = mult.div(5)
            if (hasUpgrade(layer, 25)) mult = mult.mul(25)
            if (hasUpgrade(layer, 36)) mult = mult.mul(20)
        }
    
        if (hasUpgrade(layer, 41)) mult = mult.mul(377377)
            
        layer = "p"
        if (hasMilestone(layer, 1)) mult = mult.mul(5)
        if (hasMilestone(layer, 9)) mult = mult.mul(milestoneEffect(layer, 9))
        if (hasMilestone(layer, 13)) mult = mult.mul(10000)

        mult = mult.mul(buyableEffect(layer, 11))

        layer = "rn" //ALWAYS INCLUDE THE CONDITIONAL
        if (inChallenge("ar", 23)){
            mult = mult.mul(buyableEffect("rn", 11))
            if (hasUpgrade("rn", 23)) mult = mult.mul(upgradeEffect("rn", 14))
        }
        
        layer = "ar"
        if (getClickableState("sub", 1001) && getClickableState("sub", 42)) mult = mult.div(player[layer].effectFV1)
        else mult = mult.mul(player[layer].effectFV1)
        if (hasChallenge(layer, 23)) mult = mult.mul("1e10000")

        layer = "poly"
        if (hasUpgrade(layer, 115)) mult = mult.mul("1e100")

        layer = "pf"
        mult = mult.mul(buyableEffect(layer, 23)[1])
        if (hasUpgrade(layer, 135)) mult = mult.mul(upgradeEffect(layer, 135))

        layer = "sta"
        if (hasUpgrade(layer, 11)) mult = mult.mul("1e1000")
        //exp 
        layer = "f"
        if (hasUpgrade(layer, 43)) mult = mult.pow(1.044)

        layer = "d"
        if (player.d.points.gte(1)) mult = mult.pow(1.05)
        if (player.d.points.gte(5)) mult = mult.pow(1.025)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)

        layer = "poly"
        mult = mult.pow(player.poly.hexagonsEffect1)
        mult = mult.pow(tmp.poly.challenges[11].rewardEffect[1])
        //other hypers
        //time dilations/chals
        layer = "sub"
        if (getClickableState(layer, 1001)){
            if (getClickableState(layer, 21)) mult = mult.pow(0.5)
            if (getClickableState(layer, 22)) mult = mult.pow(0.25)
        }
        layer = "ar"
        if (inChallenge(layer, 11)) mult = mult.pow(0.5)
        if (inChallenge(layer, 21)) mult = mult.div(player.add.additionTypeLimit.pow(30).add(1))
            
        if (inChallenge(layer, 23)) mult = mult.pow(0.1)
            
        layer = "rn"
        if (inChallenge(layer, 11)) mult = mult.pow(0.25)
        //softcaps
        //final
        return mult
    }, //do everything inside the gainMult()
    getResetGain() {
        let layer = "f"
		if (tmp[layer].baseAmount.lt(tmp[layer].requires)) return decimalZero
		let mult = tmp[layer].baseAmount.div(tmp[layer].requires).pow(tmp[layer].exponent).times(tmp[layer].gainMult).pow(tmp[layer].gainExp)

        if (mult.gte(player[layer].softcap1Start)) mult = mult.pow(player[layer].softcap1).mul(new Decimal(player[layer].softcap1Start).pow(decimalOne.sub(player[layer].softcap1)))

        if (hasUpgrade("poly", 24)) mult = mult.mul("1e10")

        if (hasMilestone("poly", 2)) mult = mult.pow(1.01)
            
        if (mult.gte(player[layer].softcap2Start)) mult = mult.pow(player[layer].softcap2).mul(new Decimal(player[layer].softcap2Start).pow(decimalOne.sub(player[layer].softcap2)))

		return mult.floor().max(0);
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "f", description: "F: Reset for Fundamentality", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){
        player.f.unlocked = true
        return player.f.unlocked
    },
    passiveGeneration() {
        if (hasMilestone("p", 2)) return 1
        if (hasUpgrade("ar", 24)) return 1
        if (hasMilestone("poly", 1)) return 1
        if (hasUpgrade("pf", 104)) return 1
        return 0
    },
    doReset(resettingLayer) {
        // Stage 1, almost always needed, makes resetting this layer not delete your progress
        if (layers[resettingLayer].row <= this.row) return;

        // Stage 2, track which specific subfeatures you want to keep, e.g. Upgrade 11, Challenge 32, Buyable 12
        let keptUpgrades = []
        if (hasMilestone("p", 10)) keptUpgrades.push(32)

        if (hasMilestone("poly", 18)){
            for (const id of [51, 52, 53, 54, 55, 56, 57]) {
                if (hasUpgrade("f", id)) {
                    keptUpgrades.push(id)
                }
            }
        }

        let keptBuyables = []

        // Stage 3, track which main features you want to keep - all upgrades, total points, specific toggles, etc.
        let keep = [];

        // Stage 4, do the actual data reset
        layerDataReset(this.layer, keep);

        // Stage 5, add back in the specific subfeatures you saved earlier
        player[this.layer].upgrades.push(...keptUpgrades)
    }, //THANK YOU ESCAPEE FROM THE TMT SERVER

    tabFormat: {
        "Main": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(255, 200, 0); text-shadow: 0px 0px 10px rgb(255, 200, 0)">${format(player.f.points)}</h2> Fundamentality (Funda)`}],
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.points)} Points.`}],
                "blank",
                "upgrades",
            ],
        },
    },

    upgrades: {
        11: {
            title: "The First Upgrade",
            description: "x2 Points.",
            cost: new Decimal("1"),
            unlocked() {return true},
        },
        12: {
            title: "Point Boost",
            description: "x3 Points.",
            cost: new Decimal("3"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "The Order of Operations",
            description: "+1 Points. Boosts are applied +, *, ^, tetration, followed by time dilations and challenges.",
            cost: new Decimal("10"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        14: {
            title: "Multiply!",
            description: "x5 Points!",
            cost: new Decimal("50"),
            unlocked() {return hasUpgrade(this.layer, 15)},
        },
        15: {
            title: "Wrong Order",
            description: "x2 Fundamentality and Points.",
            cost: new Decimal("20"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        16: {
            title: "Fundamental Boost",
            description: "x8 Funda! And +5 Points!",
            cost: new Decimal("200"),
            unlocked() {return hasUpgrade(this.layer, 14)},
        },
        17: {
            title: "Progressing",
            effect() {
                if (getClickableState("sub", 1001) && getClickableState("sub", 23)) return new Decimal(1)
                
                let base = player.f.points.add(1)
                let logbase = new Decimal(2)
                let expbase = new Decimal(2.5)

                if (hasUpgrade("f", 23)) logbase = logbase.sub(0.5)
                if (hasMilestone("p", 8)) logbase = logbase.sub(0.49)
                    
                if (hasMilestone("p", 3)) expbase = expbase.add(1.5)
                if (hasUpgrade("ar", 26)) expbase = expbase.add(25)

                base = base.pow(expbase).add(1).log(logbase).add(1)
                
                if (hasUpgrade("ar", 26)) base = base.pow(4)
                if (hasUpgrade("poly", 216)) base = base.pow(100)
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap
                return base
            },
            effectDisplay() {
                let text =  "x" + format(upgradeEffect(this.layer, this.id)) + " to Points"
                return text
            },
            description: "Fundamentality boosts Points. Things are getting spicy.",
            cost: new Decimal("1000"),
            unlocked() {return hasUpgrade(this.layer, 14)},
        },

        21: {
            title: "NOT Identical to JST!",
            description: "+3 Funda.",
            cost: new Decimal("12000"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        22: {
            title: "Mutual Relationship",
            effect() {
                if (getClickableState("sub", 1001) && getClickableState("sub", 23)) return new Decimal(1)
                let base = player.points.add(1)
                let logbase = new Decimal(3)
                let expbase = new Decimal(0.875)

                if (hasUpgrade("f", 23)) logbase = logbase.sub(0.5)
                    
                if (hasAchievement("a", 13)) expbase = expbase.add(0.375)
                if (hasMilestone("p", 3)) expbase = expbase.add(1.5)

                base = base.pow(expbase).add(1).log(logbase).add(1)
                
                if (hasAchievement("a", 55)) base = base.pow(50)

                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap
                return base
            },
            effectDisplay() {
                let text =  "x" + format(upgradeEffect(this.layer, this.id)) + " to Funda"
                return text
            },
            description: "Points boost Funda. Things are getting spicier.",
            cost: new Decimal("1e5"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        23: {
            title: "Indirect Effect",
            description: "The logarithm bases in \"Progressing\" and \"Mutual Relationship\" are reduced by -0.5.",
            cost: new Decimal("1e6"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },

        24: {
            title: "Buying one of these upgrades",
            description: "x150 Points, but ÷5 Funda.",
            cost() {
                if (hasUpgrade(this.layer, 25)) return new Decimal("1e7")
                return new Decimal("1.5e6")
            },
            unlocked() {return hasUpgrade(this.layer, 23)},
        },
        25: {
            title: "Increases the cost of the other",
            description: "x25 Funda, but ÷10 Points.",
            cost() {
                if (hasUpgrade(this.layer, 24)) return new Decimal("3e6")
                return new Decimal("1.5e6")
            },
            unlocked() {return hasUpgrade(this.layer, 23)},
        },

        26: {
            title: "Affection <3",
            description: "x75 Points. No strings attached! <3",
            cost: new Decimal("25e6"),
            unlocked() {return hasUpgrade(this.layer, 24) && hasUpgrade(this.layer, 25)},
        },
        27: {
            title: "Last of Layer 1",
            description: "+25 Points and Funda! <3 Unlock the next layer~",
            cost: new Decimal("5e8"),
            unlocked() {return hasUpgrade(this.layer, 26)},
        },
        
        31: {
            title: "The Third Row!",
            description: "+2 Numbers.",
            cost: new Decimal("1e30"),
            unlocked() {return hasMilestone("p", 8)},
        },
        32: {
            title: "Buyable Bargain",
            description: "-0.1 to the first three Primitive buyable scalings.",
            cost: new Decimal("1e36"),
            unlocked() {return hasMilestone("p", 8)},
        },
        33: {
            title: "Recursion",
            effect() {
                let base = player.points.add(1)
                let logbase = new Decimal(3)
                let expbase = new Decimal(3)

                base = base.pow(expbase).add(1).log(logbase).add(1)
                if (hasMilestone("div", 7)) base = base.pow(100)

                let softcap = new Decimal(0.1)
                let softcapStart = new Decimal("1e1000")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap
                return base
            },
            effectDisplay() {
                let text =  "x" + format(upgradeEffect(this.layer, this.id)) + " to Points"
                return text
            },
            description: "Points boost themselves.",
            cost: new Decimal("1e45"),
            unlocked() {return hasMilestone("p", 8)},
        },
        34: {
            title: "More Upgrades!",
            description: "x1e10 Points! The largest multiplier so far.",
            cost: new Decimal("1e50"),
            unlocked() {return hasMilestone("p", 11)},
        },
        35: {
            title: "Upgrade Multiplier",
            effect() {
                let base = new Decimal(player.f.upgrades.length)

                if (hasUpgrade("f", 56)){
                    base = base.add(player.cb.upgrades.length)
                    base = base.add(player.sub.upgrades.length)
                    base = base.add(player.mul.upgrades.length)
                    base = base.add(player.div.upgrades.length)
                    base = base.add(player.ar.upgrades.length)
                    base = base.add(player.poly.upgrades.length)
                    base = base.add(player.pf.upgrades.length)
                }
                
                base = base.pow(0.75)

                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e500")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap
                return base
            },
            effectDisplay() {
                let text =  "x" + format(upgradeEffect(this.layer, this.id)) + " to Numbers"
                return text
            },
            description: "The number of bought Funda upgrades multiplies Numbers.",
            cost: new Decimal("1e64"),
            unlocked() {return hasMilestone("p", 11)},
        },
        36: {
            title: "Triple Effect",
            description: "x2 Numbers, x20 Funda, and x200,000 Points.",
            cost: new Decimal("1e70"),
            unlocked() {return hasMilestone("p", 11)},
        },
        37: {
            title: "x1e21",
            description: "+21 Numbers and x21,000,000 Points.",
            cost: new Decimal("1e91"),
            unlocked() {return hasMilestone("p", 11)},
        },
        
        41: {
            title: "Random Number",
            description: "x377 Numbers, x377,377 Funda and x377,377,377 Points.",
            cost: new Decimal("3.77e377"),
            unlocked() {return hasMilestone("p", 14)},
        },
        42: {
            title: "404: Inequalities not Found",
            description: "x4.04 all Ineqs., Functions, EP, and OP.",
            cost: new Decimal("1e404"),
            unlocked() {return hasMilestone("p", 14)},
        },
        43: {
            title: "A = 440 Hz",
            description: "^1.0440 Funda.",
            cost: new Decimal("1e440"),
            unlocked() {return hasMilestone("p", 14)},
        },
        
        44: {
            title: "Back to Basics",
            description: "x1e500 Points. One of the more powerful pure multipliers!",
            cost: new Decimal("1e2580"),
            unlocked() {return hasMilestone("ar", 14)},
        },
        45: {
            title: "Cost Scaling",
            description: "If you don't like it, play classic JST. x1e750 Points this time!",
            cost: new Decimal("1e3600"),
            unlocked() {return hasMilestone("ar", 14)},
        },
        46: {
            title: "Point Boost II",
            description: "x1e1000 Points.",
            cost: new Decimal("1e4900"),
            unlocked() {return hasMilestone("ar", 14)},
        },
        47: {
            title: "Balancing Isn't This Hard, JC97",
            description: "x1e1500 Points. It is that hard, upgrade 28.",
            cost: new Decimal("e1e4"),
            unlocked() {return hasMilestone("ar", 14)},
        },
        
        51: {
            title: "Return to the Basics",
            description: "x3 Planetary Fragments and x6 Diamond.",
            cost: new Decimal("e5.2e4"),
            unlocked() {return hasMilestone("poly", 18)},
        },
        52: {
            title: "Let's get another buyable!",
            description: "Unlock a Number Core buyable.",
            cost: new Decimal("e5.4e4"),
            unlocked() {return hasMilestone("poly", 18)},
        },
        53: {
            title: "Fundamental Exponential",
            description: "Cube the first Core Booster effect and x5 Stone-Emerald.",
            cost: new Decimal("e5.8e4"),
            unlocked() {return hasMilestone("poly", 18)},
        },
        54: {
            title: "Bonus Sacrifice",
            description: "Add +0.005 to the Funda/Nums/OP boost from Constructor Sacrifice.",
            cost: new Decimal("e6.2e4"),
            unlocked() {return hasMilestone("poly", 18)},
        },
        55: {
            title: "Fundamental Automation",
            description: "Automate the 11th row of TMT.",
            cost: new Decimal("e6.8e4"),
            unlocked() {return hasMilestone("poly", 18)},
        },
        56: {
            title: "All-Inclusive",
            description: "\"Upgrade Multiplier\" now uses all upgrades up to Planetary, and it boosts power of Jupiter Generators.",
            cost: new Decimal("e7.5e4"),
            unlocked() {return hasMilestone("poly", 18)},
        },
        57: {
            title: "The Phigros Crossover",
            description: "Unlock Ametrine.",
            cost: new Decimal("e1e5"),
            unlocked() {return hasMilestone("poly", 18)},
        },
    },

    buyables: {

    },

    update(diff){
        //automation
        let automationBoolean = false

        if (hasMilestone("p", 5)) automationBoolean = true
        if (hasUpgrade("ar", 15)) automationBoolean = true
        if (hasUpgrade("poly", 13)) automationBoolean = true
        if (hasUpgrade("pf", 101)) automationBoolean = true

        if (automationBoolean){
            let list = [11, 12, 13, 14, 15, 16, 17, 21, 22, 23, 24, 25, 26, 27]
            if (hasMilestone("p", 10)) list.push(31, 32, 33)
            if (hasUpgrade("ar", 15)) list.push(31, 32, 33, 34, 35, 36, 37)
            if (hasUpgrade("poly", 13)) list.push(31, 32, 33, 34, 35, 36, 37, 41, 42, 43)
            if (hasMilestone("poly", 16)) list.push(44, 45, 46, 47)
            if (hasUpgrade("pf", 102)) list.push(31, 32, 33, 34, 35, 36, 37, 41, 42, 43, 44, 45, 46, 47)
            for (const id of list){
                if (!hasUpgrade("f", id) && canAffordUpgrade("f", id) && tmp.f.upgrades[id].unlocked) buyUpgrade("f", id)
            }
        }

        //softcap
        let mult = new Decimal("1e1000")
        if (hasMilestone("poly", 7)) mult = mult.mul("1e250")
        if (inChallenge("pb", 31)) mult = new Decimal("1e100")
        player.f.softcap1Start = mult
    
        mult = new Decimal("0.25")
        if (hasMilestone("poly", 7)) mult = mult.mul("2")
        if (inChallenge("pb", 31)) mult = new Decimal(0.01)
        player.f.softcap1 = mult

        mult = new Decimal(0.25)
        player.f.softcap2 = mult
        
        mult = new Decimal("1e50000")
        mult = mult.mul(tmp.pb.challenges[31].rewardEffect)
        player.f.softcap2Start = mult
    },

    glowColor() {
        let layer = "f"
        for (id in tmp[layer].upgrades){
            if (isPlainObject(layers[layer].upgrades[id])){
                if (canAffordUpgrade(layer, id) && !hasUpgrade(layer, id) && tmp[layer].upgrades[id].unlocked){
                    return "red"
                }
            }
        }

        return ""
    },

    branches: [["p", 1], ["rn", 1]],
    tooltip() {
        let text = format(player.f.points) + " Fundamentality (+" + format(getResetGain("f")) + " Fundamentality on reset)"
        if (player.f.points.gte(player.f.softcap2Start)) text += `<br>[SECOND SOFTCAP - ${format(player.f.softcap2Start)} - ^${format(player.f.softcap2)}]`
        else if (player.f.points.gte(player.f.softcap1Start)) text += `<br>[FIRST SOFTCAP - ${format(player.f.softcap1Start)} - ^${format(player.f.softcap1)}]`
        return text
    },
})
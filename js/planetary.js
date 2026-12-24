addLayer("pf", {
    name: "pf", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "PFR", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),

        //expedition
        position: new Decimal(1),
        tentativeTime: new Decimal(5),
        tentativeRealTime: new Decimal(0),
        currentTime: new Decimal(0),
        currentRealTime: new Decimal(0),
        timewarp: new Decimal(1),
        onExpedition: false,

        stone: new Decimal(0),
        stoneGain: new Decimal(0),
        copper: new Decimal(0),
        copperGain: new Decimal(0),
        iron: new Decimal(0),
        ironGain: new Decimal(0),
        gold: new Decimal(0),
        goldGain: new Decimal(0),
        diamond: new Decimal(0),
        diamondGain: new Decimal(0),
        emerald: new Decimal(0),
        emeraldGain: new Decimal(0),
        ruby: new Decimal(0),
        rubyGain: new Decimal(0),
        ametrine: new Decimal(0),
        ametrineGain: new Decimal(0),

        //generators
        planetPower: new Decimal(0),
        planetPowerEffect: new Decimal(1),
        mercuryGen: new Decimal(0),
        mercuryEffect: new Decimal(0),
        venusGen: new Decimal(0),
        venusEffect: new Decimal(0),
        earthGen: new Decimal(0),
        earthEffect: new Decimal(0),
        marsGen: new Decimal(0),
        marsEffect: new Decimal(0),
        jupiterGen: new Decimal(0),
        jupiterEffect: new Decimal(0),
        saturnGen: new Decimal(0),
        saturnEffect: new Decimal(0),
        uranusGen: new Decimal(0),
        uranusEffect: new Decimal(0),
        neptuneGen: new Decimal(0),
        neptuneEffect: new Decimal(0),

        softcap1: new Decimal(0.25),
        softcap1Start: new Decimal("1e1000"), //defaults for normal layers

        softcap1PP: new Decimal(0.25),
        softcap1StartPP: new Decimal("1e5000"), //defaults for normal layers

        softcap1PG: new Decimal(0.1),
        softcap1StartPG: new Decimal("1e2000"), //defaults for normal layers
    }},
    color: "rgb(153,255,255)",
	nodeStyle() {
		const style = {};
		style.background = "linear-gradient( rgb(102,153,255), rgb(153,255,255))";
		return style;
	},
    requires: new Decimal("1e650"), // Can be a function that takes requirement increases into account
    resource: "Planetary Fragments", // Name of prestige currency
    baseResource: "Shapes", // Name of resource prestige is based on
    baseAmount() {return player.poly.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.0175, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        let layer;
        let mult = new Decimal(1)
        //add
        layer = "d"
        if (player.d.points.gte(5)) mult = mult.add(2.5)

        layer = "pf"
        if (hasMilestone(layer, 14)) mult = mult.add(10)
        //mul
        layer = "f"
        if (hasUpgrade(layer, 51)) mult = mult.mul(3)

        layer = "pf"
        if (hasMilestone(layer, 2)) mult = mult.mul(5)
        if (hasUpgrade(layer, 21)) mult = mult.mul(upgradeEffect(layer, 21))
        if (hasUpgrade(layer, 25)) mult = mult.mul(upgradeEffect(layer, 25))
        if (hasAchievement(layer, 14)) mult = mult.mul(player.div.points.add(1).log(100))
        if (hasAchievement(layer, 31)) mult = mult.mul(buyableEffect("ar", 11))
        if (hasUpgrade(layer, 117)) mult = mult.mul(upgradeEffect(layer, 117))
        mult = mult.mul(Decimal.min(buyableEffect("pf", 132), "1e250"))

        layer = "div"
        if (hasMilestone("div", 16)) mult = mult.mul(100)
        if (hasMilestone("div", 19)) mult = mult.mul(player.poly.squaresEffect2)

        layer = "ar"
        if (hasMilestone("ar", 20)) mult = mult.mul(25)
        if (hasChallenge("ar", 23)) mult = mult.mul("1e10")

        layer = "poly"
        if (hasUpgrade("poly", 33)) mult = mult.mul(2222)
        if (hasMilestone(layer, 19)) mult = mult.mul(player.poly.vertGain.add(1).log(10).mul(5))

        layer = "pb"
        mult = mult.mul(player.pb.tccEffect)
        if (hasMilestone(layer, 14)) mult = mult.mul((tmp.poly.challenges[11].rewardEffect[2] || new Decimal(1)).pow(0.075))
        //exp 
        layer =  "d"
        if (player.d.points.gte(5)) mult = mult.pow(1.025)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)
            
        layer = "pf"
        if (hasMilestone(layer, 17)) mult = mult.pow(1.05)
        if (hasMilestone(layer, 18)) mult = mult.pow(1.05)

        layer = "poly"
        if (hasUpgrade(layer, 45)) mult = mult.pow(1.05)
        //other hypers
        //time dilations/chals
        //final
        return mult
    }, //primary multi
    getResetGain() {
        let layer = "pf"
		if (tmp[layer].baseAmount.lt(tmp[layer].requires)) return decimalZero
		let gain = tmp[layer].baseAmount.div(tmp[layer].requires).pow(tmp[layer].exponent).times(tmp[layer].gainMult).pow(tmp[layer].gainExp)

        if (gain.gte(player[layer].softcap1Start)) gain = gain.pow(player[layer].softcap1).mul(new Decimal(player[layer].softcap1Start).pow(decimalOne.sub(player[layer].softcap1)))
        //put after first softcap things after this line
        if (hasMilestone("div", 20)) gain = gain.mul("1e20")
            
		gain = gain.times(tmp[layer].directMult)
		return gain.floor().max(0);
    },
    canReset() {
        if (inChallenge("ar", 23)) return false
		return tmp.pf.baseAmount.gte(tmp.pf.requires)
    },
    row: 5, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [ //use shift for currencies, regulars for minigames
        {key: "l", description: "L: Reset for Planetary Fragments", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){
        if (maxedChallenge("poly", 11)) player.pf.unlocked = true
        return player.pf.unlocked
    },
    passiveGeneration() {return false}, //use autoPrestige() if static!
    doReset(resettingLayer) {
        // Stage 1, almost always needed, makes resetting this layer not delete your progress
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
                ["display-text", function(){return `You have <h2 style="color: rgb(153,255,255); text-shadow: 0px 0px 10px rgb(153,255,255)">${format(player.pf.points)}</h2> Planetary Fragments (PF)`}],
                "blank",
                ["infobox", "resetWarning"],
                "blank",
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.poly.points)} Shapes.`}],
                "blank",
                ["upgrades", [1, 2, 3]],
                "blank",
                "milestones",
            ],
        },
        "Expedition": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(153,255,255); text-shadow: 0px 0px 10px rgb(153,255,255)">${format(player.pf.points)}</h2> Planetary Fragments (PF)`}],
                "blank",
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.poly.points)} Shapes.`}],
                "blank",
                ["bar", "expeditionDistance"],
                ["blank", "4px"],
                ["display-text", function(){if (player.pf.position.gte(5)) return `<span style="color: red">Because you're traveling outside the universe, Expedition times have increased drastically!<span>`}],
                "blank",
                ["clickables", [1]],
                "blank",
                ["display-text", function(){return `You have <h2 style="color: rgb(153,153,153); text-shadow: 0px 0px 10px rgb(153,153,153)">${format(player.pf.stone)}</h2> Stone`}],
                ["display-text", function(){return `This Expedition will give you ${format(player.pf.stoneGain)} Stone`}],
                "blank",
                ["display-text", function(){return `You have <h2 style="color: rgb(255, 153, 102); text-shadow: 0px 0px 10px rgb(255, 153, 102)">${format(player.pf.copper)}</h2> Copper`}],
                ["display-text", function(){return `This Expedition will give you ${format(player.pf.copperGain)} Copper`}],
                "blank",
                ["display-text", function(){if (hasUpgrade("pf", 13)) return `You have <h2 style="color: rgb(204, 204, 204); text-shadow: 0px 0px 10px rgb(204, 204, 204)">${format(player.pf.iron)}</h2> Iron`}],
                ["display-text", function(){if (hasUpgrade("pf", 13)) return `This Expedition will give you ${format(player.pf.ironGain)} Iron`}],
                "blank",
                ["display-text", function(){if (hasUpgrade("pf", 15)) return `You have <h2 style="color: rgb(255, 204, 0); text-shadow: 0px 0px 10px rgb(255, 204, 0)">${format(player.pf.gold)}</h2> Gold`}],
                ["display-text", function(){if (hasUpgrade("pf", 15)) return `This Expedition will give you ${format(player.pf.goldGain)} Gold`}],
                "blank",
                ["display-text", function(){if (hasMilestone("pf", 2)) return `You have <h2 style="color: rgb(0, 255, 255); text-shadow: 0px 0px 10px rgb(0, 255, 255)">${format(player.pf.diamond)}</h2> Diamonds`}],
                ["display-text", function(){if (hasMilestone("pf", 2)) return `This Expedition will give you ${format(player.pf.diamondGain)} Diamonds`}],
                "blank",
                ["display-text", function(){if (hasUpgrade("pf", 23)) return `You have <h2 style="color: rgb(0, 204, 0); text-shadow: 0px 0px 10px rgb(0, 204, 0)">${format(player.pf.emerald)}</h2> Emeralds`}],
                ["display-text", function(){if (hasUpgrade("pf", 23)) return `This Expedition will give you ${format(player.pf.emeraldGain)} Emeralds`}],
                "blank",
                ["display-text", function(){if (hasUpgrade("pf", 27)) return `You have <h2 style="color: rgb(204, 0, 0); text-shadow: 0px 0px 10px rgb(204, 0, 0)">${format(player.pf.ruby)}</h2> Rubies`}],
                ["display-text", function(){if (hasUpgrade("pf", 27)) return `This Expedition will give you ${format(player.pf.rubyGain)} Rubies`}],
                "blank",
                ["display-text", function(){if (hasUpgrade("f", 57)) return `You have <h2 style="color: rgb(153, 0, 255); text-shadow: 0px 0px 10px rgb(153, 0, 255)">${format(player.pf.ametrine)}</h2> Ametrine`}],
                ["display-text", function(){if (hasUpgrade("f", 57)) return `This Expedition will give you ${format(player.pf.ametrineGain)} Ametrine`}],
                "blank",
                ["buyables", [1, 2, 3]],
                "blank",
                "h-line",
                "blank",
                ["display-text", `Quality Upgrade Grid!`],
                "blank",
                ["upgrades", [10, 11, 12, 13, 14]],
            ],
            unlocked() {return hasUpgrade("pf", 11)}
        },
        "Generators": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(153,255,255); text-shadow: 0px 0px 10px rgb(153,255,255)">${format(player.pf.points)}</h2> Planetary Fragments (PF)`}],
                "blank",
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.poly.points)} Shapes.`}],
                "blank",
                ["display-text", function(){
                    if (getClickableState(this.layer, 111)) return `You have <h2 style="color: rgb(102,255,255); text-shadow: 0px 0px 10px rgb(102,255,255)">${format(player.pf.planetPower)}</h2> Planet Power (PP), <span style="color: red">dividing</span> Points by ÷${format(player.pf.planetPowerEffect)} because you prepared PC1`
                    return `You have <h2 style="color: rgb(102,255,255); text-shadow: 0px 0px 10px rgb(102,255,255)">${format(player.pf.planetPower)}</h2> Planet Power (PP), multiplying Points by x${format(player.pf.planetPowerEffect)}`
                }],
                ["display-text", function(){return `(+${format(player.pf.mercuryEffect)}/sec)`}],
                "blank",
                ["display-text", function(){if (player.pf.planetPower.gte(player.pf.softcap1StartPP)) return `<span style="color: rgb(255,0,0);">Planet Power softcap 1: ${format(player.pf.softcap1StartPP)} - ^${format(player.pf.softcap1PP)}</span>`}],
                ["display-text", function(){if (player.pf.mercuryGen.gte(player.pf.softcap1StartPG)) return `<span style="color: rgb(255,0,0);">Planetary Generator gain softcap 1: ${format(player.pf.softcap1StartPG)} - ^${format(player.pf.softcap1PG)}</span>`}],
                "blank",
                ["row", [
                    ["column", [
                        ["display-text", "<h2>Mercury</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.mercuryGen)} Mercury Generators`}],
                        ["display-text", function(){return `(+${format(player.pf.venusEffect)}/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 101).eq(0)) return "Unlock Mercury Generators first!"
                            return `Power: x${format(buyableEffect("pf", 101))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [101]],
                        "blank",
                        "blank",
                        ["display-text", "<h2>Earth</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.earthGen)} Earth Generators`}],
                        ["display-text", function(){return `(+${format(player.pf.marsEffect)}/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 111).eq(0)) return "Unlock Earth Generators first!"
                            return `Power: x${format(buyableEffect("pf", 111))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [111]],
                        "blank",
                        "blank",
                        ["display-text", "<h2>Jupiter</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.jupiterGen)} Jupiter Generators`}],
                        ["display-text", function(){return `(+${format(player.pf.saturnEffect)}/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 121).eq(0)) return "Unlock Jupiter Generators first!"
                            return `Power: x${format(buyableEffect("pf", 121))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [121]],
                        "blank",
                        "blank",
                        ["display-text", "<h2>Uranus</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.uranusGen)} Uranus Generators`}],
                        ["display-text", function(){return `(+${format(player.pf.neptuneEffect)}/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 131).eq(0)) return "Unlock Uranus Generators first!"
                            return `Power: x${format(buyableEffect("pf", 131))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [131]],
                    ]],
                    "blank",
                    ["column", [
                        ["display-text", "<h2>Venus</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.venusGen)} Venus Generators`}],
                        ["display-text", function(){return `(+${format(player.pf.earthEffect)}/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 102).eq(0)) return "Unlock Venus Generators first!"
                            return `Power: x${format(buyableEffect("pf", 102))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [102]],
                        "blank",
                        "blank",
                        ["display-text", "<h2>Mars</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.marsGen)} Mars Generators`}],
                        ["display-text", function(){return `(+${format(player.pf.jupiterEffect)}/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 112).eq(0)) return "Unlock Mars Generators first!"
                            return `Power: x${format(buyableEffect("pf", 112))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [112]],
                        "blank",
                        "blank",
                        ["display-text", "<h2>Saturn</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.saturnGen)} Saturn Generators`}],
                        ["display-text", function(){return `(+${format(player.pf.uranusEffect)}/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 122).eq(0)) return "Unlock Saturn Generators first!"
                            return `Power: x${format(buyableEffect("pf", 122))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [122]],
                        "blank",
                        "blank",
                        ["display-text", "<h2>Neptune</h2>"],
                        ["display-text", function(){return `You have ${format(player.pf.neptuneGen)} Neptune Generators`}],
                        ["display-text", function(){return `(+0.000/sec)`}],
                        ["display-text", function(){
                            if (getBuyableAmount("pf", 132).eq(0)) return "Unlock Neptune Generators first!"
                            return `Power: x${format(buyableEffect("pf", 132))}`
                        }],
                        ["blank", "4px"],
                        ["buyable", [132]],
                    ]],
                ]],
            ],
            unlocked() {return hasMilestone("pf", 1)}
        },
        "Challenges": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(153,255,255); text-shadow: 0px 0px 10px rgb(153,255,255)">${format(player.pf.points)}</h2> Planetary Fragments (PF)`}],
                "blank",
                "prestige-button",
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.poly.points)} Shapes.`}],
                "blank",
                ["display-text", function(){if (hasAchievement("pf", 11)) return `PC1: Quadruple the power of terrestrial Planetary Generators, and ^1.05 PP gain.`}],
                ["display-text", function(){if (hasAchievement("pf", 12)) return `PC2: Unlock a meta-effect of functions.`}],
                ["display-text", function(){if (hasAchievement("pf", 13)) return `PC3: -0.1 to the exponent of Core Booster cost, and unlock an effect of Core Boosters.`}],
                ["display-text", function(){if (hasAchievement("pf", 14)) return `PC4: -0.00002 to Division time scaling. Division boosts Planetary Fragments at a reduced rate.`}],
                ["display-text", function(){if (hasAchievement("pf", 21)) return `PC5: Automate the 5th Number Core buyable, and unlock a 6th. x1e200 Number Cores!`}],
                ["display-text", function(){if (hasAchievement("pf", 22)) return `PC6: Passively generate Shapes. Add three completions to Constructor Sacrifice.`}],
                ["display-text", function(){if (hasAchievement("pf", 23)) return `PC7: ^1.05 CS and the Point boost from Constructor Sacrifice is now x1e1375.`}],
                ["display-text", function(){if (hasAchievement("pf", 24)) return `PC8: +0.5 to the bases of Length and Width, and the Vertex hardcap is now a super strong softcap.`}],
                ["display-text", function(){if (hasAchievement("pf", 31)) return `PC9: Passively generate Roman Essence and AC6 Points (outside of AC6), and "IXCM Repetition" boosts PF.`}],
                ["display-text", function(){if (hasAchievement("pf", 32)) return `PC10: Accelerate Addition by x1e250, and then ^1.25, and unlock the next row of TMT.`}],
                "blank",
                "achievements",
                "blank",
                ["clickable", [101]],
                "blank",
                ["clickables", [11, 12]],
            ],
            unlocked() {return hasMilestone("pf", 6)}
        },
    },

    giveResourcesFromExpedition_PFR(){
        player.pf.onExpedition = !player.pf.onExpedition
        player.pf.stone = player.pf.stone.add(player.pf.stoneGain)
        player.pf.copper = player.pf.copper.add(player.pf.copperGain)
        if (hasUpgrade("pf", 13)) player.pf.iron = player.pf.iron.add(player.pf.ironGain)
        if (hasUpgrade("pf", 15)) player.pf.gold = player.pf.gold.add(player.pf.goldGain)
        if (hasMilestone("pf", 2)) player.pf.diamond = player.pf.diamond.add(player.pf.diamondGain)
        if (hasUpgrade("pf", 23)) player.pf.emerald = player.pf.emerald.add(player.pf.emeraldGain)
        if (hasUpgrade("pf", 27)) player.pf.ruby = player.pf.ruby.add(player.pf.rubyGain)
        if (hasUpgrade("f", 57)) player.pf.ametrine = player.pf.ametrine.add(player.pf.ametrineGain)
    },

    findMultsForResourcesExpedition_PFR(){
        let mult
        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log(100).pow(1))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(1.5))
        if (player.pf.position.gte(8)) mult = mult.pow(Decimal.div(1, player.pf.position.mul(1)).mul(6))
        mult = mult.mul(buyableEffect("pf", 11)[0])

        if (hasMilestone("pf", 4)) mult = mult.mul(50)
        if (hasUpgrade("f", 53)) mult = mult.mul(5)
        if (hasAchievement("pf", 13)) mult = mult.mul(player.cb.e4)
        if (hasMilestone("pf", 7)) mult = mult.mul(milestoneEffect("pf", 7))
        if (player.d.points.gte(5)) mult = mult.mul(100)
        mult = mult.mul(buyableEffect("pf", 32)[1])
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))
            
        if (player.d.points.gte(6)) mult = mult.pow(1.01)

        player.pf.stoneGain = mult

        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log(200).pow(0.9))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(1.5))
        if (player.pf.position.gte(8)) mult = mult.pow(Decimal.div(1, player.pf.position.mul(1)).mul(7))
        mult = mult.mul(buyableEffect("pf", 12)[0])

        if (hasMilestone("pf", 4)) mult = mult.mul(50)
        if (hasUpgrade("f", 53)) mult = mult.mul(5)
        if (hasAchievement("pf", 13)) mult = mult.mul(player.cb.e4)
        if (hasMilestone("pf", 7)) mult = mult.mul(milestoneEffect("pf", 7))
        if (player.d.points.gte(5)) mult = mult.mul(100)
        mult = mult.mul(buyableEffect("pf", 32)[1])
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))
            
        if (player.d.points.gte(6)) mult = mult.pow(1.01)

        player.pf.copperGain = mult

        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log(300).pow(0.8))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(1.5))
        if (player.pf.position.gte(8)) mult = mult.pow(Decimal.div(1, player.pf.position.mul(1)).mul(6))
        mult = mult.mul(buyableEffect("pf", 13)[0])

        if (hasMilestone("pf", 4)) mult = mult.mul(50)
        if (hasUpgrade("f", 53)) mult = mult.mul(5)
        if (hasAchievement("pf", 13)) mult = mult.mul(player.cb.e4)
        if (hasMilestone("pf", 7)) mult = mult.mul(milestoneEffect("pf", 7))
        if (player.d.points.gte(5)) mult = mult.mul(100)
        mult = mult.mul(buyableEffect("pf", 32)[1])
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))
            
        if (player.d.points.gte(6)) mult = mult.pow(1.01)

        player.pf.ironGain = mult

        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log(400).pow(0.7))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(1.5))
        if (player.pf.position.gte(8)) mult = mult.pow(Decimal.div(1, player.pf.position.mul(1)).mul(8))
        mult = mult.mul(buyableEffect("pf", 21)[0])

        if (hasMilestone("pf", 4)) mult = mult.mul(50)
        if (hasUpgrade("f", 53)) mult = mult.mul(5)
        if (hasAchievement("pf", 13)) mult = mult.mul(player.cb.e4)
        if (hasMilestone("pf", 7)) mult = mult.mul(milestoneEffect("pf", 7))
        if (player.d.points.gte(5)) mult = mult.mul(100)
        mult = mult.mul(buyableEffect("pf", 32)[1])
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))
            
        if (player.d.points.gte(6)) mult = mult.pow(1.01)

        player.pf.goldGain = mult

        //=============
        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log("1e6").pow(0.01))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(3))
        mult = mult.mul(buyableEffect("pf", 22)[0])

        if (hasUpgrade("f", 51)) mult = mult.mul(6)
        if (hasUpgrade("f", 53)) mult = mult.mul(5)
        if (hasAchievement("pf", 13)) mult = mult.mul(player.cb.e4)
        if (player.d.points.gte(5)) mult = mult.mul(100)
        if (hasUpgrade("ar", 101)) mult = mult.mul(100)
        if (hasMilestone("pb", 6)) mult = mult.mul(player.pb.e3)
        mult = mult.mul(buyableEffect("pf", 32)[1])
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))
            
        if (hasUpgrade("poly", 42)) mult = mult.pow(1.05)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)

        player.pf.diamondGain = mult
    
        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log("1e12").pow(0.008))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(3))
        mult = mult.mul(buyableEffect("pf", 23)[0])
    
        if (hasUpgrade("f", 53)) mult = mult.mul(5)
        if (hasAchievement("pf", 13)) mult = mult.mul(player.cb.e4)
        if (player.d.points.gte(5)) mult = mult.mul(100)
        if (hasMilestone("pb", 6)) mult = mult.mul(player.pb.e3)
        mult = mult.mul(buyableEffect("pf", 32)[1])
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))

        if (hasAchievement("pf", 12)) mult = mult.pow(player.ar.metaE5)
        if (hasUpgrade("poly", 42)) mult = mult.pow(1.05)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)
        
        player.pf.emeraldGain = mult
    
        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log("1e30").pow(0.005))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(3))
        mult = mult.mul(buyableEffect("pf", 31)[0])
        mult = mult.mul(buyableEffect("pf", 121))
        if (hasMilestone("pb", 6)) mult = mult.mul(player.pb.e3)
        mult = mult.mul(buyableEffect("pf", 32)[1])
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))
            
        if (hasUpgrade("poly", 42)) mult = mult.pow(1.05)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)
        
        player.pf.rubyGain = mult
    
        mult = player.pf.tentativeTime.div(5).pow(player.pf.tentativeTime.add(1).log("1e50").pow(0.001))
        if (player.pf.position.gte(5)) mult = mult.pow(Decimal.div(1, player.pf.position).mul(3))
        mult = mult.mul(buyableEffect("pf", 32)[0])
        if (hasMilestone("pb", 8)) mult = mult.mul(player.pb.e3)
        if (hasMilestone("pf", 13)) mult = mult.mul(10000)
        if (hasUpgrade("poly", 33)) mult = mult.mul(2222)
        mult = mult.mul(buyableEffect("pf", 131))
        mult = mult.mul(player.pb.tccEffect)
        if (hasMilestone("pb", 12)) mult = mult.mul(500)
        if (hasUpgrade("div", 32)) mult = mult.mul(upgradeEffect("div", 32))
            
        if (hasUpgrade("poly", 42)) mult = mult.pow(1.05)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)
        
        player.pf.ametrineGain = mult
    },

    findTentativeTime_PFR(){
        let mult = player.pf.position
        mult = new Decimal(5).mul(new Decimal(10).pow(mult.sub(1)))

        if (player.pf.position.gte(5)) mult = mult.pow(mult.pow(0.05))

        player.pf.tentativeTime = mult
    },

    upgrades: {
        11: {
            title: "Adventurous",
            description: "Unlock Expedition and multiply Points by x1e1000.",
            cost: new Decimal("1"),
        },
        12: {
            title: "Accelerate",
            description: "Keep Vertices, Edges, Area, and the Constructor unlocked. x100 Edges, Division, and CS. Construct CS x50 faster.",
            cost: new Decimal("2"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        13: {
            title: "Better Rocket Fuel",
            description: "Expeditions are x10 faster, and unlock Iron.",
            cost: new Decimal("4"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        14: {
            title: "Babylonian Theorem",
            effect() {
                let base = player.pf.iron.add(1)
                
                base = base.log(10).add(1)
                base = base.pow(0.1)
                
                let softcap = new Decimal(0.1)
                let softcapStart = new Decimal("1.4")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return base
            },
            effectDisplay() {
                let text = "^" + format(upgradeEffect(this.layer, this.id)) + " to CS"
                return text
            },
            description: "Iron boosts CS and Numbers.",
            cost: new Decimal("8"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        15: {
            title: "Golden Ratio",
            description: "Unlock Gold and Addition Acceleration.",
            cost: new Decimal("50"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        16: {
            title: "Googol Boost",
            description: "x1e100 to Addition type cap, and x1e100 to Vertex gain.",
            cost: new Decimal("100"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        17: {
            title: "Hexagonal Structures",
            effect() {
                let base = player.poly.hexagons.add(1)
                
                base = base.pow(0.01)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to Expedition speed"
                return text
            },
            description: "Hexagons speed up Expeditions.",
            cost: new Decimal("250"),
            unlocked() {return hasUpgrade(this.layer, 11)},
        },
        
        21: {
            title: "Forbidden Tiling Material",
            effect() {
                let base = player.poly.pentagons.add(1)
                
                base = base.pow(0.003)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to PF"
                return text
            },
            description: "Pentagons boost PF.",
            cost: new Decimal("5e6"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        22: {
            title: "No Timewalls in the Ship",
            description: "Automatically bulk-buy the 4th Number Core buyable, and x1e15 to Addition Acceleration.",
            cost: new Decimal("1e7"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        23: {
            title: "Shiny Gems",
            description: "x5 Diamonds, and unlock Emerald.",
            cost: new Decimal("1.5e8"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        24: {
            title: "Breaking Limits",
            description: "Add two completions to Constructor Sacrifice.",
            cost: new Decimal("2e9"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        25: {
            title: "Fragment Mitosis",
            effect() {
                let base = player.pf.points.add(1)
                
                let exp = new Decimal(0.005)
                if (hasMilestone("pf", 9)) exp = new Decimal(0.1)
                if (hasMilestone("pf", 17)) exp = new Decimal(0.175)
                base = base.pow(exp)
                if (hasMilestone("pf", 9)) base = base.pow(1.25)
                if (hasMilestone("pf", 17)) base = base.pow(1.25)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to PF"
                return text
            },
            description: "Planetary Fragments boost themselves.",
            cost: new Decimal("1e11"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        26: {
            title: "Matrix Multiplication",
            description: "Automate the 9th and 10th rows of Multiplication, and unlock the 11th.",
            cost: new Decimal("1e13"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        27: {
            title: "Planetary Expansion",
            description: "Unlock Rubies and Planetary Boosters.",
            cost: new Decimal("2.5e16"),
            unlocked() {return hasUpgrade(this.layer, 17)},
        },
        31: {
            title: "Exponential Boosts I",
            description: "^1.075 Points and ^1.05 Shapes.",
            cost: new Decimal("1e80"),
            unlocked() {return hasMilestone("pb", 13)},
        },
        32: {
            title: "Caveman Inteligence",
            effect() {
                let base = player.pf.stone.add(1)
                
                let exp = new Decimal(0.5)
                base = base.pow(exp)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to start"
                return text
            },
            description: "RUOK?! Stone delays the Shape softcap.",
            cost: new Decimal("1e87"),
            unlocked() {return hasMilestone("pb", 13)},
        },
        33: {
            title: "Exponential Boosts II",
            description: "^1.05 Number Cores and Addition Acceleration.",
            cost: new Decimal("1e95"),
            unlocked() {return hasMilestone("pb", 13)},
        },
        34: {
            title: "Sacrifice Affinity",
            description: "Start at 200% Constructor Sacrifice on normal resets, and the CS boost base is now x1,000.",
            cost: new Decimal("1e100"),
            unlocked() {return hasMilestone("pb", 13)},
        },
        35: {
            title: "Roman God Inheritance",
            effect() {
                let base = player.pf.planetPower.add(1)
                
                let exp = new Decimal(0.005)
                base = base.pow(exp)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to RE and Edges"
                return text
            },
            description: "Planet Power boosts Roman Essence and Edges.",
            cost: new Decimal("1e140"),
            unlocked() {return hasMilestone("pb", 13)},
        },
        36: {
            title: "Hexomino Facts",
            description: "Delay the hardcaps of the Hexagon effects.",
            cost: new Decimal("1e170"),
            unlocked() {return hasMilestone("pb", 13)},
        },
        37: {
            title: "Multiplier Core",
            description: "x1e2500 Number Cores after softcap.",
            cost: new Decimal("1e195"),
            unlocked() {return hasMilestone("pb", 13)},
        },

        //========================================
        
        101: {
            title: "Stone QoL 1",
            description: "Automate Fundamental upgrade rows 1-2.",
            cost() {
                let base = new Decimal("20")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 102)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 103)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 104)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Stone",
            currencyInternalName: "stone",
            currencyLayer: "pf",
        },
        102: {
            title: "Stone QoL 2",
            description: "Automate Fundamental upgrade rows 3-4.",
            cost() {
                let base = new Decimal("20")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 101)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 103)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 104)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Stone",
            currencyInternalName: "stone",
            currencyLayer: "pf",
        },
        103: {
            title: "Stone QoL 3",
            description: "Automate Number Core buyables 1-3.",
            cost() {
                let base = new Decimal("20")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 102)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 101)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 104)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Stone",
            currencyInternalName: "stone",
            currencyLayer: "pf",
        },
        104: {
            title: "Stone QoL 4",
            description: "Generate 100% of pending Funda and Nums.",
            cost() {
                let base = new Decimal("20")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 102)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 103)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 101)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Stone",
            currencyInternalName: "stone",
            currencyLayer: "pf",
        },
        111: {
            title: "Copper QoL 1",
            description: "Automate conversion to first five Addition types.",
            cost() {
                let base = new Decimal("30")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 112)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 113)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 114)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Copper",
            currencyInternalName: "copper",
            currencyLayer: "pf",
        },
        112: {
            title: "Copper QoL 2",
            description: "Automate first 8 rows of TMT.",
            cost() {
                let base = new Decimal("30")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 111)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 113)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 114)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Copper",
            currencyInternalName: "copper",
            currencyLayer: "pf",
        },
        113: {
            title: "Copper QoL 3",
            description: "Automate first 3 rows of Arithmetic upgrades and generate 100% of pending OP.",
            cost() {
                let base = new Decimal("30")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 112)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 111)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 114)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Copper",
            currencyInternalName: "copper",
            currencyLayer: "pf",
        },
        114: {
            title: "Copper QoL 4",
            description: "Keep Arithmetic challenges 1-3.",
            cost() {
                let base = new Decimal("30")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 112)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 113)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 111)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Copper",
            currencyInternalName: "copper",
            currencyLayer: "pf",
        },
        121: {
            title: "Iron QoL 1",
            description: "Automatically bulk-buy Core Boosters.",
            cost() {
                let base = new Decimal("40")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 122)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 123)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 124)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Iron",
            currencyInternalName: "iron",
            currencyLayer: "pf",
        },
        122: {
            title: "Iron QoL 2",
            description: "Automate Division upgrades and its buyable.",
            cost() {
                let base = new Decimal("40")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 121)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 123)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 124)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Iron",
            currencyInternalName: "iron",
            currencyLayer: "pf",
        },
        123: {
            title: "Iron QoL 3",
            description: "Automate Vertex upgrades and buyables.",
            cost() {
                let base = new Decimal("40")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 122)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 121)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 124)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Iron",
            currencyInternalName: "iron",
            currencyLayer: "pf",
        },
        124: {
            title: "Iron QoL 4",
            description: "Automate Polygon and Edge upgrades.",
            cost() {
                let base = new Decimal("40")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 122)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 123)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 121)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Iron",
            currencyInternalName: "iron",
            currencyLayer: "pf",
        },
        
        131: {
            title: "Gold QoL 1",
            description: "Automatically gain Length and Width.",
            cost() {
                let base = new Decimal("50")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 132)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 133)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 134)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Gold",
            currencyInternalName: "gold",
            currencyLayer: "pf",
        },
        132: {
            title: "Gold QoL 2",
            description: "Automatically level up Compass and Straightedge.",
            cost() {
                let base = new Decimal("50")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 131)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 133)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 134)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Gold",
            currencyInternalName: "gold",
            currencyLayer: "pf",
        },
        133: {
            title: "Gold QoL 3",
            description: "Automate first row of Core Booster upgrades.",
            cost() {
                let base = new Decimal("50")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 132)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 131)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 134)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Gold",
            currencyInternalName: "gold",
            currencyLayer: "pf",
        },
        134: {
            title: "Gold QoL 4",
            description: "You can gain completions of Constructor Sacrifice without having to exit.",
            cost() {
                let base = new Decimal("50")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 132)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 133)) multi = multi.add(0.5)
                if (hasUpgrade(this.layer, 131)) multi = multi.add(0.5)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Gold",
            currencyInternalName: "gold",
            currencyLayer: "pf",
        },
        
        141: {
            title: "Diamond QoL 1",
            description: "Start with at least 1e30 Negativity, and keep the second row of Negativity upgrades.",
            cost() {
                let base = new Decimal("2000")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 142)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 143)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 144)) multi = multi.add(0.1)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Diamond",
            currencyInternalName: "diamond",
            currencyLayer: "pf",
        },
        142: {
            title: "Diamond QoL 2",
            description: "Remain in your current Dimension on Planetary reset.",
            cost() {
                let base = new Decimal("2000")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 141)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 143)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 144)) multi = multi.add(0.1)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Diamond",
            currencyInternalName: "diamond",
            currencyLayer: "pf",
        },
        143: {
            title: "Diamond QoL 3",
            description: "Passively generate Division outside of Long Division.",
            cost() {
                let base = new Decimal("10000")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 142)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 141)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 144)) multi = multi.add(0.1)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Diamond",
            currencyInternalName: "diamond",
            currencyLayer: "pf",
        },
        144: {
            title: "Diamond QoL 4",
            description: "Passively construct CS, even without a fully sacrificed Constructor.",
            cost() {
                let base = new Decimal("10000")
                let multi = new Decimal("1")
                if (hasUpgrade(this.layer, 142)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 143)) multi = multi.add(0.1)
                if (hasUpgrade(this.layer, 141)) multi = multi.add(0.1)
                
                return base.pow(multi)
            },
            currencyDisplayName: "Diamond",
            currencyInternalName: "diamond",
            currencyLayer: "pf",
        },
        
        105: {
            title() {
                if (player.pf.emerald.gte("5e4") || hasUpgrade(this.layer, this.id)) return "Stone Boost I"
                return "???"
            },
            effect() {
                let base = player.pf.stone.add(1)
                
                base = base.log(2).add(1)
                base = base.pow(0.5)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to power"
                if (player.pf.emerald.gte("5e4") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.emerald.gte("5e4") || hasUpgrade(this.layer, this.id)) return "Stone boosts the power of Mercury Generators."
                return "You need 50,000 Emeralds to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e14")
                
                return base
            },
            canAfford() {
                return player.pf.emerald.gte("5e4")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.emerald.gte("5e4")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Stone",
            currencyInternalName: "stone",
            currencyLayer: "pf",
        }, 
        106: {
            title() {
                if (player.pf.ruby.gte("250000") || hasUpgrade(this.layer, this.id)) return "Stone Boost II"
                return "???"
            },
            effect() {
                let base = player.pf.stone.add(1)
                
                base = base.log(1.001).add(1)
                base = base.pow(10)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to AA"
                if (player.pf.ruby.gte("250000") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ruby.gte("250000") || hasUpgrade(this.layer, this.id)) return "Stone boosts Addition Acceleration."
                return "You need 250,000 Rubies to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e32")
                
                return base
            },
            canAfford() {
                return player.pf.ruby.gte("250000")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ruby.gte("250000")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Stone",
            currencyInternalName: "stone",
            currencyLayer: "pf",
        },
        107: {
            title() {
                if (player.pf.ametrine.gte("1e24") || hasUpgrade(this.layer, this.id)) return "Stone Boost III"
                return "???"
            },
            effect() {
                let base = player.pf.stone.add(1)
                
                base = base.log("10").div(75).add(1)

                return base
            },
            effectDisplay() {
                let text = "^" + format(upgradeEffect(this.layer, this.id)) + " to effects"
                if (player.pf.ametrine.gte("1e24") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ametrine.gte("1e24") || hasUpgrade(this.layer, this.id)) return "Stone boosts all upgrades in this column."
                return "You need 1e24 Ametrine to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e85")
                
                return base
            },
            canAfford() {
                return player.pf.ametrine.gte("1e24")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ametrine.gte("1e24")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Stone",
            currencyInternalName: "stone",
            currencyLayer: "pf",
        },

        115: {
            title() {
                if (player.pf.emerald.gte("111111111") || hasUpgrade(this.layer, this.id)) return "Copper Boost I"
                return "???"
            },
            effect() {
                let base = player.pf.copper.add(1)
                
                base = base.log("1e10").div(15).add(1)

                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1.5")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(base, 1)
            },
            effectDisplay() {
                let text = "^" + format(upgradeEffect(this.layer, this.id)) + " to PP/Hexagons"
                if (player.pf.emerald.gte("111111111") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.emerald.gte("111111111") || hasUpgrade(this.layer, this.id)) return "Copper boosts PP and Hexagon gain."
                return "You need 111,111,111 Emeralds to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("2.5e15")
                
                return base
            },
            canAfford() {
                return player.pf.emerald.gte("111111111")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.emerald.gte("111111111")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Copper",
            currencyInternalName: "copper",
            currencyLayer: "pf",
        },
        116: {
            title() {
                if (player.pf.ruby.gte("2.5e9") || hasUpgrade(this.layer, this.id)) return "Copper Boost II"
                return "???"
            },
            effect() {
                let base = player.pf.copper.add(1)
                
                base = base.pow(0.1)

                return Decimal.max(base, 1)
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to power"
                if (player.pf.ruby.gte("2.5e9") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ruby.gte("2.5e9") || hasUpgrade(this.layer, this.id)) return "Copper boosts Jupiter Generator power."
                return "You need 2.5e9 Rubies to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("2.5e34")
                
                return base
            },
            canAfford() {
                return player.pf.ruby.gte("2.5e9")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ruby.gte("2.5e9")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Copper",
            currencyInternalName: "copper",
            currencyLayer: "pf",
        },
        117: {
            title() {
                if (player.pf.ametrine.gte("1e18") || hasUpgrade(this.layer, this.id)) return "Copper Boost III"
                return "???"
            },
            effect() {
                let base = player.pf.copper.add(1)
                
                base = base.pow(0.0333)
                
                if (hasUpgrade("pf", 107)) base = base.pow(upgradeEffect("pf", 107))

                return Decimal.max(base, 1)
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to PF"
                if (player.pf.ametrine.gte("1e18") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ametrine.gte("1e18") || hasUpgrade(this.layer, this.id)) return "Copper boosts Planetary Fragments."
                return "You need 1e18 Ametrine to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e65")
                
                return base
            },
            canAfford() {
                return player.pf.ametrine.gte("1e18")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ametrine.gte("1e18")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Copper",
            currencyInternalName: "copper",
            currencyLayer: "pf",
        },

        125: {
            title() {
                if (player.pf.emerald.gte("5e7") || hasUpgrade(this.layer, this.id)) return "Iron Boost I"
                return "???"
            },
            effect() {
                let base = player.pf.iron.add(1)
                
                base = base.log(2).mul(1.5)

                return base
            },
            effectDisplay() {
                let text = "+" + format(upgradeEffect(this.layer, this.id)) + " to Length/Width"
                if (player.pf.emerald.gte("5e7") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.emerald.gte("5e7") || hasUpgrade(this.layer, this.id)) return "Iron gives Length and Width."
                return "You need 50,000,000 Emeralds to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("2.5e13")
                
                return base
            },
            canAfford() {
                return player.pf.emerald.gte("5e7")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.emerald.gte("5e7")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Iron",
            currencyInternalName: "iron",
            currencyLayer: "pf",
        },
        126: {
            title() {
                if (player.pf.ruby.gte("2.5e7") || hasUpgrade(this.layer, this.id)) return "Iron Boost II"
                return "???"
            },
            effect() {
                let base = player.pf.iron.add(1)
                
                base = base.log("1e10").div(100).add(1)

                return Decimal.max(1, base)
            },
            effectDisplay() {
                let text = "^" + format(upgradeEffect(this.layer, this.id)) + " to Shapes"
                if (player.pf.ruby.gte("2.5e7") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ruby.gte("2.5e7") || hasUpgrade(this.layer, this.id)) return "Iron boosts Shapes after softcap."
                return "You need 25,000,000 Rubies to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e27")
                
                return base
            },
            canAfford() {
                return player.pf.ruby.gte("2.5e7")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ruby.gte("2.5e7")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Iron",
            currencyInternalName: "iron",
            currencyLayer: "pf",
        },
        127: {
            title() {
                if (player.pf.ametrine.gte("1e14") || hasUpgrade(this.layer, this.id)) return "Iron Boost III"
                return "???"
            },
            effect() {
                let base = player.pf.iron.add(1)
                
                base = base.pow(0.2)
                
                if (hasUpgrade("pf", 107)) base = base.pow(upgradeEffect("pf", 107))

                return Decimal.max(1, base)
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to Triangles"
                if (player.pf.ametrine.gte("1e14") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ametrine.gte("1e14") || hasUpgrade(this.layer, this.id)) return "Iron boosts Triangles."
                return "You need 1e14 Ametrine to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e48")
                
                return base
            },
            canAfford() {
                return player.pf.ametrine.gte("1e14")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ametrine.gte("1e14")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Iron",
            currencyInternalName: "iron",
            currencyLayer: "pf",
        },
        
        135: {
            title() {
                if (player.pf.emerald.gte("3e5") || hasUpgrade(this.layer, this.id)) return "Gold Boost I"
                return "???"
            },
            effect() {
                let base = player.pf.gold.add(1)
                
                base = base.pow(25).pow(base.pow(0.05))
                
                let softcap = new Decimal(0.1)
                let softcapStart = new Decimal("e1250000")

                if (base.gte(softcapStart)) base = base.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.min(base, "1e1250000")
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to Funda"
                if (player.pf.emerald.gte("3e5") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.emerald.gte("3e5") || hasUpgrade(this.layer, this.id)) return "Gold boosts Fundamentality."
                return "You need 300,000 Emeralds to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1.5e10")
                
                return base
            },
            canAfford() {
                return player.pf.emerald.gte("3e5")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.emerald.gte("3e5")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Gold",
            currencyInternalName: "gold",
            currencyLayer: "pf",
        },
        136: {
            title() {
                if (player.pf.ruby.gte("1e14") || hasUpgrade(this.layer, this.id)) return "Gold Boost II"
                return "???"
            },
            effect() {
                let base = player.pf.gold.add(1)
                
                base = base.pow(0.01)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to chance"
                if (player.pf.ruby.gte("1e14") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ruby.gte("1e14") || hasUpgrade(this.layer, this.id)) return "Gold boosts the chance of getting Neutral or Bonus."
                return "You need 1e14 Rubies to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e27")
                
                return base
            },
            canAfford() {
                return player.pf.ruby.gte("1e14")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ruby.gte("1e14")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Gold",
            currencyInternalName: "gold",
            currencyLayer: "pf",
        },
        137: {
            title() {
                if (player.pf.ametrine.gte("1e20") || hasUpgrade(this.layer, this.id)) return "Gold Boost III"
                return "???"
            },
            effect() {
                let base = player.pf.gold.add(1)
                
                base = base.pow(0.2)
                
                if (hasUpgrade("pf", 107)) base = base.pow(upgradeEffect("pf", 107))

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to PP"
                if (player.pf.ametrine.gte("1e20") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ametrine.gte("1e20") || hasUpgrade(this.layer, this.id)) return "Gold boosts Planet Power."
                return "You need 1e20 Ametrine to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e54")
                
                return base
            },
            canAfford() {
                return player.pf.ametrine.gte("1e20")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ametrine.gte("1e20")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Gold",
            currencyInternalName: "gold",
            currencyLayer: "pf",
        },
        
        145: {
            title() {
                if (player.pf.emerald.gte("3e5") || hasUpgrade(this.layer, this.id)) return "Diamond Boost I"
                return "???"
            },
            effect() {
                let base = player.pf.diamond.add(1)
                
                base = base.pow(0.008).sub(1)

                return Decimal.min(1, base)
            },
            effectDisplay() {
                let text = "+" + format(upgradeEffect(this.layer, this.id)) + " to bases"
                if (player.pf.emerald.gte("1e6") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.emerald.gte("1e6") || hasUpgrade(this.layer, this.id)) return "Diamond adds to the bases of Length and Width."
                return "You need 1,000,000 Emeralds to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("6e7")
                
                return base
            },
            canAfford() {
                return player.pf.emerald.gte("1e6")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.emerald.gte("1e6")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Diamond",
            currencyInternalName: "diamond",
            currencyLayer: "pf",
        },
        146: {
            title() {
                if (player.pf.ruby.gte("1e7") || hasUpgrade(this.layer, this.id)) return "Diamond Boost II"
                return "???"
            },
            effect() {
                let base = player.pf.diamond.add(1)
                
                base = base.pow(0.25)

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to power"
                if (player.pf.ruby.gte("1e7") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ruby.gte("1e7") || hasUpgrade(this.layer, this.id)) return "Diamond boosts the power of Earth generators."
                return "You need 10,000,000 Rubies to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("2.5e15")
                
                return base
            },
            canAfford() {
                return player.pf.ruby.gte("1e7")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ruby.gte("1e7")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Diamond",
            currencyInternalName: "diamond",
            currencyLayer: "pf",
        },
        147: {
            title() {
                if (player.pf.ametrine.gte("1e10") || hasUpgrade(this.layer, this.id)) return "Diamond Boost III"
                return "???"
            },
            effect() {
                let base = player.pf.diamond.add(1)
                
                base = base.pow(0.15).mul(5)
                
                if (hasUpgrade("pf", 107)) base = base.pow(upgradeEffect("pf", 107))

                return base
            },
            effectDisplay() {
                let text = "x" + format(upgradeEffect(this.layer, this.id)) + " to AC6 Points"
                if (player.pf.ametrine.gte("1e10") || hasUpgrade(this.layer, this.id)) return text
            },
            description() {
                if (player.pf.ametrine.gte("1e10") || hasUpgrade(this.layer, this.id)) return "Diamond boosts the gain of AC6 Points."
                return "You need 1e10 Ametrine to unlock this upgrade!"
            },
            cost() {
                let base = new Decimal("1e22")
                
                return base
            },
            canAfford() {
                return player.pf.ametrine.gte("1e10")
            },
            style() {
                if (hasUpgrade(this.layer, this.id)) return;
                if (!player.pf.ametrine.gte("1e10")) return {
                    "background-color": "rgb(0,0,0)",
                    "color": "rgb(255,255,255)",
                    "border-color": "rgb(255,255,255)",
                }
            },
            currencyDisplayName: "Diamond",
            currencyInternalName: "diamond",
            currencyLayer: "pf",
        },
    },

    milestones: {
        1: {
            requirementDescription: "1: 2,500 Planetary Fragments",
            effectDescription: "Unlock Planetary Generators.",
            done() { return player.pf.points.gte("2.5e3") },
            unlocked() {return true},
        },
        2: {
            requirementDescription: "2: 30,000 Planetary Fragments",
            effectDescription: "x5 Planetary Fragments, and unlock Diamond.",
            done() { return player.pf.points.gte("3e4") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        3: {
            requirementDescription: "3: 500,000 Planetary Fragments",
            effect(){
                let base = player.pf.points.add(1)

                base = base.pow(10)
                if (hasMilestone(this.layer, 8)) base = base.pow(5)

                return base
            },
            effectDescription() { return "Unlock three Core Booster upgrades. Planetary Fragments divide the Core Booster cost. Currently: ÷" + format(milestoneEffect(this.layer, this.id)) + " to cost." },
            done() { return player.pf.points.gte("5e5") },
            unlocked() { return hasMilestone(this.layer, this.id - 1)},
        },
        4: {
            requirementDescription: "4: 25,000,000 Planetary Fragments",
            effectDescription: "Expeditions are x25 faster, and multiply the gain of common resources by x50 (Stone-Gold).",
            done() { return player.pf.points.gte("25e6") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        5: {
            requirementDescription: "5: 1e9 Planetary Fragments",
            effectDescription: "Divide the cost of Core Boosters by ÷1e1000, and unlock two rows in TMT.",
            done() { return player.pf.points.gte("1e9") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        6: {
            requirementDescription: "6: 1e10 Planetary Fragments",
            effectDescription: "Unlock Planetary Challenges.",
            done() { return player.pf.points.gte("1e10") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        7: {
            requirementDescription: "7: 2.5e12 Planetary Fragments",
            effect(){
                let base = player.pf.points.add(1)

                base = base.pow(0.075)
                if (hasMilestone(this.layer, 8)) base = base.pow(2.5)

                return base
            },
            effectDescription() { return "Planetary Fragments boost common resources and Expedition speed. Currently: x" + format(milestoneEffect(this.layer, this.id)) + " to resources." },
            done() { return player.pf.points.gte("2.5e12") },
            unlocked() { return hasMilestone(this.layer, this.id - 1)},
        },
        8: {
            requirementDescription: "8: 1e15 Planetary Fragments",
            effectDescription: "Improve the 3rd and 7th PF milestones.",
            done() { return player.pf.points.gte("1e15") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        9: {
            requirementDescription: "9: 1e19 Planetary Fragments",
            effectDescription: "\"Fragment Mitosis\" is improved. You start at 100% Constructor Sacrifice progress, unless you prepare a PC. Unlock a 4th row of Arithmetic upgrades.",
            done() { return player.pf.points.gte("1e19") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        10: {
            requirementDescription: "10: 1e25 Planetary Fragments",
            effectDescription: "+1 PB gain, and the exponent in the Bonus formula is now 1.25.",
            done() { return player.pf.points.gte("1e25") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        11: {
            requirementDescription: "11: 1e33 Planetary Fragments",
            effectDescription: "Automate the first three CB upgrades in the second row, and improve their first effect.",
            done() { return player.pf.points.gte("1e33") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        12: {
            requirementDescription: "12: 1e43 Planetary Fragments",
            effectDescription: "Unlock a third row of Shape upgrades, and the Vertex super-softcap is slightly weaker.",
            done() { return player.pf.points.gte("1e43") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        13: {
            requirementDescription: "13: 1e46 Planetary Fragments",
            effectDescription: "x10,000 all Expedition resources. The Bonus multiplier is now x6. Add two completions to Constructor Sacrifice. x100 to Jupiter and Saturn Generator power.",
            done() { return player.pf.points.gte("1e46") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        14: {
            requirementDescription: "14: 1e67 Planetary Fragments",
            effectDescription: "+3 PB and +10 PF! Unlock 4 Core Booster upgrades.",
            done() { return player.pf.points.gte("1e67") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        15: {
            requirementDescription: "15: 1e81 Planetary Fragments",
            effectDescription: "Divide the Core Booster cost by ÷1e10,000.",
            done() { return player.pf.points.gte("1e81") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        16: {
            requirementDescription: "16: 1e88 Planetary Fragments",
            effectDescription: "Accelerate Addition by x1e100 and multiply Points by x1e25,000.",
            done() { return player.pf.points.gte("1e88") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        17: {
            requirementDescription: "17: 1e103 Planetary Fragments",
            effectDescription: "\"Fragment Mitosis\" uses a better formula. ^1.05 Planetary Fragments.",
            done() { return player.pf.points.gte("1e103") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        18: {
            requirementDescription: "18: 1e158 Planetary Fragments",
            effectDescription: "The Vertex cap can only be as low as the Vertex cap dilution start. ^1.05 Shapes and Planetary Fragments. The first two softcaps of Division are now ^0.5. Automate the 12th row of TMT, and all TMT upgrades do not consume Products. Passively generate the expedition resources.",
            done() { return player.pf.points.gte("1e158") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        19: {
            requirementDescription: "19: 1e227 Planetary Fragments",
            effectDescription: "Unlock a 3rd row of Division upgrades. Provide a x1e10 multiplier to Shapes after softcap and exponents in all Booster Challenges.",
            done() { return player.pf.points.gte("1e227") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        20: {
            requirementDescription: "20: 1e240 Planetary Fragments",
            effectDescription: "Unlock a 4th row of Polygon upgrades. That's a lot of upgrades! Additionally, automatically bulk-buy the Planetary Generators, and the base multiplier from Neptune Generators is now x25.",
            done() { return player.pf.points.gte("1e240") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        21: {
            requirementDescription: "21: 3.333e333 Planetary Fragments",
            effectDescription: "Unlock an effect of Planetary Boosters, and -0.2 to the Core Booster exponent in the formula.",
            done() { return player.pf.points.gte("3.333e333") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        22: {
            requirementDescription: "22: 1e720 Planetary Fragments",
            effect(){
                let base = player.pf.points.add(1)

                base = base.pow(0.333)

                return base
            },
            effectDescription() { return "Delay the Vertex cap dilution start by x1e5000 and accelerate Addition based on PF. Currently: x" + format(milestoneEffect(this.layer, this.id)) + " to AA." },
            done() { return player.pf.points.gte("1e720") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        23: {
            requirementDescription: "23: 1e1250 Planetary Fragments",
            effectDescription: "Almost there! x1e150 Shapes in any Booster Challenge, and automatically convert to Type-AC6 Addition.",
            done() { return player.pf.points.gte("1e1250") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
    },

    infoboxes: {
        resetWarning: {
            title: "Planetary Reset",
            body() { return "Welcome to the next reset layer. Before resetting, you should know that this reset layer will reset a LOT. " +
                "This will reset everything that Polygon reset does, along with all content included in the Polygon layer, such as Number Cores, " +
                "Core Boosters, Division, and everything unlocked. Additionally, you will be sent back to the 0th Dimension. " +
                "Not all hope is lost, however. You will unlock a mechanic called Expedition after the first Planetary upgrade, which itself will greatly improve your progress."
            },
        },
    },

    bars: {
        expeditionDistance: {
            direction: RIGHT,
            width: 600,
            height: 75,
            display() {
                let realTime = `(${formatTime(player.pf.tentativeRealTime)} of real time)`
                if (player.pf.tentativeRealTime.lte(0.05)) realTime = `(instant)`
                let text = `You will travel ${format(player.pf.tentativeTime.pow(player.pf.position.pow(15)).log(2))} light-years on your next Expedition, which equates to ${formatTime(player.pf.tentativeTime)} ${realTime}.`
                if (player.pf.onExpedition) realTime = `(${formatTime(player.pf.currentRealTime)} of real time)`
                if (player.pf.currentRealTime.lte(0.05)) realTime = `(instant)`
                if (player.pf.onExpedition) text = `You are currently on an Expedition. This Expedition will continue for ${formatTime(player.pf.currentTime)} ${realTime}.`
                return text
            },
            progress() {
                let prog = player.pf.position.div(12).add(new Decimal(1).div(12))
                if (player.pf.onExpedition) prog = player.pf.currentTime.div(player.pf.tentativeTime)
                
                return prog
            },
            fillStyle() {
                let color = "rgb(153,255,255)"
                return {"background-color": color}
            },
            style() {
                return {
                    "color": "black",
                    "text-shadow": "0px 0px 5px black",
                } 
            },
            baseStyle() {
                return {"background-color": "rgb(51,153,153)",}
            },
        },
    },

    clickables: {
        12: {
            title() {
                if (player.pf.onExpedition) return "Cancel the Expedition"
                return "Start the Expedition"
            },
            canClick() {return true},
            onClick() {
                player.pf.onExpedition = !player.pf.onExpedition
                if (player.pf.onExpedition){
                    player.pf.currentTime = player.pf.tentativeTime
                }
            },
            style() {
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "120px",
                    "height": "120px",
                }
            },
        },
        11: {
            title() {
                return "<"
            },
            canClick() {return !player.pf.onExpedition},
            onClick() {
                player.pf.position = Decimal.max(1, player.pf.position.sub(1))
                tmp.pf.findTentativeTime_PFR()
            },
            style() {
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "120px",
                    "height": "120px",
                    "font-size": "40px",
                }
            },
        },
        13: {
            title() {
                return ">"
            },
            canClick() {return !player.pf.onExpedition},
            onClick() {
                player.pf.position = Decimal.min(10, player.pf.position.add(1))
                tmp.pf.findTentativeTime_PFR()
            },
            style() {
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "120px",
                    "height": "120px",
                    "font-size": "40px",
                }
            },
        },

        
        101: {
            title() {
                return "Reset to normal"
            },
            canClick() {return true},
            onClick() {
                list = [111, 112, 113, 114, 121, 122, 123, 124]
                list.forEach(id => setClickableState(this.layer, id, false))
                doReset("pf", true)
                
                setClickableState("sub", 1001, false)
            },
            style() {
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "200px",
                    "height": "75px",
                    "font-size": "15px",
                }
            },
        },

        111: {
            title() {
                return "Prepare PC1"
            },
            canClick() {return true},
            onClick() {
                setBuyableAmount("pf", 101, new Decimal(1))
                setBuyableAmount("pf", 102, new Decimal(1))
                setBuyableAmount("pf", 111, new Decimal(1))
                setBuyableAmount("pf", 112, new Decimal(1))

                player.pf.marsGen = new Decimal(1)
                player.pf.earthGen = new Decimal(1)
                player.pf.venusGen = new Decimal(1)
                player.pf.mercuryGen = new Decimal(1)
                player.pf.planetPower = new Decimal(0)

                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [112, 113, 114, 121, 122, 123, 124]
                list.forEach(id => setClickableState(this.layer, id, false))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
            tooltip() {return "This will set Mercury, Venus, Earth, and Mars Generators to 1, set their powers to x1, and reset Planet Power."},
        },
        112: {
            title() {
                return "Prepare PC2"
            },
            canClick() {return true},
            onClick() {
                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [111, 113, 114, 121, 122, 123, 124]
                list.forEach(id => setClickableState(this.layer, id, false))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
        },
        113: {
            title() {
                return "Prepare PC3"
            },
            canClick() {return true},
            onClick() {
                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [112, 111, 114, 121, 122, 123, 124]
                list.forEach(id => setClickableState(this.layer, id, false))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
        },
        114: {
            title() {
                return "Prepare PC4"
            },
            canClick() {return true},
            onClick() {
                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [112, 113, 111, 121, 122, 123, 124]
                list.forEach(id => setClickableState(this.layer, id, false))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
        },
        
        121: {
            title() {
                return "Prepare PC5"
            },
            canClick() {return true},
            onClick() {
                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [112, 113, 114, 111, 122, 123, 124]
                list.forEach(id => setClickableState(this.layer, id, false))

                setBuyableAmount("nc", 11, new Decimal(0))
                setBuyableAmount("nc", 12, new Decimal(0))
                setBuyableAmount("nc", 13, new Decimal(0))
                setBuyableAmount("nc", 21, new Decimal(0))
                setBuyableAmount("nc", 22, new Decimal(0))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
            tooltip() {return "This will reset the first five NC buyables."},
        },
        122: {
            title() {
                return "Prepare PC7"
            },
            canClick() {return true},
            onClick() {
                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [112, 113, 114, 121, 111, 123, 124]
                list.forEach(id => setClickableState(this.layer, id, false))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
        },
        123: {
            title() {
                return "Prepare PC8"
            },
            canClick() {return true},
            onClick() {
                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [112, 113, 114, 121, 122, 111, 124]
                list.forEach(id => setClickableState(this.layer, id, false))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
            tooltip() {return "This will set Length, Width, and Area to 1 until you prepare another PC or reset to normal."},
        },
        124: {
            title() {
                return "Prepare PC10"
            },
            canClick() {return true},
            onClick() {
                setClickableState(this.layer, this.id, true)
                doReset("pf", true)
                list = [112, 113, 114, 121, 122, 123, 111]
                list.forEach(id => setClickableState(this.layer, id, false))
            },
            style() {
                if (!getClickableState(this.layer, this.id)) return {
                    "background-color": "rgb(102,102,102)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
                return {
                    "background-color": "rgb(153, 255, 255)",
                    "width": "150px",
                    "height": "100px",
                    "font-size": "15px",
                }
            },
        },
    },

    achievements: {
        11: {
            name: "1: Double-Edged Sword",
            done() {return getClickableState("pf", 111) && player.poly.points.gte("1e660")},
            unlocked() {return true},
            tooltip() {return "Have 1e660 Shapes with at least 1 Mars Generator and Planet Power dividing Point gain."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        12: {
            name: "2: Function Annihilation",
            done() {return getClickableState("pf", 112) && player.poly.points.gte("1e625")},
            unlocked() {return true},
            tooltip() {return "Have 1e625 Shapes without Functions."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        13: {
            name: "3: Simple Economy",
            done() {return getClickableState("pf", 113) && player.poly.points.gte("1e625")},
            unlocked() {return true},
            tooltip() {return "Have 1e625 Shapes without Core Boosters or CB upgrades."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        14: {
            name: "4: Set of Integers",
            done() {return getClickableState("pf", 114) && player.poly.points.gte("1e630")},
            unlocked() {return true},
            tooltip() {return "Have 1e630 Shapes without Division, upgrades, or milestones."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        21: {
            name: "5: Number Core Nonexistence",
            done() {return getClickableState("pf", 121) && player.poly.points.gte("1e825")},
            unlocked() {return true},
            tooltip() {return "Have 1e825 Shapes without Number Cores or NC buyables."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        22: {
            name: "6: Hole-in-one",
            done() {return player.poly.resets.eq(1) && player.poly.points.gte("1e600")},
            unlocked() {return true},
            tooltip() {return "Have 1e600 Shapes in one Polygon reset."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        23: {
            name: "7: Shapeless Realm",
            done() {return getClickableState("pf", 122) && player.poly.points.gte("1e500")},
            unlocked() {return true},
            tooltip() {return "Have 1e500 Shapes without Constructor Shapes or Constructor Sacrifice."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        24: {
            name: "8: No Simplistic Manifolds",
            done() {return getClickableState("pf", 123) && player.poly.points.gte("1e450")},
            unlocked() {return true},
            tooltip() {return "Have 1e450 Shapes without Vertices, Edges, nor Area."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        31: {
            name: "9: The Standard 3999",
            done() {return inChallenge("ar", 23) && player.poly.points.gte("1e1700")},
            unlocked() {return true},
            tooltip() {return "Have 1e1700 Shapes inside Arithmetic Challenge 6."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
        32: {
            name: "10: Decrementy",
            done() {return getClickableState("pf", 124) && player.poly.points.gte("1e1730")},
            unlocked() {return true},
            tooltip() {return "Have 1e1730 Shapes without Addition or Multiplication features."},
            style() {return {
                "width": "200px",
                "height": "120px",
                "font-size": "20px",
            }},
        },
    },

    buyables: {
        11: {
            base() {return new Decimal("2")},
            exponentialBase() {
                let init = new Decimal("6")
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
            title: "Sculpture Creation",
            display() {
                let added = ""
                return "Multiplies Stone by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and Points by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].stone.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].stone = player[this.layer].stone.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal("1e10")
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.25)
                softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].stone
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        12: {
            base() {return new Decimal("2")},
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
            title: "Lightning Rods",
            display() {
                let added = ""
                return "Multiplies Copper by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and CS by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].copper.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].copper = player[this.layer].copper.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal(35)
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.25)
                softcapStart = new Decimal("1e75")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].copper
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        13: {
            base() {return new Decimal("2")},
            exponentialBase() {
                let init = new Decimal("13")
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
            title: "Stainless Steel",
            display() {
                let added = ""
                return "Multiplies Iron by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and Ineqs. by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].iron.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].iron = player[this.layer].iron.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal(125)
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.25)
                softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].iron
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
            unlocked() {return hasUpgrade("pf", 13)},
        },
        21: {
            base() {return new Decimal("2")},
            exponentialBase() {
                let init = new Decimal("18")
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
            title: "Assembling Jewelry",
            display() {
                let added = ""
                return "Multiplies Gold by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and Number Cores by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].gold.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].gold = player[this.layer].gold.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal("1e10")
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.25)
                softcapStart = new Decimal("1e200")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].gold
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
            unlocked() {return hasUpgrade("pf", 15)},
        },
        22: {
            base() {return new Decimal("15")},
            exponentialBase() {
                let init = new Decimal("25")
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
            title: "Impenetrable Drill",
            display() {
                let added = ""
                return "Multiplies Diamonds by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and Division by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].diamond.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].diamond = player[this.layer].diamond.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal(15)
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.25)
                softcapStart = new Decimal("1e25")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].diamond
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
            unlocked() {return hasMilestone("pf", 2)},
        },
        23: {
            base() {return new Decimal("2500")},
            exponentialBase() {
                let init = new Decimal("40")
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
            title: "Trading Efficiency",
            display() {
                let added = ""
                return "Multiplies Emeralds by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and Fundamentality by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].emerald.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].emerald = player[this.layer].emerald.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal("1e250")
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.25)
                softcapStart = new Decimal("1e10000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].emerald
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
            unlocked() {return hasUpgrade("pf", 23)},
        },
        31: {
            base() {return new Decimal("1e5")},
            exponentialBase() {
                let init = new Decimal("75")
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
            title: "Laser Power",
            display() {
                let added = ""
                return "Multiplies Rubies by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and Length/Width bases by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].ruby.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].ruby = player[this.layer].ruby.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal("1.125")
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.1)
                softcapStart = new Decimal("2.5")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].ruby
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
            unlocked() {return hasUpgrade("pf", 27)},
        },
        32: {
            base() {return new Decimal("50e6")},
            exponentialBase() {
                let init = new Decimal("750")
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
            title: "Bolivian Decoration",
            display() {
                let added = ""
                return "Multiplies Ametrine by x" + format(tmp[this.layer].buyables[this.id].effectBase[0]) + " and Stone-Ruby gain by x" + format(tmp[this.layer].buyables[this.id].effectBase[1]) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + added + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect()[0]) + " and x" + format(this.effect()[1])
            },
            canAfford() { return player[this.layer].ametrine.gte(this.cost()) },
            buy() {
                if (hasMilestone("pb", 13)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].ametrine = player[this.layer].ametrine.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base1 = new Decimal(2)
                let base2 = new Decimal(3)
                return [base1, base2]
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase[0]

                let effect = base.pow(amt)
                
                let softcap = new Decimal(0.25)
                let softcapStart = new Decimal("1e100")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final1 = effect
                //===========================
                amt = x
                base = tmp[this.layer].buyables[this.id].effectBase[1]

                effect = base.pow(amt)
                
                softcap = new Decimal(0.5)
                softcapStart = new Decimal("1e10")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                let final2 = effect

                return [final1, final2]
            },
            buyMax() {
                let timesBought = player[this.layer].ametrine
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
            unlocked() {return hasUpgrade("f", 57)},
        },

        //generators
        101: {
            base() {return new Decimal("1e3")},
            exponentialBase() {
                let init = new Decimal("5")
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
            title: "Power Mercury Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Mercury Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " Mercury Generator power and +1 Mercury Generator." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.mercuryGen = player.pf.mercuryGen.add(1)
            },
            effectBase() {
                let base = new Decimal(2)
                return base
            },
            effect(x) {
                if (getClickableState("pf", 111)) return new Decimal(1)
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))

                effect = effect.mul(buyableEffect("nc", 22))
                if (hasUpgrade(this.layer, 105)) effect = effect.mul(upgradeEffect(this.layer, 105))
                if (getClickableState("pf", 111)) effect = effect.mul(100)
                if (hasAchievement("pf", 11)) effect = effect.mul(4)
                effect = effect.mul(player.pb.e1)
                if (hasUpgrade("mul", 122)) effect = effect.mul(upgradeEffect("mul", 122))
                effect = effect.mul(buyableEffect("pf", 132))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        102: {
            base() {return new Decimal("3e4")},
            exponentialBase() {
                let init = new Decimal("15")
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
            title: "Power Venus Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Venus Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " Venus Generator power and +1 Venus Generator." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.venusGen = player.pf.venusGen.add(1)
            },
            effectBase() {
                let base = new Decimal(2)
                return base
            },
            effect(x) {
                if (getClickableState("pf", 111)) return new Decimal(1)
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))

                effect = effect.mul(buyableEffect("nc", 22))
                if (getClickableState("pf", 111)) effect = effect.mul(100)
                if (hasAchievement("pf", 11)) effect = effect.mul(4)
                effect = effect.mul(player.pb.e1)
                effect = effect.mul(buyableEffect("pf", 132))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        111: {
            base() {return new Decimal("2.5e6")},
            exponentialBase() {
                let init = new Decimal("80")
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
            title: "Power Earth Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Earth Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " Earth Generator power and +1 Earth Generator." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.earthGen = player.pf.earthGen.add(1)
            },
            effectBase() {
                let base = new Decimal(2)
                return base
            },
            effect(x) {
                if (getClickableState("pf", 111)) return new Decimal(1)
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))

                if (hasUpgrade("mul", 91)) effect = effect.mul(upgradeEffect("mul", 91))
                if (getClickableState("pf", 111)) effect = effect.mul(100)
                if (hasAchievement("pf", 11)) effect = effect.mul(4)
                effect = effect.mul(player.pb.e1)
                if (hasUpgrade("pf", 146)) effect = effect.mul(upgradeEffect("pf", 146))
                if (hasUpgrade("ar", 102)) effect = effect.mul("1e6")
                effect = effect.mul(buyableEffect("pf", 132))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        112: {
            base() {return new Decimal("5e8")},
            exponentialBase() {
                let init = new Decimal("150")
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
            title: "Power Mars Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Mars Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " Mars Generator power and +1 Mars Generator." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.marsGen = player.pf.marsGen.add(1)
            },
            effectBase() {
                let base = new Decimal(2)
                return base
            },
            effect(x) {
                if (getClickableState("pf", 111)) return new Decimal(1)
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))
                if (getClickableState("pf", 111)) effect = effect.mul(100)
                if (hasAchievement("pf", 11)) effect = effect.mul(4)
                if (hasUpgrade("mul", 111)) effect = effect.mul(upgradeEffect("mul", 91).pow(2))
                effect = effect.mul(player.pb.e1)
                if (hasUpgrade("ar", 102)) effect = effect.mul("1e6")
                effect = effect.mul(buyableEffect("pf", 132))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        121: {
            base() {return new Decimal("1e22")},
            exponentialBase() {
                let init = new Decimal("350")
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
            title: "Power Jupiter Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Jupiter Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " Jupiter Generator power and Rubies and +1 Jupiter Generator." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.jupiterGen = player.pf.jupiterGen.add(1)
            },
            effectBase() {
                let base = new Decimal(2)
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))
                if (hasUpgrade("f", 56)) effect = effect.mul(upgradeEffect("f", 35))
                if (hasUpgrade("pf", 116)) effect = effect.mul(upgradeEffect("pf", 116))
                if (hasMilestone("pf", 13)) effect = effect.mul(100)
                effect = effect.mul(buyableEffect("pf", 132))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        122: {
            base() {return new Decimal("1e36")},
            exponentialBase() {
                let init = new Decimal("750")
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
            title: "Power Saturn Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Saturn Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " Saturn Generator power and +1 Saturn Generator and PB." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.saturnGen = player.pf.saturnGen.add(1)
            },
            effectBase() {
                let base = new Decimal(2)
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))
                if (hasUpgrade("poly", 32)) effect = effect.mul(upgradeEffect("poly", 32))
                if (hasMilestone("pf", 13)) effect = effect.mul(100)
                if (hasUpgrade("mul", 121)) effect = effect.mul(upgradeEffect("mul", 121))
                effect = effect.mul(buyableEffect("pf", 132))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        131: {
            base() {return new Decimal("1e63")},
            exponentialBase() {
                let init = new Decimal("5000")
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
            title: "Power Uranus Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Uranus Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " Uranus Generator power and Ametrine and +1 Uranus Generator." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.uranusGen = player.pf.uranusGen.add(1)
            },
            effectBase() {
                let base = new Decimal(2)
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))
                effect = effect.mul(buyableEffect("pf", 132))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
        132: {
            base() {return new Decimal("1e175")},
            exponentialBase() {
                let init = new Decimal("1e5")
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
            title: "Power Neptune Generators",
            display() {
                let added = "Not u"
                if (getBuyableAmount(this.layer, this.id).gte(1)) added = "U"
                return "On first purchase: unlock Neptune Generators." + "\n" + "On all other purchases: x" + format(tmp[this.layer].buyables[this.id].effectBase) + " all Generator powers and Planetary Fragments and +1 Neptune Generator." + "\n" + added + "nlocked!" + "\n" + "Cost: " + format(this.cost())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("pf", 20)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }

                player.pf.neptuneGen = player.pf.neptuneGen.add(1)
            },
            effectBase() {
                let base = new Decimal(15)
                if (hasMilestone("pf", 20)) base = new Decimal(25)
                return base
            },
            effect(x) {
                let amt = x
                let base = tmp[this.layer].buyables[this.id].effectBase

                let effect = base.pow(amt.sub(1))
                if (player.d.points.gte(6)) effect = effect.pow(1.01)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e1000")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap

                return Decimal.max(effect, new Decimal(1))
            },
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
            style() {
                return {
                    "width": "300px",
                    "height": "120px",
                }
            },
        },
    },

    update(diff){
        let layer = "pf"
        let mult
        tmp.pf.findMultsForResourcesExpedition_PFR()

        //timewarp
        mult = new Decimal(1)

        if (hasUpgrade("pf", 13)) mult = mult.mul(10)
        if (hasUpgrade("pf", 17)) mult = mult.mul(upgradeEffect("pf", 17))
        if (hasMilestone("pf", 4)) mult = mult.mul(25)
        if (hasMilestone("pf", 7)) mult = mult.mul(milestoneEffect("pf", 7))
        if (hasMilestone("pb", 3)) mult = mult.mul(player.pb.e2)

        player.pf.timewarp = mult

        //on an expedition
        if (player.pf.onExpedition){

            player.pf.currentTime = player.pf.currentTime.sub(player.pf.timewarp.mul(diff))

            player.pf.currentRealTime = player.pf.currentTime.div(player.pf.timewarp)

            if (player.pf.currentTime.lte(0)) tmp.pf.giveResourcesFromExpedition_PFR()
        }
    
        player.pf.tentativeRealTime = player.pf.tentativeTime.div(player.pf.timewarp)

        //generators
        player.pf.neptuneEffect = player.pf.neptuneGen.mul(buyableEffect("pf", 132))
        if (player.pf.neptuneEffect.gte(player[layer].softcap1StartPG)) player.pf.neptuneEffect = player.pf.neptuneEffect.pow(player[layer].softcap1PG).mul(new Decimal(player[layer].softcap1StartPG).pow(decimalOne.sub(player[layer].softcap1PG)))
        player.pf.uranusGen = player.pf.uranusGen.add(player.pf.neptuneEffect.mul(diff))
        
        player.pf.uranusEffect = player.pf.uranusGen.mul(buyableEffect("pf", 131))
        if (player.pf.uranusEffect.gte(player[layer].softcap1StartPG)) player.pf.uranusEffect = player.pf.uranusEffect.pow(player[layer].softcap1PG).mul(new Decimal(player[layer].softcap1StartPG).pow(decimalOne.sub(player[layer].softcap1PG)))
        player.pf.saturnGen = player.pf.saturnGen.add(player.pf.uranusEffect.mul(diff))
        
        player.pf.saturnEffect = player.pf.saturnGen.mul(buyableEffect("pf", 122))
        if (player.pf.saturnEffect.gte(player[layer].softcap1StartPG)) player.pf.saturnEffect = player.pf.saturnEffect.pow(player[layer].softcap1PG).mul(new Decimal(player[layer].softcap1StartPG).pow(decimalOne.sub(player[layer].softcap1PG)))
        player.pf.jupiterGen = player.pf.jupiterGen.add(player.pf.saturnEffect.mul(diff))

        player.pf.jupiterEffect = player.pf.jupiterGen.mul(buyableEffect("pf", 121))
        if (player.pf.jupiterEffect.gte(player[layer].softcap1StartPG)) player.pf.jupiterEffect = player.pf.jupiterEffect.pow(player[layer].softcap1PG).mul(new Decimal(player[layer].softcap1StartPG).pow(decimalOne.sub(player[layer].softcap1PG)))
        player.pf.marsGen = player.pf.marsGen.add(player.pf.jupiterEffect.mul(diff))
        
        player.pf.marsEffect = player.pf.marsGen.mul(buyableEffect("pf", 112))
        if (player.pf.marsEffect.gte(player[layer].softcap1StartPG)) player.pf.marsEffect = player.pf.marsEffect.pow(player[layer].softcap1PG).mul(new Decimal(player[layer].softcap1StartPG).pow(decimalOne.sub(player[layer].softcap1PG)))
        player.pf.earthGen = player.pf.earthGen.add(player.pf.marsEffect.mul(diff))

        player.pf.earthEffect = player.pf.earthGen.mul(buyableEffect("pf", 111))
        if (player.pf.earthEffect.gte(player[layer].softcap1StartPG)) player.pf.earthEffect = player.pf.earthEffect.pow(player[layer].softcap1PG).mul(new Decimal(player[layer].softcap1StartPG).pow(decimalOne.sub(player[layer].softcap1PG)))
        player.pf.venusGen = player.pf.venusGen.add(player.pf.earthEffect.mul(diff))

        player.pf.venusEffect = player.pf.venusGen.mul(buyableEffect("pf", 102))
        if (player.pf.venusEffect.gte(player[layer].softcap1StartPG)) player.pf.venusEffect = player.pf.venusEffect.pow(player[layer].softcap1PG).mul(new Decimal(player[layer].softcap1StartPG).pow(decimalOne.sub(player[layer].softcap1PG)))
        player.pf.mercuryGen = player.pf.mercuryGen.add(player.pf.venusEffect.mul(diff))

        player.pf.mercuryEffect = player.pf.mercuryGen.mul(buyableEffect("pf", 101))
        
        mult = player.pf.mercuryEffect
        //put pp boosts here
        if (!getClickableState("pf", 111)) {
            //mul
            if (hasUpgrade("ar", 105)) mult = mult.mul(upgradeEffect("ar", 105))
            if (hasUpgrade("pf", 137)) mult = mult.mul(upgradeEffect("pf", 137))
            //pow
            if (hasAchievement("pf", 11)) mult = mult.pow(1.05)
            if (hasUpgrade("pf", 115)) mult = mult.pow(upgradeEffect("pf", 115))
            if (player.d.points.gte(5)) mult = mult.pow(1.025)
            if (player.d.points.gte(6)) mult = mult.pow(1.01)

        }
            
        if (mult.gte(player[layer].softcap1StartPP)) mult = mult.pow(player[layer].softcap1PP).mul(new Decimal(player[layer].softcap1StartPP).pow(decimalOne.sub(player[layer].softcap1PP)))

        player.pf.mercuryEffect = mult
        //==================
        player.pf.planetPower = player.pf.planetPower.add(player.pf.mercuryEffect.mul(diff))
        
        mult = new Decimal(1)
        mult = player.pf.planetPower.pow(25)
        if (getClickableState("pf", 111)) mult = mult.pow(15)
        if (hasMilestone("pb", 9)) mult = mult.pow(player.pb.e4)
        player.pf.planetPowerEffect = mult.add(1)

        //automation
        let automationBooleanBuyable = false

        if (hasMilestone("pb", 13)) automationBooleanBuyable = true

        if (automationBooleanBuyable){
            let layer = "pf"
            let list = [11, 12, 13, 21, 22, 23, 31, 32]
            if (hasMilestone("pf", 20)) list.push(101, 102, 111, 112, 121, 122, 131, 132)
            for (const id of list){
                if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                    tmp[layer].buyables[id].buy()
                }
            }
        }

        //19th
        if (hasMilestone("pf", 18)){
            player.pf.stone = player.pf.stone.add(player.pf.stoneGain.mul(diff))
            player.pf.copper = player.pf.copper.add(player.pf.copperGain.mul(diff))
            player.pf.iron = player.pf.iron.add(player.pf.ironGain.mul(diff))
            player.pf.gold = player.pf.gold.add(player.pf.goldGain.mul(diff))
            player.pf.diamond = player.pf.diamond.add(player.pf.diamondGain.mul(diff))
            player.pf.emerald = player.pf.emerald.add(player.pf.emeraldGain.mul(diff))
            player.pf.ruby = player.pf.ruby.add(player.pf.rubyGain.mul(diff))
            player.pf.ametrine = player.pf.ametrine.add(player.pf.ametrineGain.mul(diff))
        }


        //softcap
        mult = new Decimal("1e1500")
        player.pf.softcap1Start = mult
    
        mult = new Decimal("0.25")
        player.pf.softcap1 = mult

        //softcapPP
        mult = new Decimal("1e5000")
        if (hasUpgrade("poly", 46)) mult = mult.mul(upgradeEffect("poly", 46))
        player.pf.softcap1StartPP = mult
    
        mult = new Decimal("0.25")
        player.pf.softcap1PP = mult
        //softcapPG
        mult = new Decimal("1e2000")
        if (hasUpgrade("poly", 46)) mult = mult.mul(upgradeEffect("poly", 46))
        player.pf.softcap1StartPG = mult
    
        mult = new Decimal("0.1")
        player.pf.softcap1PG = mult
    },

    glowColor() {
        let layer = "pf"
        for (id in tmp[layer].upgrades){
            if (isPlainObject(layers[layer].upgrades[id])){
                if (canAffordUpgrade(layer, id) && !hasUpgrade(layer, id) && tmp[layer].upgrades[id].unlocked){
                    return "red"
                }
            }
        }
        for (const id of [11, 12, 13, 21, 22, 23, 31, 101, 102, 111, 112, 121]) {
            if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                return "cyan"
            }
        }

        return ""
    },
    shouldNotify() {
        let layer = "pf"
        for (const id of [11, 12, 13, 21, 22, 23, 31, 101, 102, 111, 112, 121]) {
            if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                return true
            }
        }
        return false
    },

    branches: [["sta", 1], ["pb", 3]],
    tooltip() {
        let text = format(player.pf.points) + " Planetary Fragments (+" + format(getResetGain("pf")) + " Planetary Fragments on reset)"
        if (player.pf.points.gte("1e1000")) text = format(player.pf.points) + " PF (+" + format(getResetGain("pf")) + " PF on reset)"
        if (inChallenge("ar", 23)) text = "You may not Planetary reset inside Arithmetic Challenge 6."
        else if (player.pf.points.gte(player.pf.softcap1Start)) text += `<br>[FIRST SOFTCAP - ${format(player.pf.softcap1Start)} - ^${format(player.pf.softcap1)}]`
        return text
    },
})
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

        totalCCs: new Decimal(0),
        tccEffect: new Decimal(1),
        timer: 0,

        e1: new Decimal(1),
        e2: new Decimal(1),
        e3: new Decimal(1),
        e4: new Decimal(1),
        e5: new Decimal(1),
        e6: new Decimal(1),
        e7: new Decimal(1),

        softcap1: new Decimal(100), //a divisor
        softcap1Start: new Decimal("1e4"), //a divisor

        softcap2: new Decimal(100), //a divisor
        softcap2Start: new Decimal("7.5e4"), //a divisor

        softcap3: new Decimal(100), //a divisor
        softcap3Start: new Decimal("1250000"), //a divisor

        softcap4: new Decimal(10000), //a divisor
        softcap4Start: new Decimal("2500000"), //a divisor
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
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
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
                ["display-text", function(){
                    let num = new Decimal(-2)
                    if (hasMilestone("pb", 12)) num = new Decimal(-1)
                    return `Subtraction: 1-(B+S+N) - (${format(Decimal.max(0, new Decimal(1).sub(player.pb.bonusChance).sub(player.pb.standardChance).sub(player.pb.neutralChance).mul(100)))}%) - ${formatWhole(num)} PB, restricted at zero`
                }],
                ["display-text", function(){if (player.pb.points.gte(player.pb.softcap1Start)) return `<span style="color: rgb(255,0,0);">At ${format(player.pb.softcap1Start)} Planetary Boosters, the above chances are divided by ÷${format(player.pb.softcap1)}</span>`}],
                ["display-text", function(){if (player.pb.points.gte(player.pb.softcap2Start)) return `<span style="color: rgb(255,0,0);">At ${format(player.pb.softcap2Start)} Planetary Boosters, the above chances are divided by ÷${format(player.pb.softcap2)}</span>`}],
                ["display-text", function(){if (player.pb.points.gte(player.pb.softcap3Start)) return `<span style="color: rgb(255,0,0);">At ${format(player.pb.softcap3Start)} Planetary Boosters, the above chances are divided by ÷${format(player.pb.softcap3)}</span>`}],
                ["display-text", function(){if (player.pb.points.gte(player.pb.softcap4Start)) return `<span style="color: rgb(255,0,0);">At ${format(player.pb.softcap4Start)} Planetary Boosters, the above chances are divided by ÷${format(player.pb.softcap4)}</span>`}],
                "blank",
                ["display-text", function(){return `Your previous test: ${player.pb.chosen}`}],
                "blank",
                ["display-text", `Planetary Booster effects:`],
                ["display-text", function(){return `<i>Your highest PB count is ${format(player.pb.highest)}</i>`}],
                ["display-text", `<i>PB effects use highest PB count instead of current PB count</i>`],
                "blank",
                ["display-text", function(){if (hasMilestone("pb", 1)) return `Planetary Boosters multiply terrestrial Planet Generator powers by x${format(player.pb.e1)}`}],
                ["display-text", function(){if (hasMilestone("pb", 3)) return `Planetary Boosters speed up Expedition time by x${format(player.pb.e2)}`}],
                ["display-text", function(){
                    if (hasMilestone("pb", 8)) return `Planetary Boosters multiply rare resources (Diamond-Ametrine) by x${format(player.pb.e3)}`
                    if (hasMilestone("pb", 6)) return `Planetary Boosters multiply Diamond-Ruby by x${format(player.pb.e3)}`
                }],
                ["display-text", function(){if (hasMilestone("pb", 9)) return `Planetary Boosters raise the PP effect by ^${format(player.pb.e4)}`}],
                ["display-text", function(){if (hasMilestone("pb", 11)) return `Planetary Boosters multiply AC6 Point gain by x${format(player.pb.e5)}`}],
                ["display-text", function(){if (hasMilestone("pb", 15)) return `Planetary Boosters raise the Core Booster effects by ^${format(player.pb.e6)}`}],
                ["display-text", function(){if (hasMilestone("pf", 21)) return `Planetary Boosters raise the Planetary Booster effects by ^${format(player.pb.e7)}`}],
                "blank",
                "h-line",
                "blank",
                ["clickable", [11]],
                "blank",
                "milestones",
            ],
        },
        "Booster Challenges": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(102, 153, 255); text-shadow: 0px 0px 10px rgb(102, 153, 255)">${format(player.pb.points)}</h2> Planetary Boosters (PB)`}],
                "blank",
                "h-line",
                "blank",
                ["display-text", function(){return `Booster Challenges can be repeatedly completed, similar to Constructor Sacrifice.`}],
                ["display-text", function(){return `Additionally, every 10 completions of any Booster Challenge will increase the goal scaling.`}],
                ["display-text", function(){return `Goal scaling will also be stronger at 49 completions.`}],
                "blank",
                "h-line",
                "blank",
                ["display-text", function(){return `Your ${format(player.pb.totalCCs)} Total Challenge Completions (TCC) are boosting Ametrine and PF by x${format(player.pb.tccEffect)}`}],
                "blank",
                "upgrades",
                "blank",
                "challenges",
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
            if (hasMilestone("pb", 12)) mult = new Decimal(-1)
            player.pb.chosen = "Subtraction"
        }

        player.pb.points = Decimal.max(0, player.pb.points.add(mult))
    },

    upgrades: {
        101: {
            title: "<i><b>Escalating.</b></i>",
            description: "x1e1000 to Addition Acceleration.",
            cost: new Decimal("60"),
            currencyDisplayName: "TCC",
            currencyInternalName: "totalCCs",
            currencyLayer: "pb",
            pay() {return new Decimal(0)},
            unlocked() {return hasAchievement("a", 93)},
        },
        102: {
            title: "Quinquaginti-centillions",
            description: "Add 50 Tiers to Vinculum Tier.",
            cost: new Decimal("64"),
            currencyDisplayName: "TCC",
            currencyInternalName: "totalCCs",
            currencyLayer: "pb",
            pay() {return new Decimal(0)},
            unlocked() {return hasUpgrade("pb", 101)},
        },
        103: {
            title: "Hard Challenge, Better Rewards",
            description: "Improve the effects of the 2nd and 4th Booster Challenges.",
            cost: new Decimal("70"),
            currencyDisplayName: "TCC",
            currencyInternalName: "totalCCs",
            currencyLayer: "pb",
            pay() {return new Decimal(0)},
            unlocked() {return hasUpgrade("pb", 102)},
        },
        104: {
            title: "The Roman Challenge",
            description: "The TCC effect boosts AC6 Points and Roman Essence.",
            cost: new Decimal("79"),
            currencyDisplayName: "TCC",
            currencyInternalName: "totalCCs",
            currencyLayer: "pb",
            pay() {return new Decimal(0)},
            unlocked() {return hasUpgrade("pb", 103)},
        },
        105: {
            title: "Simple Upgrade (Unusual)",
            description: "x1.25 Semis.",
            cost: new Decimal("83"),
            currencyDisplayName: "TCC",
            currencyInternalName: "totalCCs",
            currencyLayer: "pb",
            pay() {return new Decimal(0)},
            unlocked() {return hasUpgrade("pb", 104)},
        },
        106: {
            title: "Booster Improvement",
            description: "Improve the first and seventh Planetary Booster effects. The TCC effect is improved again.",
            cost: new Decimal("110"),
            currencyDisplayName: "TCC",
            currencyInternalName: "totalCCs",
            currencyLayer: "pb",
            pay() {return new Decimal(0)},
            unlocked() {return hasUpgrade("pb", 105)},
        },
        107: {
            title: "Doing It Later<sup>2</sup>",
            description: "\"Doing It Later\" now affects the second Number Core softcap and AA.",
            cost: new Decimal("115"),
            currencyDisplayName: "TCC",
            currencyInternalName: "totalCCs",
            currencyLayer: "pb",
            pay() {return new Decimal(0)},
            unlocked() {return hasUpgrade("pb", 105)},
        },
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
        10: {
            requirementDescription: "10: 1,000 Planetary Boosters",
            effectDescription: "Unlock Booster Challenges.",
            done() { return player.pb.highest.gte(1000) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        11: {
            requirementDescription: "11: 1,500 Planetary Boosters",
            effectDescription: "Unlock an effect of Planetary Boosters.",
            done() { return player.pb.highest.gte(1500) },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        12: {
            requirementDescription: "12: 2,000 Planetary Boosters",
            effectDescription: "Subtraction now subtracts -1, and the Bonus multiplier is now x8. x500 Ametrine!",
            done() { return player.pb.highest.gte("2e3") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        13: {
            requirementDescription: "13: 4,000 Planetary Boosters",
            effectDescription: "Add two completions to Constructor Sacrifice. Automatically bulk-buy the Expedition buyables. Unlock a row of Planetary upgrades.",
            done() { return player.pb.highest.gte("4e3") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        14: {
            requirementDescription: "14: 6,000 Planetary Boosters",
            effectDescription: "The Constructor Sacrifice CS effect now boosts Planetary Fragments at a reduced rate.",
            done() { return player.pb.highest.gte("6e3") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        15: {
            requirementDescription: "15: 40,000 Planetary Boosters",
            effectDescription: "Unlock an effect of Planetary Boosters.",
            done() { return player.pb.highest.gte("4e4") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        16: {
            requirementDescription: "16: 80,000 Planetary Boosters",
            effectDescription: "Improve the third, fifth, and seventh effects of PBs.",
            done() { return player.pb.highest.gte("8e4") },
            unlocked() {return hasMilestone(this.layer, this.id - 1)},
        },
        17: {
            requirementDescription: "17: 3,000,000 Planetary Boosters",
            effectDescription: "Improve the reward from \"NO OPERATIONS AT ALL\". +0.1 to the base of Height.",
            done() { return player.pb.highest.gte("3e6") },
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

    challenges: {
        11: {
            name: "Broken Compass",
            fullDisplay() {
                let text = `<i>"Imagine this: you're Dr. Zye and you want to continue part 3 of your flag video. But Powerpoint and Google Slides are down."</i><br><br>
                You cannot construct Triangles, Squares, Pentagons, nor Hexagons, and you cannot sacrifice your Constructor. Additionally, ^0.5 Shapes. Every completion increases the exponent to Hexagons and NC.<br><br>

                <b>Goal: ${format(tmp[this.layer].challenges[this.id].goal)} Shapes<b><br>
                <b>Completions: ${formatWhole(player[this.layer].challenges[this.id])}/50<b><br>
                <b>Effects: ^${format(tmp[this.layer].challenges[this.id].rewardEffect)} Hexagons and Number Cores<b><br>

                <i>Completing this challenge 50 times will unlock the next layer.</i><br>
                `
                return text
            },
            completionLimit() {
                let value = 50
                return value
            },
            rewardEffect() {
                let base = new Decimal(challengeCompletions(this.layer, this.id)).add(1)

                base = base.pow(0.01)
                if (hasMilestone("div", 18)) base = base.pow(5)

                return Decimal.max(base, 1)
            },
            canComplete: function() {return player.poly.points.gte(tmp[this.layer].challenges[this.id].goal)},
            style() {
                if (!hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                }
                if (hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                    "background": "#77bf5f",
                }
            },
            goal() {
                let base = new Decimal("1e640")
                let power = new Decimal(challengeCompletions(this.layer, this.id))
                let divisor = new Decimal(111)

                if (challengeCompletions(this.layer, this.id) >= 10){
                    divisor = divisor.div(3)
                }

                if (challengeCompletions(this.layer, this.id) >= 20){
                    divisor = divisor.div(2.4)
                }

                if (challengeCompletions(this.layer, this.id) >= 30){
                    divisor = divisor.div(1.8)
                }

                if (challengeCompletions(this.layer, this.id) >= 40){
                    divisor = divisor.div(1.2)
                }
                
                if (challengeCompletions(this.layer, this.id) >= 49){
                    divisor = divisor.div(1.5)
                }

                let mult = base.pow(power.div(divisor).add(1))

                return mult
            },
            onEnter() {
                player.poly.challenges[11] = 0
                setClickableState("sub", 1001, false)
            },
        },
        21: {
            name: "NO OPERATIONS AT ALL",
            fullDisplay() {
                let text = `<i>"What if there was no math... at all? Humanities for the win!"</i><br><br>
                You cannot gain Addition, Subtraction, Multiplication, nor Division. ^0.25 Operation Power. Every completion boosts Addition Acceleration and Division.<br><br>

                <b>Goal: ${format(tmp[this.layer].challenges[this.id].goal)} Shapes<b><br>
                <b>Completions: ${formatWhole(player[this.layer].challenges[this.id])}/50<b><br>
                <b>Effects: x${format(tmp[this.layer].challenges[this.id].rewardEffect)} AA and Division<b><br>
                `
                return text
            },
            completionLimit() {
                let value = 50
                return value
            },
            rewardEffect() {
                let base = new Decimal(challengeCompletions(this.layer, this.id)).add(1)

                base = base.pow(3.3333)
                if (hasUpgrade("pb", 103)) base = base.pow(3.3333)
                if (hasMilestone("pb", 17)) base = base.pow(10)

                return Decimal.max(base, 1)
            },
            canComplete: function() {return player.poly.points.gte(tmp[this.layer].challenges[this.id].goal)},
            style() {
                if (!hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                }
                if (hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                    "background": "#63a74c",
                }
            },
            goal() {
                let base = new Decimal("1e700")
                let power = new Decimal(challengeCompletions(this.layer, this.id))
                let divisor = new Decimal(55)

                if (challengeCompletions(this.layer, this.id) >= 10){
                    divisor = divisor.div(3)
                }

                if (challengeCompletions(this.layer, this.id) >= 20){
                    divisor = divisor.div(2.4)
                }

                if (challengeCompletions(this.layer, this.id) >= 30){
                    divisor = divisor.div(1.8)
                }

                if (challengeCompletions(this.layer, this.id) >= 40){
                    divisor = divisor.div(1.2)
                }
                
                if (challengeCompletions(this.layer, this.id) >= 49){
                    divisor = divisor.div(1.5)
                }

                let mult = base.pow(power.div(divisor).add(1))

                return mult
            },
            onEnter() {setClickableState("sub", 1001, false)},
        },
        31: {
            name: "Softcap Mayhem",
            fullDisplay() {
                let text = `<i>"You can't circumvent the inevitable softcap with boosts this time, Jarvis."</i><br><br>
                The first softcaps for Fundamentality, Numbers, and Number Cores, start at 1e100 and raise by ^0.01. Operation Power's first softcap is now 1e100 and ^0.05.<br><br>

                <b>Goal: ${format(tmp[this.layer].challenges[this.id].goal)} Shapes<b><br>
                <b>Completions: ${formatWhole(player[this.layer].challenges[this.id])}/50<b><br>
                <b>Effects: x${format(tmp[this.layer].challenges[this.id].rewardEffect)} Funda, Nums, and OP second softcap starts<b><br>
                `
                return text
            },
            completionLimit() {
                let value = 50
                return value
            },
            rewardEffect() {
                let base = new Decimal(challengeCompletions(this.layer, this.id))

                base = Decimal.pow("1e200", base)

                return Decimal.max(base, 1)
            },
            canComplete: function() {return player.poly.points.gte(tmp[this.layer].challenges[this.id].goal)},
            style() {
                if (!hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                }
                if (hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                    "background": "#52943c",
                }
            },
            goal() {
                let base = new Decimal("1e1300")
                let power = new Decimal(challengeCompletions(this.layer, this.id))
                let divisor = new Decimal(77)

                if (challengeCompletions(this.layer, this.id) >= 10){
                    divisor = divisor.div(3)
                }

                if (challengeCompletions(this.layer, this.id) >= 20){
                    divisor = divisor.div(2.4)
                }

                if (challengeCompletions(this.layer, this.id) >= 30){
                    divisor = divisor.div(1.8)
                }

                if (challengeCompletions(this.layer, this.id) >= 40){
                    divisor = divisor.div(1.2)
                }
                
                if (challengeCompletions(this.layer, this.id) >= 49){
                    divisor = divisor.div(1.5)
                }

                let mult = base.pow(power.div(divisor).add(1))

                return mult
            },
            onEnter() {setClickableState("sub", 1001, false)},
        },
        41: {
            name: "Subtraction Realm II",
            fullDisplay() {
                let text = `<i>"Ah, yes, let's create a completely original challenge once again!"</i><br><br>
                You are trapped in the NNL with 15 restrictions active. Additionally, you cannot gain Multiplication, and Division gain is raised to ^0.1.<br><br>

                <b>Goal: ${format(tmp[this.layer].challenges[this.id].goal)} Shapes<b><br>
                <b>Completions: ${formatWhole(player[this.layer].challenges[this.id])}/50<b><br>
                <b>Effects: x${format(tmp[this.layer].challenges[this.id].rewardEffect)} Negativity, Products, and Division<b><br>
                `
                return text
            },
            completionLimit() {
                let value = 50
                return value
            },
            rewardEffect() {
                let base = new Decimal(challengeCompletions(this.layer, this.id)).add(1)

                base = base.pow(10)
                if (hasUpgrade("pb", 103)) base = base.pow(5)

                return Decimal.max(base, 1)
            },
            canComplete: function() {return player.poly.points.gte(tmp[this.layer].challenges[this.id].goal)},
            style() {
                if (!hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                }
                if (hasChallenge(this.layer, this.id)) return {
                    "width": "800px",
                    "height": "300px",
                    "background": "#3c7829",
                }
            },
            goal() {
                let base = new Decimal("1e1400")
                let power = new Decimal(challengeCompletions(this.layer, this.id))
                let divisor = new Decimal(82)

                if (challengeCompletions(this.layer, this.id) >= 10){
                    divisor = divisor.div(3)
                }

                if (challengeCompletions(this.layer, this.id) >= 20){
                    divisor = divisor.div(2.4)
                }

                if (challengeCompletions(this.layer, this.id) >= 30){
                    divisor = divisor.div(1.8)
                }

                if (challengeCompletions(this.layer, this.id) >= 40){
                    divisor = divisor.div(1.2)
                }
                
                if (challengeCompletions(this.layer, this.id) >= 49){
                    divisor = divisor.div(1.5)
                }

                let mult = base.pow(power.div(divisor).add(1))

                return mult
            },
            onEnter() {
                setClickableState("sub", 11, true)
                setClickableState("sub", 12, true)
                setClickableState("sub", 13, true)
                setClickableState("sub", 14, true)

                setClickableState("sub", 21, true)
                setClickableState("sub", 22, true)
                setClickableState("sub", 23, true)
                setClickableState("sub", 24, true)

                setClickableState("sub", 31, true)
                setClickableState("sub", 32, true)
                setClickableState("sub", 33, true)
                setClickableState("sub", 34, true)

                setClickableState("sub", 41, false)
                setClickableState("sub", 42, true)
                setClickableState("sub", 43, true)
                setClickableState("sub", 44, true)
                
                setClickableState("sub", 1001, true)
                player.sub.negativityGain = new Decimal(0)
                player.sub.currentGain = new Decimal(0)
            },
            onExit() {setClickableState("sub", 1001, false)},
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

        //softcaps
        if (player.pb.points.gte(player.pb.softcap1Start)) mult = mult.div(player.pb.softcap1)
        if (player.pb.points.gte(player.pb.softcap2Start)) mult = mult.div(player.pb.softcap2)
        if (player.pb.points.gte(player.pb.softcap3Start)) mult = mult.div(player.pb.softcap3)
        if (player.pb.points.gte(player.pb.softcap4Start)) mult = mult.div(player.pb.softcap4)
        
        player.pb.bonusChance = Decimal.min(1, mult)
        
        mult = player.pb.points
        mult = Decimal.div(1, mult.add(1))
        //put boosts here
        if (hasMilestone("pb", 1)) mult = mult.mul(2)
        if (hasUpgrade("poly", 31)) mult = mult.mul(3)
        mult = mult.mul(buyableEffect("nc", 23))
        if (hasUpgrade("cb", 24)) mult = mult.mul(upgradeEffect("cb", 24))

        //softcaps
        if (player.pb.points.gte(player.pb.softcap1Start)) mult = mult.div(player.pb.softcap1)
        if (player.pb.points.gte(player.pb.softcap2Start)) mult = mult.div(player.pb.softcap2)
        if (player.pb.points.gte(player.pb.softcap3Start)) mult = mult.div(player.pb.softcap3)
        if (player.pb.points.gte(player.pb.softcap4Start)) mult = mult.div(player.pb.softcap4)
        
        player.pb.standardChance = Decimal.min(1, mult)
        
        mult = player.pb.points
        mult = Decimal.div(1, mult.add(1).pow(1.5))
        //put boosts here
        if (hasMilestone("pb", 2)) mult = mult.mul(3)
        if (hasUpgrade("pf", 136)) mult = mult.mul(upgradeEffect("pf", 136))
        if (hasUpgrade("poly", 31)) mult = mult.mul(3)
        mult = mult.mul(buyableEffect("nc", 23))
        if (hasUpgrade("cb", 24)) mult = mult.mul(upgradeEffect("cb", 24))

        //softcaps
        if (player.pb.points.gte(player.pb.softcap1Start)) mult = mult.div(player.pb.softcap1)
        if (player.pb.points.gte(player.pb.softcap2Start)) mult = mult.div(player.pb.softcap2)
        if (player.pb.points.gte(player.pb.softcap3Start)) mult = mult.div(player.pb.softcap3)
        if (player.pb.points.gte(player.pb.softcap4Start)) mult = mult.div(player.pb.softcap4)
        
        player.pb.neutralChance = Decimal.min(1, mult)

        //gain + bonus mult
        mult = new Decimal(1)
        
        if (hasMilestone("pb", 2)) mult = mult.add(1)
        if (hasMilestone("pf", 10)) mult = mult.add(1)
        mult = mult.add(getBuyableAmount("pf", 122))
        if (hasMilestone("pb", 8)) mult = mult.add(2)
        if (hasMilestone("pf", 14)) mult = mult.add(3)

        player.pb.gain = mult
        //================================
        mult = new Decimal(3)
        
        if (hasUpgrade("ar", 103)) mult = new Decimal(4)
        if (hasMilestone("pf", 13)) mult = new Decimal(6)
        if (hasMilestone("pb", 12)) mult = new Decimal(8)

        player.pb.bonusMultiplier = mult

        //highest
        player.pb.highest = Decimal.max(player.pb.highest, player.pb.points)
        //=====================================================
        //e1
        mult = player.pb.highest.add(1)

        mult = mult.pow(2.5)
        if (hasMilestone("pb", 4)) mult = mult.mul(new Decimal(125).pow(mult.pow(0.00001)))
        mult = mult.pow(player.pb.e7)
        if (hasUpgrade("pb", 106)) mult = mult.pow(3)

        if (!hasMilestone("pb", 1)) mult = new Decimal(1)
        player.pb.e1 = mult
        //e2
        mult = player.pb.highest.add(1)

        mult = mult.pow(0.3333).mul(3)
        if (hasMilestone("pb", 7)) mult = mult.pow(1.5)
        mult = mult.pow(player.pb.e7)

        if (!hasMilestone("pb", 3)) mult = new Decimal(1)
        player.pb.e2 = mult
        //e3
        mult = player.pb.highest.add(1)

        mult = mult.pow(0.5)
        if (hasMilestone("pb", 16)) mult = mult.pow(4)

        if (!hasMilestone("pb", 6)) mult = new Decimal(1)
        player.pb.e3 = mult
        //e4
        mult = player.pb.highest.add(1)

        mult = mult.log(8).add(1)
        mult = mult.pow(player.pb.e7)

        if (!hasMilestone("pb", 9)) mult = new Decimal(1)
        player.pb.e4 = mult
        //e5
        mult = player.pb.highest.add(1)

        mult = mult.pow(0.5).mul(12)
        mult = mult.pow(player.pb.e7)
        if (hasMilestone("pb", 16)) mult = mult.pow(4)

        if (!hasMilestone("pb", 11)) mult = new Decimal(1)
        player.pb.e5 = mult
        //e6
        mult = player.pb.highest.add(1)

        mult = mult.log("1e10").div(2).add(1)
        mult = mult.pow(player.pb.e7)

        if (!hasMilestone("pb", 15)) mult = new Decimal(1)
        player.pb.e6 = mult
        //e7
        mult = player.pb.highest.add(1)
        
        let e7log = new Decimal("1e100")
        if (hasMilestone("pb", 16)) e7log = e7log = new Decimal("1e6")
        if (hasUpgrade("pb", 106)) e7log = e7log = new Decimal("1e4")
        mult = mult.log(e7log).div(8).add(1)

        if (!hasMilestone("pf", 21)) mult = new Decimal(1)
        player.pb.e7 = mult

        //tcc
        mult = new Decimal(0)

        mult = mult.add(player.pb.challenges[11])
        mult = mult.add(player.pb.challenges[21])
        mult = mult.add(player.pb.challenges[31])
        mult = mult.add(player.pb.challenges[41])

        player.pb.totalCCs = mult

        //fffff
        mult = player.pb.totalCCs

        mult = mult.pow(1.125).mul(3)
        if (hasUpgrade("poly", 37)) mult = mult.mul(1.5).pow(2).mul(3).pow(1.5)
        if (hasChallenge("ar", 23)) mult = mult.mul("1000")
        if (hasMilestone("div", 18)) mult = mult.pow(2)
        if (hasUpgrade("pb", 106)) mult = mult.pow(1.5)

        player.pb.tccEffect = Decimal.max(mult, 1)

        //softcap
        mult = new Decimal(100)
        if (hasMilestone("div", 17)) mult = new Decimal(25)
        player.pb.softcap1 = mult
        
        mult = new Decimal("10000")
        if (hasUpgrade("div", 36)) mult = mult.pow(upgradeEffect("div", 36))
        player.pb.softcap1Start = mult
    
        mult = new Decimal(100)
        player.pb.softcap2 = mult
        
        mult = new Decimal("75000")
        if (hasUpgrade("div", 36)) mult = mult.pow(upgradeEffect("div", 36))
        player.pb.softcap2Start = mult
    
        mult = new Decimal(100)
        player.pb.softcap3 = mult
        
        mult = new Decimal("1250000")
        player.pb.softcap3Start = mult
    
        mult = new Decimal(50000)
        player.pb.softcap4 = mult
        
        mult = new Decimal("2500000")
        player.pb.softcap4Start = mult

        player.pb.timer += 1
        player.pb.timer = player.pb.timer % 4
        if (hasMilestone("div", 17) && player.pb.timer === 2) tmp.pb.clickables[11].onClick()
    },

    tooltip() {
        return format(player.pb.points) + " Planetary Boosters (Highest: " + format(player.pb.highest) + " PB)"
    },
})
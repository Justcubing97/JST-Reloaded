addLayer("a", {
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "yellow",
    resource: "Achievement Power",
    row: "side",
    position: 0,
    tooltip() { // Optional, tooltip displays when the layer is locked
        return ("Achievements")
    },
    tabFormat: [
        ["display-text", "<h3>Achievements! The completely useless side tab that shows progress!"],
        ["display-text", "Cyan - major reset layer"],
        ["display-text", "Blue - minor reset layer"],
        ["display-text", "Red - gives boost"],
        "blank",
        "achievements",
    ],
    achievementPopups: true,
    achievements: {
        11: {
            name: "Conception",
            done() {return player.f.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have 1 Fundamentality."},
            style() {return {
                "border-color": "cyan"
            }},
        },
        12: {
            name: "Millionaire",
            done() {return player.points.gte("1e6")},
            unlocked() {return true},
            tooltip() {return "Have 1,000,000 Points."},
        },
        13: {
            name: "14 Upgrades",
            done() {return hasUpgrade("f", 27)},
            unlocked() {return true},
            tooltip() {return "Buy 14 upgrades in total. EFFECT: the exponent in \"Mutual Relationship\" is increased +0.375."},
            style() {return {
                "border-color": "red"
            }},
        },
        14: {
            name: "Ah ---- Here we go again",
            done() {return player.p.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have 1 Number."},
            style() {return {
                "border-color": "cyan"
            }},
        },
        15: {
            name: "Three of Them",
            done() {return hasMilestone("p", 5)},
            unlocked() {return true},
            tooltip() {return "Unlock the third Primitive buyable."},
        },
        16: {
            name: "UPGRADE UPGRADE UPGRADE",
            done() {return hasMilestone("p", 8)},
            unlocked() {return true},
            tooltip() {return "Unlock the third row of Funda upgrades."},
        },
        17: {
            name: "Tick Tick Tick Tick",
            done() {return getBuyableAmount("p", 11).gte(60)},
            unlocked() {return true},
            tooltip() {return "Buy 60 of \"Fundamental Acceleration\". EFFECT: \"Duplication Machine\" now affects Points."},
            style() {return {
                "border-color": "red"
            }},
        },
        21: {
            name: "Who Added Math Into This Game?",
            done() {return player.ar.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have 1 Operation Power."},
            style() {return {
                "border-color": "cyan"
            }},
        },
        22: {
            name: "Unstable Variable",
            done() {return player.ar.fundaVariables.add(player.ar.primVariables).gte("1e4")},
            unlocked() {return true},
            tooltip() {return "Have a combined total of 10,000 FV and PV."},
        },
        23: {
            name: "Googolism",
            done() {return player.points.gte("1e100")},
            unlocked() {return true},
            tooltip() {return "Have 1e100 Points. A googol is where the real fun begins."},
        },
        24: {
            name: "Pythagorean Theorem",
            done() {return hasUpgrade("ar", 21) && hasUpgrade("ar", 22) && hasUpgrade("ar", 23)},
            unlocked() {return true},
            tooltip() {return "Have the 8th-10th Arithmetic upgrades. The currency triangle is complete!"},
        },
        25: {
            name: "1 x 10<sup>100</sup>",
            done() {return player.p.total.gte("1e100")},
            unlocked() {return true},
            tooltip() {return "Have a total of 1e100 Numbers."},
        },
        26: {
            name: "Conquered",
            done() {return hasChallenge("ar", 11)},
            unlocked() {return true},
            tooltip() {return "Complete Arithmetic Challenge 1. EFFECT: \"Fundamental Acceleration\" now affects Points at a reduced rate."},
            style() {return {
                "border-color": "red"
            }},
        },
        27: {
            name: "This is NOT Antimatter Dimensions!",
            done() {return player.d.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Ascend to the first Dimension."},
            style() {return {
                "border-color": "blue"
            }},
        },
        31: {
            name: "Scientific Notation Recursion Level 1 (SNR1)",
            done() {return player.points.gte("1e1000")},
            unlocked() {return true},
            tooltip() {return "Have 1e1000 Points."},
        },
        32: {
            name: "<i>softcapped</i>",
            done() {return player.f.points.gte("1e1000")},
            unlocked() {return true},
            tooltip() {return "Have 1e1000 Fundamentality. The first real currency softcap is in effect."},
        },
        33: {
            name: "Be There or Be Square",
            done() {return player.poly.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have 1 Shape."},
            style() {return {
                "border-color": "cyan"
            }},
        },
        34: {
            name: "Megagons",
            done() {return player.poly.points.gte("1e6")},
            unlocked() {return true},
            tooltip() {return "Have 1,000,000 Shapes. This is inflating quickly."},
        },
        35: {
            name: "Broken Exponents",
            done() {return (player.ar.points.eq("0") && getResetGain("ar").gte("1e150")) || player.nc.unlocked},
            unlocked() {return true},
            tooltip() {return "Gain 1e150 Operation Power with 0 current Operation Power. (Also obtainable by unlocking Number Cores.) EFFECT: Multiplication boosts Points."},
            style() {return {
                "border-color": "red"
            }},
        },
        36: {
            name: "Yoyle Mountain",
            done() {return player.points.gte("1e2763")},
            unlocked() {return true},
            tooltip() {return "Have 1e2763 Points. That's 2,763 miles away from the last achievement!"},
        },
        37: {
            name: "Three of Them (slowed+ reverb)",
            done() {return hasUpgrade("poly", 204)},
            unlocked() {return true},
            tooltip() {return "Unlock the third <s>Primitive</s> Number Core buyable."},
        },
        41: {
            name: "Overkill Gain",
            done() {return player.poly.vertGain.gte(player.poly.vertices.add(100).mul("1e200"))},
            unlocked() {return true},
            tooltip() {return "Have your Vertex gain be x1e200 greater than your Vertex cap. EFFECT: Vertices cap boosts NC."},
        },
        42: {
            name: "Triple Operation Strength",
            done() {return hasUpgrade("mul", 51) && hasUpgrade("mul", 52) && hasUpgrade("mul", 53)},
            unlocked() {return true},
            tooltip() {return "Have all 3 upgrades in the 5th row of TMT."},
        },
        43: {
            name: "Polytope of Insanity",
            done() {return player.poly.points.gte("1e50")},
            unlocked() {return true},
            tooltip() {return "Have 1e50 Shapes. What are you doing at this point."},
        },
        44: {
            name: "Long Division Apprentice",
            done() {return hasUpgrade("div", 17)},
            unlocked() {return true},
            tooltip() {return "Have 7 Division upgrades. <i>I hope you didn't waste 6 weeks to get this.</i>"},
        },
        45: {
            name: "Certain 4-Sided Polygon",
            done() {return hasMilestone("poly", 10)},
            unlocked() {return true},
            tooltip() {return "Unlock Area."},
        },
        46: {
            name: "Static Layerism (spoilers, uh oh!)",
            done() {return player.cb.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have 1 Core Booster."},
            style() {return {
                "border-color": "blue"
            }},
        },
        47: {
            name: "Can You Draw Every Flag In Powerpoint?",
            done() {return hasMilestone("poly", 13)},
            unlocked() {return true},
            tooltip() {return "Unlock the Constructor."},
        },
        51: {
            name: "Subplanck Time",
            done() {return player.div.timeToNextBase.lt("5e-44")},
            unlocked() {return true},
            tooltip() {return "Have your Division time be less than 5e-44s (approximately the length of a Planck Time). EFFECT: Functions multiply Division at a very reduced rate, and Number Cores at a slightly less very reduced rate."},
            style() {return {
                "border-color": "red"
            }},
        },
        52: {
            name: "Truly Omnipotent",
            done() {return player.d.points.gte(4)},
            unlocked() {return true},
            tooltip() {return "Ascend to the 4th Dimension."},
        },
        53: {
            name: "End of The Beginning. For Now.",
            done() {return hasUpgrade("f", 47)},
            unlocked() {return true},
            tooltip() {return "Have 28 Fundamental upgrades."},
        },
        54: {
            name: "Enclosed Polygonally",
            done() {return player.poly.points.gte("1e500")},
            unlocked() {return true},
            tooltip() {return "Have 1e500 Shapes. EFFECT: Division boosts Addition."},
            style() {return {
                "border-color": "red"
            }},
        },
        55: {
            name: "Sacrificial Achievement",
            done() {return maxedChallenge("poly", 11)},
            unlocked() {return true},
            tooltip() {return "Sacrifice your Constructor. EFFECT: \"Mutual Relationship\" is much improved."},
            style() {return {
                "border-color": "red"
            }},
        },
        56: {
            name: "When will this layer end?",
            done() {return hasUpgrade("ar", 37)},
            unlocked() {return true},
            tooltip() {return "Have 21 Arithmetic upgrades."},
        },
        57: {
            name: "Finality of Polygon Layer",
            done() {return player.poly.points.gte("1e650")},
            unlocked() {return true},
            tooltip() {return "Have 1e650 Shapes. I hope you are ready."},
        },
        61: {
            name: "Blast Off",
            done() {return player.pf.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have 1 Planetary Fragment."},
            style() {return {
                "border-color": "cyan"
            }},
        },
        62: {
            name: "Inconsistent Conversion",
            done() {return hasUpgrade("pf", 15)},
            unlocked() {return true},
            tooltip() {return "Unlock Addition Acceleration."},
        },
        63: {
            name: "This IS Antimatter Dimensions!",
            done() {return hasMilestone("pf", 1)},
            unlocked() {return true},
            tooltip() {return "Unlock Planetary Generators."},
        },
        64: {
            name: "Planet Fitness",
            done() {return player.pf.points.gte("1e6")},
            unlocked() {return true},
            tooltip() {return "Have 1,000,000 Planetary Fragments."},
        },
        65: {
            name: "Unnecessary Steps",
            done() {return player.points.gte("1e10000") && player.poly.points.eq(0)},
            unlocked() {return true},
            tooltip() {return "Have 1e10,000 Points without Shapes. EFFECT: ^1.01 CS and Shapes."},
            style() {return {
                "border-color": "red"
            }},
        },
        66: {
            name: "Terrestrial Planet Power",
            done() {return player.pf.marsGen.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have a Mars Generator."},
        },
        67: {
            name: "Infinite Irrational Symmetries",
            done() {return player.poly.pentagons.gte("1.79e308")},
            unlocked() {return true},
            tooltip() {return "Have 1.79e308 Pentagons. More sacrifice!"},
        },

        71: {
            name: "Challenging Resource Manipulation",
            done() {return player.pf.achievements.length >= 4},
            unlocked() {return true},
            tooltip() {return "Complete 4 Planetary Challenges."},
        },
        72: {
            name: "Temporal Manipulation - 3:2 Dimensional Ratio",
            done() {return player.d.points.gte(5)},
            unlocked() {return true},
            tooltip() {return "Ascend to the 5th Dimension."},
        },
        73: {
            name: "AW DANG IT",
            done() {return player.pb.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have 1 Planetary Booster. Have fun!"},
            style() {return {
                "border-color": "blue"
            }},
        },
        74: {
            name: "Antimatter Planets",
            done() {return player.pf.planetPower.gte("1e100")},
            unlocked() {return true},
            tooltip() {return "Have 1e100 Planet Power."},
        },
        75: {
            name: "I'm sorry, but WHAT IS THIS?",
            done() {return hasMilestone("pb", 5)},
            unlocked() {return true},
            tooltip() {return "Unlock Arithmetic Challenge 6. Welcome to grinding universe."},
        },
        76: {
            name: "Numbers in the Quin-decillions",
            done() {return player.rn.challenges[11] >= 15 && inChallenge("ar", 23)},
            unlocked() {return true},
            tooltip() {return "Reach Vinculum Tier 15."},
        },
        77: {
            name: "A Complete Catalogue",
            done() {return hasUpgrade("f", 57)},
            unlocked() {return true},
            tooltip() {return "Have 8 types of Planetary resources. EFFECT: Unlock an effect of Triangles."},
            style() {return {
                "border-color": "red"
            }},
        },
        81: {
            name: "MAXIMUM SUFFERING",
            done() {
                return player.points.gte("1e1000") && (
                    getClickableState("sub", 11) &&
                    getClickableState("sub", 12) &&
                    getClickableState("sub", 13) &&
                    getClickableState("sub", 14) &&
                    getClickableState("sub", 21) &&
                    getClickableState("sub", 22) &&
                    getClickableState("sub", 23) &&
                    getClickableState("sub", 24) &&
                    getClickableState("sub", 31) &&
                    getClickableState("sub", 32) &&
                    getClickableState("sub", 33) &&
                    getClickableState("sub", 34) &&
                    getClickableState("sub", 41) &&
                    getClickableState("sub", 42) &&
                    getClickableState("sub", 43) &&
                    getClickableState("sub", 44) &&
                    getClickableState("sub", 1001)
                )
            },
            unlocked() {return true},
            tooltip() {return "Complete the NNL with 16 restrictions active. EFFECT: You can passively generate Negativity, and Negativity boosts Addition Acceleration."},
            style() {return {
                "border-color": "red"
            }},
        },
        82: {
            name: "Planetary Conqueror",
            done() {return player.pf.points.gte("1e50")},
            unlocked() {return true},
            tooltip() {return "Have 1e50 Planetary Fragments."},
        },
        83: {
            name: "That's Definitely a Tilted Axis",
            done() {return player.pf.uranusGen.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have a Uranus Generator."},
        },
        84: {
            name: "More Challenges?!",
            done() {return player.pb.totalCCs >= 1},
            unlocked() {return true},
            tooltip() {return "Complete a Booster Challenge."},
        },
        85: {
            name: "Now <i>That's</i> Prismatic",
            done() {return hasUpgrade("poly", 34)},
            unlocked() {return true},
            tooltip() {return "Unlock Height. It's no longer Area, isn't it?"},
        },
        86: {
            name: "Scientific Notation Recursion Level 2 (SNR2)",
            done() {return player.points.gte("e1e6")},
            unlocked() {return true},
            tooltip() {return "Have e1,000,000 Points. Here we go! EFFECT: The Vertex cap dilution is delayed x1e5000."},
            style() {return {
                "border-color": "red"
            }},
        },
        87: {
            name: "The Great Ordeal of Challenges",
            done() {return hasAchievement("pf", 32)},
            unlocked() {return true},
            tooltip() {return "Complete the 10th Planetary Challenge."},
        },
        91: {
            name: "Fractional Tierism",
            done() {return hasUpgrade("rn", 47)},
            unlocked() {return true},
            tooltip() {return "Unlock the Uncia system."},
        },
        92: {
            name: "Furthest Mysteries of the Solar System",
            done() {return player.pf.neptuneGen.gte(1)},
            unlocked() {return true},
            tooltip() {return "Have a Neptune Generator."},
        },
        93: {
            name: "No Challenge Is Impossible",
            done() {return player.pb.totalCCs.gte(40)},
            unlocked() {return true},
            tooltip() {return "Have 40 total Booster Challenges completed. EFFECT: Unlock two Booster Challenges and TCC upgrades."},
            style() {return {
                "border-color": "red"
            }},
        },
        94: {
            name: "Transcend Beyond Everything Conceivable",
            done() {return player.d.points.gte(6)},
            unlocked() {return true},
            tooltip() {return "Ascend to the 6th Dimension. What????"},
        },
        95: {
            name: "Countless Worlds",
            done() {return player.pf.points.gte("1e500")},
            unlocked() {return true},
            tooltip() {return "Have 1e500 Planetary Fragments."},
        },
        96: {
            name: "End of an Era",
            done() {return hasChallenge("ar", 23)},
            unlocked() {return true},
            tooltip() {return `Complete Arithmetic Challenge 6. You are officially in late Planetary stage.`},
            style() {return {
                "color": "rgb(153,0,0)",
                "text-shadow": "0px 0px 10px rgb(153,0,0)",
            }},
        },
        97: {
            name: "Untouchable by Challenges",
            done() {return player.pb.totalCCs.gte("120")},
            unlocked() {return true},
            tooltip() {return "Have 120 total Booster Challenges completed. EFFECT: x1e1000 Operation Power and Addition, after second softcaps. Points boost AC6 Points."},
            style() {return {
                "border-color": "red"
            }},
        },
        101: {
            name: "Unveiling the Ascension",
            done() {return player.pb.challenges[11] >= 50},
            unlocked() {return true},
            tooltip() {return "Fully complete Booster Challenge 1. There it is."},
        },
        102: {
            name: "Light in an Empty Universe",
            done() {return player.sta.points.gte(1)},
            unlocked() {return true},
            tooltip() {return "Form 1 Star."},
            style() {return {
                "border-color": "cyan"
            }},
        },
    },

    update(diff){
        let mult
        mult = new Decimal(0.25)
        if (hasUpgrade("poly", 35)) mult = new Decimal(0.3)
        player.softcap1 = mult
        
        mult = new Decimal("1e50000")
        player.softcap1Start = mult
        
        mult = new Decimal(0.2)
        player.softcap2 = mult
        
        mult = new Decimal("e1e8")
        player.softcap2Start = mult
        
        mult = new Decimal(0.15)
        player.softcap3 = mult
        
        mult = new Decimal("e1e9")
        player.softcap3Start = mult
    },
})
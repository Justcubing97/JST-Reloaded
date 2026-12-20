addLayer("add", {
    name: "add", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "+", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        initiated: false,
        best: new Decimal(0),
        bestEffect: new Decimal(1),

        //1 is 10%, 2 is 50%, 3 is ALL
        splitSetting: 1,

        additionTypePoint: new Decimal(0),
        additionTypeFunda: new Decimal(0),
        additionTypePrim: new Decimal(0),
        additionTypeNC: new Decimal(0),
        additionTypeArith: new Decimal(0),
        additionTypeAC6: new Decimal(0),
        
        additionTypeLimit: new Decimal(0),
        acceleration: new Decimal(1),

        softcap1: new Decimal(0.25),
        softcap1Start: new Decimal("1e1000"), //defaults for normal layers
        softcap2: new Decimal(0.1),
        softcap2Start: new Decimal("1e10000"), //defaults for normal layers
    }},
    color: "rgb(255,153,255)",
	nodeStyle() {
		const style = {};
		style.background = "linear-gradient( rgb(102,51,204), rgb(255,153,255))";
		return style;
	},
    requires() {
        if (inChallenge("pb", 21)) return new Decimal.tetrate(10, "1e308")
        if (getClickableState("pf", 124)) return new Decimal.tetrate(10, "1e308")
        return new Decimal("1e70")
    }, // Can be a function that takes requirement increases into account
    resource: "Addition", // Name of prestige currency
    baseResource: "Operation Power", // Name of resource prestige is based on
    baseAmount() {return player.ar.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.25, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        let layer;
        let mult = new Decimal(1)
        //add
        //mul
        if (hasAchievement("a", 54)) mult = mult.mul(player.div.points.add(1))

        layer = "ar"
        if (hasMilestone(layer, 8)) mult = mult.mul(player.ar.functionE6)
        if (hasMilestone(layer, 9)){
            if (getClickableState("sub", 1001) && getClickableState("sub", 42)) mult = mult.div(player.ar.effectFV3)
            else mult = mult.mul(player.ar.effectFV3)
        }

        if (hasChallenge(layer, 23)) mult = mult.mul("1e1000")
            
        layer = "sub"
        mult = mult.mul(buyableEffect(layer, 11))

        layer = "mul"
        mult = mult.mul(buyableEffect(layer, 11))

        layer = "d"
        if (player.d.points.gte(1)) mult = mult.mul(25)
        if (player.d.points.gte(4)) mult = mult.mul("1e10")
        //exp 
        layer = "d"
        if (player.d.points.gte(5)) mult = mult.pow(1.025)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)

        layer = "poly"
        mult = mult.pow(player.poly.pentagonsEffect1)

        layer = "add"
        if (hasUpgrade("cb", 15)) mult = mult.pow(player.ar.metaE3)
        //other hypers
        //time dilations/chals
        //final
        return mult
    }, //primary multi
    getResetGain() {
        let layer = "add"
		if (tmp[layer].baseAmount.lt(tmp[layer].requires)) return decimalZero
		let gain = tmp[layer].baseAmount.div(tmp[layer].requires).pow(tmp[layer].exponent).times(tmp[layer].gainMult).pow(tmp[layer].gainExp)

        if (gain.gte(player[layer].softcap1Start)) gain = gain.pow(player[layer].softcap1).mul(new Decimal(player[layer].softcap1Start).pow(decimalOne.sub(player[layer].softcap1)))
        //put after first softcap things after this line
            
        if (gain.gte(player[layer].softcap2Start)) gain = gain.pow(player[layer].softcap2).mul(new Decimal(player[layer].softcap2Start).pow(decimalOne.sub(player[layer].softcap2)))
            
        if (hasAchievement("a", 97)) gain = gain.mul("1e1500")

		return gain.floor().max(0);
    },
    prestigeButtonText() {return "Press this button to initiate the layer. (REQ: 1e70 OP)"},
    row: 2, // Row the layer is in on the tree (0 is the first row)
    layerShown(){
        if (hasChallenge("ar", 12)) player.add.unlocked = true
        return player.add.unlocked
    },
    resetsNothing() {return true},
    passiveGeneration() {if (player.add.initiated) return 1}, //use autoPrestige() if static!
    doReset(resettingLayer) {
        // Stage 1, almost always needed, makes resetting this layer not delete your progress
        if (layers[resettingLayer].row <= this.row) return;

        // Stage 2, track which specific subfeatures you want to keep, e.g. Upgrade 11, Challenge 32, Buyable 12
        let keptUpgrades = []

        let keptBuyables = []
        let isInit = player.add.initiated

        let keptTypeFunda = player.add.additionTypeFunda
        let keptTypePrim = player.add.additionTypePrim
        let keptTypePoint = player.add.additionTypePoint
        let keptTypeNC = player.add.additionTypeNC
        let keptTypeArith = player.add.additionTypeArith
        let keptTypeAC6 = player.add.additionTypeAC6

        // Stage 3, track which main features you want to keep - all upgrades, total points, specific toggles, etc.
        let keep = ["best", "buyables"];
        

        if (resettingLayer == "poly" || layers[resettingLayer].row > 4){
            keep = []
            keptTypeFunda = new Decimal(0)
            keptTypePrim = new Decimal(0)
            keptTypePoint = new Decimal(0)
        }

        // Stage 4, do the actual data reset
        layerDataReset(this.layer, keep);

        // Stage 5, add back in the specific subfeatures you saved earlier
        player.add.initiated = isInit
        player.add.additionTypeFunda = Decimal.min(keptTypeFunda.div(10), player.add.additionTypeLimit)
        player.add.additionTypePrim = Decimal.min(keptTypePrim.div(10), player.add.additionTypeLimit)
        player.add.additionTypePoint = Decimal.min(keptTypePoint.div(10), player.add.additionTypeLimit)
        player.add.additionTypeNC = Decimal.min(keptTypeNC.div(10), player.add.additionTypeLimit)
        player.add.additionTypeArith = Decimal.min(keptTypeArith.div(10), player.add.additionTypeLimit)
        player.add.additionTypeAC6 = Decimal.min(keptTypeAC6.div(10), player.add.additionTypeAC6)
    }, //THANK YOU ESCAPEE FROM THE TMT SERVER
    onPrestige() {player.add.initiated = true},
    tabFormat: {
        "Main": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(255,153,255); text-shadow: 0px 0px 10px rgb(255,153,255)">${format(player.add.points)}</h2> Addition (Add)`}],
                function() {if (!player.add.initiated) return "prestige-button"},
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.ar.points)} Operation Power.`}],
                "blank",
                "h-line",
                "blank",
                ["display-text", function(){return `You are gaining +${format(getResetGain(this.layer))} Addition per second.`}],
                ["display-text", function(){return `You will increase your gain at ${format(getNextAt(this.layer))} Operation Power.`}],
                ["display-text", function(){return `Your highest Addition is ${format(player.add.best)}, which multiplies the cap of Addition types by x${format(player.add.bestEffect)}.`}],
                ["blank", "8px"],
                ["display-text", function(){return `1: Pick any conversion option.`}],
                ["display-text", function(){return `2: Find your currency of interest.`}],
                ["display-text", function(){return `3: Click \"Convert to [currency]\".`}],
                ["blank", "8px"],
                ["display-text", function(){return `On higher resets, your best Addition and 10% of each Addition type are kept.`}],
                ["display-text", function(){return `The bars here are measured logarithmically.`}],
                "blank",
                "h-line",
                "blank",
                ["clickables", [1]],
                "blank",
                ["display-text", function(){if (hasUpgrade("pf", 15)) return `Your Addition Acceleration is x${format(player.add.acceleration)}, which multiplies Addition before conversion.`}],
                "blank",
                ["row", [["bar", "addFundaBar"], ["blank", "8px", "8px"], ["clickable", 21]]],
                "blank",
                ["row", [["bar", "addPrimBar"], ["blank", "8px", "8px"], ["clickable", 22]]],
                "blank",
                ["row", [["bar", "addPointBar"], ["blank", "8px", "8px"], ["clickable", 23]]],
                "blank",
                ["row", [["bar", "addNCBar"], ["blank", "8px", "8px"], ["clickable", 24]]],
                "blank",
                ["row", [["bar", "addArithBar"], ["blank", "8px", "8px"], ["clickable", 25]]],
                "blank",
                ["row", [["bar", "addAC6Bar"], ["blank", "8px", "8px"], ["clickable", 26]]],
            ],
        },
        "Buyable": {
            content: [
                ["display-text", function(){return `You have <h2 style="color: rgb(255,153,255); text-shadow: 0px 0px 10px rgb(255,153,255)">${format(player.add.points)}</h2> Addition (Add)`}],
                function() {if (!player.add.initiated) return "prestige-button"},
                ["blank", "4px"],
                ["display-text", function(){return `You have ${format(player.ar.points)} Operation Power.`}],
                "blank",
                "buyables",
            ],
        },
    },

    convertTo_ADD(type){
        if (getClickableState("sub", 1001) && getClickableState("sub", 44)) return;
        if (getClickableState("div", 1001)) return;
        if (inChallenge("ar", 21)) return;
        let takenAmount;
        switch(player.add.splitSetting){
            case 1: takenAmount = player.add.points.div(10); break;
            case 2: takenAmount = player.add.points.div(2); break;
            case 3: takenAmount = player.add.points; break;
        }

        if (!hasMilestone("poly", 3)) player.add.points = player.add.points.sub(takenAmount)

        //acceleration
        if (hasUpgrade("pf", 15)) takenAmount = takenAmount.mul(player.add.acceleration)

        if (type == "f"){
            if (takenAmount.add(player.add.additionTypeFunda).gte(player.add.additionTypeLimit)) player.add.additionTypeFunda = player.add.additionTypeLimit
            else player.add.additionTypeFunda = player.add.additionTypeFunda.add(takenAmount)
        }
        
        if (type == "p"){
            if (takenAmount.add(player.add.additionTypePrim).gte(player.add.additionTypeLimit)) player.add.additionTypePrim = player.add.additionTypeLimit
            else player.add.additionTypePrim = player.add.additionTypePrim.add(takenAmount)
        }
        
        if (type == "poi"){
            if (takenAmount.add(player.add.additionTypePoint).gte(player.add.additionTypeLimit)) player.add.additionTypePoint = player.add.additionTypeLimit
            else player.add.additionTypePoint = player.add.additionTypePoint.add(takenAmount)
        }
        
        if (type == "nc"){
            if (takenAmount.add(player.add.additionTypeNC).gte(player.add.additionTypeLimit)) player.add.additionTypeNC = player.add.additionTypeLimit
            else player.add.additionTypeNC = player.add.additionTypeNC.add(takenAmount)
        }
        
        if (type == "ar"){
            if (takenAmount.add(player.add.additionTypeArith).gte(player.add.additionTypeLimit)) player.add.additionTypeArith = player.add.additionTypeLimit
            else player.add.additionTypeArith = player.add.additionTypeArith.add(takenAmount)
        }
        
        if (type == "ac6"){
            if (takenAmount.add(player.add.additionTypeAC6).gte(player.add.additionTypeLimit)) player.add.additionTypeAC6 = player.add.additionTypeLimit
            else player.add.additionTypeAC6 = player.add.additionTypeAC6.add(takenAmount)
        }
    },
    
    clickables: {
        11: {
            title: "Convert 10%",
            canClick() {return true},
            onClick() {
                player.add.splitSetting = 1
            },
            style() {
                let color = "rgb(255,153,255)"
                if (player.add.splitSetting == 1) color = "rgb(102,51,204)"
                return {
                    "background": color,
                    "width": "80px",
                    "height": "80px",
                }
            }
        },
        12: {
            title: "Convert 50%",
            canClick() {return true},
            onClick() {
                player.add.splitSetting = 2
            },
            style() {
                let color = "rgb(255,153,255)"
                if (player.add.splitSetting == 2) color = "rgb(102,51,204)"
                return {
                    "background": color,
                    "width": "80px",
                    "height": "80px",
                }
            }
        },
        13: {
            title: "Convert all",
            canClick() {return true},
            onClick() {
                player.add.splitSetting = 3
            },
            style() {
                let color = "rgb(255,153,255)"
                if (player.add.splitSetting == 3) color = "rgb(102,51,204)"
                return {
                    "background": color,
                    "width": "80px",
                    "height": "80px",
                }
            }
        },

        21: {
            title: "Convert to Type-FND",
            canClick() {return true},
            onClick() {
                tmp.add.convertTo_ADD("f")
            },
            style() {
                return {
                    "background": "rgb(255,204,0)",
                    "width": "120px",
                    "height": "80px",
                }
            },
        },
        
        22: {
            title: "Convert to Type-PRM",
            canClick() {return true},
            onClick() {
                tmp.add.convertTo_ADD("p")
            },
            style() {
                return {
                    "background": "rgb(0,204,255)",
                    "width": "120px",
                    "height": "80px",
                }
            },
            unlocked() {return hasMilestone("ar", 8)},
        },
        
        23: {
            title: "Convert to Type-POINT",
            canClick() {return true},
            onClick() {
                tmp.add.convertTo_ADD("poi")
            },
            style() {
                return {
                    "background": "rgb(255,255,255)",
                    "width": "120px",
                    "height": "80px",
                }
            },
            unlocked() {return hasMilestone("ar", 12)},
        },
        
        24: {
            title: "Convert to Type-NCR",
            canClick() {return true},
            onClick() {
                tmp.add.convertTo_ADD("nc")
            },
            style() {
                return {
                    "background": "rgb(0, 255, 204)",
                    "width": "120px",
                    "height": "80px",
                }
            },
            unlocked() {return hasMilestone("ar", 16)},
        },
        
        25: {
            title: "Convert to Type-ARH",
            canClick() {return true},
            onClick() {
                tmp.add.convertTo_ADD("ar")
            },
            style() {
                return {
                    "background": "rgb(255,0,102)",
                    "width": "120px",
                    "height": "80px",
                }
            },
            unlocked() {return hasUpgrade("poly", 215)},
        },
        
        26: {
            title: "Convert to Type-AC6",
            canClick() {return true},
            onClick() {
                tmp.add.convertTo_ADD("ac6")
            },
            style() {
                return {
                    "background": "rgb(255,0,102)",
                    "width": "120px",
                    "height": "80px",
                }
            },
            unlocked() {return hasUpgrade("rn", 44)},
        },
    },

    bars: {
        addFundaBar: {
            direction: RIGHT,
            width: 500,
            height: 75,
            display() {
                let text = `Type-FND Addition: ${format(player.add.additionTypeFunda)}/${format(player.add.additionTypeLimit)}.`
                return text
            },
            progress() {
                let prog = player.add.additionTypeFunda.add(1).log(10).div(player.add.additionTypeLimit.add(1).log(10))
                
                return prog
            },
            fillStyle() {
                if (player.add.additionTypeFunda.gte(player.add.additionTypeLimit)) return {"background-color": "rgb(255, 227, 128)",}
                return {"background-color": "rgb(255,204,0)",}
            },
            style() {
                return {
                    "color": "black",
                    "text-shadow": "0px 0px 5px rgb(0,0,0)",
                } 
            },
            baseStyle() {
                return {"background-color": "rgb(102,51,204)",}
            },
        },
        addPrimBar: {
            direction: RIGHT,
            width: 500,
            height: 75,
            display() {
                let text = `Type-PRM Addition: ${format(player.add.additionTypePrim)}/${format(player.add.additionTypeLimit)}.`
                return text
            },
            progress() {
                let prog = player.add.additionTypePrim.add(1).log(10).div(player.add.additionTypeLimit.add(1).log(10))
                
                return prog
            },
            fillStyle() {
                if (player.add.additionTypePrim.gte(player.add.additionTypeLimit)) return {"background-color": "rgb(128, 227, 255)",}
                return {"background-color": "rgb(0,204,255)",}
            },
            style() {
                return {
                    "color": "black",
                    "text-shadow": "0px 0px 5px rgb(0,0,0)",
                } 
            },
            baseStyle() {
                return {"background-color": "rgb(102,51,204)",}
            },
            unlocked() {return hasMilestone("ar", 8)},
        },
        addPointBar: {
            direction: RIGHT,
            width: 500,
            height: 75,
            display() {
                let text = `Type-POINT Addition: ${format(player.add.additionTypePoint)}/${format(player.add.additionTypeLimit)}.`
                return text
            },
            progress() {
                let prog = player.add.additionTypePoint.add(1).log(10).div(player.add.additionTypeLimit.add(1).log(10))
                
                return prog
            },
            fillStyle() {
                if (player.add.additionTypePoint.gte(player.add.additionTypeLimit)) return {"background-color": "rgb(255, 255, 255)",}
                return {"background-color": "rgb(204,204,204)",}
            },
            style() {
                return {
                    "color": "black",
                    "text-shadow": "0px 0px 5px rgb(0,0,0)",
                } 
            },
            baseStyle() {
                return {"background-color": "rgb(102,51,204)",}
            },
            unlocked() {return hasMilestone("ar", 12)},
        },
        addNCBar: {
            direction: RIGHT,
            width: 500,
            height: 75,
            display() {
                let text = `Type-NCR Addition: ${format(player.add.additionTypeNC)}/${format(player.add.additionTypeLimit)}.`
                return text
            },
            progress() {
                let prog = player.add.additionTypeNC.add(1).log(10).div(player.add.additionTypeLimit.add(1).log(10))
                
                return prog
            },
            fillStyle() {
                if (player.add.additionTypeNC.gte(player.add.additionTypeLimit)) return {"background-color": "rgb(128, 255, 229)",}
                return {"background-color": "rgb(0, 255, 204)",}
            },
            style() {
                return {
                    "color": "black",
                    "text-shadow": "0px 0px 5px rgb(0,0,0)",
                } 
            },
            baseStyle() {
                return {"background-color": "rgb(102,51,204)",}
            },
            unlocked() {return hasMilestone("ar", 16)},
        },
        addArithBar: {
            direction: RIGHT,
            width: 500,
            height: 75,
            display() {
                let text = `Type-ARH Addition: ${format(player.add.additionTypeArith)}/${format(player.add.additionTypeLimit)}.`
                return text
            },
            progress() {
                let prog = player.add.additionTypeArith.add(1).log(10).div(player.add.additionTypeLimit.add(1).log(10))
                
                return prog
            },
            fillStyle() {
                if (player.add.additionTypeArith.gte(player.add.additionTypeLimit)) return {"background-color": "rgb(255, 128, 160)",}
                return {"background-color": "rgb(255,0,102)",}
            },
            style() {
                return {
                    "color": "black",
                    "text-shadow": "0px 0px 5px rgb(0,0,0)",
                } 
            },
            baseStyle() {
                return {"background-color": "rgb(102,51,204)",}
            },
            unlocked() {return hasUpgrade("poly", 215)},
        },
        addAC6Bar: {
            direction: RIGHT,
            width: 500,
            height: 75,
            display() {
                let text = `Type-AC6 Addition: ${format(player.add.additionTypeAC6)}/${format(player.add.additionTypeLimit)}.`
                return text
            },
            progress() {
                let prog = player.add.additionTypeAC6.add(1).log(10).div(player.add.additionTypeLimit.add(1).log(10))
                
                return prog
            },
            fillStyle() {
                if (player.add.additionTypeAC6.gte(player.add.additionTypeLimit)) return {"background-color": "rgb(255, 128, 160)",}
                return {"background-color": "rgb(255,0,102)",}
            },
            style() {
                return {
                    "color": "black",
                    "text-shadow": "0px 0px 5px rgb(0,0,0)",
                } 
            },
            baseStyle() {
                return {"background-color": "rgb(102,51,204)",}
            },
            unlocked() {return hasUpgrade("rn", 44)},
        },
    },

    buyables: {
        11: {
            base() {return new Decimal("50")},
            exponentialBase() {
                let init = new Decimal("12")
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
            title: "Multi Boost",
            display() {
                return "Multiplies OP and all Ineqs. gain by x" + format(tmp[this.layer].buyables[this.id].effectBase) + " per purchase." + "\n" + "Bought: " + getBuyableAmount(this.layer, this.id) + "\n" + "Cost: " + format(this.cost()) + "\n" + "Effect: x" + format(this.effect())
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                if (hasMilestone("poly", 1) || player.d.points.gte(5)){
                    let cost = tmp[this.layer].buyables[this.id].buyMax()[0]
                    let amount = tmp[this.layer].buyables[this.id].buyMax()[1]
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(amount))
                } else {
                    player[this.layer].points = player[this.layer].points.sub(this.cost())
                    setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                }
            },
            effectBase() {
                let base = new Decimal(1.1)
                if (hasUpgrade("cb", 12)) base = base.add(0.4)
                if (hasMilestone("pb", 3)) base = base.add(player.cb.e5)
                return base
            },
            effect(x) {
                let base = tmp[this.layer].buyables[this.id].effectBase
                let effect = base.pow(x)
                
                let softcap = new Decimal(0.5)
                let softcapStart = new Decimal("1e10")

                if (effect.gte(softcapStart)) effect = effect.pow(softcap).mul(new Decimal(softcapStart).pow(decimalOne.sub(softcap))) //softcap
                
                let softcap2 = new Decimal(0.1)
                let softcap2Start = new Decimal("1e1500")

                if (effect.gte(softcap2Start)) effect = effect.pow(softcap2).mul(new Decimal(softcap2Start).pow(decimalOne.sub(softcap2))) //softcap

                return effect
            },
            unlocked() {return true},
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

    update(diff){
        //best addition effect
        player.add.bestEffect = player.add.best.pow(0.05)

        //addition type limit
        let mult = new Decimal("10000")
        
        if (hasUpgrade("poly", 205)) mult = mult.add(upgradeEffect("poly", 205))

        mult = mult.mul(player.add.bestEffect)
        if (hasMilestone("ar", 8)) mult = mult.mul(player.ar.functionE6)
        mult = mult.mul(buyableEffect("sub", 11))
        if (player.d.points.gte(3)) mult = mult.mul(5)
        if (hasUpgrade("mul", 51)) mult = mult.mul(upgradeEffect("mul", 51))
        if (player.poly.area.gte(782)) mult = mult.mul(player.poly.areaEffect3)
        if (hasUpgrade("poly", 212)) mult = mult.mul("1e50")
        if (player.d.points.gte(4)) mult = mult.mul("1e10")
        if (hasUpgrade("pf", 16)) mult = mult.mul("1e100")

        if (hasMilestone("div", 1)) mult = mult.pow(milestoneEffect("div", 1))
        if (hasMilestone("poly", 2)) mult = mult.pow(1.01)

        if (inChallenge("poly", 11)) mult = new Decimal("1e50")
        player.add.additionTypeLimit = Decimal.min(mult, "1e50000")

        //automation
        let automationBoolean = false

        if (hasMilestone("poly", 1)) automationBoolean = true
        if (player.d.points.gte(5)) automationBoolean = true

        if (automationBoolean){
            let layer = "add"
            let list = [11]
            for (const id of list){
                if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                    tmp[layer].buyables[id].buy()
                }
            }
        }

        //automation addition
        if (hasMilestone("poly", 3) || hasUpgrade("pf", 111)) tmp.add.convertTo_ADD("f")
        if (hasMilestone("poly", 5) || hasUpgrade("pf", 111)) tmp.add.convertTo_ADD("p")
        if (hasMilestone("poly", 6) || hasUpgrade("pf", 111)) tmp.add.convertTo_ADD("poi")
        if (hasMilestone("poly", 16) || hasUpgrade("pf", 111)) tmp.add.convertTo_ADD("nc")
        if (hasMilestone("poly", 16) || hasUpgrade("pf", 111)) tmp.add.convertTo_ADD("ar")
        if (hasMilestone("pf", 23)) tmp.add.convertTo_ADD("ac6")

        mult = new Decimal(0.25)
        player.add.softcap1 = mult
        
        mult = new Decimal("1e1000")
        player.add.softcap1Start = mult

        //accelration
        mult = new Decimal(1)
        if (hasUpgrade("pf", 15)) mult = new Decimal("1e10")

        if (hasMilestone("div", 15)) mult = mult.mul("1e40")
        if (hasMilestone("ar", 19)) mult = mult.mul("1e5")
        if (hasUpgrade("pf", 22)) mult = mult.mul("1e15")
        if (hasUpgrade("pf", 106)) mult = mult.mul(upgradeEffect("pf", 106))
        if (hasUpgrade("ar", 44)) mult = mult.mul(player.ar.ac6)
        if (hasAchievement("a", 81)) mult = mult.mul(player.sub.negativity.pow(0.25))
        if (hasUpgrade("ar", 47)) mult = mult.mul("1e100")
        mult = mult.mul(tmp.pb.challenges[21].rewardEffect)
        if (hasMilestone("pf", 16)) mult = mult.mul("1e100")
        if (hasAchievement("pf", 32)) mult = mult.mul("1e250")
        if (hasUpgrade("pb", 101)) mult = mult.mul("1e1000")
        if (hasMilestone("pf", 22)) mult = mult.mul(milestoneEffect("pf", 22))
        if (hasChallenge("ar", 23)) mult = mult.mul("1e1000")
        if (hasUpgrade("pb", 107)) mult = mult.mul(buyableEffect("nc", 21))
        if (hasMilestone("div", 19)) mult = mult.mul(milestoneEffect("div", 19))
            
        if (player.poly.area.gte(6413318)) mult = mult.pow(player.poly.areaMeta3)
        if (hasUpgrade("pf", 33)) mult = mult.pow(1.05)
        if (hasAchievement("pf", 32)) mult = mult.pow(1.25)
        if (player.d.points.gte(6)) mult = mult.pow(1.01)
        if (hasUpgrade("poly", 45)) mult = mult.pow(1.05)
        
        player.add.acceleration = mult
    },

    glowColor() {
        let layer = "add"
        for (const id of [11]) {
            if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                return "cyan"
            }
        }

        return ""
    },
    shouldNotify() {
        let layer = "add"
        for (const id of [11]) {
            if (canBuyBuyable(layer, id) && tmp[layer].buyables[id].unlocked) {
                return true
            }
        }
        return false
    },

    tooltip() {
        if (inChallenge("pb", 21)) return "No Addition - in \"NO OPERATIONS AT ALL\""
        if (getClickableState("pf", 124)) return "No Addition - prepared PC10"
        let text = format(player.add.points) + " Addition (+" + format(getResetGain("add")) + " Addition/s)"
        if (player.add.points.gte(player.add.softcap2Start)) text += `<br>[SECOND SOFTCAP - ${format(player.add.softcap2Start)} - ^${format(player.add.softcap2)}]`
        else if (player.add.points.gte(player.add.softcap1Start)) text += `<br>[FIRST SOFTCAP - ${format(player.add.softcap1Start)} - ^${format(player.add.softcap1)}]`
        return text
    },
})
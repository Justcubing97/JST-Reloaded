addLayer("ls", {
    startData() { return {
        unlocked: true,
        points: new Decimal(0),

        t0: new Decimal(0),
        t1: new Decimal(0),
        t2: new Decimal(0),
        t3: new Decimal(0),
        t4: new Decimal(0),
        t5: new Decimal(0),
        t6: new Decimal(0),
        t7: new Decimal(0),
        t8: new Decimal(0),
        t9: new Decimal(0),
        t10: new Decimal(0),
        
        superlog: new Decimal(0),
    }},
    color: "rgb(97,97,97)",
    resource: "Achievement Power",
    row: "side",
    position: 1,
    tooltip() { // Optional, tooltip displays when the layer is locked
        return ("Logarithmic Scale")
    },
    symbol: "log",
    tabFormat: [
        ["display-text", "<h3>The Logarithmic Scale"],
        ["display-text", "Basically, this is another way to track your progress in JST:R."],
        ["display-text", "This feature is native to JST:R and does not appear in JST."],
        ["display-text", "Each tier is determined by the log10() of the tier below it."],
        "blank",
        ["display-text", "<b>Tier 0 Points is a product of all important currencies along with challenge multipliers, buyable effects, and other things.</b>"],
        ["display-text", "<i>The Roman Numeral layer is not included because it falls under AC6.</i>"],
        "blank",
        "h-line",
        "blank",
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t0)}</h2> Tier 0 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t1)}</h2> Tier 1 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t2)}</h2> Tier 2 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t3)}</h2> Tier 3 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t4)}</h2> Tier 4 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t5)}</h2> Tier 5 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t6)}</h2> Tier 6 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t7)}</h2> Tier 7 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t8)}</h2> Tier 8 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(97, 97, 97); text-shadow: 0px 0px 10px rgb(97, 97, 97)">${format(player.ls.t9)}</h2> Tier 9 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(55, 55, 55); text-shadow: 0px 0px 10px rgb(55, 55, 55)">${format(player.ls.t10)}</h2> Tier 10 Points`}],
        ["display-text", function(){return `You have <h2 style="color: rgb(32, 32, 32); text-shadow: 0px 0px 10px rgb(32, 32, 32)">${format(player.ls.superlog)}</h2> Superlog Points`}],
        "blank",
        "h-line",
        "blank",
        ["display-text", "Contributions:"],
        "blank",
        ["display-text", function(){return `Points: x${format(player.points.add(1))}`}],
        "blank",
        ["display-text", function(){return `Row 1 boosts:`}],
        ["display-text", function(){return `<span style="color: rgb(255,204,0)">Fundamentality: x${format(player.f.points.add(1).pow(1.1))}</span>`}],
        "blank",
        ["display-text", function(){return `Row 2 boosts:`}],
        ["display-text", function(){return `<span style="color: rgb(0,204,255)">Numbers: x${format(player.p.points.add(1).pow(1.25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,204,255)">Fundamental Acceleration (Primitive buyable): x${format(buyableEffect("p", 11).pow(1.05))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,204,255)">Rapid Generation (Primitive buyable): x${format(buyableEffect("p", 12).pow(1.05))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,204,255)">Duplication Machine (Primitive buyable): x${format(buyableEffect("p", 13).pow(1.05))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(0,255,204)">Number Cores: x${format(player.nc.points.add(1).pow(5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,255,204)">Core Condensation (Number Core buyable): x${format(buyableEffect("nc", 11).pow(20))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,255,204)">Recursive Energy (Number Core buyable): x${format(buyableEffect("nc", 12).pow(8))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,255,204)">Polygon Proliferation (Number Core buyable): x${format(buyableEffect("nc", 13).pow(100))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,255,204)">Doing It Later (Number Core buyable): x${format(buyableEffect("nc", 21).pow(100))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,255,204)">Overclocked Generators (Number Core buyable): x${format(buyableEffect("nc", 22).pow(750))}</span>`}],
        ["display-text", function(){
            if (buyableEffect("nc", 23).gt(1)) return `<span style="color: rgb(153,255,204)">Rigged Roulette Table (Number Core buyable): x${format(buyableEffect("nc", 23).mul(500).pow(1000))}</span>`
            return `<span style="color: rgb(153,255,204)">Rigged Roulette Table (Number Core buyable): x1.000</span>`
        }],
        ["display-text", function(){return `<span style="color: rgb(153,255,0)">Core Boosters: x${format(player.cb.points.add(1).pow(100))}</span>`}],
        ["display-text", function(){
            if (hasUpgrade("cb", 11)) return `<span style="color: rgb(153,255,0)">Core Booster effect 1: x${format(player.cb.e1.add(1).pow(80))}</span>`
            return `<span style="color: rgb(153,255,0)">Core Booster effect 1: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasUpgrade("cb", 13)) return `<span style="color: rgb(153,255,0)">Core Booster effect 2: x${format(player.cb.e2.add(1).pow(85))}</span>`
            return `<span style="color: rgb(153,255,0)">Core Booster effect 2: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasUpgrade("cb", 15)) return `<span style="color: rgb(153,255,0)">Core Booster effect 3: x${format(player.cb.e3.add(1).pow(8))}</span>`
            return `<span style="color: rgb(153,255,0)">Core Booster effect 3: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 13)) return `<span style="color: rgb(153,255,0)">Core Booster effect 4: x${format(player.cb.e4.add(1).pow(25))}</span>`
            return `<span style="color: rgb(153,255,0)">Core Booster effect 4: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasMilestone("pb", 3)) return `<span style="color: rgb(153,255,0)">Core Booster effect 5: x${format(player.cb.e5.add(1).pow(player.cb.e5.add(1).mul(50)).pow(2))}</span>`
            return `<span style="color: rgb(153,255,0)">Core Booster effect 5: x1.000</span>`
        }],
        "blank",
        ["display-text", function(){return `Row 3 boosts:`}],
        ["display-text", function(){return `<span style="color: rgb(255,153,255)">Addition: x${format(player.add.points.add(1).pow(1.75))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255, 227, 128)">Type-FND Addition: x${format(player.add.additionTypeFunda.add(1).pow(3))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(128, 227, 255)">Type-PRM Addition: x${format(player.add.additionTypePrim.add(1).pow(3))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255, 255, 255)">Type-POINT Addition: x${format(player.add.additionTypePoint.add(1).pow(3))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(128, 255, 229)">Type-NCR Addition: x${format(player.add.additionTypeNC.add(1).pow(3))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255, 128, 160)">Type-ARH Addition: x${format(player.add.additionTypeArith.add(1).pow(3))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255, 128, 160)">Type-AC6 Addition: x${format(player.add.additionTypeAC6.add(1).pow(3))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,204,255)">Multi Boost (Addition buyable): x${format(buyableEffect("add", 11).pow(5))}</span>`}],
        
        ["display-text", function(){return `<span style="color: rgb(255,153,255)">Subtraction: x${format(player.sub.points.add(1).pow(2.5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,153,204)">Negativity: x${format(player.sub.negativity.add(1).pow(25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,204,255)">Inversion (Subtraction buyable): x${format(buyableEffect("sub", 11).pow(10))}</span>`}],
        
        ["display-text", function(){return `<span style="color: rgb(255,153,255)">Multiplication: x${format(player.mul.points.add(1).pow(25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,153,255)">Products: x${format(player.mul.points.add(1).pow(15))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,204,255)">Distributive Property (Multiplication buyable): x${format(buyableEffect("mul", 11).pow(15))}</span>`}],
        
        ["display-text", function(){return `<span style="color: rgb(255,153,255)">Division: x${format(player.div.points.add(1).pow(12.5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,204,255)">Timewall Bypass (Division buyable): x${format(buyableEffect("div", 11).pow(20))}</span>`}],
        "blank",
        ["display-text", function(){return `Row 4 boosts:`}],
        ["display-text", function(){return `<span style="color: rgb(255,0,102)">Operation Power: x${format(player.ar.points.add(1).pow(1.5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,0,102)">Equation Points: x${format(player.ar.eqPoints.add(1).pow(2))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,204,153)">Fundamental Variables: x${format(player.ar.fundaVariables.add(1).pow(1.4))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,204,255)">Primitive Variables: x${format(player.ar.primVariables.add(1).pow(1.4))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,153,255)">Less-Than Inequalities: x${format(player.ar.LT.add(1).pow(2.25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,170,220)">Less-Equal-Than Inequalities: x${format(player.ar.LTE.add(1).pow(2.25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,187,187)">Greater-Equal-Than Inequalities: x${format(player.ar.GTE.add(1).pow(2.25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255,204,153)">Greater-Than Inequalities: x${format(player.ar.GT.add(1).pow(2.25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,0,80)">Functions: x${format(player.ar.arFunction.add(1).pow(1.5))}</span>`}],
        ["display-text", function(){
            if (hasChallenge("ar", 11)) return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 1: x1.000e100</span>`
            return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 1: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasChallenge("ar", 12)) return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 2: x1.000e200</span>`
            return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 2: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasChallenge("ar", 13)) return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 3: x1.000e300</span>`
            return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 3: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasChallenge("ar", 21)) return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 4: x1.000e400</span>`
            return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 4: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasChallenge("ar", 22)) return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 5: x1.000e500</span>`
            return `<span style="color: rgb(255,0,102)">Arithmetic Challenge 5: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasChallenge("ar", 23)) return `<span style="color: rgb(153,0,0)">Arithmetic Challenge 6: x1.000e6,000,000</span>`
            return `<span style="color: rgb(153,0,0)">Arithmetic Challenge 6: x1.000</span>`
        }],
        "blank",
        ["display-text", function(){return `Row 5 boosts:`}],
        ["display-text", function(){return `<span style="color: rgb(51,51,255)">Shapes: x${format(player.poly.points.add(1).pow(5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(102,153,255)">Vertices: x${format(player.poly.vertices.add(1).pow(3.5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,204,255)">n-gon Expander (Vertex buyable): x${format(buyableEffect("poly", 11).pow(5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,204,255)">Point-Slope Form (Vertex buyable): x${format(buyableEffect("poly", 12).pow(1.25))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,204,255)">Time Dilation (Vertex buyable): x${format(buyableEffect("poly", 13).pow(2))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(102,51,255)">Edges: x${format(player.poly.edges.add(1).pow(15))}</span>`}],
        ["display-text", function(){
            if (player.poly.polyLength.gt(1)) return `<span style="color: rgb(204,102,204)">Length: x${format(player.poly.polyLength.add(1).pow(75))}</span>`
            return `<span style="color: rgb(204,102,204)">Length: x1.000</span>`
        }],
        ["display-text", function(){
            if (player.poly.polyWidth.gt(1)) return `<span style="color: rgb(255,102,153)">Width: x${format(player.poly.polyWidth.add(1).pow(80))}</span>`
            return `<span style="color: rgb(255,102,153)">Width: x1.000</span>`
        }],
        ["display-text", function(){
            if (player.poly.polyHeight.gt(1)) return `<span style="color: rgb(204,153,255)">Height: x${format(player.poly.polyHeight.add(1).pow(200))}</span>`
            return `<span style="color: rgb(204,153,255)">Height: x1.000</span>`
        }],
        ["display-text", function(){
            if (player.poly.area.gt(1)) return `<span style="color: rgb(153,51,153)">Area: x${format(player.poly.area.add(1).pow(50))}</span>`
            return `<span style="color: rgb(153,51,153)">Area: x1.000</span>`
        }],
        ["display-text", function(){return `<span style="color: rgb(51,51,255)">Compass level: x${format(buyableEffect("poly", 201).pow(100))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(51,51,255)">Straightedge level: x${format(buyableEffect("poly", 202).pow(75))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(51,0,153)">Triangles: x${format(player.poly.triangles.add(1).pow(30))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(51,0,153)">Squares: x${format(player.poly.squares.add(1).pow(32))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(51,0,153)">Pentagons: x${format(player.poly.pentagons.add(1).pow(34))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(51,0,153)">Hexagons: x${format(player.poly.hexagons.add(1).pow(36))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(51,51,255)">Constructor Sacrifice Progress: x${format(new Decimal("1e2500").pow(player.poly.challenges[11]))}</span>`}],
        ["display-text", function(){
            if (player.d.points.gte(1)) return `<span style="color: rgb(204, 255, 204)">Dimensions: x${format(new Decimal("1e10").pow(new Decimal(10).pow(player.d.points)))}</span>`
            return `<span style="color: rgb(204, 255, 204)">Dimensions: x1.000</span>`
        }],
        "blank",
        ["display-text", function(){return `Row 6 boosts:`}],
        ["display-text", function(){return `<span style="color: rgb(153,255,255)">Planetary Fragments: x${format(player.pf.points.add(1).pow(12))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153,153,153)">Stone: x${format(player.pf.stone.add(1).pow(4))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255, 153, 102)">Copper: x${format(player.pf.copper.add(1).pow(4.5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,204,204)">Iron: x${format(player.pf.iron.add(1).pow(5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(255, 204, 0)">Gold: x${format(player.pf.gold.add(1).pow(5.5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(0, 255, 255)">Diamonds: x${format(player.pf.diamond.add(1).pow(6))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(0, 204, 0)">Emeralds: x${format(player.pf.emerald.add(1).pow(6.5))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204, 0, 0)">Rubies: x${format(player.pf.ruby.add(1).pow(7))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(153, 0, 255)">Ametrine: x${format(player.pf.ametrine.add(1).pow(8))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(102,255,255)">Planet Power: x${format(player.pf.planetPower.add(1).pow(3))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Mercury Generators: x${format(player.pf.mercuryGen.add(1).pow(4))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Venus Generators: x${format(player.pf.venusGen.add(1).pow(4))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Earth Generators: x${format(player.pf.earthGen.add(1).pow(4))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Mars Generators: x${format(player.pf.marsGen.add(1).pow(4))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Jupiter Generators: x${format(player.pf.jupiterGen.add(1).pow(6))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Saturn Generators: x${format(player.pf.saturnGen.add(1).pow(6))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Uranus Generators: x${format(player.pf.uranusGen.add(1).pow(6))}</span>`}],
        ["display-text", function(){return `<span style="color: rgb(204,255,255)">Neptune Generators: x${format(player.pf.neptuneGen.add(1).pow(6))}</span>`}],
        ["display-text", function(){
            if (hasAchievement("pf", 11)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 1: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 1: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 12)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 2: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 2: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 13)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 3: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 3: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 14)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 4: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 4: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 21)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 5: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 5: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 22)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 6: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 6: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 23)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 7: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 7: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 24)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 8: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 8: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 31)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 9: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 9: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasAchievement("pf", 32)) return `<span style="color: rgb(153,255,255)">Planetary Challenge 10: x1.000e100,000</span>`
            return `<span style="color: rgb(153,255,255)">Planetary Challenge 10: x1.000</span>`
        }],
        
        ["display-text", function(){return `<span style="color: rgb(102, 153, 255)">Planetary Boosters: x${format(player.pb.points.add(1).pow(75))}</span>`}],
        ["display-text", function(){
            if (hasMilestone("pb", 1)) return `<span style="color: rgb(102, 153, 255">Planetary Booster effect 1: x${format(player.pb.e1.add(1).pow(75))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Planetary Booster effect 1: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasMilestone("pb", 3)) return `<span style="color: rgb(102, 153, 255">Planetary Booster effect 2: x${format(player.pb.e2.add(1).pow(150))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Planetary Booster effect 2: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasMilestone("pb", 6)) return `<span style="color: rgb(102, 153, 255">Planetary Booster effect 3: x${format(player.pb.e3.add(1).pow(100))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Planetary Booster effect 3: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasMilestone("pb", 9)) return `<span style="color: rgb(102, 153, 255">Planetary Booster effect 4: x${format(player.pb.e4.add(1).pow(player.pb.e4.pow(2)))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Planetary Booster effect 4: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasMilestone("pb", 11)) return `<span style="color: rgb(102, 153, 255">Planetary Booster effect 5: x${format(player.pb.e5.add(1).pow(85))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Planetary Booster effect 5: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasMilestone("pb", 15)) return `<span style="color: rgb(102, 153, 255">Planetary Booster effect 6: x${format(Decimal.pow(50, player.pb.e6.add(1).mul(100)))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Planetary Booster effect 6: x1.000</span>`
        }],
        ["display-text", function(){
            if (hasMilestone("pf", 21)) return `<span style="color: rgb(102, 153, 255">Planetary Booster effect 7: x${format(Decimal.pow(100, player.pb.e7.add(1).mul(150)))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Planetary Booster effect 7: x1.000</span>`
        }],
        ["display-text", function(){return `<span style="color: rgb(102, 153, 255)">Total Challenge Completions: x${format(player.pb.totalCCs.add(1).pow(player.pb.totalCCs.add(1).pow(1.25)))}</span>`}],
        ["display-text", function(){
            if (player.pb.challenges[11] > 0) return `<span style="color: rgb(102, 153, 255">Booster Challenge 1: x${format(Decimal.pow("1e5000", player.pb.challenges[11]))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Booster Challenge 1: x1.000</span>`
        }],
        ["display-text", function(){
            if (player.pb.challenges[21] > 0) return `<span style="color: rgb(102, 153, 255">Booster Challenge 2: x${format(Decimal.pow("1e5000", player.pb.challenges[21]))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Booster Challenge 2: x1.000</span>`
        }],
        ["display-text", function(){
            if (player.pb.challenges[31] > 0) return `<span style="color: rgb(102, 153, 255">Booster Challenge 3: x${format(Decimal.pow("1e5000", player.pb.challenges[31]))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Booster Challenge 3: x1.000</span>`
        }],
        ["display-text", function(){
            if (player.pb.challenges[41] > 0) return `<span style="color: rgb(102, 153, 255">Booster Challenge 4: x${format(Decimal.pow("1e5000", player.pb.challenges[41]))}</span>`
            return `<span style="color: rgb(102, 153, 255)">Booster Challenge 4: x1.000</span>`
        }],
    ],

    update(diff){
        player.ls.t0 = player.points
        if (player.f.points.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.f.points.add(1).pow(1.1))

        if (player.p.points.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.p.points.add(1).pow(1.25))
        if (buyableEffect("p", 11).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("p", 11).pow(1.05))
        if (buyableEffect("p", 12).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("p", 12).pow(1.05))
        if (buyableEffect("p", 13).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("p", 13).pow(1.05))
            
        if (player.nc.points.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.nc.points.add(1).pow(5))
        if (buyableEffect("nc", 11).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("nc", 11).pow(20))
        if (buyableEffect("nc", 12).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("nc", 12).pow(8))
        if (buyableEffect("nc", 13).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("nc", 13).pow(100))
        if (buyableEffect("nc", 21).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("nc", 21).pow(100))
        if (buyableEffect("nc", 22).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("nc", 22).pow(750))
        if (buyableEffect("nc", 23).gte(1) && buyableEffect("nc", 23).gt(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("nc", 23).mul(500).pow(1000))
            
        if (player.cb.points.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.cb.points.add(1).pow(100))
        if (hasUpgrade("cb", 11) && player.cb.e1.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.cb.e1.add(1).pow(80))
        if (hasUpgrade("cb", 13) && player.cb.e2.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.cb.e2.add(1).pow(85))
        if (hasUpgrade("cb", 15) && player.cb.e3.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.cb.e3.add(1).pow(8))
        if (hasAchievement("pf", 13) && player.cb.e4.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.cb.e4.add(1).pow(25))
        if (hasMilestone("pb", 3) && player.cb.e5.add(1).gte(1)) player.ls.t0 = player.ls.t0.mul(player.cb.e5.add(1).pow(player.cb.e5.add(1).mul(50)).pow(2))

        if (player.add.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.add.points.add(1).pow(1.75))
        if (player.add.additionTypeFunda.gte(1)) player.ls.t0 = player.ls.t0.mul(player.add.additionTypeFunda.add(1).pow(3))
        if (player.add.additionTypePrim.gte(1)) player.ls.t0 = player.ls.t0.mul(player.add.additionTypePrim.add(1).pow(3))
        if (player.add.additionTypePoint.gte(1)) player.ls.t0 = player.ls.t0.mul(player.add.additionTypePoint.add(1).pow(3))
        if (player.add.additionTypeNC.gte(1)) player.ls.t0 = player.ls.t0.mul(player.add.additionTypeNC.add(1).pow(3))
        if (player.add.additionTypeArith.gte(1)) player.ls.t0 = player.ls.t0.mul(player.add.additionTypeArith.add(1).pow(3))
        if (player.add.additionTypeAC6.gte(1)) player.ls.t0 = player.ls.t0.mul(player.add.additionTypeAC6.add(1).pow(3))
        if (buyableEffect("add", 11).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("add", 11).pow(5))
            
        if (player.sub.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.sub.points.add(1).pow(2.5))
        if (player.sub.negativity.gte(1)) player.ls.t0 = player.ls.t0.mul(player.sub.negativity.add(1).pow(25))
        if (buyableEffect("sub", 11).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("sub", 11).pow(10))
            
        if (player.mul.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.mul.points.add(1).pow(25))
        if (player.mul.productsTotal.gte(1)) player.ls.t0 = player.ls.t0.mul(player.mul.productsTotal.add(1).pow(15))
        if (buyableEffect("mul", 11).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("mul", 11).pow(15))
            
        if (player.div.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.div.points.add(1).pow(12.5))
        if (buyableEffect("div", 11).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("div", 11).pow(20))

        if (player.ar.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.points.add(1).pow(1.5))
        if (player.ar.eqPoints.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.eqPoints.add(1).pow(2))
        if (player.ar.fundaVariables.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.fundaVariables.add(1).pow(1.4))
        if (player.ar.primVariables.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.primVariables.add(1).pow(1.4))
        
        if (player.ar.LT.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.LT.add(1).pow(2.25))
        if (player.ar.LTE.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.LTE.add(1).pow(2.25))
        if (player.ar.GTE.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.GTE.add(1).pow(2.25))
        if (player.ar.GT.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.GT.add(1).pow(2.25))
        if (player.ar.arFunction.gte(1)) player.ls.t0 = player.ls.t0.mul(player.ar.arFunction.add(1).pow(1.5))
            
        if (hasChallenge("ar", 11)) player.ls.t0 = player.ls.t0.mul("1e100")
        if (hasChallenge("ar", 12)) player.ls.t0 = player.ls.t0.mul("1e200")
        if (hasChallenge("ar", 13)) player.ls.t0 = player.ls.t0.mul("1e300")
        if (hasChallenge("ar", 21)) player.ls.t0 = player.ls.t0.mul("1e400")
        if (hasChallenge("ar", 22)) player.ls.t0 = player.ls.t0.mul("1e500")
        if (hasChallenge("ar", 23)) player.ls.t0 = player.ls.t0.mul("1e6000000")
            
        if (player.poly.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.poly.points.add(1).pow(5))
        if (player.poly.vertices.gte(1)) player.ls.t0 = player.ls.t0.mul(player.poly.vertices.add(1).pow(3.5))
        if (buyableEffect("poly", 11).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("poly", 11).pow(5))
        if (buyableEffect("poly", 12).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("poly", 12).pow(1.25))
        if (buyableEffect("poly", 13).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("poly", 13).pow(2))
        if (player.poly.polyLength.gt(1)) player.ls.t0 = player.ls.t0.mul(player.poly.polyLength.add(1).pow(75))
        if (player.poly.polyWidth.gt(1)) player.ls.t0 = player.ls.t0.mul(player.poly.polyWidth.add(1).pow(80))
        if (player.poly.area.gt(1)) player.ls.t0 = player.ls.t0.mul(player.poly.area.add(1).pow(50))
        if (player.poly.edges.gte(1)) player.ls.t0 = player.ls.t0.mul(player.poly.edges.add(1).pow(15))
        if (buyableEffect("poly", 201).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("poly", 201).pow(100))
        if (buyableEffect("poly", 202).gte(1)) player.ls.t0 = player.ls.t0.mul(buyableEffect("poly", 202).pow(75))
        if (player.poly.triangles.gte(1)) player.ls.t0 = player.ls.t0.mul(player.poly.triangles.add(1).pow(30))
        if (player.poly.squares.gte(1)) player.ls.t0 = player.ls.t0.mul(player.poly.squares.add(1).pow(32))
        if (player.poly.pentagons.gte(1)) player.ls.t0 = player.ls.t0.mul(player.poly.pentagons.add(1).pow(34))
        if (player.poly.hexagons.gte(1)) player.ls.t0 = player.ls.t0.mul(player.poly.hexagons.add(1).pow(36))
        if (hasChallenge("poly", 11)) player.ls.t0 = player.ls.t0.mul(new Decimal("1e2500").pow(player.poly.challenges[11]))
            
        if (player.d.points.gte(1)) player.ls.t0 = player.ls.t0.mul(new Decimal("1e10").pow(new Decimal(10).pow(player.d.points)))
            
        if (player.pf.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.points.add(1).pow(12))
        if (player.pf.stone.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.stone.add(1).pow(4))
        if (player.pf.copper.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.copper.add(1).pow(4.5))
        if (player.pf.iron.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.iron.add(1).pow(5))
        if (player.pf.gold.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.gold.add(1).pow(5.5))
        if (player.pf.diamond.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.diamond.add(1).pow(6))
        if (player.pf.emerald.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.emerald.add(1).pow(6.5))
        if (player.pf.ruby.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.ruby.add(1).pow(7))
        if (player.pf.ametrine.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.ametrine.add(1).pow(8))
        if (player.pf.planetPower.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.planetPower.add(1).pow(3))
        if (player.pf.mercuryGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.mercuryGen.add(1).pow(4))
        if (player.pf.venusGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.venusGen.add(1).pow(4))
        if (player.pf.earthGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.earthGen.add(1).pow(4))
        if (player.pf.marsGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.marsGen.add(1).pow(4))
        if (player.pf.jupiterGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.jupiterGen.add(1).pow(6))
        if (player.pf.saturnGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.saturnGen.add(1).pow(6))
        if (player.pf.uranusGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.uranusGen.add(1).pow(6))
        if (player.pf.neptuneGen.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pf.neptuneGen.add(1).pow(6))

        if (hasAchievement("pf", 11)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 12)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 13)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 14)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 21)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 22)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 23)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 24)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 31)) player.ls.t0 = player.ls.t0.mul("1e100000")
        if (hasAchievement("pf", 32)) player.ls.t0 = player.ls.t0.mul("1e100000")
            
        if (player.pb.points.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pb.points.add(1).pow(75))
        if (hasMilestone("pb", 1)) player.ls.t0 = player.ls.t0.mul(player.pb.e1.add(1).pow(75))
        if (hasMilestone("pb", 3)) player.ls.t0 = player.ls.t0.mul(player.pb.e2.add(1).pow(150))
        if (hasMilestone("pb", 6)) player.ls.t0 = player.ls.t0.mul(player.pb.e3.add(1).pow(100))
        if (hasMilestone("pb", 9)) player.ls.t0 = player.ls.t0.mul(player.pb.e4.add(1).pow(player.pb.e4.pow(2)))
        if (hasMilestone("pb", 11)) player.ls.t0 = player.ls.t0.mul(player.pb.e5.add(1).pow(85))
        if (hasMilestone("pb", 15)) player.ls.t0 = player.ls.t0.mul(Decimal.pow(50, player.pb.e6.add(1).mul(100)))
        if (hasMilestone("pf", 21)) player.ls.t0 = player.ls.t0.mul(Decimal.pow(100, player.pb.e7.add(1).mul(150)))
            
        if (player.pb.totalCCs.gte(1)) player.ls.t0 = player.ls.t0.mul(player.pb.totalCCs.add(1).pow(player.pb.totalCCs.add(1).pow(1.25)))
        if (player.pb.challenges[11] > 0) player.ls.t0 = player.ls.t0.mul(Decimal.pow("1e5000", player.pb.challenges[11]))
        if (player.pb.challenges[21] > 0) player.ls.t0 = player.ls.t0.mul(Decimal.pow("1e5000", player.pb.challenges[21]))
        if (player.pb.challenges[31] > 0) player.ls.t0 = player.ls.t0.mul(Decimal.pow("1e5000", player.pb.challenges[31]))
        if (player.pb.challenges[41] > 0) player.ls.t0 = player.ls.t0.mul(Decimal.pow("1e5000", player.pb.challenges[41]))
            
        //=====
        if (player.ls.t0.gt(0)) player.ls.t1 = player.ls.t0.add(1).log(10)
        if (player.ls.t1.gt(0)) player.ls.t2 = player.ls.t1.add(1).log(10)
        if (player.ls.t2.gt(0)) player.ls.t3 = player.ls.t2.add(1).log(10)
        if (player.ls.t3.gt(0)) player.ls.t4 = player.ls.t3.add(1).log(10)
        if (player.ls.t4.gt(0)) player.ls.t5 = player.ls.t4.add(1).log(10)
        if (player.ls.t5.gt(0)) player.ls.t6 = player.ls.t5.add(1).log(10)
        if (player.ls.t6.gt(0)) player.ls.t7 = player.ls.t6.add(1).log(10)
        if (player.ls.t7.gt(0)) player.ls.t8 = player.ls.t7.add(1).log(10)
        if (player.ls.t8.gt(0)) player.ls.t9 = player.ls.t8.add(1).log(10)
        if (player.ls.t9.gt(0)) player.ls.t10 = player.ls.t9.add(1).log(10)
            
        if (player.ls.t0.gt(0)) player.ls.superlog = player.ls.t0.add(1).slog(10)
    },
})
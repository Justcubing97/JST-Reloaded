addLayer("story", {
    startData() { return {
        unlocked: true,
        points: new Decimal(0),

        documents: {
            1: true,
            2: false,
            3: false,
            4: false,
            5: false,
            6: false,
            7: false,
            8: false,
            9: false,
            10: false,
            11: false,
        },
    }},
    color: "rgb(128,0,255)",
    row: "side",
    position: 3,
    tooltip() { // Optional, tooltip displays when the layer is locked
        return ("Story")
    },
    symbol: "S",
    tabFormat: [
        ["display-text", "<h3>Justcubing97's Something Tree"],
        "blank",
        ["display-text", function(){if (true) return `<h3>Chapter 1: The Void`}],
        ["microtabs", "chapter1"],
        "blank",
        ["display-text", function(){if (true) return `<h3>Chapter 2: The Companion`}],
        ["microtabs", "chapter2"],
    ],
    
    microtabs: {
        chapter1: {
            "Document 1": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Justcubing97"],
                    ["display-text", "<i>Always unlocked.</i>"],
                    "blank",
                    ["display-text", `
                        I awoke in a bland room. Patterned wallpaper that doesn't seem like an attraction filled the walls.
                        <br><br>
                        A bookshelf sat in one corner, filled with Shakespearean writing and AP class textbooks.
                        <br><br>
                        The bed I slept on, a less-than-stellarly-made blanket with plain blue dots in a hexagonal grid and a mattress equivalent of someone with dementia.
                        <br><br>
                        <br><br>
                        One wall, with no wallpaper, no bricks, no mortar, no obscurity.
                        <br><br>
                        A floor-to-ceiling window, with a metal frame holding the wooden door in place—once pure, but hollow in the present.
                        <br><br>
                        A window to the eternal night; the darkness encompassing everything within.
                        <br><br>
                        <br><br>
                        <b>This is The Void.</b> A place where residents reside for no particular reason.
                        <br><br>
                        Some say it's a social experiment. Some say it's a punishment for the innocent. Some even say it's the afterlife.
                        <br><br>
                        <br><br>
                        I am Justcubing97. I do not reveal my personal name as I believe that can lead to catastrophic timelines.
                        <br><br>
                        Hello, player. You may have stumbled upon this game by either complete probability or you were looking through the TMT Discord server. Here, a story takes place.
                        <br><br>
                        I also may or may not tell you about important mechanics in the game. Until next time; I'm heading to my Sector's preparation area.
                        `],
                ]
            },
            "Document 2": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>The Modding Tree"],
                    ["display-text", "<i>Requires 1 Fundamentality.</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[2] = player.f.points.gte(1)
                        if (player.story.documents[2]) return `
                        Now, the timeline may not line up perfectly in some eyes, in some perspectives, in some views.
                        <br><br>
                        This document, this exact one, Document 2: The Modding Tree of Chapter 1: The Void, is the only one I wrote after escaping The Void.
                        <br><br>
                        <br><br>
                        All distortion and metaness aside, I created this game, Justcubing97's Something Tree (JST), out of reflection. However, as you'll see later in lore, it references JST.
                        <br><br>
                        (Side note: yes, I am aware that Justcubing97's Something Tree and JST: Reloaded are different games. The lore here will refer to JST: Reloaded as JST, always.)
                        <br><br>
                        Paradoxical, am I right? I'm making something that contains a reference of itself. Oh, hey, recursion!
                        <br><br>
                        <br><br>
                        If you have played classic JST—the one where the endgame is apparently tetration territory—you know there is an Unlock and savebank layer.
                        <br><br>
                        So, in JST, where I actually know how to use The Modding Tree properly (you'll know once you reach the 3rd reset layer with actual gimmicks), I just deleted those layers due to them being too finicky.
                        <br><br>
                        <br><br>
                        Expect some other changes to other currencies as well.
                        <br><br>
                        For example, Core Boosters won't have a “Useful” counterpart and upgrades are unlocked from the start.
                        <br><br>
                        Dimensions are based on Points now.
                        <br><br>
                        <br><br>
                        I also added a Logarithmic Scale and Conway's Game of Life into JST.
                        <br><br>
                        The Log. Scale takes all of your important currencies, challenge completions, and buyable effects and turns them into a special number.
                        <br><br>
                        This is then fed through multiple logarithms of base 10, which is something I wanted to do for a while.
                        <br><br>
                        Enough about my development process, have fun with JST.

                        `}],
                ]
            },
            "Document 3": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Outside Exploration"],
                    ["display-text", "<i>Requires \"NOT Identical to JST!\".</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[3] = hasUpgrade("f", 21)
                        if (player.story.documents[3]) return `
                        Sector 19, the one I reside in, is positioned at one of the corners of the sector structure.
                        <br><br>
                        Its preparation area is located at the dead center of the complex—first and second floors.
                        <br><br>
                        The luxury rooms are positioned on said floors, and everyone else above. I didn't attain enough luck to get one of those favorable residencies.
                        <br><br>
                        <br><br>
                        The preparation area contains bathrooms, storage, and a social center. Nothing else.
                        <br><br>
                        Not even food.
                        <br><br>
                        Water is available in the form of cups from water dispensers, though.
                        <br><br>
                        An organized chaos of identical tan couches filled the social center.
                        <br><br>
                        The bathrooms were a conglomerate of white tile and concrete—toilets lined one wall, sinks the other, and showers were placed in their own subdivision. A midpoint between a prison and a home.
                        <br><br>
                        <br><br>
                        The clock constitutes breakfast. In the middle of The Void is The Centroid.
                        <br><br>
                        There, all of the main operations and secondary amenities of The Void, including Void Masters. They're an oligarchy.
                        <br><br>
                        Walk into The Centroid, and you're met with a cafeteria—a breed between a school and a prison, again. Food is mildly good, although nothing prestigious.
                        <br><br>
                        Below The Centroid is the medical sector, run by restless nurses and doctors that take on every possible health concern.
                        <br><br>
                        <br><br>
                        The food gathering process is no different from a free-for-all. 
                        <br><br>
                        I stand in line to transfer eggs, bacon, and a mini carton of juice from their natural habitat to a foam plate.
                        <br><br>
                        It's not the worst thing in the world, exponentially better than undead flesh.
                        <br><br>
                        But now, after my time in The Centroid, something—or rather, somewhere—beckons exploration and documentation. I take on the journey.
                        `}],
                ]
            },
            "Document 4": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Triangulation"],
                    ["display-text", "<i>Requires 1 Number.</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[4] = player.p.points.gte(1)
                        if (player.story.documents[4]) return `
                        As I had expected, the 36 total Sectors line the outside of a square 10 units wide. Directly in the middle of this square is The Centroid.
                        <br><br>
                        However, after traversing unknown invisible terrain—hidden within the nothingness of black—a patch of grass. 
                        <br><br>
                        <br><br>
                        If you could pack as much green into three bytes of computer data as possible, like #00FF00, that would be the shade of green you would perceive.
                        <br><br>
                        This “Reset Field” is the only installed infrastructure with vibrant colors. Artificial trees and a robotic bee nest tucked away within one of them dotted the region.
                        <br><br>
                        Circles, circles, circles. Don't think I've heard a bee say that before.
                        <br><br>
                        Finally, the classic black metal lawn chair assembly and a cobblestone fireplace.
                        <br><br>
                        A few individuals seem to be conversing over a random topic—possibly over scientific terms. I didn't bother to join; I was a Rookie compared to them, and only woke up once.
                        <br><br>
                        <br><br>
                        A very unnoticeable noticeable quirk of The Void is that it has a boundary. After tracing this perimeter for two hours, at least, I concluded that it was an isosceles golden triangle.
                        <br><br>
                        The Reset Field—molded into a trapezoid to cooperate with the oddity of The Void—was positioned near the 36° angle, while the Sector ring fit snug in the relative middle.
                        <br><br>
                        <br><br>
                        By logical conclusion, the other angles are 72°. Near one angle is The Labyrinth.
                        <br><br>
                        It is a constantly-shapeshifting 4-dimensional mess of a maze, and everyone that fell to the destiny of labyrinthine mesmerization had to be rescued via Void Master, with the exception of three who should absolutely try all lottery tickets.
                        <br><br>
                        Near the other 72° angle is The Transit.
                        <br><br>
                        It is the only way to exit The Void. You either spend a thousand days in it or you somehow get 25 grams of Dark Matter.
                        <br><br>
                        Some might provide triviality because it is The Void, but true Dark Matter is no different from unobtainium, element 0.
                        <br><br>
                        No matter how hard you try, Dark Matter is impossible. Nearly everyone spends nearly 3 years.
                        <br><br>
                        <br><br>
                        I should also mention the ranking system of The Void. Everyone wears a special badge on their shirt—and if you're caught without, you're on a three-strike system—which displays the ranking.
                        <br><br>
                        I received mine when I visited Interitri, the senior Void Master, who gives everyone their badges.
                        <br><br>
                        From entry to 5 days, you're a Rookie.
                        <br><br>
                        From 5 to 20 days, you're a Newcomer.
                        <br><br>
                        20 to 100, you're labeled an Acquaintance.
                        <br><br>
                        100 to 365, you're a Commoner.
                        <br><br>
                        365 to 730, you're a Veteran.
                        <br><br>
                        730 to 900, you're a Senior.
                        <br><br>
                        900 to 995, you're Elite.
                        <br><br>
                        The other 5 days I don't need to mention, Finalist.
                        `}],
                ]
            },
            "Document 5": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Modulation: The Labyrinthine Expedition"],
                    ["display-text", "<i>Requires the 5th Primitive Milestone.</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[5] = hasMilestone("p", 5)
                        if (player.story.documents[5]) return `
                        What the Der Schneid is that document title. I'll explain later. 
                        <br><br>
                        But if you have the necessary amount of brain cells required to comprehend the label of this document, you probably perceived this as starting my journey through The Labyrinth.
                        <br><br>
                        Yes, I know the dangers. The shapeshifting property. The possibility of imminent eternal isolation from The Void.
                        <br><br>
                        Do I care?
                        <br><br>
                        No.
                        <br><br>
                        <br><br>
                        I brought a flashlight. Was it useful?
                        <br><br>
                        No.
                        <br><br>
                        Shining light at a substance darker than Vantablack has no effect. Still, wandering aimlessly.
                        <br><br>
                        I can't emphasize how mysterious and ephemeral this experience was.
                        <br><br>
                        It feels like traversing an impossible minefield where one mishap can send you to the end of time.
                        <br><br>
                        I persist. I persevere. I prolong.
                        <br><br>
                        <br><br>
                        I paused. A noise. Was it behind me? Was it in front? Was it to the left? Was it to the right? Was it above? Was it below?
                        <br><br>
                        I cannot tell. I just know it existed and then—with equal entry proportion—absence.
                        <br><br>
                        From the outside, my concept of time is frozen. But that time was spent in stillness.
                    `}],
                ]
            },
        },
        chapter2: {
            "Document 6": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Duo Introduction"],
                    ["display-text", "<i>Requires 1 Operation Power.</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[6] = player.ar.points.gte(1)
                        if (player.story.documents[6]) return `
                        The name's Ashley.
                        <br><br>
                        <br><br>
                        She's your average pretty girl, almost like one of those smart girls in high school that has a drawing hobby.
                        <br><br>
                        I've always found them interesting and unique in their own way—is it what she draws, or her overall feel, or her desire to be with me to just talk or hang out?
                        <br><br>
                        Ashley is all of the above.
                        <br><br>
                        Celestial objects with immaculate detail. A girl who objectively feels better than others. Apparently regretting engaging flirty conversation way, way, way too early.
                        <br><br>
                        <br><br>
                        We met in The Labyrinth. Remember those footsteps? She was the origin.
                        <br><br>
                        When I took one, the sound waves duplicated.
                        <br><br>
                        A phantom that cannot be parried.
                        <br><br>
                        Words—considered the strongest emotionally disparaging tactic—were nullified with her presence.
                        <br><br>
                        A girl that didn't chase, yet still let others identify her interest.
                        <br><br>
                        <br><br>
                        So we conversed—for approximately 3 minutes, 47 seconds, and 279 milliseconds (depending on timing)—and then decided to head home. Or rather, Sector 19.
                        <br><br>
                        By some unimaginably rare miracle, we resided in the same sector.
                        <br><br>
                        <br><br>
                        A coin flip! I called heads.
                        <br><br>
                        I called right.
                        <br><br>
                        We headed to my little 4 square meters of space, and she joined me on the bed like she was my girlfriend (which, for the record, she isn't, but I don't really care).
                        <br><br>
                        <br><br>
                        “…name?” She asks, a hint of apprehension. “S-sorry, I should've… asked… earlier.”
                        <br><br>
                        “No… you're fine…” I respond, a gentle and eternally caring voice. “Is a nickna—does a nickname suffice?”
                        <br><br>
                        “I guess… not that I would care…” An exponentially decaying volume whispers through air—I recognize the <i>tsundere</i> behavior all too well.
                        <br><br>
                        “Justcubing97. I know it's quite a mouthful.”
                        <br><br>
                        She takes a second. Possibly pondering over it? Making a mental note?
                        <br><br>
                        “You know what? JC. For short.”
                        <br><br>
                        <br><br>
                        “…Ashley.” After the short little interaction, she requests a very unsettling request—for the average person, at least.
                        <br><br>
                        But at this point, I'm not your average person.
                        <br><br>
                        <br><br>
                        “Can I… c-can I lay down with you?” She rushes the last clause.
                        <br><br>
                        I catch it—nearly immediately. Confidence spikes in consideration of everything, and conclusions are ready to be conceived.
                        <br><br>
                        I don't deny it.
                    `}],
                ]
            },
            "Document 7": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Upgrade Tree"],
                    ["display-text", "<i>Requires \"Instability\".</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[7] = hasUpgrade("ar", 17)
                        if (player.story.documents[7]) return `
                        Imagine a bus. Now it ceases to exist.
                        <br><br>
                        The ephemerality of my reality resulted in a dream-like state, however, I still felt the slight sting of when she cuddled up with me and accidentally incited pain equivalent to drinking too much water on my left arm.
                        <br><br>
                        It wasn’t a broken bone, but she does follow the principles of Federalist 70, without the government and executive part—a pure ball of nuclear reactions and energy.
                        <br><br>
                        <br><br>
                        In the Library of Babel, countless books with sensical nonsensical gibberish line the endless walls of the hexagonal reality.
                        <br><br>
                        An infinitesimal slice of the total have humanly conceivable titles, with a subatomic fraction being understandable literature.
                        <br><br>
                        The bookshelf stationed in my room is one subset of this Library—albeit with actual designs on covers—and it appears that one particular piece of art caught her attention.
                        <br><br>
                        <br><br>
                        She always enjoys astronomy and the dwarfing scale of the cosmos.
                        <br><br>
                        This one book, titled “The Guide to TMT: How to Develop an Incremental Game,” has some sort of star system. Maybe the author had no other ideas for the cover?
                        <br><br>
                        I take a few seconds inside the book, and it resembles another educational piece of literature I’ve read (Infinity: Beyond the Beyond the Beyond).
                        <br><br>
                        <br><br>
                        Random fascinating sketches fill the page like fluid in a jar, stunning yet providing no direct information. Through interpretative inference, it resembles the topic quite well.
                        <br><br>
                        It details of mechanics of “TMT” (The Modding Tree), such as…
                        <br><br>
                        upgrades, that can be heavily customized…
                        <br><br>
                        buyables, which are repeatable upgrades and can be heavily customized…
                        <br><br>
                        milestones, that can be heavily customized…
                        <br><br>
                        challenges, that can be heavily customized…
                        <br><br>
                        grids, that can be heavily customized…
                        <br><br>
                        and clickables, that can be heavily customized.
                        <br><br>
                        You can combine these mechanics into an uncountable number of possible abominations.
                        <br><br>
                        <br><br>
                        As she looked at the table of contents, an anomaly was noticed. Dark Matter, page 89.
                        <br><br>
                        Coincidental occurrence of unimaginable odds!
                        <br><br>
                        Dark Matter linked with “The Guide to TMT” and The Transit.
                        <br><br>
                        In this discussed incremental are Portals. Portals, they say.
                        <br><br>
                        I’m a Portal 2 enjoyer. I don’t speedrun the game, but I’m not terrible either. I don’t know any crazy skips like the "franken footlong," but I can at least portal stand.
                        <br><br>
                        <br><br>
                        Snatched.
                        <br><br>
                        The book was taken from my grasp, into the grasp of another person: Ashley.
                        <br><br>
                        Understood every word, not one outlier. But in the end, we shared equal amounts of confusion over the same anomaly.
                        <br><br>
                        <br><br>
                        One question remains.
                        <br><br>
                        <br><br>
                        Does “The Guide to TMT” <i>really</i> connect to the void?
                    `}],
                ]
            },
            "Document 8": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>The Secret Stash in Sector 19"],
                    ["display-text", "<i>Complete \"Challenge Intro\".</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[8] = hasChallenge("ar", 11)
                        if (player.story.documents[8]) return `
                        Long story short, she wanted to show me something. It was located below The Void. Below Sector 19.
                        <br><br>
                        Normally, it’s impossible to access as some forcefield acts the opposite velocity upon you inside its field of influence.
                        <br><br>
                        Ashley found a cheat code.
                        <br><br>
                        <br><br>
                        The forcefield can be found behind some code-locked door whose codepad is locked behind a code-locked hatch, whose codepad is locked behind a key that only Void Masters can access.
                        <br><br>
                        Those that have the triply-unlocking knowledge can traverse a transparent path obscured in the omnipresence of The Void to access the basement of the sector.
                        <br><br>
                        <br><br>
                        Two 10-digit numbers, refreshing every hour to thwart the most determined of intruders. Not one has defeated the unbeatable.
                        <br><br>
                        The key is electromagnetic with a very specific pattern, almost unreplicable.
                        <br><br>
                        And even if the triply-unlocking knowledge were to be obtained, the Void Masters set up security questions.
                        <br><br>
                        The answers are not the usual, they’ve been set to more numerical codes in a randomly determined base.
                        <br><br>
                        <br><br>
                        The forcefield itself can be easily bypassed with a taser or equivalent to deactivate the momentum system. Ashley always has one in her back pocket.
                        <br><br>
                        As for the codes, I forgot to mention she’s a passionate programmer. Kinda like me. But knows way more than JavaScript.
                        <br><br>
                        <br><br>
                        She discovered a “polynomial congruential generator” that can replicate the second codepad’s sequence, and an absurd XOR-shift subtract-shift sequence that generates the first codepad’s sequence.
                        <br><br>
                        The only missing key is… the key. Which just so happens to be able to be fooled with her taser.
                        <br><br>
                        <br><br>
                        After she led me to the “keyhole,” I let her manipulate the electromagnetic signals to verify “Void Master-ness,” then her programs found a position in the code sequences, which she inputted without hesitation.
                        <br><br>
                        <br><br>
                        “How’d you learn this? Like… how did you know how to… manipulate random numbers?” I asked, curiosity overriding everything.
                        <br><br>
                        <br><br>
                        “Zanzlanz. He’s a computer science guy.” She apparently watched the same video I had a month ago on that one video.
                        <br><br>
                        <br><br>
                        The forcefield was deactivated. And with the absence of an interrogative prompt, she took my hand.
                        <br><br>
                        For the first time.
                        <br><br>
                        “I’ve memorized this path. You won’t.” Her tone flicked upward like we were already used to each other—spoilers, we weren’t.
                        <br><br>
                        I could tell she was getting more and more into me.
                        <br><br>
                        <br><br>
                        We treaded through the nothingness for a few units of time.
                        <br><br>
                        Below The Void was… more unexplored territory.
                        <br><br>
                        Scattered around like the points of stars were rooms, at elevations of oscillating y-values and rotated haphazardly. Some resembled storage rooms, others were prison cells.
                        <br><br>
                        Every flicker of nothing revealed white outlines—a path of apathy. Who would make a path visible only when you blink?
                        <br><br>
                        <br><br>
                        In one of the slightly correctly-oriented rooms, which was actually rotated 90° so a dive through the door was necessary, was her secret stash.
                        <br><br>
                        She’d told me about this in one of her random conversations she had with me, while aggressively cuddling me like we were dating (we were not).
                        <br><br>
                        <br><br>
                        As I explored this stash, there were a few amusements.
                        <br><br>
                        An Aperture Science Handheld Dual Portal Device Version PPNF, a statue of Hatsune Miku, three broken curved monitors, an intact printer, and a chair.
                        <br><br>
                        Very amusing indeed.
                    `}],
                ]
            },
            "Document 9": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Revisiting an Old Friend"],
                    ["display-text", "<i>Complete \"Economic Failure\".</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[9] = hasChallenge("ar", 12)
                        if (player.story.documents[9]) return `
                        Rumor has it that in the middle of The Labyrinth is the holy grail of human enjoyment.
                        <br><br>
                        I don’t believe it, but Ashley’s point of view is rotated 180°. Her persuasion overrode my skepticism.
                        <br><br>
                        A question still left me bothered. What was the reward?
                        <br><br>
                        Was it the key to immeasurable pleasure? Was it the epitome of the meticulous combination of audible sine waves? She wouldn’t tell me her speculations.
                        <br><br>
                        <br><br>
                        She dragged me out by the wrist.
                        <br><br>
                        Prior, I got my hands on the Aperture Science Handheld Dual Portal Device Version PPNF, elegant curved manufacturing that proved suitability to hold and maneuver.
                        <br><br>
                        I beckoned her halt, and allowed myself to transform space and rip a wormhole in The Void—blue on the nearby wall, orange on the floor of the decorated opening of The Labyrinth.
                        <br><br>
                        <br><br>
                        I stepped through first, demonstrating proper portal decorum. She replicated with negligible margins of error.
                        <br><br>
                        Then I repositioned the blue onto the nearby “wall” of The Labyrinth (whatever that means in its unusual 4-dimensional space), before orange was sent to traverse the Euclidean hyperspace.
                        <br><br>
                        Once it landed, the portal peeking technique ensued.
                        <br><br>
                        <br><br>
                        The setup goes like this.
                        <br><br>
                        Lean into the blue, shoot orange, return back, wait, repeat. The whole process takes half a second.
                        <br><br>
                        You may have encountered usages in professional speed-runs that skip chambers, but here it’s skipping The Labyrinth.
                        <br><br>
                        <br><br>
                        The previous labyrinthine ordeal was just some kind of three-dimensional maze that constantly shifted.
                        <br><br>
                        This is where most adventures lost direction and required external assistance.
                        <br><br>
                        However, deeper inside, you could see all four spatial dimensions, the fourth influenced by time.
                        <br><br>
                        In the middle, one indicative crystal. Glitching. Glowing.
                        <br><br>
                        Like it wanted me.
                    `}],
                ]
            },
            "Document 10": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Unexpected Unstoppable Force Against a Movable Object"],
                    ["display-text", "<i>Ascend to the 3rd Dimension.</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[10] = player.d.points.gte(3)
                        if (player.story.documents[10]) return `
                        There was some forcefield—a state of immense entropy—and it encompassed my point of view, enclosing me in a solid “void cage.”
                        <br><br>
                        It warped the four dimensions with total control, before launching me in a randomly determined direction out of The Labyrinth.
                        <br><br>
                        The landing was rough. Although, against the perfectly uniform surface, there was no perceptible damage.
                        <br><br>
                        Ashley, on the other hand, was somewhat harmed emotionally rather than physically.
                        <br><br>
                        <br><br>
                        “Wha-?! What the hell happened?! Are you okay?!” I silently consoled her using a classic cuddle—a tactic that I’ve inherited from her Federalist 70 atmosphere. Of course, she dispelled all speculations of injury and joined in.
                        <br><br>
                        <br><br>
                        “…you’re definitely eager for affection…” I sighed with mild exasperation, knowing that Ashley wouldn’t be easy to get rid of.
                        <br><br>
                        After all, she’s practically fawning… but if my hypothesis was true, this could be <i>multifaceted</i> love.
                        <br><br>
                        I decided to place it in a box in my mental storage and write on the whiteboard of all whiteboards to think about later.
                        <br><br>
                        <br><br>
                        After she reluctantly climbed off of me (she did jump onto me, it didn’t hurt but it was startling), I thought the whole 4-dimensional amalgamation forcefully sending me through 38 “hyperkilometers” (yes, I use metric, go cry in a corner if you don’t like me) was a fluke.
                        <br><br>
                        So I tried again, more portal peeking.
                        <br><br>
                        Same result.
                        <br><br>
                        I did manage to get closer, and I had a peek of the pedestal inside. The crystal holds a pedestal.
                        <br><br>
                        <br><br>
                        That’s her idea now. She wants the portal gun and wants to try.
                        <br><br>
                        But as I suspected, she had absolutely no experience with this, and I can attest as she doesn’t even have a Steam account.
                        <br><br>
                        Portal: First Slice is free, by the way.
                        <br><br>
                        Wasted the next 49 minutes teaching Ashley basic portal usage. I even let her do the classic infinite fall.
                        <br><br>
                        <br><br>
                        Misaligned portals. One bump.
                        <br><br>
                        That’s all it took for a concussion.
                        <br><br>
                        As soon I saw the anomaly, I caught her—no room for romantic attention—and closed the portals with a portable fizzler, which is apparently my pocket antimatter (do not ask how or why I have this).
                        <br><br>
                        I called off the mission to the holy grail of human experience, and had to carry her to The Infirmary while she (attempted to) toy with a portal gun, which I discouraged—but I wasn’t a medical expert, so just take my words with a molecule of sodium chloride.
                        <br><br>
                        <br><br>
                        If you don’t know, The Infirmary is a hidden establishment below The Centroid, where the injured are expected to go.
                        <br><br>
                        Two wings—one for scheduled appointments with lower opening capacity, and one for urgencies with fourfold room amount.
                    `}],
                ]
            },
            "Document 11": {
                style: {
                    "margin": "10px"
                },
                content: [
                    "blank",
                    ["display-text", "<h3>Timeless Waiting"],
                    ["display-text", "<i>Complete \"Subtraction Realm\".</i>"],
                    "blank",
                    ["display-text", function() {
                        player.story.documents[11] = hasChallenge("ar", 13)
                        if (player.story.documents[11]) return `
                        She was taken into room 38.
                        <br><br>
                        Apparently, Interitri calculated that theoretically, no more than 50 injuries can happen at any given moment. I suppose he’s bold to make that move.
                        <br><br>
                        <br><br>
                        I sat in the lobby. I’d brought a novel with me—UnWholly—and I’d say the series is solid.
                        <br><br>
                        I’d read Unwind for a school assignment when I was… not in The Void.
                        <br><br>
                        There should be a movie for it, but if you know, you know there shouldn’t.
                        <br><br>
                        <br><br>
                        10 minutes.
                        <br><br>
                        20 minutes.
                        <br><br>
                        It takes a total of 27 before she traverses the space and finds me.
                        <br><br>
                        I receive a paper from her grasp, detailing necessary and proper steps for recovery from a concussion.
                        <br><br>
                        I’ve never been a caretaker, not even for a cousin or pet (I don’t have pets, for some odd reason, but I do adore cats to a quintic); Ashley is a human, which would suggest that she’d be more difficult to manage than a cat or dog.
                        <br><br>
                        Two multiplications by i later, and my control conjecture was disproven.
                        <br><br>
                        <br><br>
                        It was her turn for her room.
                        <br><br>
                        The target location was three floors above mine, miraculously matching on the vertical axis.
                        <br><br>
                        By now, she was on the bed, and I was on the floor reading that same book.
                        <br><br>
                        It feels so odd here.
                        <br><br>
                        It feels… out of place, being in Ashley’s dormitory, but it feels familiar in a parallel sense.
                        <br><br>
                        <br><br>
                        I did have to leave and return back to my own dormitory since I was not about to snooze with a girl I met on the first day in her room.
                        <br><br>
                        I wasn’t ready.
                        <br><br>
                        Still, using proper care, I left a lamp on in her room so she wouldn’t be in complete darkness, because that could be disorienting.
                        <br><br>
                        Again, don’t take my word, I’m just a random person. I’m just a random person who makes games.
                        <br><br>
                        <br><br>
                        Day 2.
                        <br><br>
                        The dementia mattress greets me with an unfavorable circumstance, but not unbearable.
                        <br><br>
                        My head, however, was spinning with unshakable unnameable emotion.
                        <br><br>
                        However, her state of life much improved, the symptoms fading into obscurity one by one. It was the opposite equivalent of returning to a neutral state after winning a competition.
                        <br><br>
                        With my luck, the inevitable is waiting; I wouldn’t be able to subdue the scenario.
                        <br><br>
                        I step into her room again, and she’s sat up amidst the boundary enclosing the polar manifold.
                        <br><br>
                        I should say, the decorations that cover up the much too boringly cumbersome concrete walls do lend a sense of humanity, but Ashley’s been here a month (I’ve been here 12 days), and from what I know, transferring personal amenities appears impossible.
                        <br><br>
                        I don’t know how her stash exists.
                        <br><br>
                        <br><br>
                        “How’s life?” I positioned myself on the same boundary side as she was occupying, albeit we were black keys instead of white keys.
                        <br><br>
                        <br><br>
                        “Not… bad, at least. I don’t know how to describe… this…” Her legs swung from a 240° angle to the 290° angle. “…this feeling. Of… dis…orientation?”
                        <br><br>
                        <br><br>
                        “That’s what I would call it.” She got lucky. It wasn’t severe, but it was still harmful.
                        <br><br>
                        A C, but not a D.
                        <br><br>
                        Not the optimum, but adequate.
                        <br><br>
                        <br><br>
                        “Wanna… cuddle, JC…?” Her arms expanded, persuasion overriding my skepticism. I held no opposing force, however.
                        <br><br>
                        <br><br>
                        We stayed upright, not provoking the extreme sensitivity of her brain.
                        <br><br>
                        It was comfortable, I must say.
                        <br><br>
                        After 154 seconds (and 329 milliseconds), we decided to get up and walk together at roughly… 20 parsecs per exasecond.
                        <br><br>
                        This time, I held her hand. Primarily for balance.
                        <br><br>
                        With a <i>tiny hint of romanticism</i>.
                    `}],
                ]
            },
        },
    },
})

/*

                        <br><br>
                        <br><br>
                        <br><br>
                        <br><br>
                        <br><br>
                        <br><br>
                        <br><br>
                        <br><br>
                        <br><br>
*/
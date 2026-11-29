
/**
 * Make changes to the raw script of the game, before the conversion.
 * @param {string} text complete script text
 * @returns {string|null} the changed script, or null if no change was made
 */
function kt_raw_fixes(text) {
    text = text
        .replace( // Text in logic, unused
            /` How did you get here?@\v*` This is an error…\\/,
            "")
        .replaceAll( // Remove manual page ranges
            /^if %eroskip<1 skip 2\r?\n[ \t]*gosub \*eroskipeffect:(?:bg [^\r\n]*:)?goto \*s\d+eroend[ \t]*\r?$/gm,
            "")
        .replaceAll( // Keep the original continuation in the same scene
            /^\*s\d+eroend[ \t]*\r?$/gm,
            "")
        .replaceAll(/^(?![`;])([ \t]*)(.*@.*)$/gm, "`$1$2") // Add missing ` before text
        .replaceAll(/(image\\[^"\r\n]+)_en\.jpg/g, "$1.jpg") // Remove _en suffix from image names
        .replaceAll('“', '"').replaceAll('”', '"')
    return text;
}

/**
 * Make changes on blocks that are easier to
 * do here than on the raw text. The chages are performed after
 * all automatic fixes. Commands can be inserted as text, they will be
 * converted to tokens afterwards.
 * @type {Record<string, (block: Block)=>void>}
 */
const block_fixes = {
    //scene: (tokens)=> { //token changes.}
    "s1": (block)=> {
        block.replaceText("Honestly, dont worry", "Honestly, don't worry")
    },
    "s8": (block)=> {
        block.replaceText("don't leave know", "don't leave now")
    },
    "s9": (block)=> {
        block.replaceText("somr pushups", "some pushups")
        block.replaceText("not exaclty full", "not exactly full")
    },
    "s17": (block)=> {
        block.replaceText("silhouette of a someone", "silhouette of someone")
    },
    "s22": (block)=> {
        block.replaceText("wou would've guessed", "who would've guessed")
    },
    "s25": (block)=> {
        block.replaceText("keep the the closet", "keep the closet")
    },
    "s26": (block)=> {
        block.replaceText("drop the the tea cup", "drop the tea cup")
        block.replaceText("she fiercly pulls", "she fiercely pulls")
    },
    "s37": (block)=> {
        block.replaceText("That opressive bell", "That oppressive bell")
        block.replaceText("Once you've past it", "Once you've passed it")
    },
    "s52": (block)=> {
        block.replaceText("consists if only him", "consists of only him")
        block.replaceText("then parts way with me", "then parts ways with me")
    },
    "s53": (block)=> {
        block.replaceText("her smile is pleasant surprise", "her smile is a pleasant surprise")
    },
    "s54": (block)=> {
        block.replaceText("big shoes too fill", "big shoes to fill")
    },
    "s57": (block)=> {
        block.replaceText("The scrounching movement", "The scrunching movement")
    },
    "s60": (block)=> {
        block.replaceText("It doesn't' matter", "It doesn't matter")
    },
    "s64": (block)=> {
        block.replaceText("if it's a small matter if I forget", "it's a small matter if I forget")
    },
    "s80": (block)=> {
        block.replaceText("is sumberged up", "is submerged up")
    },
    "s83": (block)=> {
        block.replaceText("a vegitative state", "a vegetative state")
    },
    "s101": (block)=> {
        block.replaceText("have been not been taken", "have not been taken")
        block.replaceText("is harrassing Hisui", "is harassing Hisui")
    },
    "s102": (block)=> {
        block.replaceText("a mischievious smile", "a mischievous smile")
    },
    "s142": (block)=> {
        block.replaceText("voice echores throughout", "voice echoes throughout")
    },
    "s144": (block)=> {
        block.replaceText("Punishing you in stead of", "Punishing you instead of")
    },
    "s149": (block)=> {
        block.replaceText("It's pops up everywhere", "It pops up everywhere")
        block.replaceText("I haven't see anyone", "I haven't seen anyone")
        block.replaceText("that's makes sense", "that makes sense")
        block.replaceText("dream only dream old dreams", "only dream old dreams")
    },
    "s161": (block)=> {
        block.replaceText("enthusiastic and positve", "enthusiastic and positive")
    },
    "s164": (block)=> {
        block.replaceText("for some reason I she seems", "for some reason she seems")
    },
    "s171": (block)=> {
        block.replaceText("I actually seriously she can even", "I seriously doubt she can even")
        block.replaceText("Well, then, lets go", "Well, then, let's go")
    },
    "s176": (block)=> {
        block.replaceText("Delicous or not", "Delicious or not")
    },
    "s183": (block)=> {
        block.replaceText("I disslove into", "I dissolve into")
    },
    "s184": (block)=> {
        block.replaceText("A feeling of deva ju", "A feeling of déjà vu")
        block.replaceText("Parents and chlidren", "Parents and children")
    },
    "s187": (block)=> {
        block.replaceText("feels claustrophic", "feels claustrophobic")
    },
    "s191": (block)=> {
        block.replaceText("feels claustrophic", "feels claustrophobic")
    },
    "s199": (block)=> {
        block.replaceText("might be have been", "might have been")
        block.replaceText("its prisitine condition", "its pristine condition")
        block.replaceText("in tune they becomes", "in tune they become")
    },
    "s205": (block)=> {
        block.replaceText("to the mansion's comes", "to the mansion comes")
    },
    "s211": (block)=> {
        block.replaceText("comprises about third", "comprises about a third")
    },
    "s212": (block)=> {
        block.replaceText("for seperating them", "for separating them")
        block.replaceText("tombstone epiphet", "tombstone epitaph")
    },
    "s215": (block)=> {
        block.replaceText("be an usual crime", "be a usual crime")
    },
    "s216": (block)=> {
        block.replaceText("a mischivieous smile", "a mischievous smile")
    },
    "s218": (block)=> {
        block.replaceText("so many uncertainities", "so many uncertainties")
    },
    "s229": (block)=> {
        block.replaceText("must be satisified", "must be satisfied")
    },
    "s230": (block)=> {
        block.replaceText("you don't have be so", "you don't have to be so")
    },
    "s234": (block)=> {
        block.replaceText("why whould I", "why would I")
    },
    "s235": (block)=> {
        block.replaceText("at least a have a", "at least have a")
    },
    "s242": (block)=> {
        block.replaceText("rare occurence", "rare occurrence")
        block.replaceText("it was presumptious", "it was presumptuous")
        block.replaceText("isn't it gluttunous", "isn't it gluttonous")
    },
    "s243": (block)=> {
        block.replaceText("as rare a a granny", "as rare as a granny")
    },
    "s244": (block)=> {
        block.replaceText("my consiousness", "my consciousness")
    },
    "s253": (block)=> {
        block.replaceText("as usual as while she", "as usual while she")
    },
    "s255": (block)=> {
        block.replaceText("are unworldy cute", "are unworldly cute")
    },
    "s256": (block)=> {
        block.replaceText("maybe my that place", "maybe that place")
    },
    "s259": (block)=> {
        block.replaceText("spreading throughought", "spreading throughout")
        block.replaceText("than an a actor", "than an actor")
    },
    "s305": (block)=> {
        block.replaceText("and stagers now", "and staggers now")
        block.replaceText("Becuase of my stance", "Because of my stance")
        block.replaceText("what's he's thinking", "what he's thinking")
        block.replaceText("some exteremly ridiculous", "some extremely ridiculous")
        block.replaceText("looks exteremely regretful", "looks extremely regretful")
        block.replaceText("definitely disintigrate", "definitely disintegrate")
        block.replaceText("you targetting me", "you targeting me")
        block.replaceText("the accompaying flash", "the accompanying flash")
    },
    "s307": (block)=> {
        block.replaceText("As if it an old pot", "As if an old pot")
    },
    "s308": (block)=> {
        block.replaceText("As if it an old pot", "As if an old pot")
    },
    "s501": (block)=> {
        block.replaceText("not the competitior", "not the competitor")
    },
    "s509": (block)=> {
        block.replaceText("I can stll fight", "I can still fight")
        block.replaceText("my glasess", "my glasses")
        block.replaceText("lifts up me up", "lifts me up")
    },
    "s517": (block)=> {
        block.replaceText("Supressing my lust", "Suppressing my lust")
    },
    "s520": (block)=> {
        block.replaceText("is blindlingly clear", "is blindingly clear")
        block.replaceText("things tell that me summer", "things tell me that summer")
        block.replaceText("Another summer so that's hot", "Another summer that's so hot")
    },
    "s521": (block)=> {
        block.replaceText("my way to shool", "my way to school")
    },
    "s522": (block)=> {
        block.replaceText("my conciousness", "my consciousness")
    },
    "s523": (block)=> {
        block.replaceText("my consciouness", "my consciousness")
        block.replaceText("out of embarrassement", "out of embarrassment")
    },
    "s524": (block)=> {
        block.replaceText("Its been a long time", "It's been a long time")
    },
    "s528": (block)=> {
        block.replaceText("on an one-on-one", "on a one-on-one")
        block.replaceText("be like this this whole", "be like this whole")
    },
    "s529": (block)=> {
        block.replaceText("in this wholesome an environment", "in this wholesome environment")
        block.replaceText("water than condensed", "water that condensed")
        block.replaceText("would surely produced", "would surely produce")
        block.replaceText("going rape Sou-chan", "going to rape Sou-chan")
        block.replaceText("Mizawa Hanei", "Misawa Hanei")
        block.replaceText("was going have it cut", "was going to have it cut")
        block.replaceText("If felt much better", "It felt much better")
    },
    "s530": (block)=> {
        block.replaceText("so dishearted", "so disheartened")
        block.replaceText("activated the the Burial", "activated the Burial")
        block.replaceText("a change it the silence", "a change in the silence")
    },
    "s531": (block)=> {
        block.replaceText("ones who are threat to", "ones who are a threat to")
        block.replaceText("An foreign object", "A foreign object")
        block.replaceText("there could't be", "there couldn't be")
    },
    "s532": (block)=> {
        block.replaceText("Arihikio-san", "Arihiko-san")
        block.replaceText("in this strange an attire", "in this strange attire")
        block.replaceText("to immediatly bring", "to immediately bring")
    },
    "s534": (block)=> {
        block.replaceText("so we are want for nothing", "so we want for nothing")
    },
    "s535": (block)=> {
        block.replaceText("best part of about it", "best part about it")
        block.replaceText("a chopping light", "a chopping right")
    },
    "s536": (block)=> {
        block.replaceText("a portion of you arm", "a portion of your arm")
        block.replaceText("tag Chaos, than I", "tag Chaos, then I")
    },
    "s537": (block)=> {
        block.replaceText("i am still", "I am still")
        block.replaceText("I did for Shiki!", "I did it for Shiki!")
        block.replaceText("my body is if carried", "my body as if carried")
        block.replaceText("alright to been seen", "alright to be seen")
        block.replaceText("My CONCIOUSNESS", "My CONSCIOUSNESS")
        block.replaceText("for it's occupant's", "for its occupant's")
        block.replaceText("May I should take them", "Maybe I should take them")
        block.replaceText("They rung loudly", "They rang loudly")
    },
    "s538": (block)=> {
        block.replaceText("During last weeks", "During the last weeks")
        block.replaceText("as I can lives these", "as I can live these")
    },
    "s540": (block)=> {
        block.replaceText("I've taking a terrible", "I've taken a terrible")
    },
    "s541": (block)=> {
        block.replaceText("looked up up at", "looked up at")
    },
    "s542": (block)=> {
        block.replaceText("The are still many", "There are still many")
    },
    "s543": (block)=> {
        block.replaceText("image of giant and", "image of a giant and")
    },
    "s544": (block)=> {
        block.replaceText("our sins makes us", "our sins make us")
    },
    "s546": (block)=> {
        block.replaceText("flowers that don't whither", "flowers that don't wither")
    },
    "s549": (block)=> {
        block.replaceText("interefere-nya", "interfere-nya")
    },
    "s556": (block)=> {
        block.replaceText("how about l just eat", "how about I just eat")
    },
    "quiz1_9": (block)=> {
        block.replaceText("main physican", "main physician")
    },
    "quiz2_8": (block)=> {
        block.replaceText("Eigth question", "Eighth question")
    },
}

/**
 * List the start and end pages at which eroskips must be placed in each scenes.
 * `eroskip {end-start}` is inserted right after the {start}th page break.
 * If the end page is ommited (only allowed for the last entry of the scene),
 * the end will be placed after the last page at the end of the scene.
 * @type {Record<string,
 *  [number] | [number, number] | [...[number, number][], [number]|[number, number]]>
 * }
 */
const eroskip_pages = {
    s256: [[10, 43]],
    s511: [[7, 100]],
    s544: [[1, 31]],
    s545: [[12, 39]],
    s546: [[5, 69]],
}

/**
 * Make changes to a line of a daily message.
 * @param {string} line text line of a daily message
 * @returns {string} the changed line
 */
function kt_daily_message_fixes(line) {
    return line
        .replace("beautiful twinking", "beautiful twinkling")
}

export {
    kt_raw_fixes,
    kt_daily_message_fixes,
    block_fixes,
    eroskip_pages,
}
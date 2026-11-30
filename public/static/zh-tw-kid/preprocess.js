/**
 * Apply a fix to the raw text of a single scene.
 * @param {string} text complete script text
 * @param {string} label label of the scene, without the leading `*`
 * @param {(block: string) => string} fix
 * @returns {string} the changed script
 */
function in_scene(text, label, fix) {
    const start = text.search(new RegExp(`^\\*${label}[ \\t]*\\r?$`, 'm'))
    if (start < 0)
        throw Error(`scene ${label} not found`)
    const next = text.slice(start + 1).search(/^\*s\d+[ \t]*\r?$/m)
    const end = next < 0 ? text.length : start + 1 + next
    const block = text.slice(start, end)
    const fixed = fix(block)
    if (fixed == block)
        throw Error(`fix for scene ${label} did not apply`)
    return text.slice(0, start) + fixed + text.slice(end)
}

/**
 * @param {string} line raw script line
 * @returns {boolean} true if the line is displayed text
 */
function is_text_line(line) {
    line = line.trim()
    if (line.length == 0 || line.startsWith(';'))
        return false
    return !/^[a-zA-Z!~*;]/.test(line) || /[^\x00-\x7f]/.test(line)
}

/**
 * Page breaks present in the original script and missing in the translation.
 * For each scene, lists the indices of the text lines (first text line of
 * the scene is 0) that must end with a page break.
 * @type {Record<string, number[]>}
 */
const missing_page_breaks = {
    s2: [14, 20, 24, 42],
    s4: [4, 18],
    s60: [26],
    s176: [80],
    s188: [7],
    s212: [4],
    s230: [65],
    s305: [205, 269, 277],
    s528: [164, 205, 246],
    s532: [205, 514],
    s536: [131, 399, 654, 663],
    s538: [86],
    s543: [201, 527, 565, 575, 763, 808],
}

function add_page_breaks(text) {
    for (const [label, indices] of Object.entries(missing_page_breaks)) {
        text = in_scene(text, label, block => {
            let index = -1
            return block.split('\n').map((line, i) => {
                if (i == 0 || !is_text_line(line) || !indices.includes(++index))
                    return line
                return line.replace(/[ \t]*(\r?)$/, '\\$1')
            }).join('\n')
        })
    }
    return text
}

/**
 * Make changes to the raw fullscript, before the conversion.
 * @param {string} text complete script text
 * @param helpers `replaceOnce(text, search, replacement)`: same as
 * `text.replace`, but throws when the searched text is missing
 * @returns {string|null} the changed script, or null if no change was made
 */
export function fullscript_fixes(text, { replaceOnce }) {
    text = text
        .replaceAll(/(image\\[^"\r\n]+)_ch\.jpg/g, "$1.jpg") // Remove _ch suffix from image names
        .replaceAll(/\bmp3loop "bgm\\0*(\d+)\.mp3"/g, 'play "*$1"') // Restore original music commands
        .replaceAll(/^([ \t]*)stop([ \t]*\r?)$/gm, "$1playstop$2")
    // Duplicated command typed as text
    text = replaceOnce(text, /^[^\x00-\x7f]ld c,":a;image\\tachi\\ari_t03\.jpg"[^\r\n]*\r?\n/m, "")

    // Commands missing or duplicated compared to the original script
    text = in_scene(text, 's64', block => block
        .replace(/^ld c,":a;image\\tachi\\aki_t01b\.jpg"/m,
            'play "*4"\nbg "image\\bg\\bg_34b.jpg",%type_crossfade_fst\n$&')
        .replace(/(^ld c,":a;image\\tachi\\koha_t12\.jpg"[^\n]*\n;[^\n]*\ncl a,[^\n]*\n)\1/m, "$1"))
    text = in_scene(text, 's81', block => block
        .replace(/^ld c,":a;image\\tachi\\ren_t12\.jpg"[^\n]*\n/m, "$&cl a,%type_crossfade_mid\n"))
    text = in_scene(text, 's97', block => {
        let count = 0
        return block.replaceAll(/^play "\*4"[ \t]*\r?\n/gm, match => ++count == 2 ? "" : match)
    })
    text = in_scene(text, 's135', block => block
        .replace(/^play "\*12"[^\n]*\n/m,
            '$&bg "image\\bg\\ima_10.jpg",%type_lcartain_mid\nbg "image\\bg\\bg_46a.jpg",%type_lcartain_mid\n'))
    text = in_scene(text, 's152', block => block
        .replace(/(^bg "image\\bg\\ima_13b\.jpg",%type_nowaitdisp[^\n]*\n(?:[ \t]*(?:;[^\n]*)?\n)*)playstop/m, "$1wavestop"))
    text = in_scene(text, 's528', block => block
        .replace(/^ld c,":a;image\\tachi\\nero_t02c\.jpg"[^\n]*\n[^\n]*\ncl a,crossfade_fst[^\n]*\n[^\n]*\n\r?\n/m,
            '$&ld l,":a;image\\tachi\\nero_t01b.jpg",%type_crossfade_fst\n'))
    text = in_scene(text, 's542', block => block
        .replace(/^play "\*9"/m, "wavestop\n$&"))
    return add_page_breaks(text);
}

/**
 * Make changes on blocks that are easier to do here than
 * on the raw text. The changes are performed after all automatic fixes.
 * Commands can be inserted as text, they will be converted to tokens afterwards.
 * @type {Record<string, (block: Block)=>void>}
 */
export const block_fixes = {
    //scene: (block)=> { /* block changes */ }
}

/**
 * List the start and end pages at which eroskips must be placed in each scenes.
 * `eroskip {end-start}` is inserted right after the {start}th page break.
 * If the end page is omitted (only allowed for the last entry of the scene),
 * the end will be placed after the last page at the end of the scene.
 * @type {Record<string,
 *  [number] | [number, number] | [...[number, number][], [number]|[number, number]]>
 * }
 */
export const eroskip_pages = {
    s256: [[10, 43]],
    s511: [[7, 76]],
    s544: [[1, 31]],
    s545: [[12, 39]],
    s546: [[5, 69]],
}

/**
 * Make changes to a line of a daily message.
 * @param {string} line text line of a daily message
 * @returns {string} the changed line
 */
export function daily_message_fixes(line) {
    return line
}
const char_swaps = {
    '｡': '¡', 'ｷ': '¡', 'ｿ': '¿', 'ﾚ': '¿',
    'ｧ': 'á', 'ｪ': 'é', 'ｨ': 'í', 'ｫ': 'ó', 'ｩ': 'ú', 'ｯ': 'ü', 'ﾃ': 'ñ',
    'ｱ': 'Á', 'ｴ': 'É', 'ｲ': 'Í', 'ｵ': 'Ó', 'ｳ': 'Ú',
    '|': '…',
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
        .replaceAll( // Remove manual page ranges
            /^if %eroskip<1 skip 2\r?\n[ \t]*gosub \*eroskipeffect:(?:bg [^\r\n]*:)?goto \*s\d+eroend[ \t]*\r?$/gm,
            "")
        .replaceAll( // Keep the original continuation in the same scene
            /^\*s\d+eroend[ \t]*\r?$/gm,
            "")
        .replaceAll(/^(?![`;])([ \t]*)(.*@.*)$/gm, "`$1$2") // Add missing ` before text
        .replaceAll(/(image\\[^"\r\n]+)_en\.jpg/g, "$1.jpg") // Remove _en suffix from image names
        .replaceAll(/(image\\[^"\r\n]+)_sp\.jpg/g, "$1.jpg") // Remove _sp suffix from image names
        .replaceAll('“', '"').replaceAll('”', '"')
    text = replaceOnce(text, 'jump##SKIPPED, try again', 'jumpf')
    text = replaceOnce(text, /^ \*Suspiro\* Me siento/m, '` *Suspiro* Me siento')
    text = replaceOnce(text, /^us temblores de repente/m, '`Sus temblores de repente')
    text = replaceOnce(text, '` `"Haha---', '`"Haha---')
    text = replaceOnce(text, /^gosub \*true_staffroll\r?\n(?=\*se523)/m, '')
    text = replaceOnce(text, '|"mov $msgline1,""', '|":mov $msgline1,""')
    return text.replaceAll(/[｡ｧｨｩｪｫｯｱｲｳｴｵｷｿﾃﾚ|]/g, c => char_swaps[c])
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
export function daily_message_fixes(line) {
    return line
        .replace("Altura/Peso: 160m", "Altura/Peso: 1.60m")
        .replace("27 Dead Apostle Ancestors Series", "La serie de los 27 Apóstoles Muertos")
}
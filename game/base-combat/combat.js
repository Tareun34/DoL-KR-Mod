// @ts-check

/**
 * Resolves named NPC-specific ejaculation macros.
 *
 * This helper allows callers to use a single lookup instead of repeating
 * named NPC checks. If a matching macro such as <<ejaculation-robin>>
 * exists for the resolved NPC name, it is returned for direct use.
 *
 * @param {string | number} index NPC index or identifier.
 * @param {...string} args Optional extra macro arguments.
 * @returns {string} Matching named NPC ejaculation macro, or an empty string if none applies.
 */
function namedNpcEjaculation(index, ...args) {
	const npcName = V.npc[V.npcrow.indexOf(index)];
	const npc = V.NPCList[index];
	if (!npc) return "";
	const output = args[0] ? " " + args[0] : "";
	// Prefer NPC-specific ejaculation macros when available.
	if (npcName && Macro.has(`ejaculation-${npcName.toLowerCase()}`) && setup.NPCNameList.includes(npcName)) {
		return `<<ejaculation-${npcName.toLowerCase()}${output}>>`;
	} else {
		return "";
	}
}

window.namedNpcEjaculation = namedNpcEjaculation;
DefineMacroS("namedNpcEjaculation", namedNpcEjaculation);

/**
 * Clears an NPC's genital location slot only when neither genital is still in use.
 *
 * Herm NPCs (Herm mod) share one `location.genitals` slot between penis and vagina.
 * Upstream resets the slot whenever the single genital is released; for a herm that
 * would free the slot while the other genital is still on the player, letting the
 * NPC engage a second body part (e.g. penis at the mouth while the vagina rides the penis).
 *
 * @param {object} npc NPC entry from $NPCList.
 */
function npcReleaseGenitalLocation(npc) {
	if (!npc || !npc.location) return;
	const idle = [0, "none", "clothed", "idle", undefined, null];
	if (idle.includes(npc.penis) && idle.includes(npc.vagina)) npc.location.genitals = 0;
}

window.npcReleaseGenitalLocation = npcReleaseGenitalLocation;

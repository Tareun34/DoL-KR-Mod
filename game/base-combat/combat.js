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

/**
 * Wall-position sides (KR mod, wall stage 2).
 *
 * Vanilla decides front/back per scene: `$walltype is "front"` means every NPC is at the
 * player's head, anything else means every NPC is behind. These helpers make the side a
 * per-NPC property so pillory scenes can have one NPC in front while the rest stay behind.
 * An NPC is in front when the whole scene is a front wall or when it carries
 * `wallSide === "front"`. NPCs without the flag behave exactly as before.
 */
const WALL_SIDE_MOVE_TYPES = ["pillory", "cleanpillory"];
const WALL_IDLE_VALUES = [0, "none", "clothed", "idle", undefined, null];

/** @returns {boolean} true when NPCs may move between the player's front and back (pillory walls only). */
function wallSideEnabled() {
	return V.position === "wall" && WALL_SIDE_MOVE_TYPES.includes(V.walltype);
}

/**
 * @param {object} npc NPC entry from $NPCList.
 * @returns {boolean} true when this NPC is at the player's head side.
 */
function npcWallFront(npc) {
	if (!npc || V.position !== "wall") return false;
	return V.walltype === "front" || npc.wallSide === "front";
}

/**
 * @param {object} npc NPC entry from $NPCList.
 * @returns {boolean} true when nothing of the NPC is engaged with the player.
 */
function npcWallIdle(npc) {
	if (!npc || !npc.location) return false;
	return (
		WALL_IDLE_VALUES.includes(npc.penis) &&
		WALL_IDLE_VALUES.includes(npc.vagina) &&
		WALL_IDLE_VALUES.includes(npc.lefthand) &&
		WALL_IDLE_VALUES.includes(npc.righthand) &&
		WALL_IDLE_VALUES.includes(npc.mouth) &&
		WALL_IDLE_VALUES.includes(npc.chest) &&
		WALL_IDLE_VALUES.includes(npc.location.head) &&
		WALL_IDLE_VALUES.includes(npc.location.genitals)
	);
}

/**
 * @param {object} npc NPC entry from $NPCList.
 * @returns {boolean} true when this NPC may step round to the player's front this turn.
 */
function npcCanMoveFront(npc) {
	if (!wallSideEnabled() || !npcWallIdle(npc) || npc.wallSide === "front") return false;
	if (V.mouthuse !== 0) return false;
	return !(V.NPCList || []).some(n => n && n.wallSide === "front");
}

/**
 * @param {object} npc NPC entry from $NPCList.
 * @returns {boolean} true when this front-side NPC may step back behind the player this turn.
 */
function npcCanMoveBack(npc) {
	return wallSideEnabled() && !!npc && npc.wallSide === "front" && npcWallIdle(npc);
}

window.wallSideEnabled = wallSideEnabled;
window.npcWallFront = npcWallFront;
window.npcWallIdle = npcWallIdle;
window.npcCanMoveFront = npcCanMoveFront;
window.npcCanMoveBack = npcCanMoveBack;

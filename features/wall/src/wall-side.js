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

/**
 * Clears an NPC's genital location slot only when neither genital is still in use.
 *
 * Herm NPCs (futa feature) share one `location.genitals` slot between penis and vagina.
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

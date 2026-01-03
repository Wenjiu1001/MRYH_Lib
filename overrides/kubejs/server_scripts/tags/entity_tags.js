/*
ServerEvents.tags("entity_type", e => {
    e.add("spore:fungus_entities", "spore_kill_bullets")
})

EntityEvents.spawned(e => {
    if (e.entity.entityType.toString() == "spore:fungus_entities")
        e.entity.persistentData.putString("spore_entity", "spore_kill_bullets")
})
*/
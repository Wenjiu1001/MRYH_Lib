StartupEvents.registry("item", event => {
        event.create("mryh:low_permession", "basic");
        event.create("mryh:medium_permession", "basic");
        event.create("mryh:high_permession", "basic");
        event.create("mryh:ultimate_permession", "basic").glow(true);
        event.create("mryh:ammo_half", "basic");
        event.create("mryh:dust_tin", "basic");
        event.create("mryh:armors_half", "basic");
        event.create("mryh:boots_advanced_blueprint", "basic");
        event.create("mryh:boots_experimental_blueprint", "basic");
        event.create("mryh:boots_intermediate_blueprint", "basic");
        event.create("mryh:boots_mythical_blueprint", "basic");
        event.create("mryh:boots_primary_blueprint", "basic");
        event.create("mryh:chest_advanced_blueprint", "basic");
        event.create("mryh:chest_experimental_blueprint", "basic");
        event.create("mryh:chest_intermediate_blueprint", "basic");
        event.create("mryh:chest_mythical_blueprint", "basic");
        event.create("mryh:chest_primary_blueprint", "basic");
        event.create("mryh:helmet_advanced_blueprint", "basic");
        event.create("mryh:helmet_experimental_blueprint", "basic");
        event.create("mryh:helmet_intermediate_blueprint", "basic");
        event.create("mryh:helmet_mythical_blueprint", "basic");
        event.create("mryh:helmet_primary_blueprint", "basic");
        event.create("mryh:leggings_advanced_blueprint", "basic");
        event.create("mryh:leggings_experimental_blueprint", "basic");
        event.create("mryh:leggings_intermediate_blueprint", "basic");
        event.create("mryh:leggings_mythical_blueprint", "basic");
        event.create("mryh:leggings_primary_blueprint", "basic");
        event.create("mryh:unknown_advanced_blueprint", "basic");
        event.create("mryh:unknown_experimental_blueprint", "basic");
        event.create("mryh:unknown_intermediate_blueprint", "basic");
        event.create("mryh:unknown_mythical_blueprint", "basic");
        event.create("mryh:unknown_primary_blueprint", "basic");
        event.create("mryh:exo_skeleton_helmet_permit", "basic");
        event.create("mryh:exo_skeleton_chest_permit", "basic");
        event.create("mryh:exo_skeleton_leggings_permit", "basic");
        event.create("mryh:exo_skeleton_boots_permit", "basic");
        event.create("mryh:juggernaut_helmet_permit", "basic");
        event.create("mryh:juggernaut_chest_permit", "basic");
        event.create("mryh:juggernaut_leggings_permit", "basic");
        event.create("mryh:juggernaut_boots_permit", "basic");
        event.create("mryh:bombsquad_helmet_permit", "basic");
        event.create("mryh:bombsquad_chest_permit", "basic");
        event.create("mryh:bombsquad_leggings_permit", "basic");
        event.create("mryh:bombsquad_boots_permit", "basic");
        event.create("mryh:bomb_helmet_permit", "basic");
        event.create("mryh:bomb_chest_permit", "basic");
        event.create("mryh:bomb_leggings_permit", "basic");
        event.create("mryh:bomb_boots_permit", "basic");
        event.create("mryh:exo_suit_helmet_permit", "basic");
        event.create("mryh:exo_suit_chest_permit", "basic");
        event.create("mryh:exo_suit_leggings_permit", "basic");
        event.create("mryh:exo_suit_boots_permit", "basic");
        event.create("mryh:juggernaut_suit_helmet_permit", "basic");
        event.create("mryh:juggernaut_suit_chest_permit", "basic");
        event.create("mryh:juggernaut_suit_leggings_permit", "basic");
        event.create("mryh:juggernaut_suit_boots_permit", "basic");
        event.create("mryh:mingguang_armor_helmet_permit", "basic");
        event.create("mryh:mingguang_armor_chest_permit", "basic");
        event.create("mryh:mingguang_armor_leggings_permit", "basic");
        event.create("mryh:mingguang_armor_boots_permit", "basic");
        event.create("mryh:army_helmet_permit", "basic");
        event.create("mryh:army_chest_permit", "basic");
        event.create("mryh:army_leggings_permit", "basic");
        event.create("mryh:army_boots_permit", "basic");
        event.create("mryh:spec_ops_helmet_permit", "basic");
        event.create("mryh:spec_ops_chest_permit", "basic");
        event.create("mryh:spec_ops_leggings_permit", "basic");
        event.create("mryh:spec_ops_boots_permit", "basic");
        event.create("mryh:terminus_dimension_armor_plate", "basic");
        event.create("mryh:retaliation_dimension_armor_plate", "basic");
        event.create("mryh:unified_dimension_armor_plate", "basic");
        event.create("mryh:defense_dimension_armor_plate", "basic");
        event.create("mryh:alliance_dimension_armor_plate", "basic");
        event.create("mryh:combined_seal", "basic");
        event.create("mryh:unc", "basic");
        event.create("mryh:novice_cabin_spawn_item", "basic");
        event.create("mryh:wristband_m_32", "basic");
        event.create("mryh:wristband_r_01", "basic");
        event.create("mryh:researcher_id_card", "basic");
        event.create("mryh:dawn_camp_trading_token", "basic");
        event.create("mryh:lost_dimension_teleport_permit", "basic");
        event.create("mryh:end_dimension_teleport_permit", "basic");
        event.create("mryh:data_watch", "basic");
        event.create("mryh:building_radar", "basic");
})

ItemEvents.modification(e => {
        e.modify('minecraft:potion', item => {
                item.setMaxStackSize(16)
        })
        e.modify('minecraft:splash_potion', item => {
                item.setMaxStackSize(16)
        })
        e.modify('minecraft:lingering_potion', item => {
                item.setMaxStackSize(16)
        })
})

StartupEvents.modifyCreativeTab('kubejs:tab', event => {
        event.setDisplayName("MRYH");
        event.setIcon(Item.of('mryh:unc'));
});
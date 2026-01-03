

StartupEvents.registry("block", (event) => {
    event.create("mryh:atm")
        .property(BlockProperties.FACING)
        .placementState(callback => {
            callback.set(BlockProperties.FACING, callback.horizontalDirection.opposite)
        })
        .blockEntity((info) => {
            info.inventory(9, 3);
            info.rightClickOpensInventory();
        })
        .box(2, 0, 0, 16, 32, 16, true)
        .soundType("metal")
        .displayName("ATM机")
    event.create("mryh:experiment")
        .property(BlockProperties.FACING)
        .placementState(callback => {
            callback.set(BlockProperties.FACING, callback.horizontalDirection.opposite)
        })
        .blockEntity((info) => {
            info.inventory(3, 3);
            info.rightClickOpensInventory();
        })
        .defaultTranslucent()
        .notSolid()
        .box(0, 0, 0, 16, 32, 16, true)
        .soundType("glass")
        .displayName("实验培养罐")
});
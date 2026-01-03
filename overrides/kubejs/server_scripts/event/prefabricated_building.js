
let $ProjectileImpactEvent = Java.loadClass('net.minecraftforge.event.entity.ProjectileImpactEvent')
let $Registries = Java.loadClass('net.minecraft.core.registries.Registries')
let $NbtUtils = Java.loadClass('net.minecraft.nbt.NbtUtils')

/*
NativeEvents.onEvent($ProjectileImpactEvent,/**@param {Internal.ProjectileImpactEvent_} event *event => {
    let { projectile } = event
    let { level, block } = projectile
    let { x, y, z } = block
    if (level.clientSide) return
    let nbt = NBTIO.read('kubejs/data/mryh/structures/test01.nbt')
    let { blocks, palette } = nbt
    palette = palette.map(nbt => $NbtUtils.readBlockState(level.registryAccess().lookupOrThrow($Registries.BLOCK), nbt))
    blocks.forEach(pBlock => {
        let { pos, state } = pBlock
        level.setBlockAndUpdate(BlockPos(x + pos[0], y + pos[1], z + pos[2]), palette[state])
    })
})
*/

ItemEvents.rightClicked(e => {
    let { level, player, item } = e
    let { block } = player
    let { x, y, z } = block
    if (item.item.id == 'mryh:novice_cabin_spawn_item') {
        let nbt = NBTIO.read('kubejs/data/mryh/structures/new.nbt')
        let { blocks, palette } = nbt
        palette = palette.map(nbt => $NbtUtils.readBlockState(level.registryAccess().lookupOrThrow($Registries.BLOCK), nbt))
        blocks.forEach(pBlock => {
            let { pos, state } = pBlock
            level.setBlockAndUpdate(BlockPos(x + pos[0], y + pos[1], z + pos[2]), palette[state])
        })
        e.item.shrink(1)
    }
})

/*
PlayerEvents.chat(e=>{
    e.player.give(Item.of('minecraft:written_book', '{author:"世界的观测者",pages:[\'{"text":"         你们睁开双眼，看到的是一个支离破碎的世界。\\\\n         天空不再蔚蓝，大地布满疮痍，空气中弥漫着腐朽与金属的气息。\\\\n         你们困惑、恐惧，甚至愤怒\\\\n\\\\n——这一切为何发生？\\\\n——你们是谁？\\\\n——又该去向何方？"}\',\'{"text":"         但记住，这个世界并非全然死去。它在挣扎，在低语，在等待。\\\\n         那些废墟之下埋藏着旧日的真相，风中飘荡着未解的谜题。你们脚下的土地曾是实验室、城市、家园，如今却成了战场与坟场。\\\\n\\\\n\\\\n          可你们并非孤身一人。"}\',\'{"text":"         有人会告诉你们“生存就是一切”，有人会警告“信任即是奢侈”。\\\\n         但我要说：观察，思考，然后选择。你们遇到的每一个“人”，每一段记忆\\\\n         甚至每一次死亡，都可能是一把钥匙——解开过去，或是打开未来。"}\',\'{"text":"         孢子生物在暗处滋生，血肉之花在阴影中绽放，而你们……或许是偶然，或许是注定，站在了这场浩劫的交叉点上。\\\\n         活下去，但别忘了：你们不仅是幸存者，也是观测者。你们的每一个选择，都在重塑这个世界的结局。\\\\n\\\\n\\\\n\\\\n\\\\n      ——来自某个仍在记录的身影"}\'],title:"《致新生的幸存者》"}'))
})
*/
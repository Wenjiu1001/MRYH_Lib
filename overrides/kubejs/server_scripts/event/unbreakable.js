// server
let $LivingEquipmentChangeEvent = Java.loadClass("net.minecraftforge.event.entity.living.LivingEquipmentChangeEvent")
NativeEvents.onEvent($LivingEquipmentChangeEvent,/**@param {Internal.LivingEquipmentChangeEvent} event */event => {
    let stack = event.getTo()
    if (stack.getEnchantmentLevel("mryh:unbreakable") > 0) {
        stack.setDamageValue(0)
        stack.nbt.putBoolean("Unbreakable", true)
    }
})


ItemEvents.firstLeftClicked(e => {
    e.player.inventory.allItems.forEach(item => {
        let Item = item.item.item
        let mod = item.mod
        console.log(`${mod}:${Item}`)
    })
})

/*
ItemEvents.firstLeftClicked(e => {
    e.player.inventory.allItems.forEach(item => {
        let Item = item.nbt.getString('GunId')
        console.log(Item)
    })
})
*/
/*
ItemEvents.firstLeftClicked(e => {
    e.player.inventory.allItems.forEach(item => {
        let Item = item.nbt.getString('AmmoId')
        console.log(Item)
    })
})
*/
/*
ItemEvents.firstLeftClicked(e => {
    e.player.inventory.allItems.forEach(item => {
        let Item = item.nbt.getString('AttachmentId')
        console.log(Item)
    })
})
*/

/*
let $TimelessAPI = Java.loadClass("com.tacz.guns.api.TimelessAPI")

EntityEvents.hurt(e => {
    if (!e.source.actual.isPlayer()) return
    let item = e.source.player.mainHandItem;
    console.log(item)
    if (!item === "tacz:modern_kinetic_gun") return
    console.log("枪械已就绪")
    let GunId = e.source.player.mainHandItem.nbt.getString("GunId")
    console.log(GunId)
    $TimelessAPI.getCommonGunIndex(GunId).ifPresent(gun => {
        let gunType = gun.getType();
        console.log(`枪械类型为${gunType}`);
        if (gunType === "sniper") {
            console.log("测试成功，枪械为狙击枪，可以进行编辑")
        } else {
            console.log("有内鬼，终止魔改！")
        }
    });
});
*/
/*
ItemEvents.firstLeftClicked(e => {
    e.player.persistentData.remove('Occupation')
    e.player.tell('清除职业成功')
})
*/
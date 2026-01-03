let $PlayerReviveServer = Java.loadClass("team.creative.playerrevive.server.PlayerReviveServer");
let $AbstractGunItem = Java.loadClass('com.tacz.guns.api.item.gun.AbstractGunItem')
let $TimelessAPI = Java.loadClass("com.tacz.guns.api.TimelessAPI")

function isBleeding(player) {
    return $PlayerReviveServer.getBleeding(player).isBleeding();
}

TaCZServerEvents.entityShoot((event) => {
    // 倒地后禁止射击
    if (event.entity.isPlayer() && isBleeding(event.getShooter())) {
        return event.cancelShoot();
    }
});

TaCZServerEvents.entityMelee((event) => {
    // 倒地后禁用枪械近战
    if (event.entity.isPlayer() && isBleeding(event.getShooter())) {
        return event.cancelMelee();
    }
});

TaCZServerEvents.entityShoot(e => {
    let GunId = e.gunId
    let phantom_enhancement = e.shooter.mainHandItem.hasEnchantment('mryh:phantom_enhancement', 1)
    let trueammoAmount = e.gunItem.nbt.getInt('GunCurrentAmmoCount')
    let MaxammoAmount = 0
    $TimelessAPI.getCommonGunIndex(GunId).ifPresent(gun => {
        MaxammoAmount = gun.gunData.ammoAmount
    })
    if (trueammoAmount >= MaxammoAmount + 1) return
    if (phantom_enhancement) {
        if (Math.random() > 0.3) return
        e.gunItem.nbt.putInt('GunCurrentAmmoCount', trueammoAmount + 1)
    }
})

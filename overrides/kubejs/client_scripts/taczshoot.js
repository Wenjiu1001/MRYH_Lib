let $PlayerReviveServer = Java.tryLoadClass("team.creative.playerrevive.server.PlayerReviveServer");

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

TaCZClientEvents.playerAim((event) => {
	// TACZ更方便的搜刮
	if(event.canInteractEntity()) {
		event.setVanillaInteract(true)
		if(event.isAim()) {
			return event.cancelAim();
		}
	}
});
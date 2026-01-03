// 医疗战利品表
ServerEvents.chestLootTables(event => {
    event.modify('mryh:public_medicine', loot => {
        loot.addPool(pool => {
            pool.addItem('scalinghealth:medkit').weight(25).count([1, 1]);
            pool.addItem('zombie_extreme:syringe_adrenaline').weight(30).count([1, 1]);
            pool.addItem('zombie_extreme:syringe_drug').weight(20).count([1, 1]);
            pool.addItem('zombie_extreme:syringe_night_vision').weight(35).count([1, 2]);
            pool.addItem('zombie_extreme:pill_night_vision').weight(40).count([1, 2]);
            pool.addItem('zombie_extreme:experimental_pill').weight(15).count([1, 1]);
            pool.addItem('zombie_extreme:pill_anti_hunger').weight(30).count([1, 2]);
            pool.addItem('zombie_extreme:pill_psycho').weight(10).count([1, 1]);
            pool.addItem('zombie_extreme:pill_against_radiation').weight(25).count([1, 1]);
            pool.addItem('apocalypsenow:medicalkit').weight(20).count([1, 1]);
            pool.addItem('zombiekit:suspicious_drug').weight(15).count([1, 1]);
            pool.addItem('zombiekit:medical_kit').weight(25).count([1, 1]);
            pool.addItem('scalinghealth:bandages').weight(50).count([2, 4]);
            pool.addItem('zombie_extreme:bandage').weight(45).count([2, 5]);
            pool.addItem('zombie_extreme:dizziness_pill').weight(20).count([1, 1]);
            pool.addItem('zombiekit:bandage').weight(40).count([2, 4]);
            pool.addItem('zombiekit:painkiller').weight(35).count([1, 2]);
            pool.addItem('minecraft:golden_carrot').weight(30).count([1, 3]);
            pool.addItem('mryh:deradiationsickness').weight(20).count([1, 1]);
            pool.addItem('apocalypsenow:homemadeantibiotics').weight(25).count([1, 1]);
            pool.addItem('apocalypsenow:cleanrags').weight(55).count([3, 6]);
            pool.addItem('apocalypsenow:bloodbag').weight(15).count([1, 1]);
            pool.addItem('apocalypsenow:antibiotics').weight(20).count([1, 1]);
            pool.addItem('apocalypsenow:bandage').weight(35).count([2, 4]);
            pool.addItem('apocalypsenow:pain_killers').weight(30).count([1, 2]);
            pool.addItem('apocalypsenow:rags').weight(60).count([4, 8]);
            pool.addItem('zombie_extreme:experimental_serum').weight(5).count([1, 1]);
            pool.addItem('zombie_extreme:syringe_stimulator').weight(10).count([1, 1]);
            pool.addEmpty(200);
            pool.rolls = 3;
        })
    })
})
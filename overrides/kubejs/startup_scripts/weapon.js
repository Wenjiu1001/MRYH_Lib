ItemEvents.modification(e => {
    e.modify('apocalypsenow:electric_module_katana', item => {
        item.setAttackDamage(20)
        item.setAttackSpeed(-1.0)
    })
    e.modify('apocalypsenow:fire_module_katana', item => {
        item.setAttackDamage(20)
        item.setAttackSpeed(-1.0)
    })
    e.modify('apocalypsenow:fire_module_combat_axe', item => {
        item.setAttackDamage(25)
        item.setAttackSpeed(-2.0)
    })
})
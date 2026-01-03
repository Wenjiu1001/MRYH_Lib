JEIEvents.hideItems(e => {
	let items = [
		"apocalypsenow:crowbar",
		"apocalypsenow:red_crowbar",
		"zombie_extreme:crowbar",
		"modern_structures:crowbar"
	]
	items.forEach(item => {
        e.hide(item)
    });
})
const mythicalCreatures = [
	{name: "Dragon", type: "Fire", lastSeen: "Volcano Valley"},
	{name: "Mermaid", type: "Water", lastSeen: "Coral Caves"},
	{name: "Unicorn", type: "Land", lastSeen: "Enchanted Forest"},
	{name: "Griffin", type: "Air", lastSeen: "Highwind Mountains"},
	{name: "Kraken", type: "Water", lastSeen: "Abyssal Depths"}
];

//part 1
const waterCreature = mythicalCreatures.find(creature => {
	return creature.type === 'Water';
});
console.log(waterCreature.name);

//part 2
const griffIndex = mythicalCreatures.findIndex(creature => creature.name === 'Griffin');
console.log(griffIndex);

//part 3
const enchantedCreature = mythicalCreatures.find(creature => {
	return creature.lastSeen === 'Enchanted Forest';
});

console.log(enchantedCreature.name);
// hardcoded database for glossary entries and dynamic mapping for the links in the monster cards

export const glossaryEntries = [
    {
        term: 'Abilities',
        definition: 'The passives monsters get; either in or out of combat. Each monster can have up to 3 abilities.',
    },
    {
        id: 'allure-of-darkness',
        term: 'Allure of Darkness',
        definition: 'A monster ability that has a 33% chance to blind the enemy when attacked.',
    },
    {
        id: 'all-out-attacks',
        term: 'All-Out Attacks',
        definition: 'A monster ability that boosts attack by 1000 for each negative status effect on the monster!',
    },
    {
        id: 'all-out-charge',
        term: 'All-Out Charge',
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are Machines.',
    },
    {
        term: 'Anti-Air Cannon',
        definition: 'Shoots enemy flying movement types within range and lowers the LP of the target team by 70%.',
    },
    {
        term: 'Anti-Ground Cannon',
        definition: 'Shoots enemy walking movement types within range and lowers the LP of the target team by 70%.',
    },
    {
        term: 'AP/Action Points',
        definition: 'This is the number of actions a monster can take in battle. Action points decrease when using the following commands: Attack, Special, Item, and Guard.',
    },
    {
        id: 'ap-drain',
        aliases: ['AP-Drain 2'],
        term: 'AP-Drain',
        definition: 'Augments basic attacks to have a 25% chance to decrease enemy AP by 1.',
    },
    {
        term: 'Arcane Barrier',
        definition: 'A spellcaster gives all your monsters Magical Hats! Requires level 5.',
    },
    {
        id: 'armor',
        term: 'Armor',
        definition: 'A monster ability that reduces damage taken by the enemy monster basic attacks and special attacks by 20%.',
    },
    {
        id: 'astral-barrier',
        term: 'Astral Barrier',
        definition: 'A monster ability Randomly assigns one of the three barrier status effects (Magical Hats, Waboku, or Negate Attack) to the monster with this ability at the start of a battle.',
    },
    {
        term: 'ATK/Attack',
        definition: 'The attack value of the monster. This determines how much damage the monster will do with attacks. The formula divides the monsters attack by 100 and adds some level of random variation.',
    },
    {
        id: 'attack-the-moon!',
        term: 'Attack The Moon!',
        definition: 'disables all adept abilities for all monsters.',
    },
    {
        term: 'Bases/Towns/Forts/Castles',
        definition: 'Key locations on the overworld maps that marshalls capture or defend. Equipment can be built at these locations.',
    },
    {
        term: 'Barricade',
        definition: 'Boosts the attack and defense of defending teams by 500.',
    },
    {
        id: 'black-rose-gale',
        term: 'Black Rose Gale',
        definition: 'A monster ability that deals aoe explosion damage to all enemies when the monster dies',
    },
    {
        term: 'Blue Medicine',
        definition: 'Heals a monster for 33% of max LP!',
    },
    {
        term: 'Battle Arts Effect',
        definition: 'This determines any added effects to a monsters Basic Attack (A button attacks); such as status effects or bonus damage to specific monster classes.',
    },
    {
        id: 'beast-killer',
        aliases: ['Beast-Killer 2'],
        term: 'Beast-Killer',
        definition: 'Augments only basic attacks to deal more damage to the Beast monster class.',
    },
    {
        id: 'berserk-scales',
        term: 'Berserk Scales',
        definition: 'A monster ability that boosts attack by 1000 every time the monster crits!',
    },
    {
        id: 'berserker-soul',
        term: 'Berserker Soul',
        definition: 'A monster ability that boosts the Attack stat of the monster with this ability by 1000 but applies the confusion status effect to the monster.',
    },
    {
        id: 'big-bang-shot',
        term: 'Big Bang Shot',
        definition: 'A monster ability that allows a monster to ignore Guard and Taunt.',
    },
    {
        id: 'blind',
        term: 'Blind',
        definition: 'Negative status effect that increases the chance the afflicted monster will miss a non-combo special attack.',
    },
    {
        id: 'bulwark',
        term: 'Bulwark',
        definition: 'A monster ability that boosts the defense stat by 50%.',
    },
    {
        term: 'Card Destruction',
        definition: 'Marshall ability that allows all monsters on the team to bypass Status Guard.',
    },
    {
        term: 'Card of Sanctity',
        definition: 'Marshall ability that allows all monsters without access to magic to use one school of magic. Monsters with access to magic schools can only use their owned schools.',
    },
    {
        id: 'castle-adept',
        term: 'Castle-Adept',
        definition: 'A monster ability that boosts monster stats in Castle battlefields. Boosted stats: Atk+500, DEF+500, AP+1, Speed-10.',
    },
    {
        term: 'Class',
        definition: 'This is the typing of the monster. It determines what equips the monster can use, as well as what weaknesses it has.',
    },
    {
        term: 'Clockwork Night',
        definition: 'Changes the time of day to Night. Requires level 10.',
    },
    {
        term: 'Cloning',
        definition: 'Marshall ability that copies the first ability of an enemy marshall.',
    },
    {
        id: 'closed-forest',
        term: 'Closed Forest',
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are beasts.',
    },
    {
        term: 'Code Hack',
        definition: 'Marshall ability that allows the middle monster to always go first.',
    },
    {
        term: 'Comic Hand',
        definition: 'Marshall ability that allows the monsters of this marshall to bypass guard.',
    },
    {
        id: 'confusion',
        term: 'Confusion',
        definition: 'Negative status effect that restricts the afflicted monster into only using basic attacks.',
    },
    {
        id: 'confusion-chaff',
        term: 'Confusion Chaff',
        definition: 'A monster ability that has a 33% chance to confuse the enemy when attacked.',
    },
    {
        term: 'Constructor',
        definition: 'Marshall ability that reduces the cost of building equipment by 25%.',
    },
    {
        id: 'control-magic',
        term: 'Control Magic',
        definition: 'A monster ability that allows for use of the control school of magic.',
    },
    {
        term: 'Core Overclock',
        definition: 'All machine monsters gain Haste! Requires level 5.',
    },
    {
        term: 'Crush Card Virus',
        definition: 'Every status has a chance, rolled separately, to affect one enemy! Requires level 10',
    },
    {
        id: 'cyber-armor',
        term: 'Cyber Armor',
        definition: 'A monster ability that prevents the monster from being critically hit!',
    },
    {
        term: 'DEF/Defense',
        definition: 'The defense value of the monster. This value is only used when guarding and requires an opponent to beat this number with their attack value to break the guard.',
    },
    {
        id: 'defensive-magic',
        term: 'Defensive Magic',
        definition: 'A monster ability that allows for use of the defensive school of magic.',
    },
    {
        term: 'Dian Keto the Cure Master',
        definition: 'Heals the entire team for Max LP and cures all statuses! Requires level 20.',
    },
    {
        term: 'Dice Try!',
        definition: 'Summon a random monster to your side! Including Gods!',
    },
    {
        term: 'Discount',
        definition: 'Marshall ability that lowers the price of items in shops by 25%.',
    },
    {
        term: 'Dodge roll',
        definition: 'Marshall ability that avoids all cannons fire if every monster is the Walking movement type.',
    },
    {
        id: 'double-defender',
        term: 'Double Defender',
        definition: 'A monster ability that allows the monster to take an attack for an ally below 33% LP once per battle!',
    },
    {
        id: 'drain-touch',
        term: 'Drain Touch',
        definition: 'Augments only basic attacks to allow a monster to take away the item uses of the enemy monster, starting from top item in the inventory to the bottom. If guarding before attacking, boosts drain chance to 100%.',
    },
    {
        id: "dragon's-rage",
        term: "Dragon's Rage",
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are dragons.',
    },
    {
        id: 'dragon-killer',
        aliases: ['Dragon-Killer 2'],
        term: 'Dragon-Killer',
        definition: 'Augments only basic attacks to deal more damage to the Dragon monster class.',
    },
    {
        id: 'durable',
        term: 'Durable',
        definition: 'A monster ability that boosts the LP of a monster by 15%',
    },
    {
        term: 'Dust Tornado',
        definition: 'A random foe loses the use of one of its items! Requires level 5.',
    },
    {
        term: 'Enemy Controller',
        definition: 'Marshall ability that prevents your opponent from using Magic Items.',
    },
    {
        id: 'ego-boost',
        term: 'Ego Boost',
        definition: 'A monster ability that boosts attack by 500 each time it is attacked!',
    },
    {
        term: 'Equipment',
        definition: 'Gear that can be built onto a base in the overworld to assist the player or enemy with stats, healing, or defensive cannons.',
    },
    {
        id: 'field-adept',
        term: 'Field-Adept',
        definition: 'A monster ability that boosts monster stats in Field battlefields. Boosted stats: Atk+1000, DEF+1000.',
    },
    {
        id: 'fiend-killer',
        aliases: ['Fiend-Killer 2'],
        term: 'Fiend-Killer',
        definition: 'Augments only basic attacks to deal more damage to the Fiend monster class.',
    },
    {
        id: "fiend's-sanctuary",
        term: "Fiend's Sanctuary",
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are Fiends.',
    },
    {
        term: 'Forest',
        definition: 'The battlefield becomes a Forest! Forest-Adepts gain their bonus! Requires level 10.',
    },
    {
        id: 'forest-adept',
        term: 'Forest-Adept',
        definition: 'A monster ability that boosts monster stats in Forest battlefields. Boosted stats: Atk+500, DEF+500, Speed-10, Luck+10.',
    },
    {
        term: 'Fusion Gate',
        definition: 'Allows you to fuse monsters multiple times! Requires level 20.',
    },
    {
        term: 'Giant Trunade',
        definition: 'All your monsters lose every status & gain Float! Requires level 20.',
    },
    {
        term: "Goblin's Secret Remedy",
        definition: 'Heals all statuses of the entire party!',
    },
    {
        term: 'GT/Growth Tree',
        definition: 'This determines how the stats of a monster increase with each level up. This values changes at certain level thresholds within the specific growth tree.',
    },
    {
        term: 'Healer (Equipment)',
        definition: 'Garrisoned monsters heal faster & enables the HEALING command. Can spend gold to heal quicker.',
    },
    {
        term: 'Healer (Marshall Ability)',
        definition: 'Marshall ability that doubles the healing amount of passive healing in bases for ONLY the monsters assigned to the Healer Marshall.',
    },
    {
        term: 'Heart of the Underdog',
        definition: 'Marshall ability that, once per mission, a monster about to be killed survives with 1HP.',
    },
    {
        term: 'Hope for Escape',
        definition: 'Marshall ability that allows the first escape of the mission to always succeed, the rest always fail.',
    },
    {
        term: 'HP/LP/Life Points/Hit Points',
        definition: 'The health value of the monster. Once this number reaches 0, the monster is eliminated until revival or mission clear',
    },
    {
        term: 'Items',
        definition: 'Consumables that a monster can bring into combat for healing or other various effects. Items can also be permanent stat boosts instead of a consumable; such as Legendary Sword.',
    },
    {
        term: 'Invigoration',
        definition: 'Gives Super Stamina to the entire team!',
    },
    {
        term: 'Just Desserts',
        definition: 'Gives all Fiends Riposte! Requires level 5.',
    },
    {
        id: 'last-turn',
        term: 'Last Turn',
        definition: 'A monster ability that doubles the stats of a monster when it is the last one alive or alone!',
    },
    {
        term: 'Light Barrier',
        definition: 'A Spirit gives all your monsters Waboku! Requires level 5.',
    },
    {
        id: 'limiter-removal',
        term: 'Limiter Removal',
        definition: 'a monster ability that removes the damage cap for the monster!',
    },
    {
        term: 'Luck',
        definition: 'Determines a monsters accuracy, chance to dodge, and critical chance. Value is quadrupled when guarding.',
    },
    {
        id: 'lucky',
        term: 'Lucky',
        definition: 'A monster ability that boosts the luck of a monster by 10.',
    },
    {
        id: 'lucky-chance',
        term: 'Lucky Chance',
        definition: 'A monster ability that boosts the luck of a monster based on how its LP gets!',
    },
    {
        id: 'machine-killer',
        aliases: ['Machine-Killer 2'],
        term: 'Machine-Killer',
        definition: 'Augments only basic attacks to deal more damage to the Machine monster class.',
    },
    {
        term: 'Mage Power',
        definition: 'All Spellcasters gain 1500 attack but are Silenced! Requires level 5.',
    },
    {
        term: 'Magic Craft',
        definition: 'Marshall ability that adds Magic Craft 1000 to all monsters on the team.',
    },
    {
        term: 'Magicalibra',
        definition: 'Marshall ability that shows the likelihood of basic attacks landing & critically hitting.',
    },
    {
        term: 'Magical Hats',
        definition: 'Positive status effect that lowers the Attack, Defense, and increases the Speed of the enemy monster that attacks the affected monster.',
    },
    {
        term: 'Marshall',
        definition: 'Leaders who command the monsters deployed in combat. Sometimes have their own abilities.',
    },
    {
        term: 'Master of the Egyptian Gods',
        definition: 'Marshall ability that permits the use of items that summon the Egyptian Gods.',
    },
    {
        term: 'Monster Reborn',
        definition: 'Revives one monster at 50% LP! Requires level 5.',
    },
    {
        term: 'Monster Recovery',
        definition: 'Revives all fallen allies at 50% LP! Requires level 20.',
    },
    {
        term: 'Mountain',
        definition: 'The battlefield becomes a Mountain! Mountain-Adepts gain their bonus! Requires level 10.',
    },
    {
        id: 'mountain-adept',
        term: 'Mountain-Adept',
        definition: 'A monster ability that boosts monster stats in Mountain battlefields. Boosted stats: Atk+500, DEF+500, Speed-50.',
    },
    {
        term: 'Movement Type',
        definition: 'Determines whether a leading monster for a marshall team will be Walking (W), Flying (F), or Swimming (S)',
    },
    {
        term: 'Navy',
        definition: 'Marshall ability that boosts the overworld speed of Swimming type monsters by one stage.',
    },
    {
        term: 'Negate Attack',
        definition: 'Positive status effect that reduces the damage of non-combo special attacks that hit the affected monster by 25%.',
    },
    {
        id: 'night-adept',
        term: 'Night-Adept',
        definition: 'A monster ability that boosts monster stats during Nighttime. Stacks with other adepts. Boosted stats: Atk+250, DEF+250, AP+1, Luck+5.',
    },
    {
        id: 'offensive-magic',
        term: 'Offensive Magic',
        definition: 'A monster ability that allows for use of the offensive school of magic.',
    },
    {
        id: 'paralysis',
        term: 'Paralysis',
        definition: 'Negative status effect that prevents the afflicted monster from taking an action.',
    },
    {
        id: 'paralyzing-potion',
        term: 'Paralyzing Potion',
        definition: 'A monster ability that has a 33% chance to paralyze the enemy when attacked.',
    },
    {
        term: 'Parasite Paracide',
        definition: 'Marshall ability that poisons the entire enemy team at the start of battle.',
    },
    {
        id: 'poison',
        aliases: ['Poison 1', 'Poison 2', 'Poison 3', 'Poison 4', 'Poison 5', 'Poison 6'],
        term: 'Poison',
        definition: 'Negative status effect that deals damage to the afflicted monster on each of their turns. Poison strength changes based on what applied the status.',
    },
    {
        id: 'poison-fangs',
        term: 'Poison Fangs',
        definition: 'A monster ability that has a 33% chance to poison the enemy when attacked.',
    },
    {
        term: 'Polymerization',
        definition: 'Combine two or three monsters into a fusion monster! Requires level 5.',
    },
    {
        term: 'Power of Nature',
        definition: 'All spirits gain 1 AP and 250 attack! Requires level 5.',
    },
    {
        term: 'Pride of the Weak',
        definition: 'Marshall ability that automatically rematches the opponent if the fight is not finished.',
    },
    {
        term: 'Pure Power',
        definition: 'A monster ability that boosts attack by 50%.'
    },
    {
        term: 'Supply Unit',
        definition: 'Enables the REPLENISH command. Allows you to spend gold to restore the use of items.',
    },
    {
        term: 'Red Medicine',
        definition: 'Heals one ally for 100% of LP!',
    },
    {
        id: 'reinforcement-of-the-army',
        term: 'Reinforcement of the Army',
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are Warriors.',
    },
    {
        id: 'release-restraint',
        term: 'Release Restraint',
        definition: 'A monster ability that allows the monster to equip any non-monster specific equip.',
    },
    {
        term: 'Reliable Guardian',
        definition: 'A Warrior grants the entire team Negate Attack! Requires level 5.',
    },
    {
        term: 'Reload',
        definition: 'Grants 1 AP to the entire party! Requires level 5.',
    },
    {
        id: 'reverse-trap',
        term: 'Reverse Trap',
        definition: 'A monster ability that reverses changes to the ATK, DEF, Speed, & AP of the monster!',
    },
    {
        id: 'ring-of-defence',
        term: 'Ring of Defence',
        definition: 'A monster ability that prevents the monster stats from being lowered.',
    },
    {
        id: 'ring-of-destruction',
        term: 'Ring of Destruction',
        definition: 'A monster ability that guarantees critical hits when the enemy is below 20% LP!',
    },
    {
        term: 'Rising Fire',
        definition: 'Changes the time of day to Day. Requires level 10.',
    },
    {
        id: 'sacrifice',
        term: 'Sacrifice',
        definition: 'A monster ability that randomly takes the stats of an opposing monster at the start of battle.',
    },
    {
        term: 'Shield & Sword',
        definition: 'Swaps the Attack and Defense stats of all monsters! Requires level 10.',
    },
    {
        id: 'slime-reborn',
        term: 'Slime Reborn',
        definition: 'A monster ability that allows a monster to revive itself once per mission upon death.',
    },
    {
        id: 'slow',
        term: 'Slow',
        definition: 'Augments basic attacks to increase enemy speed by 20 (this is bad for the enemy).',
    },
    {
        term: 'Sogen',
        definition: 'The battlefield becomes a Field! Field-Adepts gain their bonus! Requires level 10.',
    },
    {
        id: 'soul-release',
        term: 'Soul Release',
        definition: 'A monster ability that prevents your opponent from reviving monsters!',
    },
    {
        id: 'snatch-steal',
        term: 'Snatch Steal',
        definition: 'Earns gold for every monster this monster defeats!',
    },
    {
        id: 'snipe-hunter',
        term: 'Snipe Hunter',
        definition: 'A monster ability that boosts the chance of critical hits!',
    },
    {
        id: 'solar-adept',
        term: 'Solar-Adept',
        definition: 'A monster ability that boosts monster stats during Nighttime. Stacks with other adepts. Boosted stats: Atk+250, DEF+250, AP+1, Luck+5.',
    },
    {
        term: 'Specials',
        definition: 'Monster attacks or support abilities used by pressing the Z button in combat. Costs 2 AP.',
    },
    {
        id: 'speed',
        term: 'Speed',
        definition: 'This decides the turn order of monsters. Every monster gets one action before the next turn begins. The lower the speed of a monster, the faster they act. This value has some slight variation; so turn order has some level of control, but not total control.',
    },
    {
        id: 'spellcaster-killer',
        aliases: ['Spellcaster-Killer 2'],
        term: 'Spellcaster-Killer',
        definition: 'Augments only basic attacks to deal more damage to the Spellcaster monster class.',
    },
    {
        id: 'spirit-barrier',
        term: 'Spirit Barrier',
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are Spirits.',
    },
    {
        id: 'spirit-killer',
        aliases: ['Spirit-Killer 2'],
        term: 'Spirit-Killer',
        definition: 'Augments only basic attacks to deal more damage to the Spirit monster class.',
    },
    {
        term: 'Stamping Destruction',
        definition: 'A Dragon removes all positive status effects from the enemy team! Requires level 5.',
    },
    {
        term: 'Status Effects',
        definition: 'Positive or negative effects given to a monster that have a chance to be removed each turn.',
    },
    {
        id: 'status-guard',
        term: 'Status Guard',
        definition: 'A monster ability that prevents any negative status effects from afflicting the monster with this ability.',
    },
    {
        term: 'Superdreadnaught Rail Cannon Gustav Max',
        definition: 'Three barrels in one! Each starts ready and reloads separately. Shots lower target team LP by 70% of max LP. Unaffected by Watch tower.',
    },
    {
        term: 'Super Rejuvenation',
        definition: 'All Dragons gain Super Stamina & 500 attack! Requires level 5.',
    },
    {
        id: 'super-stamina-ability',
        aliases: ['Super Stamina'],
        term: 'Super Stamina (Ability)',
        definition: 'A monster ability that applies the Super Stamina status effect to the monster with this ability at the start of a battle.',
    },
    {
        term: 'Super Stamina (Status)',
        definition: 'Positive status effect that heals the affected monster on each of their turns.',
    },
    {
        id: 'surprise-attack-from-beyond',
        term: 'Surprise Attack from Beyond',
        definition: 'A monster ability that boosts basic attack damage based on how much faster the monster is than the enemy.',
    },
    {
        id: 'swift',
        term: 'Swift',
        definition: 'A monster ability that increases the overworld speed of a monster by one stage. Also decreases the battle speed of a monster by 20 in combat.',
    },
    {
        id: 'synchronized-realm',
        term: 'Synchronized Realm',
        definition: 'A monster ability incflicts any status effect received back onto the inflicter.',
    },
    {
        term: 'Take Flight',
        definition: 'Marshall ability that avoids all cannon fire every monster has the Flying movement type.',
    },
    {
        id: 'taunt-ability',
        aliases: ['Taunt'],
        term: 'Taunt (Ability)',
        definition: 'A monster ability that has a 33% chance to Taunt the enemy when attacked',
    },
    {
        term: 'The Engineer',
        definition: 'Marshall ability that prevents the enemy team from using special attacks.',
    },
    {
        term: 'The True Name',
        definition: 'Marshall ability that only allows duels to happen from the leader of a campaign (Yugi/Kaiba/Joey in their respective campaigns).',
    },
    {
        term: 'Time Roulette',
        definition: 'Every monster is paralyzed, even through Status Guard & all speeds become equal!',
    },
    {
        id: 'Toon Kingdom',
        term: 'Toon Kingdom',
        definition: 'A monster ability that allows basic attacks to reduce the enemy max LP by 50% of damage dealt',
    },
    {
        term: 'Trade Union',
        definition: 'The trader is always open at the base.',
    },
    {
        id: 'triple-attack',
        term: 'Triple Attack',
        definition: 'A monster ability that allows for three attacks at once!',
    },
    {
        term: 'Umi',
        definition: 'The battlefield becomes an Ocean! Water-Adepts gain their bonus! Requires level 10.',
    },
    {
        id: 'undodgeable',
        term: 'Undodgeable',
        definition: 'Augments only basic attacks to never miss their target.',
    },
    {
        id: 'united-we-stand',
        term: 'United We Stand',
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are spellcasters.',
    },
    {
        term: 'Waboku',
        definition: 'Positive status effect that deals damage to the enemy monster with damage based on the Attack stat of the affected monster. Lowers MaxHP stat of attacker but returns to normal after combat.',
    },
    {
        id: 'warrior-killer',
        aliases: ['Warrior-Killer 2'],
        term: 'Warrior-Killer',
        definition: 'Augments only basic attacks to deal more damage to the Warrior monster class.',
    },
    {
        term: 'Wasteland',
        definition: 'The battlefield becomes a Wasteland! Wasteland-Adepts gain their bonus! Requires level 10.',
    },
    {
        id: 'wasteland-adept',
        term: 'Wasteland-Adept',
        definition: 'A monster ability that boosts monster stats in Wasteland battlefields. Boosted stats: AP+2, Luck+5',
    },
    {
        id: 'water-adept',
        term: 'Water-Adept',
        definition: 'A monster ability that boosts monster stats in Water battlefields. Boosted stats: Atk+500, DEF+500, AP+1, Speed-30.',
    },
    {
        term: 'Watch Tower',
        definition: 'Doubles the effective range of a cannon also built in the base. Does not apply to Gustav Max.',
    },
    {
        id: 'weapon-change',
        term: 'Weapon Change',
        definition: 'A monster ability that uses the defence of the monster as its attack in battle!',
    },
    {
        term: "Wild Nature's Release",
        definition: 'A Beast applies Mark & Slow to one enemy! Requires level 5.',
    },
    //I fuggin quit sorting them alphabeticaly from here so kick rocks
    {
        term: 'Final Flame',
        definition: 'Ignites one enemy for huge damage! Requires level 35.',
    },
    {
        term: 'Germ Infection',
        definition: 'Poisons all enemy monsters!',
    },
    {
        term: 'Hinotama',
        definition: 'Damages all enemy monsters! Requires level 5.',
    },
    {
        term: 'Raigeki',
        definition: 'Huge damage to all enemy monsters! Requires level 40.',
    },
    {
        term: 'Shrink',
        definition: 'Makes all enemy monsters Mini! Requires level 15.',
    },
    {
        term: 'Solemn Warning',
        definition: 'Prevents the enemy team from healing! Requires level 20.',
    },
    {
        term: 'Soul Drain',
        definition: 'Drain the life of one enemy! The higher your experience, the stronger the spell.',
    },
    {
        term: 'Stop Defense',
        definition: 'Defenses fall silent! Silences all enemy monsters! Requires level 20.',
    },
    {
        term: 'Gift of the Mystical Elf',
        definition: 'Heals your entire team for most of their LP! Requires level 30.',
    },
    {
        term: 'Magical hats',
        definition: 'Grants Magical Hats to the entire team! Requires level 20.',
    },
    {
        term: 'Negate Attack',
        definition: 'Grants Negate Attack to the entire team! Requires level 20.',
    },
    {
        term: 'Solemn Wishes',
        definition: 'Heals your entire team for some LP & grants Super Stamina! Requires level 5.',
    },
    {
        term: 'Waboku',
        definition: 'Grants Waboku to the entire team! Requires level 20.',
    },
    {
        term: 'Yami',
        definition: 'Blinds all enemy monsters! Requires level 15.',
    },
    {
        term: 'Yellow Luster Shield',
        definition: 'Grants Magical Hats, Negate Attack, and Waboku to the entire team! Requires level 40.',
    },
    {
        term: 'Gravity Bind',
        definition: 'Lowers the attack of the entire enemy team by 500 & reduces AP by 1! Requires level 30.',
    },
    {
        term: 'Mesmeric Control',
        definition: 'Reduces the AP of the entire enemy team by 1! Requires level 20.',
    },
    {
        term: 'Raimei',
        definition: 'Paralyzes all enemy monsters! Requires level 35.',
    },
    {
        term: 'Shadow Spell',
        definition: 'Paralyzes one enemy monster!',
    },
    {
        term: 'Slow Tempo',
        definition: 'Inflicts Slow on all enemy monsters! Requires level 25.',
    },
    {
        term: 'Sparks',
        definition: 'Lowers the attack of one monster by 1000 & reduces AP by 1!',
    },
    {
        term: 'Spellbinding Circle',
        definition: 'Reduces the AP of one enemy monster by 2! Requires level 15.',
    },
    {
        term: 'Swords of Revealing Light',
        definition: 'Lowers the attack of the entire enemy team by 500 & reduces AP by 2! Requires level 40.',
    },
    {
        term: '7 Completed',
        definition: 'Increases the attack of Machines by 500. Requires level 5',
    },
    {
        term: 'Amplifier',
        definition: 'Machines apply Silence on attack! Requires level 5',
    },
    {
        term: 'Axe of Despair',
        definition: 'Warriors get guaranteed critical hits on Spellcasters! Requires level 5',
    },
    {
        term: 'Beast Fangs',
        definition: 'Increases the attack of Beasts by 500. Requires level 5',
    },
    {
        term: 'Black Pendant',
        definition: 'Fiends apply Confusion on attack! Requires level 5',
    },
    {
        term: 'Book of Secret Arts',
        definition: 'Increases the attack of Spellcaster by 500. Requires level 5',
    },
    {
        term: 'Dark Energy',
        definition: 'Increases the attack of Fiends by 500. Requires level 5',
    },
    {
        term: 'Dragon Nails',
        definition: 'Increases the attack of Dragons by 500. Requires level 5',
    },
    {
        term: 'Dragon Treasure',
        definition: 'Increases the attack of Dragons by 250 & makes their attacks Undodgeable! Requires level 5',
    },
    {
        term: 'Horn of the Unicorn',
        definition: 'Beasts apply Blind on attack! Requires level 5',
    },
    {
        term: 'Legendary Sword',
        definition: 'Increases the attack of Warriors by 500. Requires level 5',
    },
    {
        term: 'Lightning Blade',
        definition: 'Warriors get guaranteed critical hits on Machines! Requires level 5',
    },
    {
        term: 'Pegasus Wing',
        definition: 'Spirits start the battle with Float! Requires level 20',
    },
    {
        term: '7 Completed',
        definition: 'Increases the attack of Spirits by 500. Requires level 5',
    },
    {
        term: "Sword of Dragon's Soul",
        definition: 'Warriors get guaranteed critical hits on Dragons! Requires level 5',
    },
    {
        term: 'Chirubim',
        definition: 'Only for Queen of Autumn Leaves. Grants Magical Hats, Waboku & Negate Attack at the start of battle! Requires level 20.',
    },
    {
        term: 'Laser Cannon Armor',
        definition: 'Only for Basic Insect. Enables Special Attack & boosts attack by 750!',
    },
    {
        term: 'Multiply',
        definition: 'Only for Kuriboh. Enables Special Attack & boosts attack by 1000!',
    },
    {
        term: 'Blast with Chain',
        definition: 'Wipes away all positive status effects on an enemy with every attack! Requires level 10.',
    },
    {
        term: 'Magical Arm Shield',
        definition: 'Boosts the defence of a monster by 750! Requires level 5.',
    },
    {
        term: 'Megamorph',
        definition: 'Boost the attack of a monster by 1000 but every attack shrinks you a little more! Requires level 15.',
    },
    {
        term: 'Metamorphosis',
        definition: 'A monster with this item becomes the Divine class type! Requires level 10.',
    },
    {
        term: 'Pot of Greed',
        definition: 'Lets you draw two cards! Boosts the AP of a monster by 1 and boosts Luck by 10! Requires level 5.',
    },
    {
        term: 'Pseudo Space',
        definition: 'Every natural terrain bonus applies twice! Requires level 5.',
    },
    {
        term: 'Black Illusion Ritual',
        definition: 'Converts any monster into Relinquished!',
    },
    {
        term: 'Black Luster Ritual',
        definition: 'Converts Dark Magician into Magician of Black Chaos & converts Gaia the Fierce Knight into Black Luster Soldier!',
    },
    {
        term: 'Call of the Grave',
        definition: 'Converts Zanki into Armored Zombie & converts Crawling Dragon into Dragon Zombie!',
    },
    {
        term: 'Cocoon of Evolution',
        definition: 'Converts Larvae Moth into Perfectly Ultimate Great Moth!',
    },
    {
        term: 'Metalmorph',
        definition: 'Converts Zoa into Metalzoa & converts Red-Eyes Black Dragon into Red-Eyes Black Metal Dragon!',
    },
    {
        term: 'Zera Ritual',
        definition: 'Converts Ryu-Kishin Powered into Zera the Mant!',
    },
    {
        term: "Obelisk's Fist",
        definition: 'Summon Obelisk the Tormentor to your side!',
    },
    {
        term: "Ra's Sphere",
        definition: 'Summon The Winged Dragon of Ra to your side!',
    },
    {
        term: "Slifer's Orb",
        definition: 'Summon Slifer the Sky Dragon to your side!',
    },
    
];

const glossaryCategoryDefinitions = [
    {
        id: 'general-terms',
        title: 'General Terms',
        terms: [
            'Abilities', 'AP/Action Points', 'ATK/Attack', 'Bases/Towns/Forts/Castles',
            'Class', 'DEF/Defense', 'Equipment', 'GT/Growth Tree', 'HP/LP/Life Points/Hit Points',
            'Items', 'Luck', 'Marshall', 'Movement Type', 'Specials', 'Speed', 'Status Effects',
        ],
    },
    {
        id: 'equipment-types',
        title: 'Equipment Types',
        terms: [
            'Anti-Air Cannon', 'Anti-Ground Cannon', 'Barricade', 'Healer (Equipment)', 
            'Resupply', 'Superdreadnaught Rail Cannon Gustav Max', 'Trade Union', 'Watch Tower'
        ],
    },
    {
        id: 'healing-and-revival-items',
        title: 'Healing & Revival Items',
        terms: [
            'Blue Medicine', 'Dian Keto the Cure Master', "Goblin's Secret Remedy", 'Monster Reborn',
            'Monster Recovery', 'Red Medicine',
        ],
    },
    {
        id: 'consumables',
        title: 'Consumables',
        terms: [
            'Clockwork Night', 'Crush Card Virus', 'Dice Try!', 'Dust Tornado', 'Forest', 'Fusion Gate',
            'Giant Trunade', 'Invigoration', 'Mountain', 'Polymerization', 'Reload', 'Rising Fire',
            'Sword & Shield', 'Sogen', 'Time Roulette', 'Umi', 'Wasteland',
        ],
    },
    {
        id: 'class-consumables',
        title: 'Class Consumables',
        terms: [
            'Arcane Barrier', 'Core Overclock', 'Just Desserts', 'Light Barrier', 'Mage Power',
            'Power of Nature', 'Reliable Guardian', 'Stamping Destruction', 'Super Rejuvenation',
            "Wild Nature's Release",
        ],
    },
    {
        id: 'offense-magic',
        title: 'Offense Magic',
        terms: [
            'Final Flame', 'Germ Infection', 'Raigeki', 'Hinotama', 'Shrink', 'Solemn Warning',
            'Soul Drain', 'Stop Defence',
        ],
    },
    {
        id: 'defense-magic',
        title: 'Defense Magic',
        terms: [
            'Gift of the Mystical Elf', 'Magical Hats', 'Negate Attack', 'Solemn Wishes', 'Waboku',
            'Yami', 'Yellow Luster Shield',
        ],
    },
    {
        id: 'control-magic',
        title: 'Control Magic',
        terms: [
            'Gravity Bind', 'Mesmeric Control', 'Raimei', 'Shadow Spell', 'Slow Tempo',
            'Sparks', 'Spellbinding Circle', 'Swords of Revealing Light'
        ],
    },
    {
        id: 'class-equipment',
        title: 'Class Equipment',
        terms: [
            '7 Complete', 'Amplifier', 'Axe of Despair', 'Beast Fangs', 'Black Pendant',
            'Book of Secret Arts', 'Dark Energy', 'Dragon Nails', 'Dragon Treasure',
            'Horn of the Unicorn', 'Legendary Sword', 'Lightning Blade', 'Pegasus Wing',
            'Silver Bow & Arrow', "Sword of Dragon's Soul",
        ],
    },
    {
        id: 'monster-specific-equipment',
        title: 'Monster Specific Equipment',
        terms: [
            'Chirubim', 'Laser Cannon Armor', 'Multiply',
        ],
    },
    {
        id: 'advanced-equipment',
        title: 'Advanced Equipment',
        terms: [
            'Blast with Chain', 'Magical Arm Shield', 'Megamorph', 'Metamorphosis',
            'Pot of Greed', 'Pseudo Space',
        ],
    },
    {
        id: 'transformation-items',
        title: 'Transformation Items',
        terms: [
            'Black Illusion Ritual', 'Black Luster Ritual', 'Call of the Grave',
            'Cocoon of Evolution', 'Metalmorph', 'Zera Ritual',
        ],
    },
    {
        id: 'god-items',
        title: 'God Items',
        terms: [
            "Obelisk's Fist", "Ra's Sphere", "Slifer's Orb",
        ],
    },
    {
        id: 'battle-terms',
        title: 'Battle Terms',
        terms: [
            'AP-Drain', 'Battle Arts Effect', 'Beast-Killer', 'Drain Touch', 'Dragon-Killer',
            'Fiend-Killer', 'Machine-Killer', 'Slow', 'Spellcaster-Killer', 'Spirit-Killer',
            'Undodgeable', 'Warrior-Killer',
        ],
    },
    {
        id: 'monster-abilities',
        title: 'Monster Abilities',
        terms: [
            'Allure of Darkness', 'All-Out Attacks', 'All-Out Charge', 'Armor', 
            'Astral Barrier', 'Attack The Moon!', 'Berserker Soul', 'Berserk Scales', 
            'Big Bang Shot', 'Black Rose Gale', 'Bulwark', 'Castle-Adept', 'Closed Forest', 'Confusion Chaff', 
            'Control Magic', 'Cyber Armor', 'Defensive Magic', "Dragon's Rage", 'Double Defender', 
            'Durable', 'Ego Boost', 'Field-Adept', "Fiend's Sanctuary", 'Forest-Adept', 'Limiter Removal', 
            'Lucky', 'Lucky Chance', 'Mountain-Adept', 'Night-Adept', 'Offensive Magic', 'Paralyzing Potion', 
            'Poison Fangs', 'Pure Power', 'Reinforcement of the Army', 'Release Restraint', 'Reverse Trap', 
            'Ring of Defence', 'Ring of Destruction', 'Sacrifice', 'Slime Reborn', 'Snatch Steal', 'Snipe Hunter', 
            'Solar-Adept', 'Soul Release', 'Spirit Barrier', 'Status Guard', 'Super Stamina (Ability)', 'Swift', 
            'Synchronized Realm', 'Taunt (Ability)','Toon Kingdom', 'Triple Attack', 
            'United We Stand', 'Wasteland-Adept', 'Water-Adept', 'Weapon Change',
        ],
    },
    {
        id: 'marshall-abilities',
        title: 'Marshall Abilities',
        terms: ['Card Destruction', 'Card of Sanctity', 'Code Hack', 'Comic Hand', 
            'Constructor', 'Discount', 'Dodge Roll', 'Enemy Controller', 
            'Healer (Marshall Ability)', 'Heart of the Underdog', 'Hope for Escape', 
            'Magic Craft', 'Magicalibra', 'Master of the Egyptian Gods', 'Navy', 
            'Parasite Paracide', 'Pride of the Weak', 'Take Flight', 'The Engineer', 'The True Name', 
        ],
    },
    {
        id: 'status-effects',
        title: 'Status Effects',
        terms: ['Blind', 'Confusion', 'Magical Hats', 'Negate Attack', 
            'Paralysis', 'Poison', 'Super Stamina (Status)', 'Waboku'],
    },
];

export const glossaryCategories = glossaryCategoryDefinitions.map(({ id, title, terms }) => ({
    id,
    title,
    entries: glossaryEntries.filter(({ term }) => terms.includes(term)),
}));
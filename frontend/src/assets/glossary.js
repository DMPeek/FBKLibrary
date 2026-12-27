// hardcoded database for glossary entries and dynamic mapping for the links in the monster cards

export const glossaryEntries = [
    {
        term: 'Abilities',
        definition: 'The passives monsters get; either in or out of combat. Each monster can have up to 3 abilities.',
    },
    {
        id: 'allure-of-darkness',
        term: 'Allure of Darkness',
        definition: 'A monster ability that has a 33% chance to Blind the enemy when attacked.',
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
        definition: 'A spellcaster gives all your monsters Magical Hats! --- REQUIRES LEVEL 5.',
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
        term: 'Attack & Receive',
        definition: 'All monsters on the field can only use the Attack command!',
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
        definition: 'Applies an extra 1000 attack buff when attacking Beasts!',
    },
    {
        id: 'berserk-scales',
        term: 'Berserk Scales',
        definition: 'A monster ability that boosts attack by 1000 every time the monster crits!',
    },
    {
        id: 'berserker-soul',
        term: 'Berserker Soul',
        definition: 'A monster ability that boosts the Attack stat of the monster with this ability by 1000 but applies the onfusion status effect to the monster.',
    },
    {
        id: 'big-bang-shot',
        term: 'Big Bang Shot',
        definition: 'A monster ability that allows a monster to ignore Guard and Taunt.',
    },
    {
        id: 'blind',
        icon: '08 Blind - frame 1.png',
        term: 'Blind',
        definition: 'Afflicted monsters are more likely to miss!',
    },
    {
        id: 'blind-battle-art',
        term: 'Blind (Battle Art)',
        definition: 'Inflicts Blind on the enemy!',
    },
    {
        id: 'bulwark',
        term: 'Bulwark',
        definition: 'A monster ability that boosts the defense stat by 50%.',
    },
    {
        id: 'card-destruction',
        term: 'Card Destruction',
        definition: 'Allows all monsters on the team to bypass Status Guard!',
    },
    {
        id: 'card-of-sanctity',
        term: 'Card of Sanctity',
        definition: 'Allows monsters without any magic to equip one school of magic!',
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
        definition: 'Changes the time of day to Night. --- REQUIRES LEVEL 10.',
    },
    {
        id: 'cloning',
        term: 'Cloning',
        definition: 'Copies the first ability of an enemy marshall!',
    },
    {
        id: 'closed-forest',
        term: 'Closed Forest',
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are beasts.',
    },
    {
        id: 'code-hack',
        term: 'Code Hack',
        definition: 'Allows the middle monster of a team to always go first!',
    },
    {
        id: 'comic-hand',
        term: 'Comic Hand',
        definition: 'Allows the monsters of this marshall to bypass guard!',
    },
    {
        id: 'confusion',
        icon: '07 Confusion - frame 1.png',
        term: 'Confusion',
        definition: "Afflicted monsters' basic attacks hit random targets!",
    },
    {
        id: 'confusion-battle-art',
        term: 'Confusion (Battle Art)',
        definition: 'Inflicts Confusion on the enemy!',
    },
    {
        id: 'confusion-chaff',
        term: 'Confusion Chaff',
        definition: 'A monster ability that has a 33% chance to cause Confusion to the enemy when attacked.',
    },
    {
        id: 'constructor',
        term: 'Constructor',
        definition: 'Allows Equipment to be built in Castles/Towns!',
    },
    {
        id: 'control-magic',
        term: 'Control Magic',
        definition: 'A monster ability that allows for use of the control school of magic.',
    },
    {
        term: 'Convulsion of Nature',
        definition: 'Boosts attack & AP if no two monsters on the team share the same class!',
    },
    {
        term: 'Core Overclock',
        definition: 'All machine monsters gain Haste! --- REQUIRES LEVEL 5.',
    },
    {
        id: 'creeping-darkness',
        term: 'Creeping Darkness',
        definition: 'The entire enemy team starts the battle with Blind!',
    },
    {
        term: 'Crush Card Virus',
        definition: 'Every status has a chance, rolled separately, to affect one enemy! --- REQUIRES LEVEL 10',
    },
    {
        id: 'cyber-armor',
        term: 'Cyber Armor',
        definition: 'A monster ability that prevents the monster from being critically hit!',
    },
    {
        term: 'De-Fusion',
        definition: 'Your opponent cannot Fuse!',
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
        definition: 'Heals the entire team for Max LP and cures all statuses! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Dice Try!',
        definition: 'Summon a random monster to your side! Including Gods!',
    },
    {
        id: 'discount',
        term: 'Discount',
        definition: 'Lowers the price of items in shops by 25%!',
    },
    {
        id: 'dodge-roll',
        term: 'Dodge Roll',
        definition: 'Avoids all cannons fire if every monster is the Walking movement type.',
    },
    {
        id: 'double-defender',
        term: 'Double Defender',
        definition: 'A monster ability that allows the monster to take an attack for an ally below 33% LP once per battle!',
    },
    {
        id: 'drain-touch',
        term: 'Drain Touch',
        definition: 'When attacking, allows a monster to take away the item uses of the enemy monster, starting from top item in the inventory to the bottom. If guarding before attacking, boosts drain chance to 100%.',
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
        definition: 'Applies an extra 1000 attack buff when attacking Dragons!',
    },
    {
        id: 'durable',
        term: 'Durable',
        definition: 'A monster ability that boosts the LP of a monster by 15%',
    },
    {
        term: 'Dust Tornado',
        definition: 'A random foe loses the use of one of its items! --- REQUIRES LEVEL 5.',
    },
    {
        id: 'enemy-controller',
        term: 'Enemy Controller',
        definition: 'Prevents your opponent from using Magic Items!',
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
        term: 'Exhausting Spell',
        definition: 'Any enemy that guards will consume 2AP!',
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
        definition: 'Applies an extra 1000 attack buff when attacking Fiends!',
    },
    {
        id: "fiend's-sanctuary",
        term: "Fiend's Sanctuary",
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are Fiends.',
    },
    {
        term: 'Forest',
        definition: 'The battlefield becomes a Forest! Forest-Adepts gain their bonus! --- REQUIRES LEVEL 10.',
    },
    {
        id: 'forest-adept',
        term: 'Forest-Adept',
        definition: 'A monster ability that boosts monster stats in Forest battlefields. Boosted stats: Atk+500, DEF+500, Speed-10, Luck+10.',
    },
    {
        id: 'float',
        icon: '10 Float - frame 1.png',
        term: 'Float',
        definition: 'A monster with this status has a 33% chance to resists any negative status effect from any source!',
    },
    {
        id: 'float-battle-art',
        term: 'Float (Battle Art)',
        definition: 'Grants Float to the attacker!',
    },
    {
        term: 'Fusion Gate',
        definition: 'Allows you to fuse monsters multiple times! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Giant Trunade',
        definition: 'All your monsters lose every status & gain Float! --- REQUIRES LEVEL 20.',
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
        id: 'haste',
        icon: '14 Haste - frame 1.png',
        term: 'Haste',
        definition: 'Moves first in turn order for 1 turn!',
    },
    {
        id: 'haste-battle-art',
        term: 'Haste (Battle Art)',
        definition: 'Grants the attacker Haste!',
    },
    {
        term: 'Healer (Equipment)',
        definition: 'Garrisoned monsters heal faster & enables the HEALING command. Can spend gold to heal quicker.',
    },
    {
        id: 'healing',
        term: 'Healing',
        definition: 'Bases heal faster! This ability also grants base defenders Super Stamina!',
    },
    {
        id: 'heal-block',
        icon: '18 Heal Block - frame 1.png',
        term: 'Heal Block',
        definition: 'No heals of any kind and no revives! Heal+Cure items like Dian Keto still cure.',
    },
    {
        id: 'heal-block-battle-art',
        term: 'Heal Block (Battle Art)',
        definition: 'Inflicts Heal Block on the enemy!',
    },
    {
        id: 'heart-of-the-underdog',
        term: 'Heart of the Underdog',
        definition: 'Once per mission, a monster about to be killed survives with 1HP!',
    },
    {
        id: 'heavy-storm',
        term: 'Heavy Storm',
        definition: 'Hides the Battle Screen from your enemy!',
    },
    {
        id: 'hope-for-escape',
        term: 'Hope for Escape',
        definition: 'Allows the first escape of the mission to always succeed, the rest always fail!',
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
        definition: 'Gives all Fiends Riposte! --- REQUIRES LEVEL 5.',
    },
    {
        id: 'last-turn',
        term: 'Last Turn',
        definition: 'A monster ability that doubles the stats of a monster when it is the last one alive or alone!',
    },
    {
        id: 'lifesteal',
        term: 'Lifesteal',
        definition: 'Heals the attacker based on damage they deal!',
    },
    {
        term: 'Light Barrier',
        definition: 'A Spirit gives all your monsters Waboku! --- REQUIRES LEVEL 5.',
    },
    {
        id: 'limiter-removal',
        aliases: ['Limiter Removal'],
        term: 'Limiter Removal (Ability)',
        definition: 'Removes the damage cap for the monster!',
    },
    {
        term: 'Limiter Removal',
        definition: 'Removes the damage cap for all monsters on your team!',
    },
    {
        term: 'Lose 1 Turn',
        definition: 'Any enemy that uses the wait command will lose 1AP!',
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
        definition: 'Applies an extra 1000 attack buff when attacking Machines!',
    },
    {
        term: 'Mage Power',
        definition: 'All Spellcasters gain 1500 attack but are Silenced! --- REQUIRES LEVEL 5.',
    },
    {
        id: 'magic-craft',
        term: 'Magic Craft',
        definition: 'Adds Magic Craft 1000 to all monsters on the team!',
    },
    {
        id: 'magicalibra',
        term: 'Magicalibra',
        definition: 'Shows the likelihood of basic attacks landing & critically hitting!',
    },
    {
        id: 'magical-hats',
        icon: '02 Magical Hats - frame 1.png',
        term: 'Magical Hats',
        definition: 'A monster with this status take x0.8 damage from Magical attacks! Magic items count as Magical damage.',
    },
    {
        id: 'magical-hats-battle-art',
        term: 'Magical Hats (Battle Art)',
        definition: 'Grants Magical Hats to the attacker!',
    },
    {
        id: 'mark',
        icon: '17 Mark - frame 1.png',
        term: 'Mark',
        definition: 'Afflicted monsters cannot dodge attacks and attackers have +10% critical chance!',
    },
    {
        id: 'mark-battle-art',
        term: 'Mark (Battle Art)',
        definition: 'Inflicts Mark on the enemy!',
    },
    {
        term: 'Marshall',
        definition: 'Leaders who command the monsters deployed in combat. Sometimes have their own abilities.',
    },
    {
        id: 'master-of-the-egyptian-gods',
        term: 'Master of the Egyptian Gods',
        definition: 'Permits the use of items that summon the Egyptian Gods!',
    },
    {
        id: 'mini',
        icon: '09 Mini - frame 4.png',
        term: 'Mini',
        definition: 'Afflicted monster lose 10% of max LP for the battle. Lasts about 3 turns.',
    },
    {
        id: 'mini-battle-art',
        term: 'Mini (Battle Art)',
        definition: 'Inflicts Mini on the enemy!',
    },
    {
        term: 'Monster Reborn',
        definition: 'Revives one monster at 50% LP! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Monster Reborn',
        definition: 'Revives one monster at 50% LP! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Monster Recovery',
        definition: 'Revives all fallen allies at 50% LP! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Mountain',
        definition: 'The battlefield becomes a Mountain! Mountain-Adepts gain their bonus! --- REQUIRES LEVEL 10.',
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
        id: 'navy',
        term: 'Navy',
        definition: 'Boosts the overworld speed of Swimming type monsters by one stage.',
    },
    {
        id: 'negate-attack',
        icon: '04 Negate Attack - frame 1.png',
        term: 'Negate Attack',
        definition: 'A monster with this status take x0.8 damage from Artificial & Biological attacks!',
    },
    {
        id: 'negate-attack-battle-art',
        term: 'Negate Attack (Battle Art)',
        definition: 'Grants Negate Attack to the attacker!',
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
        icon: '06 Paralysis - frame 1.png',
        term: 'Paralysis',
        definition: 'Afflicted monsters cannot move!',
    },
    {
        id: 'paralysis-battle-art',
        term: 'Paralysis (Battle Art)',
        definition: 'Inflicts Paralysis on the enemy!',
    },
    {
        id: 'paralyzing-potion',
        term: 'Paralyzing Potion',
        definition: 'A monster ability that has a 33% chance to inflict Paralysis on the enemy when attacked.',
    },
    {
        id: 'parasite-paracide',
        term: 'Parasite Paracide',
        definition: 'Poison the entire enemy team at the start of battle!',
    },
    {
        id: 'persecutter',
        term: 'Persecutter',
        definition: '+10% damage per buff on the enemy!',
    },
    {
        id: 'poison',
        aliases: ['Poison 1', 'Poison 2', 'Poison 3', 'Poison 4', 'Poison 5', 'Poison 6'],
        icon: '05 Poison - frame 2.png',
        term: 'Poison',
        definition: 'Afflicted monsters take damage each turn!',
    },
    {
        id: 'poison-battle-art',
        term: 'Poison (Battle Art)',
        definition: 'Inflicts Poison on the enemy!',
    },
    {
        id: 'poison-fangs',
        term: 'Poison Fangs',
        definition: 'A monster ability that has a 33% chance to Poison the enemy when attacked.',
    },
    {
        term: 'Polymerization',
        definition: 'Combine two or three monsters into a fusion monster! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Power of Nature',
        definition: 'All spirits gain 1 AP and 250 attack! --- REQUIRES LEVEL 5.',
    },
    {
        id: 'pride-of-the-weak',
        term: 'Pride of the Weak',
        definition: 'Automatically rematches the opponent if the fight is not finished!',
    },
    {
        id: 'pure-power',
        term: 'Pure Power',
        definition: 'A monster ability that boosts attack by 50%.',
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
        definition: 'A Warrior grants the entire team Negate Attack! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Reload',
        definition: 'Grants 1 AP to the entire party! --- REQUIRES LEVEL 5.',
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
        id: 'riposte',
        icon: '15 Riposte - frame 2.png',
        term: 'Riposte',
        definition: 'When surviving an attack, has a 33% chance to counter with a basic attack at 50% ATK!',
    },
    {
        id: 'riposte-battle-art',
        term: 'Riposte (Battle Art)',
        definition: 'Grants the attacker Riposte!',
    },
    {
        term: 'Rising Fire',
        definition: 'Changes the time of day to Day. --- REQUIRES LEVEL 10.',
    },
    {
        term: 'Royal Decree',
        definition: 'All monster abilities on the field are neutralized!',
    },
    {
        id: 'sacrifice',
        term: 'Sacrifice',
        definition: 'A monster ability that randomly takes the stats of an opposing monster at the start of battle.',
    },
    {
        term: 'Shield & Sword',
        definition: 'Swaps the Attack and Defense stats of all monsters! --- REQUIRES LEVEL 10.',
    },
    {
        id: 'silence',
        icon: '16 Silence - frame 3.png',
        term: 'Silence',
        definition: 'Only Basic Attacks (and Info option) available! Cancels Specials and Combo Attacks.',
    },
    {
        id: 'silence-battle-art',
        term: 'Silence (Battle Art)',
        definition: 'Inflicts Silence on the enemy!',
    },
    {
        id: 'slime-reborn',
        term: 'Slime Reborn',
        definition: 'A monster ability that allows a monster to revive itself once per mission upon death.',
    },
    {
        id: 'slow',
        icon: '13 Slow - frame 1.png',
        term: 'Slow',
        definition: 'Moves last in turn order for one turn!',
    },
    {
        id: 'slow-battle-art',
        term: 'Slow (Battle Art)',
        definition: 'Inflicts Slow on the enemy!',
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
        term: 'Sogen',
        definition: 'The battlefield becomes a Field! Field-Adepts gain their bonus! --- REQUIRES LEVEL 10.',
    },
    {
        id: 'soul-absorption',
        term: 'Soul Absorption',
        definition: 'When an ally monster dies, boosts the AP of the rest of the team by 2!',
    },
    {
        id: 'solar-adept',
        term: 'Solar-Adept',
        definition: 'A monster ability that boosts monster stats during Nighttime. Stacks with other adepts. Boosted stats: Atk+250, DEF+250, AP+1, Luck+5.',
    },
    {
        term: 'Solar Recharge',
        definition: 'Reduces the Stun Timer after losing a battle!',
    },
    {
        term: 'Specials',
        definition: 'Monster attacks or support abilities used by pressing the Z button in combat. Costs 2 AP.',
    },
    {
        id: 'special-unlocked',
        term: 'Special Unlocked',
        definition: 'Gifts the enemy their Special Attack!',
    },
    {
        id: 'speed',
        term: 'Speed',
        definition: 'This decides the turn order of monsters. Every monster gets one action before the next turn begins. The lower the speed of a monster, the faster they act. This value has some slight variation; so turn order has some level of control, but not total control.',
    },
    {
        term: 'Speed World',
        definition: 'Your central monster moves at top speed!',
    },
    {
        id: 'spellcaster-killer',
        aliases: ['Spellcaster-Killer 2'],
        term: 'Spellcaster-Killer',
        definition: 'Applies an extra 1000 attack buff when attacking Spellcasters!',
    },
    {
        term: 'Spell Reproduction',
        definition: 'All Items & Magic now have an extra use!',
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
        definition: 'Applies an extra 1000 attack buff when attacking Spirits!',
    },
    {
        term: 'Stamping Destruction',
        definition: 'A Dragon removes all positive status effects from the enemy team! --- REQUIRES LEVEL 5.',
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
        id: 'petrify',
        aliases: ['petrifies', 'petrify'],
        icon: '12 Stone - frame 2.png',
        term: 'Petrify',
        definition: 'Turns a monster to stone! It cannot act!',
    },
    {
        id: 'petrify-battle-art',
        term: 'Petrify (Battle Art)',
        definition: 'Inflicts Petrify on the enemy!',
    },
    {
        term: 'Superdreadnaught Rail Cannon Gustav Max',
        definition: 'Three barrels in one! Each starts ready and reloads separately. Shots lower target team LP by 70% of max LP. Unaffected by Watch tower.',
    },
    {
        term: 'Super Rejuvenation',
        definition: 'All Dragons gain Super Stamina & 500 attack! --- REQUIRES LEVEL 5.',
    },
    {
        id: 'super-stamina-ability',
        aliases: ['Super Stamina'],
        term: 'Super Stamina (Ability)',
        definition: 'A monster ability that applies the Super Stamina status effect to the monster with this ability at the start of a battle.',
    },
    {
        id: 'super-stamina-battle-art',
        term: 'Super Stamina (Battle Art)',
        definition: 'Grants the attacker Super Stamina!',
    },
    {
        id: 'super-stamina-status',
        icon: '01 Super Stamina - frame 1.png',
        term: 'Super Stamina',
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
        id: 'take-flight',
        term: 'Take Flight',
        definition: 'Avoids all cannon fire every monster has the Flying movement type!',
    },
    {
        id: 'taunt-status',
        icon: '11 Taunt - frame 1.png',
        term: 'Taunt',
        definition: 'Enemies can only target this monster until it is attacked!',
    },
    {
        id: 'taunt-ability',
        aliases: ['Taunt'],
        term: 'Taunt (Ability)',
        definition: 'A monster ability that has a 33% chance to Taunt the enemy when attacked',
    },
    {
        id: 'taunt-battle-art',
        term: 'Taunt (Battle Art)',
        definition: 'Grants the attacker Taunt!',
    },
    {
        term: 'Terraforming',
        definition: 'Your monsters always get the adept bonus of the terrain!',
    },
    {
        id: 'the-engineer',
        term: 'The Engineer',
        definition: 'Prevents the enemy team from using special attacks!',
    },
    {
        id: 'the-true-name',
        term: 'The True Name',
        definition: 'Allows duels to happen from the leader of a campaign (Yugi/Kaiba/Joey in their respective campaigns).',
    },
    {
        term: 'Time Roulette',
        definition: 'Every monster gets Paralysis, even through Status Guard & all speeds become equal!',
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
        term: 'Trap Hole',
        definition: 'Disables the Escape command!',
    },
    {
        id: 'triple-attack',
        term: 'Triple Attack',
        definition: 'A monster ability that allows for three attacks at once!',
    },
    {
        term: 'Umi',
        definition: 'The battlefield becomes an Ocean! Water-Adepts gain their bonus! --- REQUIRES LEVEL 10.',
    },
    {
        id: 'undodgeable',
        term: 'Undodgeable',
        definition: 'Augments attacks to never miss their target!',
    },
    {
        id: 'united-we-stand',
        term: 'United We Stand',
        definition: 'Boosts the attack of the whole team by 1500 when both other allies are spellcasters.',
    },
    {
        id: 'victimiser',
        term: 'Victimiser',
        definition: '+10% damage per debuff on the enemy!',
    },
    {
        id: 'waboku',
        icon: '03 Waboku - frame 1.png',
        term: 'Waboku',
        definition: 'A monster with this status take x0.8 damage from Elemental & Energy attacks!',
    },
    {
        id: 'waboku-battle-art',
        term: 'Waboku (Battle Art)',
        definition: 'Grants Waboku to the attacker!',
    },
    {
        id: 'warrior-killer',
        aliases: ['Warrior-Killer 2'],
        term: 'Warrior-Killer',
        definition: 'Applies an extra 1000 attack buff when attacking Warriors!',
    },
    {
        term: 'Wasteland',
        definition: 'The battlefield becomes a Wasteland! Wasteland-Adepts gain their bonus! --- REQUIRES LEVEL 10.',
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
        definition: 'A Beast applies Mark & Slow to one enemy! --- REQUIRES LEVEL 5.',
    },
    //I fuggin quit sorting them alphabeticaly from here so kick rocks
    {
        term: 'Final Flame',
        definition: 'Ignites one enemy for huge damage! --- REQUIRES LEVEL 35.',
    },
    {
        term: 'Germ Infection',
        definition: 'Poison all enemy monsters!',
    },
    {
        term: 'Hinotama',
        definition: 'Damages all enemy monsters! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Raigeki',
        definition: 'Huge damage to all enemy monsters! --- REQUIRES LEVEL 40.',
    },
    {
        term: 'Shrink',
        definition: 'Makes all enemy monsters Mini! --- REQUIRES LEVEL 15.',
    },
    {
        term: 'Solemn Warning',
        definition: 'Prevents the enemy team from healing! AOE Heal Block. --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Soul Drain',
        definition: 'Drain the life of one enemy! The higher your experience, the stronger the spell.',
    },
    {
        term: 'Stop Defense',
        definition: 'Defenses fall silent! Silence all enemy monsters! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Gift of the Mystical Elf',
        definition: 'Heals your entire team for most of their LP! --- REQUIRES LEVEL 30.',
    },
    {
        term: 'Magical Hats (Spell)',
        definition: 'Grants Magical Hats to the entire team! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Negate Attack (Spell)',
        definition: 'Grants Negate Attack to the entire team! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Solemn Wishes',
        definition: 'Heals your entire team for some LP & grants Super Stamina! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Waboku (Spell)',
        definition: 'Grants Waboku to the entire team! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Yami',
        definition: 'Blind all enemy monsters! --- REQUIRES LEVEL 15.',
    },
    {
        term: 'Yellow Luster Shield',
        definition: 'Grants Magical Hats, Negate Attack, and Waboku to the entire team! --- REQUIRES LEVEL 40.',
    },
    {
        term: 'Gravity Bind',
        definition: 'Lowers the attack of the entire enemy team by 500 & reduces AP by 1! --- REQUIRES LEVEL 30.',
    },
    {
        term: 'Mesmeric Control',
        definition: 'Reduces the AP of the entire enemy team by 1! --- REQUIRES LEVEL 20.',
    },
    {
        term: 'Raimei',
        definition: 'Inflicts Paralysis on all enemy monsters! --- REQUIRES LEVEL 35.',
    },
    {
        term: 'Shadow Spell',
        definition: 'Inflicts Paralysis one enemy monster!',
    },
    {
        term: 'Slow Tempo',
        definition: 'Inflicts Slow on all enemy monsters! --- REQUIRES LEVEL 25.',
    },
    {
        term: 'Sparks',
        definition: 'Lowers the attack of one monster by 1000 & reduces AP by 1!',
    },
    {
        term: 'Spellbinding Circle',
        definition: 'Reduces the AP of one enemy monster by 2! --- REQUIRES LEVEL 15.',
    },
    {
        term: 'Swords of Revealing Light',
        definition: 'Lowers the attack of the entire enemy team by 500 & reduces AP by 2! --- REQUIRES LEVEL 40.',
    },
    {
        term: '7 Completed',
        definition: 'Increases the attack of Machines by 500. --- REQUIRES LEVEL 5',
    },
    {
        term: 'Amplifier',
        definition: 'Machines apply Silence on attack! --- REQUIRES LEVEL 5',
    },
    {
        term: 'Axe of Despair',
        definition: 'Warriors get guaranteed critical hits on Spellcasters! --- REQUIRES LEVEL 5',
    },
    {
        term: 'Beast Fangs',
        definition: 'Increases the attack of Beasts by 500. --- REQUIRES LEVEL 5',
    },
    {
        term: 'Black Pendant',
        definition: 'Fiends apply Confusion on attack! --- REQUIRES LEVEL 5',
    },
    {
        term: 'Book of Secret Arts',
        definition: 'Increases the attack of Spellcaster by 500. --- REQUIRES LEVEL 5',
    },
    {
        term: 'Dark Energy',
        definition: 'Increases the attack of Fiends by 500. --- REQUIRES LEVEL 5',
    },
    {
        term: 'Dragon Nails',
        definition: 'Increases the attack of Dragons by 500. --- REQUIRES LEVEL 5',
    },
    {
        term: 'Dragon Treasure',
        definition: 'Increases the attack of Dragons by 250 & makes their attacks Undodgeable! --- REQUIRES LEVEL 5',
    },
    {
        term: 'Horn of the Unicorn',
        definition: 'Beasts apply Blind on attack! --- REQUIRES LEVEL 5',
    },
    {
        term: 'Legendary Sword',
        definition: 'Increases the attack of Warriors by 500. --- REQUIRES LEVEL 5',
    },
    {
        term: 'Lightning Blade',
        definition: 'Warriors get guaranteed critical hits on Machines! --- REQUIRES LEVEL 5',
    },
    {
        term: 'Pegasus Wing',
        definition: 'Spirits start the battle with Float! --- REQUIRES LEVEL 20',
    },
    {
        term: '7 Completed',
        definition: 'Increases the attack of Spirits by 500. --- REQUIRES LEVEL 5',
    },
    {
        term: "Sword of Dragon's Soul",
        definition: 'Warriors get guaranteed critical hits on Dragons! --- REQUIRES LEVEL 5',
    },
    {
        term: 'Chirubim',
        definition: 'Only for Queen of Autumn Leaves. Grants Magical Hats, Waboku & Negate Attack at the start of battle! --- REQUIRES LEVEL 20.',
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
        definition: 'Wipes away all positive status effects on an enemy with every attack! --- REQUIRES LEVEL 10.',
    },
    {
        term: 'Magical Arm Shield',
        definition: 'Boosts the defence of a monster by 750! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Megamorph',
        definition: 'Boost the attack of a monster by 1000 but every attack shrinks you a little more! --- REQUIRES LEVEL 15.',
    },
    {
        term: 'Metamorphosis',
        definition: 'A monster with this item becomes the Divine class type! --- REQUIRES LEVEL 10.',
    },
    {
        term: 'Pot of Greed',
        definition: 'Lets you draw two cards! Boosts the AP of a monster by 1 and boosts Luck by 10! --- REQUIRES LEVEL 5.',
    },
    {
        term: 'Pseudo Space',
        definition: 'Every natural terrain bonus applies twice! --- REQUIRES LEVEL 5.',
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

//NOTE: no matter how terms are ordered below, they have to be ordered correctly above to appear correctly on the site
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
        id: 'status-effects',
        title: 'Status Effects',
        terms: [
            'Blind', 'Confusion', 'Float', 'Haste', 'Heal Block', 'Magical Hats', 'Mark', 'Mini', 'Negate Attack', 
            'Paralysis', 'Poison', 'Riposte', 'Silence', 'Slow', 'Petrify', 'Super Stamina', 'Taunt', 'Waboku',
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
            'Gift of the Mystical Elf', 'Magical Hats (Spell)', 'Negate Attack (Spell)', 'Solemn Wishes', 
            'Waboku (Spell)', 'Yami', 'Yellow Luster Shield',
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
            'Fiend-Killer', 'Machine-Killer', 'Spellcaster-Killer', 'Spirit-Killer',
            'Undodgeable', 'Warrior-Killer', 'Blind (Battle Art)', 'Confusion (Battle Art)',
            'Float (Battle Art)', 'Haste (Battle Art)', 'Heal Block (Battle Art)',
            'Magical Hats (Battle Art)', 'Mark (Battle Art)', 'Mini (Battle Art)',
            'Negate Attack (Battle Art)', 'Paralysis (Battle Art)', 'Poison (Battle Art)',
            'Riposte (Battle Art)', 'Silence (Battle Art)', 'Slow (Battle Art)',
            'Petrify (Battle Art)', 'Super Stamina (Battle Art)', 'Taunt (Battle Art)',
            'Waboku (Battle Art)',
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
            'Durable', 'Ego Boost', 'Field-Adept', "Fiend's Sanctuary", 'Forest-Adept', 'Last Turn',
            'Limiter Removal', 'Lucky', 'Lucky Chance', 'Mountain-Adept', 'Night-Adept', 'Offensive Magic',
            'Paralyzing Potion', 'Poison Fangs', 'Pure Power', 'Reinforcement of the Army', 'Release Restraint', 'Reverse Trap',
            'Ring of Defence', 'Ring of Destruction', 'Sacrifice', 'Slime Reborn', 'Snatch Steal', 'Snipe Hunter', 
            'Solar-Adept', 'Soul Release', 'Spirit Barrier', 'Status Guard', 'Super Stamina (Ability)',
            'Surprise Attack from Beyond', 'Swift', 'Synchronized Realm', 'Taunt (Ability)','Toon Kingdom', 'Triple Attack',
            'United We Stand', 'Wasteland-Adept', 'Water-Adept', 'Weapon Change',
        ],
    },
    {
        id: 'marshall-abilities',
        title: 'Marshall Abilities',
        terms: ['Attack & Receive', 'Card Destruction', 'Card of Sanctity', 'Cloning', 'Code Hack', 'Comic Hand', 
            'Constructor', 'Convulsion of Nature', 'Creeping Darkness', 'De-Fusion', 'Discount', 
            'Dodge Roll', 'Enemy Controller', 'Exhausting Spell',
            'Healing', 'Heart of the Underdog', 'Heavy Storm', 'Hope for Escape', 'Limiter Removal',
            'Lose 1 Turn', 'Magic Craft', 'Magicalibra', 'Master of the Egyptian Gods', 'Navy', 
            'Parasite Paracide', 'Pride of the Weak', 'Royal Decree', 'Solar Recharge', 'Soul Absorption',
            'Speed World', 'Spell Reproduction', 'Take Flight', 'Terraforming', 'The Engineer', 'The True Name',
            'Trap Hole', 
        ],
    },
];

export const glossaryCategories = glossaryCategoryDefinitions.map(({ id, title, terms }) => ({
    id,
    title,
    entries: glossaryEntries.filter(({ term }) => terms.includes(term)),
}));
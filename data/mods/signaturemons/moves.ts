export const Moves: {[k: string]: ModdedMoveData} = {
	//Template
	/*movename: {
		num: 0,
		accuracy: 100,
		basePower: 30,
		category: "Physical""Special""Status",
		name: "MoveName",
		desc: "Full move description.",
		shortDesc: "Move effects.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		[multihit: 3,]
		secondary: null,
		target: "normal",
		type: "Normal",
	},*/

	//New signature moves by implementation order
	//Venusaur
	greatflower: {
		num: 3000,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Great Flower",
		desc: "The user gathers energy from its flower to attack with immense power. This move continues to deal damage to opponents for three turns.",
		shortDesc: "Hits adjacent foes, Damages non-Grass types for 3 turns.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grass Pledge", target);
		},
		condition: {
			duration: 3,
			onSideStart(targetSide) {
				this.add('-sidestart', targetSide, 'Great Flower');
			},
			onResidualOrder: 5,
			onResidualSubOrder: 1,
			onResidual(target) {
				if (!target.hasType('Grass')) this.damage(target.baseMaxhp / 8, target);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 11,
			onSideEnd(targetSide) {
				this.add('-sideend', targetSide, 'Great Flower');
			},
		},
		secondary: {
			chance: 100,
			self: {
				onHit(source) {
					for (const side of source.side.foeSidesWithConditions()) {
						side.addSideCondition('greatflower');
					}
				},
			},
		},
		target: "allAdjacentFoes",
		type: "Grass",
	},
	//Charizard
	greatflame: {
		num: 3001,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Great Flame",
		desc: "The user focuses its power over fire and releases a huge blazing breath. This move continues to deal damage to opponents for three turns.",
		shortDesc: "Hits adjacent foes, Damages non-Fire types for 3 turns.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fire Pledge", target);
		},
		condition: {
			duration: 3,
			onSideStart(targetSide) {
				this.add('-sidestart', targetSide, 'Great Flame');
			},
			onResidualOrder: 5,
			onResidualSubOrder: 1,
			onResidual(target) {
				if (!target.hasType('Fire')) this.damage(target.baseMaxhp / 8, target);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 11,
			onSideEnd(targetSide) {
				this.add('-sideend', targetSide, 'Great Flame');
			},
		},
		secondary: {
			chance: 100,
			self: {
				onHit(source) {
					for (const side of source.side.foeSidesWithConditions()) {
						side.addSideCondition('greatflame');
					}
				},
			},
		},
		target: "allAdjacentFoes",
		type: "Fire",
	},
	//Blastoise
	greatflood: {
		num: 3002,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Great Flood",
		desc: "The user launches gallions of water at its foes using its cannons. This move continues to deal damage to opponents for three turns.",
		shortDesc: "Hits adjacent foes, Damages non-Water types for 3 turns.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Water Pledge", target);
		},
		condition: {
			duration: 3,
			onSideStart(targetSide) {
				this.add('-sidestart', targetSide, 'Great Flood');
			},
			onResidualOrder: 5,
			onResidualSubOrder: 1,
			onResidual(target) {
				if (!target.hasType('Water')) this.damage(target.baseMaxhp / 8, target);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 11,
			onSideEnd(targetSide) {
				this.add('-sideend', targetSide, 'Great Flood');
			},
		},
		secondary: {
			chance: 100,
			self: {
				onHit(source) {
					for (const side of source.side.foeSidesWithConditions()) {
						side.addSideCondition('greatflood');
					}
				},
			},
		},
		target: "allAdjacentFoes",
		type: "Water",
	},
	//Dugtrio
	//Dugtrio-Alola
	tripledig: {
		num: 3003,
		accuracy: 95,
		basePower: 30,
		category: "Physical",
		name: "Triple Dig",
		desc: "The user performs a well timed triple attack, hitting the target from below three times in a row.",
		shortDesc: "Hits 3 times.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dig", target);
		},
		multihit: 3,
		secondary: null,
		target: "normal",
		type: "Ground",
	},
	//Tentacruel
	//Toedscruel
	tentacoil: {
		num: 3004,
		accuracy: 90,
		basePower: 0,
		category: "Status",
		name: "Tentacoil",
		desc: "The user extends its tentacles to catch its target and prevent them from fleeing. This move raises the user's Sp. Attack and lowers the target's Sp. Defense every turn.",
		shortDesc: "Traps foe. SpD -1 on foe and SpA +1 on user each turn",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Octolock", target);
		},
		onTryImmunity(target) {
			return this.dex.getImmunity('trapped', target);
		},
		volatileStatus: 'tentacoil',
		condition: {
			onStart(pokemon, source) {
				this.add('-start', pokemon, 'move: Tentacoil', '[of] ' + source);
			},
			onResidualOrder: 14,
			onResidual(pokemon) {
				const source = this.effectState.source;
				if (source && (!source.isActive || source.hp <= 0 || !source.activeTurns)) {
					delete pokemon.volatiles['tentacoil'];
					this.add('-end', pokemon, 'Tentacoil', '[partiallytrapped]', '[silent]');
					return;
				}
				const debuff = this.boost({spd: -1}, pokemon, source, this.dex.getActiveMove('tentacoil'));
				if (debuff) {
					this.boost({spa: +1}, source, pokemon, this.dex.getActiveMove('tentacoil'));
				}
			},
			onTrapPokemon(pokemon) {
				if (this.effectState.source && this.effectState.source.isActive) pokemon.tryTrap();
			},
		},
		secondary: null,
		target: "normal",
		type: "normal",
	},
	//Spinda
	spintowin: {
		num: 3005,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Spin To Win",
		desc: "The user takes a bizarre spinning stance to evade all forms of damage. Any damaging move that attempts to hit the user is reflected back at the attacker.",
		shortDesc: "Protects from all moves. Copies moves that targets user.",
		pp: 10,
		priority: 4,
		flags: {failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		stallingMove: true,
		volatileStatus: 'spintowin',
		onPrepareHit(pokemon) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Rapid Spin", pokemon);
			return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		condition: {
			duration: 1,
			onStart(target) {
				this.add('-singleturn', target, 'move: Protect');
			},
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (!move.flags['protect']) {
					if (['gmaxoneblow', 'gmaxrapidflow'].includes(move.id)) return;
					if (move.isZ || move.isMax) target.getMoveHitData(move).zBrokeProtect = true;
					return;
				}
				if (move.smartTarget) {
					move.smartTarget = false;
				} else {
					this.add('-activate', target, 'move: Protect');
				}
				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				if (move.category !== 'Status' || target.volatiles['mustrecharge']) {
					//This is the part where Spinda copies the move it got hit with
					//Get the base move in case of Z-move or Max move
					if (move.isMax && move.baseMove) move = this.dex.moves.get(move.baseMove);
					if (!move.flags['mirror'] || move.flags['failcopycat'] || move.isZ || move.isMax) {
						return false;
					}
					this.add('-message', `${target.name} deflects the move back with its spinning stance!`);
					this.actions.useMove(move.id, target);
				}
				return this.NOT_FAIL;
			},
			//If protection broken, Spinda gets confused - Irrelevent?
			/*onHit(target, source, move) {
				if (move.isZOrMaxPowered && this.checkMoveMakesContact(move, source, target)) {
					const result = target.addVolatile('confusion', source, move);
					if (!result) return result;
				}
			},*/
		},
		//This is the part where the user gets confused if the move fails
		onMoveFail(target, source, move) {
			const result = target.addVolatile('confusion', source, move);
			if (!result) return result;
		},
		callsMove: true,
		secondary: null,
		target: "self",
		type: "Normal",
	},
	//Zangoose
	whiteclaw: {
		num: 3006,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "White Claw",
		desc: "The user lacerates its foe with honed white-hot claws. This move is super effective on Poison types and may burn the target.",
		shortDesc: "10% chance of Burn. Super effective against Poison-types.",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Crush Claw", target);
		},
		onEffectiveness(typeMod, target, type) {
			if (type === 'Poison') return 1;
		},
		secondary: {
			chance: 10,
			status: 'brn',
		},
		target: "normal",
		type: "Normal",
	},
	//Froslass
	curseofsnow: {
		num: 3007,
		accuracy: 100,
		basePower: 75,
		category: "Special",
		name: "Curse of Snow",
		desc: "The user casts a freezing curse to deal damage and lower the target's Special Attack. This move has more effects is the target is of the opposite gender to the user.",
		shortDesc: "SpA -1. If target is of opposite gender: also Atk -1, Spe -1.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Powder Snow", target);
		},
		onModifyMove(move, pokemon, target) {
			if ((pokemon.gender === 'M' && target.gender === 'F') || (pokemon.gender === 'F' && target.gender === 'M')) {
				move.secondaries = [];
				move.secondaries.push({
					chance: 100,
					boosts: {
						atk: -1,
						spa: -1,
						spe: -1,
					},
				});
				//move.secondary = null;
			}
		},
		secondary: {
			chance: 100,
			boosts: {
				spa: -1,
			},
		},
		target: "normal",
		type: "Ice",
	},
	//Roserade
	secretthorns: {
		num: 3008,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Secret Thorns",
		desc: "The user poisons its foe using one of their special flowers. The effects of the move changes depending on the target's remaining HP.",
		shortDesc: "Poison & Atk -1. If target HP < 50%: Bad Poison & Heal Block.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Poison Sting", target);
		},
		onModifyMove(move, pokemon, target) {
			if (target.hp * 2 <= target.maxhp) {
				move.boosts = {};
				move.status = 'tox';
				move.volatileStatus = 'healblock';
			}
		},
		status: 'psn',
		boosts: {
			atk: -1,
		},
		secondary: null,
		target: "normal",
		type: "Poison",
	},
	//Hydreigon
	triplethreat: {
		num: 3009,
		accuracy: 90,
		basePower: 30,
		category: "Special",
		name: "Triple Threat",
		desc: "The user fires menacing beams from its heads, hitting the target 3 times in a row. This move may make the target flinch.",
		shortDesc: "Hits 3 times. 20% chance of Flinch.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Night Daze", target);
		},
		multihit: 3,
		secondary: {
			chance: 20,
			volatileStatus: 'flinch',
		},
		target: "normal",
		type: "Dark",
	},
	//Gastrodon
	stickyslime: {
		num: 3010,
		accuracy: 100,
		basePower: 40,
		category: "Special",
		name: "Sticky Slime",
		desc: "The user shoots a sticky ooze that traps the target during its next turn. After making its attack, the user switches out immediately.",
		shortDesc: "Prevents target from switching out on the next turn. User switches out.",
		pp: 10,
		priority: -6,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Acid", target);
		},
		selfSwitch: true,
		//Trapping : Modified code from Fairy Lock and Anchor Shot
		condition: {
			duration: 2,
			onStart(target) {
				this.add('-start', target, 'move: Sticky Slime');
			},
			onTrapPokemon(pokemon) {
				pokemon.tryTrap();
			},
			onEnd(target) {
				this.add('-end', target, 'move: Sticky Slime', '[silent]');
			},
		},
		secondary: {
			chance: 100,
			onHit(target) {
				target.addVolatile('stickyslime');
			},
		},
		target: "normal",
		type: "Water",
	},
	//Snorlax
	bellyflop: {
		num: 3011,
		accuracy: 100,
		basePower: 95,
		category: "Physical",
		name: "Bellyflop",
		desc: "The user crushes the target under the weight of its belly. This move can be used even if the user is asleep, and can leave the target with paralysis.",
		shortDesc: "20% chance of Paralysis. Can be used in Sleep.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Body Slam", target);
		},
		sleepUsable: true,
		secondary: {
			chance: 20,
			status: 'par',
		},
		target: "normal",
		type: "Normal",
	},
	//Sudowoodo
	fakebranch: {
		num: 3012,
		accuracy: 100,
		basePower: 110,
		category: "Physical",
		name: "Fake Branch",
		desc: "The user charges a hit, then strikes its target at full force with its fake tree branch. The user will try to avoid Water-type attacks during the charge.",
		shortDesc: "Moves last. Avoid Water-type move for the turn.",
		pp: 15,
		priority: -3,
		flags: {contact: 1, protect: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Ivy Cudgel Rock", target);
		},
		priorityChargeCallback(pokemon) {
			pokemon.addVolatile('fakebranch');
		},
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-singleturn', pokemon, 'move: Fake Branch');
			},
			onTryHitPriority: 2,
			onTryHit(target, source, move) {
				//If move is not Water-type, nothing changes
				if (move.type !== 'Water') {
					return;
				}
				//If move is Water-type without accuracy check, user still takes damage
				if (move.type === 'Water' && move.accuracy === true) {
					return;
				}
				//If move is Water-type with accuracy check, user will avoid damage
				this.add('-miss', source, target);
				this.hint("When charging Fake Branch, the user will avoid Water-type moves unless there is no accuracy check.");

				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				return this.NOT_FAIL;
			},
		},
		// FIXME: onMoveAborted(pokemon) {pokemon.removeVolatile('fakebranch')}, - Irrelevant ? This is from Beak Blast...
		onAfterMove(pokemon) {
			pokemon.removeVolatile('fakebranch');
		},
		secondary: null,
		target: "normal",
		type: "Rock",
	},
	//Scolipede
	poisonwheel: {
		num: 3013,
		accuracy: 95,
		basePower: 100,
		category: "Physical",
		name: "Poison Wheel",
		desc: "The user rolls into a ball and charges madly at its target. This may also poison upon contact.",
		shortDesc: "30% chance of Poison. Strong against Minimize.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Steamroller", target);
		},
		secondary: {
			chance: 30,
			status: 'psn',
		},
		target: "normal",
		type: "Poison",
	},
	//Noivern
	killerwail: {
		num: 3014,
		accuracy: 100,
		basePower: 95,
		category: "Special",
		name: "Killer Wail",
		desc: "The user blasts its target with ultrasonic soundwaves. This move has a high chance of landing a critical hit.",
		shortDesc: "Sound move. High critical hit ratio.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Supersonic", target);
		},
		critRatio: 2,
		secondary: null,
		target: "any",
		type: "Dragon",
	},
	//Weavile
	sinisterclaw: {
		num: 3015,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Sinister Claw",
		desc: "The user slashes the target with extra-cold claws. This move may greately reduce the target's Speed stat or leave the target frozen.",
		shortDesc: "40% chance of Spe -2. 10% chance of Freeze.",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dire Claw", target);
		},
		secondaries: [
			{
				chance: 10,
				status: 'frz',
			}, {
				chance: 40,
				boosts: {
					spe: -2,
				},
			},
		],
		target: "normal",
		type: "Ice",
	},
	//Luvdisc
	loveadvice: {
		num: 3016,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Love Advice",
		desc: "The user provides counseling on love to its target. This move lowers the target's Attack and Special Attack, and changes their Ability to Cute Charm.",
		shortDesc: "Atk -1 & SpA -1. Target's ability changed to Cute Charm.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, sound: 1, bypasssub: 1, allyanim: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Confide", target);
		},
		//Check for immunities : Unremovable abilities, Cute Charm and Truant. In which cases the move fails altogether
		onTryHit(target) {
			if (target.getAbility().flags['cantsuppress'] || target.ability === 'cutecharm' || target.ability === 'truant') {
				return false;
			}
		},
		//Apply debuff and change target's ability
		onHit(target, source, move) {
			const success = this.boost({atk: -1, spa: -1}, target, source);
			//If the debuff did not land, no ability change
			//In case of Mirror Armor : The debuff is reflected at the user but the target's ability is still changed afterwards
			if (!success && !target.hasAbility('mirrorarmor')) {
				return;
			}
			//Ability change to Cute Charm
			const oldAbility = target.setAbility('cutecharm');
			if (oldAbility) {
				this.add('-ability', target, 'Cute Charm', '[from] move: Love Advice');
				return;
			}
			return oldAbility as false | null;
		},
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Azumarill
	bubbleball: {
		num: 3017,
		accuracy: 100,
		basePower: 75,
		category: "Physical",
		name: "Bubble Ball",
		desc: "The user creates a big water bubble and sends it flying to its target, lowering its Speed stat. If the move targets an ally, it will heal instead.",
		shortDesc: "Spe -1. If target is an ally: heals 50% HP instead.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, allyanim: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bubble", target);
		},
		onTryHit(target, source, move) {
			if (source.isAlly(target)) {
				move.basePower = 0;
				move.secondary = null;
				move.infiltrates = true;
			}
		},
		onTryMove(source, target, move) {
			if (source.isAlly(target) && source.volatiles['healblock']) {
				this.attrLastMove('[still]');
				this.add('cant', source, 'move: Heal Block', move);
				return false;
			}
		},
		onHit(target, source, move) {
			if (source.isAlly(target)) {
				if (!this.heal(Math.floor(target.baseMaxhp * 0.5))) {
					if (target.volatiles['healblock'] && target.hp !== target.maxhp) {
						this.attrLastMove('[still]');
						// Wrong error message, correct one not supported yet
						this.add('cant', source, 'move: Heal Block', move);
					} else {
						this.add('-immune', target);
					}
					return this.NOT_FAIL;
				}
			}
		},
		secondary: {
			chance: 100,
			boosts: {
				spe: -1,
			},
		},
		target: "normal",
		type: "Water",
	},
	//Clawitzer
	waterbombshell: {
		num: 3018,
		accuracy: 90,
		basePower: 110,
		category: "Special",
		name: "Water Bombshell",
		desc: "The user attacks the target with a water missile. The resulting burst damages Pokémon next to the target as well.",
		shortDesc: "Damages Pokemon next to the target as well.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "G-Max Cannonade", target);
		},
		onHit(target, source, move) {
			for (const ally of target.adjacentAllies()) {
				this.damage(ally.baseMaxhp / 8, ally, source, this.dex.conditions.get('Water Bombshell'));
			}
		},
		onAfterSubDamage(damage, target, source, move) {
			for (const ally of target.adjacentAllies()) {
				this.damage(ally.baseMaxhp / 8, ally, source, this.dex.conditions.get('Water Bombshell'));
			}
		},
		secondary: null,
		target: "normal",
		type: "Water",
	},
	//Mimikyu
	snuggle: {
		num: 3019,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Snuggle",
		desc: "The user attacks its foe with tough love. This move lowers the target's Attack and Defense stats.",
		shortDesc: "Lowers the target's Atk and Def by 1.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Return", target);
		},
		secondary: {
			chance: 100,
			boosts: {
				atk: -1,
				def: -1,
			},
		},
		target: "normal",
		type: "Fairy",
	},
	//Corviknight
	armorwing: {
		num: 3020,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Armor Wing",
		desc: "The user adjusts its flight for defense. This move raises both the user's Defense and Speed stats.",
		shortDesc: "Raises the user's Def by 2 and its Spe by 1.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Iron Defense", target);
		},
		boosts: {
			def: 2,
			spe: 1,
		},
		secondary: null,
		target: "self",
		type: "Flying",
	},
	//Bellibolt
	bellyspot: {
		num: 3021,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Belly Spot",
		desc: "The user redirects all opposing attacks to itself using its shining belly. Direct contact with the user will paralyse the attacker.",
		shortDesc: "Draws foes' moves to the user. Paralyzes on contact.",
		pp: 10,
		priority: 2,
		flags: {noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Tail Glow", target);
		},
		volatileStatus: 'bellyspot',
		onTry(source) {
			return this.activePerHalf > 1;
		},
		condition: {
			duration: 1,
			onStart(target, source, effect) {
				if (effect?.id === 'zpower') {
					this.add('-singleturn', target, 'move: Belly Spot', '[zeffect]');
				} else {
					this.add('-singleturn', target, 'move: Belly Spot');
				}
			},
			onFoeRedirectTargetPriority: 1,
			onFoeRedirectTarget(target, source, source2, move) {
				if (!this.effectState.target.isSkyDropped() && this.validTarget(this.effectState.target, source, move.target)) {
					if (move.smartTarget) move.smartTarget = false;
					this.debug("Belly Spot redirected target of move");
					return this.effectState.target;
				}
			},
			onDamagingHit(damage, target, source, move) {
				if (this.checkMoveMakesContact(move, source, target)) {
					source.trySetStatus('par', target);
				}
			},
		},
		secondary: null,
		target: "self",
		type: "Electric",
		//left in for technicality but won't be used without z-moves
		zMove: {effect: 'clearnegativeboost'},
	},
	//Eelektross
	exhaustion: {
		num: 3022,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Exhaustion",
		desc: "The user bites the target to drain its energy, while simultanuously shocking it with electricity. The user's HP is restored by up to half the damage taken by the target.",
		shortDesc: "User recovers 50% of the damage dealt.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, heal: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Thunder Fang", target);
		},
		drain: [1, 2],
		secondary: null,
		target: "normal",
		type: "Electric",
	},
	//Honchkrow
	vileorders: {
		num: 3023,
		accuracy: 95,
		basePower: 0,
		basePowerCallback(pokemon, target, move) {
			const currentSpecies = move.allies!.shift()!.species;
			const bp = 20 + Math.floor(currentSpecies.baseStats.atk / 10);
			this.debug('BP for ' + currentSpecies.name + ' hit: ' + bp);
			//That text works, but it only takes the name of the species instead of the potential nickname
			this.add('-message', `${currentSpecies.name} attacks!`);
			return bp;
		},
		category: "Physical",
		name: "Vile Orders",
		desc: "The user attacks relentlessly alongside its underlings. Both the user and each ally on the field gets to hit the target two times during the move.",
		shortDesc: "Healthy allies on field hit the target.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, allyanim: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Beat Up", target);
		},
		onModifyMove(move, pokemon) {
			//Get data on user and its allies on the field for their first hits
			move.allies = pokemon.alliesAndSelf().filter(ally => ally === pokemon || !ally.status);
			//For the second hit of each ally, we duplicate their data at the end of the created array of allies
			move.allies = move.allies.concat(move.allies);

			move.multihit = move.allies.length;
		},
		secondary: null,
		target: "normal",
		type: "Dark",
	},
	//Mothim
	razzia: {
		num: 3024,
		accuracy: 100,
		basePower: 55,
		category: "Physical",
		name: "Razzia",
		desc: "The user charges at its target for a surprise attack. This move deals more damage and has more effects during the first turn the user is on the field.",
		shortDesc: "+1 Prio. Steals boosts and item on first turn.",
		pp: 10,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, failmefirst: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "First Impression", target);
		},
		onBasePower(basePower, source) {
			//Move is stronger on the first turn
			if (source.activeMoveActions <= 1) {
				this.debug('first turn buff');
				return this.chainModify(2);
			}
		},
		onModifyMove(move, source, target) {
			//Steals stat boosts on the first turn
			if (source.activeMoveActions <= 1) {
				move.stealsBoosts = true;
			}
		},
		onAfterHit(target, source, move) {
			//Steals held item on the first turn
			if (source.activeMoveActions > 1) {
				return;
			}
			if (source.item || source.volatiles['gem']) {
				return;
			}
			const yourItem = target.takeItem(source);
			if (!yourItem) {
				return;
			}
			if (!this.singleEvent('TakeItem', yourItem, target.itemState, source, target, move, yourItem) ||
				!source.setItem(yourItem)) {
				target.item = yourItem.id; // bypass setItem so we don't break choicelock or anything
				return;
			}
			this.add('-enditem', target, yourItem, '[silent]', '[from] move: Razzia', '[of] ' + source);
			this.add('-item', source, yourItem, '[from] move: Razzia', '[of] ' + target);
		},
		secondary: null,
		target: "normal",
		type: "Bug",
	},
	//Electrode
	electroblast: {
		num: 3025,
		accuracy: 100,
		basePower: 250,
		category: "Special",
		name: "Electroblast",
		desc: "The user harnesses its amassed electricity to create a powerful explosion that damages everything. The user will faint upon using this move.",
		shortDesc: "Hits adjacent Pokemon. The user faints.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, noparentalbond: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Discharge", target);
			this.add('-anim', source, "Explosion", target);
		},
		selfdestruct: "always",
		secondary: null,
		target: "allAdjacent",
		type: "Electric",
	},
	//Cursola
	ghastlywail: {
		num: 3026,
		accuracy: 100,
		basePower: 60,
		category: "Special",
		name: "Ghastly Wail",
		desc: "The user lets out a soulful cry that shakes the target's spirit. If the target is affected by Perish Song, its countdown will be reduced to zero.",
		shortDesc: "Sound move. Reduces target's Perish Count to zero.",
		pp: 5,
		priority: -1,
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Eerie Spell", target);
		},
		secondary: {
			chance: 100,
			onHit(target) {
				if (!target.hp) return;
				let result = false;
				let message = false;
				//Check for existing Perish Count and reduce counter to 1
				if (target.volatiles['perishsong']) {
					target.volatiles['perishsong'].duration = 1;
					this.add('-start', target, 'perish1', '[silent]');
					result = true;
					message = true;
				}
				if (!result) return false;
				if (message) this.add('-message', `${target.name}'s perish count has been reduced!`);
			},
		},
		target: "normal",
		type: "Ghost",
	},
	//Lucario
	aurastorm: {
		num: 3027,
		accuracy: true,
		basePower: 0,
		basePowerCallback(pokemon) {
			const ratio = Math.max(Math.floor(pokemon.hp * 20 / pokemon.maxhp), 1);
			let bp;
			if (ratio <= 1) {
				bp = 130;
			} else if (ratio < 8) {
				bp = 120;
			} else if (ratio < 15) {
				bp = 100;
			} else {
				bp = 70;
			}
			this.debug('BP: ' + bp);
			return bp;
		},
		category: "Special",
		name: "Aura Storm",
		desc: "Calling upon the power of Aura, the user releases a powerful beam of light that always hits its target. This move gains power the less HP the user has. Guaranteed critical hit at 5% HP or below.",
		shortDesc: "Never misses. More power with less HP on user.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, distance: 1, metronome: 1, pulse: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Hyper Beam", target);
		},
		onModifyMove(move, source, target) {
			if (source.hp <= (source.maxhp * 5 / 100)) move.willCrit = true;
		},
		secondary: null,
		target: "any",
		type: "Fighting",
	},
	//Slaking
	procrastinate: {
		num: 3028,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Procrastinate",
		desc: "The user is taken by a sudden surge of laziness and activates its Ability Truant to skip this turn, giving it a chance to attack next turn.",
		shortDesc: "Activates Truant. 50% chance of Atk +1.",
		pp: 10,
		priority: 0,
		flags: {noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Slack Off", target);
		},
		onTry(source, target, move) {
			if (source.ability === 'truant' && source.volatiles['truant']) {
				this.add('-message', `${source.name} is skipping this turn with Truant!`);
				return;
			}
			this.add('-fail', source, 'move: Procrastinate');
			this.hint("The ability Truant is required on the user for this move.");
			return null;
		},
		onAfterMove(pokemon) {
			if (pokemon.removeVolatile('truant')) {
				this.add('cant', pokemon, 'ability: Truant');
			}
		},
		secondary: {
			chance: 50,
			boosts: {
				atk: 1,
			},
		},
		target: "self",
		type: "Normal",
	},
	//Carnivine
	flytrap: {
		num: 3029,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Flytrap",
		desc: "The user munches on the target with its giant mouth. This move is super effective on Bug types and may poison the target.",
		shortDesc: "20% chance of Poison. Super effective against Bug-types.",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Crunch", target);
		},
		onEffectiveness(typeMod, target, type) {
			if (type === 'Bug') return 1;
		},
		onBasePower(basePower, attacker, defender, move) {
			if (defender.hasType('Bug')) {
				return this.chainModify(1.5);
			}
		},
		secondary: {
			chance: 20,
			status: 'poison',
		},
		target: "normal",
		type: "Grass",
	},
	//Durant
	frontguard: {
		num: 3030,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Front Guard",
		desc: "The user solidifies its body and endures an attack with at least 1 HP before switching out. This move's chance of failing rises if used in succession.",
		shortDesc: "Endures 1 move then switches out when hit.",
		pp: 10,
		priority: 4,
		flags: {noassist: 1, failcopycat: 1},
		stallingMove: true,
		volatileStatus: 'frontguard',
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Endure", target);
			return !!this.queue.willAct() && this.runEvent('StallMove', target);
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		condition: {
			duration: 1,
			onStart(target) {
				this.add('-singleturn', target, 'move: Front Guard');
			},
			onDamagePriority: -10,
			onDamage(damage, target, source, effect) {
				if (effect?.effectType === 'Move' && damage >= target.hp) {
					this.add('-activate', target, 'move: Front Guard');
					return target.hp - 1;
				}
			},
			//Switch out process taken from the Eject Button item
			onAfterMoveSecondaryPriority: 2,
			onAfterMoveSecondary(target, source, move) {
				if (source && source !== target && target.hp && move && move.category !== 'Status' && !move.flags['futuremove']) {
					if (!this.canSwitch(target.side) || target.forceSwitchFlag || target.beingCalledBack || target.isSkyDropped()) return;
					if (target.volatiles['commanding'] || target.volatiles['commanded']) return;
					for (const pokemon of this.getAllActive()) {
						if (pokemon.switchFlag === true) return;
					}
					target.switchFlag = true;
					this.add('-end', target, 'move: Front Guard');
				}
			},
		},
		secondary: null,
		target: "self",
		type: "Steel",
	},
	//Dachsbun
	breadflavor: {
		num: 3031,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Bread Flavor",
		desc: "The user makes its foes hungry with a sweet pastry aroma. This move makes all opposing Pokémon take aim only at the user unless their held item is a berry.",
		shortDesc: "Redirects opposing moves to user, except Berry holders.",
		pp: 20,
		priority: 2,
		flags: {noassist: 1, failcopycat: 1},
		volatileStatus: 'breadflavor',
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sweet Scent", target);
		},
		onTry(source) {
			return this.activePerHalf > 1;
		},
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-singleturn', pokemon, 'move: Bread Flavor');
			},
			onFoeRedirectTargetPriority: 1,
			onFoeRedirectTarget(target, source, source2, move) {
				const breadFlavorUser = this.effectState.target;
				if (breadFlavorUser.isSkyDropped()) return;

				if (!source.getItem().isBerry && this.validTarget(breadFlavorUser, source, move.target)) {
					if (move.smartTarget) move.smartTarget = false;
					this.debug("Bread Flavor redirected target of move");
					return breadFlavorUser;
				}
			},
		},
		secondary: null,
		target: "self",
		type: "Fairy",
	},
	//Lanturn
	stunlight: {
		num: 3032,
		accuracy: 95,
		basePower: 55,
		category: "Special",
		name: "Stunlight",
		desc: "The user emits a damaging flash of light that both raises the user's Special Attack stat and lowers opposing Pokémon's Speed stat.",
		shortDesc: "Sp. Atk. +1 to user. Spe -1 to targets.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Flash", target);
		},
		selfBoost: {
			boosts: {
				spa: 1,
			},
		},
		secondary: {
			chance: 100,
			boosts: {
				spe: -1,
			},
		},
		target: "allAdjacentFoes",
		type: "Electric",
	},
	//Orthworm
	pummeling: {
		num: 3033,
		accuracy: 100,
		basePower: 40,
		category: "Physical",
		name: "Pummeling",
		desc: "The user attacks desperately using its tendrils. The less HP the user has, the more times this move hits.",
		shortDesc: "Hits more times with less HP on user (2-5 times).",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bullet Punch", target);
		},
		onModifyMove(move, source, target) {
			if (source.hp <= (source.maxhp * 1 / 4)) move.multihit = 5;
			else if (source.hp <= (source.maxhp * 1 / 2)) move.multihit = 4;
			else if (source.hp <= (source.maxhp * 3 / 4)) move.multihit = 3;
		},
		multihit: 2,
		secondary: null,
		target: "normal",
		type: "Steel",
	},
	//Lokix
	evilkick: {
		num: 3034,
		accuracy: true,
		basePower: 120,
		category: "Physical",
		name: "Evil Kick",
		desc: "A powerful kick that takes the target by surprise and never misses. But if the move is blocked by a move such as Protect, the user takes damage instead.",
		shortDesc: "Never misses. User takes damage if target protects.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "High Jump Kick", target);
		},
		hasCrashDamage: true,
		onMoveFail(target, source, move) {
			this.damage(source.baseMaxhp / 2, source, source, this.dex.conditions.get('High Jump Kick'));
		},
		secondary: null,
		target: "normal",
		type: "Dark",
	},
	//Absol
	badomen: {
		num: 3035,
		accuracy: 100,
		basePower: 85,
		category: "Physical",
		name: "Bad Omen",
		desc: "Sensing incoming danger, the user strikes its foes first with a slash attack. This move only hits targets that are readying an attack.",
		shortDesc: "Hits all foes that are planning to attack.",
		pp: 5,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Night Slash", target);
		},
		//Check every target's planned move to see if they attack. No damage (immune) if no damaging move is planned.
		onTryImmunity(pokemon, source) {
			const action = this.queue.willMove(pokemon);
			const move = action?.choice === 'move' ? action.move : null;
			if (!move || (move.category === 'Status' && move.id !== 'mefirst') || pokemon.volatiles['mustrecharge']) {
				return false;
			}
		},
		secondary: null,
		target: "allAdjacentFoes",
		type: "Dark",
	},
	//Dragonite
	dracoforce: {
		num: 3036,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Dracoforce",
		desc: "The user strikes its target with enough power to remove all of the target's stat changes.",
		shortDesc: "Removes target's stat changes.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fire Punch", target);
		},
		onHit(target) {
			target.clearBoosts();
			this.add('-clearboost', target);
		},
		secondary: null,
		target: "normal",
		type: "Dragon",
	},
	//Gumshoos
	finaldeduction: {
		num: 3037,
		accuracy: 100,
		basePower: 50,
		category: "Physical",
		name: "Final Deduction",
		desc: "If the chosen target has used all of their moves during battle, this move becomes more powerful and cannot be blocked or miss.",
		shortDesc: "If target used all moves: 150 BP, cannot block/miss.",
		pp: 5,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Crunch", target);
		},
		//BP Modifier
		onBasePower(basePower, attacker, defender, move) {
			for (const moveSlot of defender.moveSlots) {
				if (!moveSlot.used) return this.chainModify(1);
			}
			return this.chainModify(3);
		},
		//Attributes modifications
		onModifyMove(move, source, target) {
			let deduction = true; //Variable used to check if the move should get the new attributes
			for (const moveSlot of target.moveSlots) {
				if (!moveSlot.used) deduction = false;
			}
			//If the target has used all of their moves, modify Final Deduction
			if (deduction)
			{
				move.flags['protect'] = false;
				move.accuracy = true;
			}
		},
		//This is for flavor text
		onBeforeMove(pokemon, target, move) {
			let deduction = true;
			for (const moveSlot of target.moveSlots) {
				if (!moveSlot.used) deduction = false;
			}
			if (deduction) this.add('-message', `${pokemon.name} knows all of ${target.name}'s moves! There is no escape!`);
		},
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Seviper
	blackstab: {
		num: 3038,
		accuracy: 100,
		basePower: 70,
		category: "Physical",
		name: "Black Stab",
		desc: "The user stabs its target with its jet-black fangs or tail. This move goes first and may poison the target, but will fail if the target is not preparing an attack.",
		shortDesc: "20% chance of Poison. Goes first. Hits attacking target.",
		pp: 5,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Poison Tail", target);
		},
		onTry(source, target) {
			const action = this.queue.willMove(target);
			const move = action?.choice === 'move' ? action.move : null;
			if (!move || (move.category === 'Status' && move.id !== 'mefirst') || target.volatiles['mustrecharge']) {
				return false;
			}
		},
		secondary: {
			chance: 20,
			status: 'psn',
		},
		target: "normal",
		type: "Poison",
	},
	//Talonflame
	airstrike: {
		num: 3039,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Air Strike",
		desc: "The user delivers an aerial kick using its talons. If the target is in the air, it will be knocked down to the ground.",
		shortDesc: "Makes target grounded.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Aerial Ace", target);
		},
		volatileStatus: 'smackdown',
		secondary: null,
		target: "any",
		type: "Flying",
	},
	//Cacturne
	scarecrow: {
		num: 3040,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Scarecrow",
		desc: "A menacing stance that strikes fear into a foe, forcing it to flee the battlefield. This move goes first but works only on the first turn each time the user enters battle.",
		shortDesc: "Target is forced out. Works only each first active turn.",
		pp: 5,
		priority: 3,
		flags: {reflectable: 1, mirror: 1, bypasssub: 1, allyanim: 1, metronome: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Scary Face", target);
		},
		onTry(source) {
			if (source.activeMoveActions > 1) {
				this.hint("Scarecrow only works on your first turn out.");
				return false;
			}
		},
		onDisableMove(pokemon) {
			if (pokemon.activeMoveActions) {
				pokemon.disableMove('scarecrow');
			}
		},
		forceSwitch: true,
		secondary: null,
		target: "normal",
		type: "Dark",
	},
	//Relicanth (TO FIX: No animation)
	stillwater: {
		num: 3041,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Still Water",
		desc: "The user creates a slow water current with special calming effects. This move nullifies the opposing team's stat boosts for five turns.",
		shortDesc: "Stat boosts for opposing side are ignored for 5 turns.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Safeguard", target);
		},
		sideCondition: 'stillwater',
		condition: {
			duration: 5,
			//Stat boosts nullification
			//onAnyModifyBoost?: (this: Battle, boosts: SparseBoostsTable, pokemon: Pokemon) => SparseBoostsTable | void; //From Unaware ability
			onModifyBoost(boosts, pokemon) {
				const targetCheck = this.activeTarget;
				const activeCheck = this.activePokemon;
				if (targetCheck && activeCheck)
				{
					//When pokemon is getting hit - ignores boosts to Def, SpD & Evasion
					if (targetCheck === pokemon) {
						if (boosts.def && boosts.def > 0) {
							boosts.def = 0;
						}
						if (boosts.spd && boosts.spd > 0) {
							boosts.spd = 0;
						}
						if (boosts.evasion && boosts.evasion > 0) {
							boosts.evasion = 0;
						}
					}
					//When pokemon attacks - ignores boosts to Atk, Def, SpA & Accuracy
					if (activeCheck === pokemon) {
						if (boosts.atk && boosts.atk > 0) {
							boosts.atk = 0;
						}
						if (boosts.def && boosts.def > 0) { //Body Press
							boosts.def = 0;
						}
						if (boosts.spa && boosts.spa > 0) {
							boosts.spa = 0;
						}
						if (boosts.accuracy && boosts.accuracy > 0) {
							boosts.accuracy = 0;
						}
					}
				}
			},
			//This part works but there is no animation or UI text for it
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Still Water');
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 6,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Still Water');
			},
		},
		secondary: null,
		target: "foeSide",
		type: "Water",
	},
	//Thievul
	callingcard: {
		num: 3042,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Calling Card",
		desc: "The user marks its target with a mysterious scented card. During the next turn, any move hitting the target will result in a critical hit.",
		shortDesc: "Guarantees critical hits on target next turn.",
		pp: 10,
		priority: 0,
		flags: {reflectable: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Trump Card", target);
		},
		volatileStatus: 'callingcard',
		condition: {
			noCopy: true, // doesn't get copied by Baton Pass
			duration: 2,
			onTryHit(target, source, move) {
				//This unsures that the guarenteed crit does not activate on the same turn as the calling card proc
				if (target.volatiles['callingcard'].duration === 1) {
					move.critRatio = 5;
				}
			},
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Calling Card');
			},
			onResidualOrder: 23,
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Calling Card', '[silent]');
			},
		},
		secondary: null,
		target: "normal",
		type: "Dark",
	},
	//Articuno
	icestorm: {
		num: 3043,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Ice Storm",
		desc: "The user engulfs its foe in a cold air current that may freeze the target. If Tailwind is in effect for the user, this move hits all opposing Pokémon.",
		shortDesc: "10% chance of Freeze. If Tailwind active: Hits all foes.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Blizzard", target);
		},
		onModifyMove(move, source, target) {
			if (source.side.getSideCondition('tailwind')) {
				move.target = 'allAdjacentFoes';
			}
		},
		secondary: {
			chance: 10,
			status: 'frz',
		},
		target: "normal",
		type: "Ice",
	},
	//Zapdos
	thunderstorm: {
		num: 3044,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Thunder Storm",
		desc: "The user engulfs its foe in an electrifying air current that may paralyse the target. If Tailwind is in effect for the user, this move hits all opposing Pokémon.",
		shortDesc: "10% chance of Paralysis. If Tailwind active: Hits all foes.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Overdrive", target);
		},
		onModifyMove(move, source, target) {
			if (source.side.getSideCondition('tailwind')) {
				move.target = 'allAdjacentFoes';
			}
		},
		secondary: {
			chance: 10,
			status: 'par',
		},
		target: "normal",
		type: "Electric",
	},
	//Moltres
	firestorm: {
		num: 3045,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Fire Storm",
		desc: "The user engulfs its foe in a fierce air current that may burn the target. If Tailwind is in effect for the user, this move hits all opposing Pokémon.",
		shortDesc: "10% chance of Burn. If Tailwind active: Hits all foes.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Heat Wave", target);
		},
		onModifyMove(move, source, target) {
			if (source.side.getSideCondition('tailwind')) {
				move.target = 'allAdjacentFoes';
			}
		},
		secondary: {
			chance: 10,
			status: 'brn',
		},
		target: "normal",
		type: "Fire",
	},
	//Linoone
	linedash: {
		num: 3046,
		accuracy: 100,
		basePower: 50,
		category: "Physical",
		name: "Line Dash",
		desc: "A superfast dash attack that ignores redirection and can hit a target using a move such as Protect or Detect. This also lifts the effects of those moves.",
		shortDesc: "Goes first. Lifts Protect and cannot be redirected.",
		pp: 5,
		priority: 2,
		flags: {contact: 1, mirror: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Take Down", target);
		},
		breaksProtect: true, // Breaking protection implemented in scripts.js
		tracksTarget: true,
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Tyranitar
	landslide: {
		num: 3047,
		accuracy: 100,
		basePower: 140,
		category: "Physical",
		name: "Landslide",
		desc: "The user throws big rocks everywhere, damaging surrounding Pokémon and the battlefield alike. This move removes every hazard from the field, but also hurts the user.",
		shortDesc: "Removes terrain, hazards and screens. Consumes 50% user's HP.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		mindBlownRecoil: true, //This variable actually forces the move to take 50% HP after use. But without it, some interactions break (Protect, Copycat, Spin To Win...).
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Rock Slide", target);
		},
		onAfterHit(target, source, move) {
			if (!move.hasSheerForce && source.hp) {
				const removeAll = [
					'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist', 'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge',
				];
				const sides = [source.side, ...source.side.foeSidesWithConditions()];
				for (const side of sides) {
					for (const sideCondition of removeAll) {
						if (side.removeSideCondition(sideCondition)) {
							this.add('-sideend', side, this.dex.conditions.get(sideCondition).name);
						}
					}
				}
				this.field.clearTerrain();
			}
		},
		onAfterSubDamage(target, source, move) {
			if (!move.hasSheerForce && source.hp) {
				const removeAll = [
					'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist', 'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge',
				];
				const sides = [source.side, ...source.side.foeSidesWithConditions()];
				for (const side of sides) {
					for (const sideCondition of removeAll) {
						if (side.removeSideCondition(sideCondition)) {
							this.add('-sideend', side, this.dex.conditions.get(sideCondition).name);
						}
					}
				}
				this.field.clearTerrain();
			}
		},
		onAfterMove(pokemon, target, move) {
			if (move.mindBlownRecoil && !move.multihit) {
				const hpBeforeRecoil = pokemon.hp;
				this.damage(Math.round(pokemon.maxhp / 3), pokemon, pokemon, this.dex.conditions.get('Landslide'), true); //mindBlownRecoil forces a 50% HP cost instead of the intended 33%
				if (pokemon.hp <= pokemon.maxhp / 2 && hpBeforeRecoil > pokemon.maxhp / 2) {
					this.runEvent('EmergencyExit', pokemon, pokemon);
				}
			}
		},
		secondary: {}, // Sheer Force-boosted
		target: "allAdjacent",
		type: "Rock",
	},
	//Lilligant
	sublimescent: {
		num: 3048,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Sublime Scent",
		desc: "The user releases a rich scent from its rare flower. This move lowers the Attack, Special Attack and evasiveness of all foes.",
		shortDesc: "Lowers foes' Atk and SpA by 1 and evasiveness by 2.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sweet Scent", target);
		},
		boosts: {
			atk: -1,
			spa: -1,
			evasion: -2,
		},
		secondary: null,
		target: "allAdjacentFoes",
		type: "Grass",
	},
	//Darmanitan
	burningwill: {
		num: 3049,
		accuracy: 100,
		basePower: 200,
		category: "Physical",
		name: "Burning Will",
		desc: "The user gathers its willpower in one desperate move. This move goes first and inflicts damage using the Attack or Sp. Atk stat—whichever is higher, but the user will faint.",
		shortDesc: "Goes first. Becomes Special if SpA > Atk. User faints.",
		pp: 5,
		priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1, noparentalbond: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Overheat", target);
		},
		selfdestruct: "always",
		onModifyMove(move, pokemon) {
			if (pokemon.getStat('spa', false, true) > pokemon.getStat('atk', false, true)) move.category = 'Special';
		},
		secondary: null,
		target: "allAdjacent",
		type: "Fire",
	},
	//Greedent
	berrysnack: {
		num: 3050,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Berry Snack",
		desc: "The user picks a Berry from its secret stash and eats it immediately to get its benefits. The berry can also be given to an ally on the field.",
		shortDesc: "Target eats a random berry immediately.",
		pp: 10,
		priority: 1,
		flags: {metronome: 1, noassist: 1, failcopycat: 1, failmimic: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Stuff Cheeks", target);
		},
		onHit(target, source, effect) {
			//Prepare the list of random berries
			//Default berry pool: Leppa/Oran/Lum/Sitrus/stat-boosting berries
			let numList = [154,155,157,158,201,202,203,204,205,207];
			//If target is affected by status, add healing berry to the pool
			if (target.status) {
				switch (target.status) {
				case 'par':
					numList.push(149);
					break;
				case 'slp':
					numList.push(150);
					break;
				case 'psn':
				case 'tox':
					numList.push(151);
					break;
				case 'brn':
					numList.push(152);
					break;
				case 'frz':
					numList.push(153);
					break;
				}
			}
			if (target.volatiles['confusion']) { numList.push(156); }
			//If target is missing HP, add pinch berries to the pool
			if (!target.volatiles['healblock'] && target.hp < target.maxhp) { numList.push(159,160,161,162,163); }
			//If target has no boosted critical ratio, add Lansat berry to the pool
			if (!target.volatiles['focusenergy']) { numList.push(206) }
			//Pick a random berry from the created pool (taken from Metronome)
			const berries = this.dex.items.all().filter(item => (
				item.isBerry &&
				item.gen !== 2 &&
				numList.includes(item.num)
			));
			let randomBerry = '';
			if (berries.length) {
				berries.sort((a, b) => a.num - b.num);
				randomBerry = this.sample(berries).id;
			}
			if (!randomBerry) return false;
			//Eat the random berry (taken from Pluck)
			const chosenBerry = this.dex.items.get(randomBerry);
			this.add('-message', `${target.name} is snacking on a ${chosenBerry.name}!`);
			if (this.singleEvent('Eat', chosenBerry, null, target, null, null)) {
				this.runEvent('EatItem', target, null, null, chosenBerry);
				if (chosenBerry.id === 'leppaberry') target.staleness = 'external';
			}
			if (chosenBerry.onEat) target.ateBerry = true;
		},
		secondary: null,
		target: "adjacentAllyOrSelf",
		type: "Normal",
	},
	//Passimian
	touchdown: {
		num: 3051,
		accuracy: 100,
		basePower: 65,
		basePowerCallback(pokemon, target, move) {
			if (target.hurtThisTurn) {
				this.debug('BP doubled on damaged target');
				return move.basePower * 2;
			}
			return move.basePower;
		},
		category: "Physical",
		name: "Touchdown",
		desc: "The user throws a projectile at the target to lower their defense. If the target was hurt this turn, it will opt for a stronger throw with double the power.",
		shortDesc: "Def -1 on target. Damage *2 if target is hurt this turn.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Egg Bomb", target);
		},
		secondary: {
			chance: 100,
			boosts: {
				def: -1,
			},
		},
		target: "normal",
		type: "Fighting",
	},
	//Cloyster
	costlyescape: {
		num: 3052,
		accuracy: 100,
		basePower: 0,
		category: "Physical",
		name: "Costly Escape",
		desc: "The user launches a Pearl as a projectile from its shell and switch places with a party Pokemon. The power of the move varies and the target gains a Pearl, Big Pearl or Pearl String.",
		shortDesc: "Hits 1 or 3 times. User switches out.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Pay Day", target);
		},
		onModifyMove(move, pokemon) {
			const i = this.random(30);
			if (i < 10 || pokemon.hasAbility('skilllink')) {
				move.basePower = 30;
				move.multihit = 3;
			} else if (i < 20) {
				move.basePower = 80;
			} else {
				move.basePower = 60;
			}
		},
		onAfterHit(target, source, move) {
			//Give a Pearl item (taken from Bestow)
			if (target.item) { //Item check on target
				return false;
			}
			let pearlNum = 581; //Big Nugget by default (Pearls were not on default Showdown)
			switch (move.basePower) {
			case 30:
				pearlNum = 9002; //Pearl String
				break;
			case 80:
				pearlNum = 9001; //Big Pearl
				break;
			case 60:
				pearlNum = 9000; //Pearl
				break;
			}
			const pearlItem = this.dex.items.all().filter(item => (item.num === pearlNum));
			let logicPearl = '';
			logicPearl = this.sample(pearlItem).id;
			if (!logicPearl) return false;
			const chosenPearl = this.dex.items.get(logicPearl);
			target.setItem(chosenPearl);
			this.add('-item', target, chosenPearl, '[from] move: Costly Escape');
		},
		selfSwitch: true,
		secondary: null,
		target: "normal",
		type: "Water",
	},
	//Mantine
	airsurf: {
		num: 3053,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Air Surf",
		desc: "The user evades all moves by surfing in the air. An attacking move blocked raises the user's Special Attack while status moves blocked raise Speed.",
		shortDesc: "Protects from all moves. Boosts SpA or Spe on block.",
		pp: 10,
		priority: 4,
		flags: {gravity: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		stallingMove: true,
		volatileStatus: 'airsurf',
		onPrepareHit(pokemon) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Gust", pokemon);
			return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		condition: {
			duration: 1,
			onStart(target) {
				this.add('-singleturn', target, 'move: Protect');
			},
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (!move.flags['protect']) {
					if (['gmaxoneblow', 'gmaxrapidflow'].includes(move.id)) return;
					if (move.isZ || move.isMax) target.getMoveHitData(move).zBrokeProtect = true;
					return;
				}
				if (move.smartTarget) {
					move.smartTarget = false;
				} else {
					this.add('-activate', target, 'move: Protect');
				}
				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				if (move.category !== 'Status') {
					this.boost({spa: 1}, target, target, this.dex.getActiveMove("Air Surf"));
				}
				else { this.boost({spe: 1}, target, target, this.dex.getActiveMove("Air Surf")); }
				return this.NOT_FAIL;
			},
		},
		secondary: null,
		target: "self",
		type: "Flying",
	},
	//Leavanny
	tailormade: {
		num: 3054,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Tailor-Made",
		desc: "Using a coat of leaves, the user greatly raises the Special Defense stat of itself or an ally on the field. The move also changes the target's Ability to Overcoat.",
		shortDesc: "SpD +2. Target's ability changed to Overcoat.",
		pp: 10,
		priority: 0,
		flags: {bypasssub: 1, allyanim: 1, snatch: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grass Knot", target);
		},
		//Apply buff and change target's ability
		onHit(target, source, move) {
			//If the buff did not land, no ability change
			const success = this.boost({spd: 2}, target, source);
			if (!success) { return; }
			//Ability change to Overcoat - Except if the ability cannot be changed or is already Overcoat
			if (target.getAbility().flags['cantsuppress'] || target.ability === 'overcoat') { return; }
			const oldAbility = target.setAbility('overcoat');
			if (oldAbility) {
				this.add('-ability', target, 'Overcoat', '[from] move: Tailor-Made');
				return;
			}
			return oldAbility as false | null;
		},
		secondary: null,
		target: "adjacentAllyOrSelf",
		type: "Grass",
	},
	//Basculegion
	abyssalboost: {
		num: 3055,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Abyssal Boost",
		desc: "The user gets help from its fallen comrades and increases its speed. The more defeated allies there are in the user's party, the greater the boost.",
		shortDesc: "Spe +X to user (X = KO allies x2).",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grudge", target);
		},
		onModifyMove(move, pokemon, target) {
			const stack = 2*pokemon.side.totalFainted;
			if (stack > 0 && stack <= 6) {
				move.boosts = {
					spe: stack,
				};
			}
			else if (stack > 6) {
				move.boosts = {
					spe: 6,
				};
			}
			else move.boosts = {};
		},
		onTry(source) {
			if (source.side.totalFainted == 0) {
				this.hint("Abyssal Boost only works with KO allies on the user's team.");
				return false;
			}
		},
		secondary: null,
		target: "self",
		type: "Ghost",
	},
	//Bewear
	bighug: {
		num: 3056,
		accuracy: 90,
		basePower: 80,
		category: "Physical",
		name: "Big Hug",
		desc: "The user catches the target and gives it a big hug that inflicts damage for four to five turns.",
		shortDesc: "Binds the target for 4-5 turns.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bind", target);
		},
		volatileStatus: 'partiallytrapped',
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Diggersby
	topple: {
		num: 3057,
		accuracy: 100,
		basePower: 65,
		category: "Physical",
		name: "Topple",
		desc: "The user repeatedly stomps the ground to topple and damage opposing Pokémon. This move reduces the target's Defense stat and may remove their held items.",
		shortDesc: "Hits adj. foes. Def -1 and 30% chance of Knock Off on foes.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bulldoze", target);
		},
		onAfterHit(target, source) {
			if (source.hp) {
				const item = target.takeItem();
				const i = this.random(100);
				if (item && i < 30) {
					this.add('-enditem', target, item.name, '[from] move: Topple', '[of] ' + source);
				}
			}
		},
		secondary: {
			chance: 100,
			boosts: {
				def: -1,
			},
		},
		target: "allAdjacentFoes",
		type: "Ground",
	},
	//Slowbro
	shellreaction: {
		num: 3058,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Shell Reaction",
		desc: "One bite of the Shellder on the tail compels Slowbro to randomly use one of its moves. This move can also be used while the user is affected by Sleep or Taunt.",
		shortDesc: "Calls a move from another slot. Can be used in Slp or Taunt.",
		pp: 10,
		priority: 0,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
		sleepUsable: true,
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bite", target);
			this.add('-anim', source, "Nasty Plot", target);
		},
		onTry(source, target, move) {
			//Only Slowbro in its base form or Mega form can use this move
			if (source.species.name === 'Slowbro' || source.species.name === 'Slowbro-Mega') {
				//Special message if Slowbro is affected by a status that Shellder can ignore
				//Interactions with Taunt are handled within the move itself
				if (source.status['slp'] || source.volatiles['taunt']) {
					this.add('-message', `${source.name} can use its move thanks to the Shellder on its tail!`);
					return;
				}
				//If no status, return with no message
				return;
			}
			this.hint("Only a Pokemon whose form is Slowbro (base form) or its Mega-Evolution can use this move.");
			/*if (source.species.name === 'Slowbro-Galar') {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Shell Reaction', '[forme]');
				return null;
			}*/
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Shell Reaction');
			return null;
		},
		onHit(pokemon) {
			const moves = [];
			for (const moveSlot of pokemon.moveSlots) {
				const moveid = moveSlot.id;
				if (!moveid) continue;
				const move = this.dex.moves.get(moveid);
				if (move.flags['nosleeptalk'] || move.flags['charge'] || (move.isZ && move.basePower !== 1) || move.isMax) {
					continue;
				}
				moves.push(moveid);
			}
			let randomMove = '';
			if (moves.length) randomMove = this.sample(moves);
			if (!randomMove) {
				return false;
			}
			this.actions.useMove(randomMove, pokemon);
		},
		callsMove: true,
		secondary: null,
		target: "self",
		type: "Psychic",
	},
	//Lickilicky
	tastetest: {
		num: 3059,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Taste Test",
		desc: "The user gives a nasty lick to restore its HP by the same amount as the target's highest stat, which is then lowered by one stage.",
		shortDesc: "Heals user by target's highest stat. -1 on that stat on target.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, heal: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Lick", target);
		},
		onHit(target, source) {
			const atk = target.getStat('atk', false, true);
			const def = target.getStat('def', false, true);
			const spa = target.getStat('spa', false, true);
			const spd = target.getStat('spd', false, true);
			const spe = target.getStat('spe', false, true);
			const higherStat = Math.max(atk, def, spa, spd, spe);
			//Before healing, reduce the highest stat. If that highest stat is already at -6, the move fails.
			let success = false; //default value is false
			switch (higherStat) {
			case atk:
				if (target.boosts.atk === -6) return false;
				success = this.boost({atk: -1}, target, source, null, false, true);
				break;
			case def:
				if (target.boosts.def === -6) return false;
				success = this.boost({def: -1}, target, source, null, false, true);
				break;
			case spa:
				if (target.boosts.spa === -6) return false;
				success = this.boost({spa: -1}, target, source, null, false, true);
				break;
			case spd:
				if (target.boosts.spd === -6) return false;
				success = this.boost({spd: -1}, target, source, null, false, true);
				break;
			case spe:
				if (target.boosts.spe === -6) return false;
				success = this.boost({spe: -1}, target, source, null, false, true);
				break;
			default: //Failsafe if no equivalence was found somehow
				return false;
			}
			return !!(this.heal(higherStat, source, target) || success);
		},
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Gengar
	shadowcreep: {
		num: 3060,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Shadow Creep",
		desc: "The user hides in the shadow of its target to scare it with a frightening smile. This move steal the targets stat boosts.",
		shortDesc: "Steals target's stat boosts.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, allyanim: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Scary Face", target);
		},
		onHit(target, source) {
			this.add('-message', `${source.name} stole all of ${target.name} stat boosts!`);
		},
		stealsBoosts: true,
		// Boost stealing implemented in scripts.js
		secondary: null,
		target: "normal",
		type: "Ghost",
	},
	//Ledian
	superstarcombo: {
		num: 3061,
		accuracy: 100,
		basePower: 20,
		category: "Physical",
		name: "Superstar Combo",
		desc: "The user throws quick punches in droves, hitting its target seven to ten times in a row.",
		shortDesc: "Hits 7-10 times.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Comet Punch", target);
		},
		onModifyMove(move, pokemon, target) {
			//Loaded Dice is hard-coded, gotta adjust the multi-hits here
			if (pokemon.item = this.dex.items.all().filter(item => (item.num === 1886))) { //Loaded Dice check
				move.multihit = [9, 10];
			}
		},
		multihit: [7, 10],
		secondary: null,
		target: "normal",
		type: "Bug",
	},
	//Ampharos
	lightburst: {
		num: 3062,
		accuracy: 95,
		basePower: 85,
		category: "Special",
		name: "Light Burst",
		desc: "The user charges electricity into a single point and makes it explode. The resulting light makes attacks from allies more accurate, while foes may be blinded by it.",
		shortDesc: "Acc +1 to user and allies. 30% chance of Acc -1 to targets.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Discharge", target);
		},
		secondary: {
			chance: 30,
			boosts: {
				accuracy: -1,
			},
		},
		onAfterMove(source, target, move) {
			for (const pokemon of source.alliesAndSelf()) {
				this.boost({accuracy: 1}, pokemon);
			}
		},
		target: "allAdjacentFoes",
		type: "Electric",
	},
	//Scrafty
	holdup: {
		num: 3063,
		accuracy: 100,
		basePower: 55,
		basePowerCallback(pokemon, target, move) {
			//Target can't move (Must recharge, Switched in, Hasn't moved yet) OR has moved but used a status move (except Me First)
			if (target.volatiles['mustrecharge'] || target.newlySwitched || this.queue.willMove(target)
			|| (!this.queue.willMove(target) && target.lastMoveUsed.category === 'Status' && target.lastMoveUsed.id !== 'mefirst')) {
				this.debug('BP doubled on passive target (did not use a move or used a status move)');
				return move.basePower * 2;
			}
			//Target used an offensive move
			this.debug('Normal BP on offensive targets');
			return move.basePower;
		},
		category: "Physical",
		name: "Hold-Up",
		desc: "The user pressures its opponent to fight by using force. This move deals more damage if the target has not used an offensive move during the turn.",
		shortDesc: "BP*2 if target did not use an offensive move.",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Thrash", target);
		},
		secondary: null,
		target: "normal",
		type: "Dark",
	},
	//Escavalier
	armorlance: {
		num: 3064,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Armor Lance",
		desc: "The user first sets up its armor, and then attacks the target with its lance. During the preparation, the Pokemon takes half the damage from every attack it receives.",
		shortDesc: "Attacks at end of turn. Damage taken /2 during the turn.",
		pp: 5,
		priority: -3,
		flags: {contact: 1, protect: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Megahorn", target);
		},
		priorityChargeCallback(pokemon) {
			pokemon.addVolatile('armorlance');
		},
		condition: {
			noCopy: true,
			onStart(pokemon) {
				this.attrLastMove('[still]');
				this.add('-anim', pokemon, "Iron Defense", pokemon);
				this.add('-singlemove', pokemon, 'Armor Lance');
			},
			onSourceModifyDamage() {
				return this.chainModify(0.5);
			},
			onBeforeMovePriority: 100,
			onBeforeMove(pokemon) {
				this.debug('removing Armor Lance buff before attack');
				pokemon.removeVolatile('armorlance');
			},
		},
		secondary: null,
		target: "normal",
		type: "Steel",
	},
	//Eiscue
	iceblock: {
		num: 3065,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Ice Block",
		desc: "The user reinforces its Ice Face by making it colder. This move goes first and boosts the user's Defense and Special Defense, but only if the user's Ice Face is intact.",
		shortDesc: "Goes first. Def +1 and SpD +1. Ice Face Eiscue only.",
		pp: 10,
		priority: 1,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Iron Defense", target);
		},
		onTry(source, target, move) {
			//Only Eiscue with its Ice Face can use this move
			if (source.species.name === 'Eiscue') {
				return;
			}
			if (source.species.name === 'Eiscue-Noice') {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Ice Block', '[forme]');
				this.add('-message', `${source.name} cannot use Ice Block without its Ice Face!`);
				return null;
			}
			this.hint("Only a Pokemon whose form is Eiscue (Ice Face) can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Ice Block');
			return null;
		},
		boosts: {
			def: 1,
			spd: 1,
		},
		secondary: null,
		target: "self",
		type: "Ice",
	},
	//Mawile
	chompchomp: {
		num: 3066,
		accuracy: 95,
		basePower: 50,
		category: "Physical",
		name: "Chomp-Chomp",
		desc: "The user gnaws on its target with its powerful jaw. This move hits two times.",
		shortDesc: "Hits 2 times.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Crunch", target);
		},
		multihit: 2,
		secondary: null,
		target: "normal",
		type: "Fairy",
	},
	//Claydol
	gyropulse: {
		num: 3067,
		accuracy: 100,
		basePower: 65,
		category: "Special",
		name: "Gyro-Pulse",
		desc: "The user's body spins to gather energy for its beam attack. This move lowers opposing Pokémon's Special Defense and eliminates the effects of such moves as Bind, Wrap, and Leech Seed.",
		shortDesc: "Removes binding effects and hazards for user. SpD -1 to targets.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, pulse: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Gyro Ball", target);
		},
		onAfterHit(target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Gyro-Pulse', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Gyro-Pulse', '[of] ' + pokemon);
					}
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		onAfterSubDamage(damage, target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Rapid Spin', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Rapid Spin', '[of] ' + pokemon);
					}
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		secondary: {
			chance: 100,
			boosts: {
				spd: -1,
			},
		},
		target: "allAdjacentFoes",
		type: "Psychic",
	},
	//Delcatty
	carteblanche: {
		num: 3068,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Carte Blanche",
		desc: "The user is given free rein to do what it wants. It may randomly support its team, attack or distract a foe, or do nothing.",
		shortDesc: "Goes first. May support allies, disrupt a foe, or fail.",
		pp: 5,
		priority: 5,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Nasty Plot", target);
		},
		//The effects of the move are decided here by a random value
		onModifyMove(move, pokemon, target) {
			const i = this.random(5);
			switch (i) {
			case 1: //Effect 1: Heals itself and allies
				move.target = 'allies';
				move.heal = [1, 2];
				break;
			case 2: //Effect 2: Boosts Def. and SpD for itself and allies
				move.target = 'allies';
				move.boosts = {
					def: 1,
					spd: 1,
				};
				break;
			case 3: //Effect 3: Inflicts flinch on a foe
				move.target = 'randomNormal';
				move.volatileStatus = 'flinch';
				break;
			case 4: //Effect 4: User attacks a foe (20 BP, 9 hits)
				move.category = 'Physical';
				move.target = 'randomNormal';
				move.basePower = 20;
				move.multihit = 9;
				break;
			default: //If i = 0 or any other value somehow, the move does nothing!
				move.secondary = null;
				break;
			}
		},
		//Special messages depending on the move effects and target
		onTryHit(target, source, move) {
			if (target === source) //Messages for self
			{
				if (move.heal || move.boosts)
				{
					this.add('-message', `${source.name} is practicing self-care!`);
				}
				else this.add('-message', `${source.name} is distracted! Its move did nothing!`);
			}
			else
			{
				if (target.isAlly(source)) //Messages for allies
				{
					this.add('-message', `${source.name} is providing support for ${target.name}!`);
				}
				else //Messages for foes
				{
					if (move.basePower > 0)
					{
						this.add('-message', `${source.name} suddenly attacks ${target.name}!`);
					}
					else this.add('-message', `${source.name} distracts ${target.name} with a bluff!`);
				}
			}
		},
		secondary: null,
		target: "self",
		type: "Normal",
	},
	//Florges (TO FIX: No animation)
	magicgarden: {
		num: 3069,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Magic Garden",
		desc: "The user grows magical flowers to boost the stats of itself and its allies on the field. The type of boost changes depending on the active terrain.",
		shortDesc: "Boosts ally stats 5 turns depending on active terrain.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grassy Terrain", target);
		},
		sideCondition: 'whiteflowergarden',
		onModifyMove(move, pokemon) {
			if (this.field.isTerrain('')) return;
			switch (this.field.terrain) {
			case 'electricterrain':
				move.sideCondition = 'yellowflowergarden';
				break;
			case 'grassyterrain':
				move.sideCondition = 'orangeflowergarden';
				break;
			case 'mistyterrain':
				move.sideCondition = 'blueflowergarden';
				break;
			case 'psychicterrain':
				move.sideCondition = 'redflowergarden';
				break;
			}
		},
		secondary: null,
		target: "allySide",
		type: "Grass",
	},
	//Side conditions for Magic Garden. These moves are NOT learned by anyone.
	whiteflowergarden: {
		num: 3070,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "White Flower Garden",
		desc: "The user grows magical flowers to boost the Atk stat of itself and its allies on the field.",
		shortDesc: "Boosts party Atk by 50% for 5 turns.",
		pp: 1,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grassy Terrain", target);
		},
		sideCondition: 'whiteflowergarden',
		condition: {
			duration: 4,
			//This part works but there is no animation or UI text for it
			onSideStart(side, source) {
				this.add('-sidestart', side, 'move: White Flower Garden', '[silent]');
				this.add('-message', `Magical white flowers boosted the Attack of ${source.name}'s team!`);
			},
			onModifyAtk(atk, pokemon) {
				return this.chainModify(1.5);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 6,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: White Flower Garden');
				this.add('-message', `The white flowers wilted away.`);
			},
		},
		secondary: null,
		target: "allySide",
		type: "Grass",
	},
	orangeflowergarden: {
		num: 3071,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Orange Flower Garden",
		desc: "The user grows magical flowers to boost the Def stat of itself and its allies on the field.",
		shortDesc: "Boosts party Def by 50% for 5 turns.",
		pp: 1,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grassy Terrain", target);
		},
		sideCondition: 'orangeflowergarden',
		condition: {
			duration: 4,
			//This part works but there is no animation or UI text for it
			onSideStart(side, source) {
				this.add('-sidestart', side, 'move: Orange Flower Garden', '[silent]');
				this.add('-message', `Magical orange flowers boosted the Defense of ${source.name}'s team!`);
			},
			onModifyDef(def, pokemon) {
				return this.chainModify(1.5);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 6,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Orange Flower Garden');
				this.add('-message', `The orange flowers wilted away.`);
			},
		},
		secondary: null,
		target: "allySide",
		type: "Grass",
	},
	redflowergarden: {
		num: 3072,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Red Flower Garden",
		desc: "The user grows magical flowers to boost the SpA stat of itself and its allies on the field.",
		shortDesc: "Boosts party SpA by 50% for 5 turns.",
		pp: 1,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grassy Terrain", target);
		},
		sideCondition: 'redflowergarden',
		condition: {
			duration: 4,
			//This part works but there is no animation or UI text for it
			onSideStart(side, source) {
				this.add('-sidestart', side, 'move: Red Flower Garden', '[silent]');
				this.add('-message', `Magical red flowers boosted the Special Attack of ${source.name}'s team!`);
			},
			onModifySpA(spa, pokemon) {
				return this.chainModify(1.5);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 6,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Red Flower Garden');
				this.add('-message', `The red flowers wilted away.`);
			},
		},
		secondary: null,
		target: "allySide",
		type: "Grass",
	},
	blueflowergarden: {
		num: 3073,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Blue Flower Garden",
		desc: "The user grows magical flowers to boost the SpD stat of itself and its allies on the field.",
		shortDesc: "Boosts party SpD by 50% for 5 turns.",
		pp: 1,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grassy Terrain", target);
		},
		sideCondition: 'blueflowergarden',
		condition: {
			duration: 4,
			//This part works but there is no animation or UI text for it
			onSideStart(side, source) {
				this.add('-sidestart', side, 'move: Blue Flower Garden', '[silent]');
				this.add('-message', `Magical blue flowers boosted the Special Defense of ${source.name}'s team!`);
			},
			onModifySpA(spd, pokemon) {
				return this.chainModify(1.5);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 6,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Blue Flower Garden');
				this.add('-message', `The blue flowers wilted away.`);
			},
		},
		secondary: null,
		target: "allySide",
		type: "Grass",
	},
	yellowflowergarden: {
		num: 3074,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Yellow Flower Garden",
		desc: "The user grows magical flowers to boost the Spe stat of itself and its allies on the field.",
		shortDesc: "Doubles party Speed stat for 5 turns.",
		pp: 1,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Grassy Terrain", target);
		},
		sideCondition: 'yellowflowergarden',
		condition: {
			duration: 4,
			//This part works but there is no animation or UI text for it
			onSideStart(side, source) {
				this.add('-sidestart', side, 'move: Yellow Flower Garden', '[silent]');
				this.add('-message', `Magical yellow flowers boosted the Speed of ${source.name}'s team!`);
			},
			onModifySpA(spd, pokemon) {
				return this.chainModify(2);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 6,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Yellow Flower Garden');
				this.add('-message', `The yellow flowers wilted away.`);
			},
		},
		secondary: null,
		target: "allySide",
		type: "Grass",
	},
	//Chesnaught
	burbash: {
		num: 3075,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Bur Bash",
		desc: "The user delivers a heavy blow that may lower the target's Defense stat. The spiny shell used for the move protects the user from direct contact with the target.",
		shortDesc: "No contact. 10% chance of Def -1 on target.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Needle Arm", target);
		},
		secondary: {
			chance: 10,
			boosts: {
				def: -1,
			},
		},
		target: "normal",
		type: "Grass",
	},
	//Delphox
	pyromancy: {
		num: 3076,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Pyromancy",
		desc: "After charging up, the user increases its Special Attack, Special Defense and Speed. Making direct contact with the Pokémon while it's charging results in a burn.",
		shortDesc: "SpA +2, SpD +1, Spe +1 at end of turn. Burns any Pokémon that makes contact.",
		pp: 10,
		priority: -3,
		flags: {failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fire Spin", target);
		},
		priorityChargeCallback(pokemon) {
			pokemon.addVolatile('pyromancy');
		},
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-singleturn', pokemon, 'move: Pyromancy');
			},
			onHit(target, source, move) {
				if (this.checkMoveMakesContact(move, source, target)) {
					source.trySetStatus('brn', target);
				}
			},
		},
		// FIXME: onMoveAborted(pokemon) {pokemon.removeVolatile('pyromancy')}, (taken from Beak Blast)
		onAfterMove(pokemon) {
			pokemon.removeVolatile('pyromancy');
		},
		boosts: {
			spa: 2,
			spd: 1,
			spe: 1,
		},
		secondary: null,
		target: "self",
		type: "Fire",
	},
	//Malamar
	revolution: {
		num: 3077,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Revolution",
		desc: "The user creates a bizarre area in which Pokémon stat changes are reversed for five turns. Pokémon with the ability Contrary are not affected.",
		shortDesc: "Inverse all occuring stat changes for 5 turns.",
		pp: 10,
		priority: 0,
		flags: {mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Wonder Room", target);
		},
		pseudoWeather: 'revolution',
		condition: {
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Revolution');
					return 7;
				}
				return 5;
			},
			onChangeBoost(boost, target, source, effect) {
				if (effect && effect.id === 'zpower') return;
				if (target.hasAbility('contrary')) return;
				let i: BoostID;
				for (i in boost) {
					boost[i]! *= -1;
				}
			},
			onFieldStart(target, source) {
				if (source?.hasAbility('persistent')) {
					this.add('-fieldstart', 'move: Revolution', '[of] ' + source, '[persistent]');
				} else {
					this.add('-fieldstart', 'move: Revolution', '[of] ' + source);
				}
				this.add('-message', `A Revolution started on the battlefield!`);
			},
			onFieldRestart(target, source) {
				this.field.removePseudoWeather('revolution');
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 5,
			onFieldEnd() {
				this.add('-fieldend', 'move: Revolution');
			},
		},
		secondary: null,
		target: "all",
		type: "Psychic",
	},
	//Victreebel
	acidambush: {
		num: 3078,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Acid Ambush",
		desc: "The user releases sweet-scented acid from its mouth to attract opposing Pokemon attacks to itself. The acid suppresses an attacker's Ability on contact.",
		shortDesc: "Redirects opposing moves to user. Suppresses attacker's ability on contact.",
		pp: 15,
		priority: 2,
		flags: {noassist: 1, failcopycat: 1},
		volatileStatus: 'acidambush',
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sweet Scent", target);
			this.add('-anim', source, "Toxic", target);
		},
		//Removed the failure if used in Singles
		/*onTry(source) {
			return this.activePerHalf > 1;
		},*/
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-singleturn', pokemon, 'move: Acid Ambush');
			},
			onHit(target, source, move) {
				if (this.checkMoveMakesContact(move, source, target)) {
					source.addVolatile('gastroacid');
				}
			},
			onFoeRedirectTargetPriority: 1,
			onFoeRedirectTarget(target, source, source2, move) {
				if (!this.effectState.target.isSkyDropped() && this.validTarget(this.effectState.target, source, move.target)) {
					if (move.smartTarget) move.smartTarget = false;
					this.debug("Acid Ambush redirected target of move");
					return this.effectState.target;
				}
			},
		},
		secondary: null,
		target: "self",
		type: "Poison",
	},
	//Wobbuffet
	respite: {
		num: 3079,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Respite",
		desc: "This move usually goes last, but if the user did not take direct damage during the turn, it will recover its HP and cure itself from its status condition.",
		shortDesc: "Heals all HP at end of turn unless user gets hit.",
		pp: 5,
		priority: -6,
		flags: {heal: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		heal: [1, 1],
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Recover", target);
		},
		priorityChargeCallback(pokemon) {
			pokemon.addVolatile('focuspunch');
		},
		beforeMoveCallback(pokemon) {
			if (pokemon.volatiles['focuspunch']?.lostFocus) {
				this.add('cant', pokemon, 'Respite', 'Respite');
				return true;
			}
		},
		onHit(pokemon) {
			pokemon.cureStatus();
		},
		secondary: null,
		target: "self",
		type: "Psychic",
	},
	//Sandaconda
	siroccoshot: {
		num: 3080,
		accuracy: 100,
		basePower: 95,
		category: "Physical",
		name: "Sirocco Shot",
		desc: "The user shoots its target with a bullet made of sharp sand. During a sandstorm, this move has a chance to lower the target's Accuracy.",
		shortDesc: "50% chance of Acc. -1 on target during Sandstorm.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Rock Blast", target);
		},
		onModifyMove(move, pokemon, target) {
			if (target && ['sandstorm'].includes(target.effectiveWeather())) {
				move.secondaries = [];
				move.secondaries.push({
					chance: 50,
					boosts: {
						accuracy: -1,
					},
				});
			}
		},
		secondary: null,
		target: "normal",
		type: "Ground",
	},
	//Heliolisk
	solarcharge: {
		num: 3081,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Solar Charge",
		desc: "The user absorbs sunlight to boost its Special Attack and Speed stats. Under sunny weather, this move also boost the power of their next Electric-type move.",
		shortDesc: "SpA and Spe +1. If Sun is active: Charge effect.",
		pp: 20,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Charge", target);
		},
		onModifyMove(move, pokemon, target) {
			if (['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather())) {
				move.volatileStatus = 'charge';
			} 
		},
		boosts: {
			spa: 1,
			spe: 1,
		},
		secondary: null,
		target: "self",
		type: "Electric",
	},
	//Bronzong
	belltoll: {
		num: 3082,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Bell Toll",
		desc: "The user calls forth rain clouds with the tolling of a bell before switching places with a party Pokémon in waiting. This summons rain for five turns.",
		shortDesc: "Calls Rain for 5 turns. User switches out.",
		pp: 10,
		priority: 0,
		flags: {},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Metal Sound", target);
		},
		weather: 'RainDance',
		selfSwitch: true,
		secondary: null,
		target: "all",
		type: "Steel",
	},
	//Beartic
	iceclaw: {
		num: 3082,
		accuracy: 95,
		basePower: 85,
		category: "Physical",
		name: "Ice Claw",
		desc: "The user uses its frost breath on its paws to attack with frozen claws. Under snow or rain, this move will land a critical hit.",
		shortDesc: "If Rain or Snow is active: Critical Hit.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Metal Claw", target);
		},
		onModifyMove(move, pokemon, target) {
			if (['raindance', 'primordialsea', 'hail', 'snow'].includes(pokemon.effectiveWeather())) {
				move.willCrit = true;
			} 
		},
		secondary: null,
		target: "normal",
		type: "Ice",
	},
	//Castform - All forms
	meteoforce: {
		num: 3083,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Meteo Force",
		desc: "This move calls upon the power of the atmosphere. It changes greatly depending on Castform's form and the current weather.",
		shortDesc: "Heals 50% HP or uses a spread move depending on Castform's form.",
		pp: 5,
		priority: 0,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Geomancy", target);
		},
		onModifyMove(move, pokemon) { //Meteo Force targets changes depending on Castform's current form
			if (pokemon.species.name === 'Castform-Sunny' || pokemon.species.name === 'Castform-Rainy' || pokemon.species.name === 'Castform-Snowy') {
				move.target = 'allAdjacentFoes';
			}
		},
		onTryHit(target, pokemon) { //Meteo Force move cast changes depending on Castform's current form
			let move = 'recover';
			if (pokemon.species.name === 'Castform-Sunny') {
				move = 'scorchingheat';
			} else if (pokemon.species.name === 'Castform-Rainy') {
				move = 'rainstorm';
			} else if (pokemon.species.name === 'Castform-Snowy') {
				move = 'whiteout';
			}
			this.actions.useMove(move, pokemon, target);
			return null;
		},
		callsMove: true,
		secondary: null,
		target: "self",
		type: "Normal",
	},
	//Castform-Sunny
	scorchingheat: {
		num: 3084,
		accuracy: 150,
		basePower: 100,
		category: "Special",
		name: "Scorching Heat",
		desc: "A powerful blast of heat that deals damage to opposing Pokémon and may burn them. This move will eliminate all effects of harsh sunlight after use.",
		shortDesc: "Meteo Force move. 30% chance of Burn. Ends Harsh Sunlight.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sunny Day", target);
			this.add('-anim', source, "Heat Wave", target);
		},
		onTry(source, target, move) {
			//Only Castform in its Sunny form can use this move
			//This move only works during sun
			if (source.species.name === 'Castform-Sunny' && ['sunnyday', 'desolateland'].includes(source.effectiveWeather())) {
				return;
			}
			//Wrong Castfrom form
			if (source.species.name === 'Castform' || source.species.name === 'Castform-Rainy' || source.species.name === 'Castform-Snowy') {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Scorching Heat', '[forme]');
				this.add('-message', `${source.name} cannot use Scorching Heat in its current form!`);
				return null;
			}
			//Wrong weather
			if (!['sunnyday', 'desolateland'].includes(source.effectiveWeather())) {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Scorching Heat', '[forme]');
				this.add('-message', `${source.name} cannot use Scorching Heat with this weather!`);
				return null;
			}
			//Wrong species or any other failure case
			this.hint("Only a Pokemon whose form is Castform (Sunny form) can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Scorching Heat');
			return null;
		},
		onModifyMove(move, pokemon, target) {
			if (['desolateland'].includes(pokemon.effectiveWeather())) {
				move.mindBlownRecoil = true;
			}
		},
		onAfterHit(pokemon, target, move) {
			if (['sunnyday'].includes(pokemon.effectiveWeather())) {
				this.field.clearWeather();
			}
		},
		onAfterMove(pokemon, target, move) {
			if (move.mindBlownRecoil && !move.multihit) {
				const hpBeforeRecoil = pokemon.hp;
				this.damage(Math.round(pokemon.maxhp / 2), pokemon, pokemon, this.dex.conditions.get('Scorching Heat'), true);
				if (pokemon.hp <= pokemon.maxhp / 2 && hpBeforeRecoil > pokemon.maxhp / 2) {
					this.runEvent('EmergencyExit', pokemon, pokemon);
				}
			}
		},
		secondary: {
			chance: 30,
			status: 'brn',
		},
		target: "allAdjacentFoes",
		type: "Fire",
	},
	//Castform-Rainy
	rainstorm: {
		num: 3085,
		accuracy: 150,
		basePower: 100,
		category: "Special",
		name: "Rainstorm",
		desc: "A powerful mix of rain and thunder deals damage to opposing Pokémon and may paralyse them. This move will eliminate all effects of rain after use.",
		shortDesc: "Meteo Force move. 30% chance of Paralysis. Ends Rain.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Water Spout", target);
			this.add('-anim', source, "Ion Deluge", target);
		},
		onTry(source, target, move) {
			//Only Castform in its Rainy form can use this move
			//This move only works during rain
			if (source.species.name === 'Castform-Rainy' && ['raindance', 'primordialsea'].includes(source.effectiveWeather())) {
				return;
			}
			//Wrong Castfrom form
			if (source.species.name === 'Castform' || source.species.name === 'Castform-Sunny' || source.species.name === 'Castform-Snowy') {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Rainstorm', '[forme]');
				this.add('-message', `${source.name} cannot use Rainstorm in its current form!`);
				return null;
			}
			//Wrong weather
			if (!['raindance', 'primordialsea'].includes(source.effectiveWeather())) {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Rainstorm', '[forme]');
				this.add('-message', `${source.name} cannot use Rainstorm with this weather!`);
				return null;
			}
			//Wrong species or any other failure case
			this.hint("Only a Pokemon whose form is Castform (Rainy form) can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Rainstorm');
			return null;
		},
		onModifyMove(move, pokemon, target) {
			if (['primordialsea'].includes(pokemon.effectiveWeather())) {
				move.mindBlownRecoil = true;
			}
		},
		onAfterHit(pokemon, target, move) {
			if (['raindance'].includes(pokemon.effectiveWeather())) {
				this.field.clearWeather();
			}
		},
		onAfterMove(pokemon, target, move) {
			if (move.mindBlownRecoil && !move.multihit) {
				const hpBeforeRecoil = pokemon.hp;
				this.damage(Math.round(pokemon.maxhp / 2), pokemon, pokemon, this.dex.conditions.get('Rainstorm'), true);
				if (pokemon.hp <= pokemon.maxhp / 2 && hpBeforeRecoil > pokemon.maxhp / 2) {
					this.runEvent('EmergencyExit', pokemon, pokemon);
				}
			}
		},
		secondary: {
			chance: 30,
			status: 'par',
		},
		target: "allAdjacentFoes",
		type: "Water",
	},
	//Castform-Snowy
	whiteout: {
		num: 3086,
		accuracy: 150,
		basePower: 100,
		category: "Special",
		name: "Whiteout",
		desc: "A powerful gust of snow and cold fog that deals damage to opposing Pokémon and may freeze them. This move will eliminate all effects of snow weather after use.",
		shortDesc: "Meteo Force move. 30% chance of Freeze. Ends Snow.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Mist", target);
			this.add('-anim', source, "Blizzard", target);
		},
		onTry(source, target, move) {
			//Only Castform in its Snowy form can use this move
			//This move only works during snow
			if (source.species.name === 'Castform-Snowy' && ['hail', 'snow'].includes(source.effectiveWeather())) {
				return;
			}
			//Wrong Castfrom form
			if (source.species.name === 'Castform' || source.species.name === 'Castform-Sunny' || source.species.name === 'Castform-Rainy') {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Whiteout', '[forme]');
				this.add('-message', `${source.name} cannot use Whiteout in its current form!`);
				return null;
			}
			//Wrong weather
			if (!['hail', 'snow'].includes(source.effectiveWeather())) {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Whiteout', '[forme]');
				this.add('-message', `${source.name} cannot use Whiteout with this weather!`);
				return null;
			}
			//Wrong species or any other failure case
			this.hint("Only a Pokemon whose form is Castform (Snowy form) can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Whiteout');
			return null;
		},
		onAfterHit(pokemon, target, move) {
			if (['hail', 'snow'].includes(pokemon.effectiveWeather())) {
				this.field.clearWeather();
			}
		},
		secondary: {
			chance: 30,
			status: 'frz',
		},
		target: "allAdjacentFoes",
		type: "Ice",
	},
	//Pangoro
	haymaker: {
		num: 3087,
		accuracy: 100,
		basePower: 0,
		category: "Physical",
		name: "Haymaker",
		desc: "The user reads its opponent's next move and launches a preemptive strike. The power of this move depends on what kind of move the target will attempt to use.",
		shortDesc: "Usually goes first. BP = Target's move BP +10 (Max: 250).",
		pp: 5,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "First Impression", target);
		},
		onTry(source, target) {
			const action = this.queue.willMove(target);
			const move = action?.choice === 'move' ? action.move : null;
			if (!move || target.volatiles['mustrecharge']) {
				return false;
			}
		},
		onTryHit(target, source, move) {
			const action = this.queue.willMove(target);
			const foeMove = action?.choice === 'move' ? action.move : null;
			if ((foeMove.basePower === 0) || (foeMove.category === 'Status' && foeMove.id !== 'mefirst')) {
				move.basePower = 30;
			}
			else {
				let foeMovePower;
				if (foeMove.isMax && foeMove.baseMove) { foeMovePower = this.dex.moves.get(foeMove.baseMove); }
				else { foeMovePower = foeMove.basePower; }
				move.basePower = Math.min(foeMovePower +10, 250);
			}
		},
		secondary: null,
		target: "normal",
		type: "Dark",
	},
	//Sunflora
	sunshinebloom: {
		num: 3088,
		accuracy: 100,
		basePower: 130,
		category: "Special",
		name: "Sunshine Bloom",
		desc: "The user gathers solar energy on the first turn, boosting its Sp. Atk stat, then fires a hot sunlight beam on the next turn. The move will be fired immediately during sunny weather.",
		shortDesc: "SpA +1 on Turn 1, activates on Turn 2 (Turn 1 if Sun active).",
		pp: 10,
		priority: 0,
		flags: {charge: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fire Blast", target);
		},
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) {
				return;
			}
			//Anim returns an error, line replaced for now.
			//this.add('-prepare', attacker, move.name);
			this.add('-message', `${attacker.name} is absorbing sun rays!`);
			this.boost({spa: 1}, attacker, attacker, move);

			if (['sunnyday', 'desolateland'].includes(attacker.effectiveWeather())) {
				this.attrLastMove('[still]');
				this.addMove('-anim', attacker, move.name, defender); 
				return;
			}
			if (!this.runEvent('ChargeMove', attacker, defender, move)) {
				return;
			}
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
		secondary: null,
		hasSheerForce: true,
		target: "normal",
		type: "Fire",
	},
	//Dubwool
	bouncyshield: {
		num: 3089,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Bouncy Shield",
		desc: "The user protects itself from all attacks with springy wool. If a Pokémon attempts to make contact, they will be knocked away, and a different Pokémon will be dragged out.",
		shortDesc: "Protects from damaging moves. Attacker that makes contact is forced out.",
		pp: 10,
		priority: 4,
		flags: {noassist: 1, failcopycat: 1},
		stallingMove: true,
		volatileStatus: 'bouncyshield',
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Cotton Guard", target);
			return !!this.queue.willAct() && this.runEvent('StallMove', target);
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		condition: {
			duration: 1,
			onStart(target) {
				this.add('-singleturn', target, 'Protect');
			},
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (!move.flags['protect'] || move.category === 'Status') {
					if (['gmaxoneblow', 'gmaxrapidflow'].includes(move.id)) return;
					if (move.isZ || move.isMax) target.getMoveHitData(move).zBrokeProtect = true;
					return;
				}
				if (move.smartTarget) {
					move.smartTarget = false;
				} else {
					this.add('-activate', target, 'move: Protect');
				}
				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				if (this.checkMoveMakesContact(move, source, target)) {
					//Forces attacker out if it makes contact - Taken from Red Card item
					if (source && source !== target && source.hp && target.hp && move) {
						if (!source.isActive || !this.canSwitch(source.side) || source.forceSwitchFlag || target.forceSwitchFlag) {
							return;
						}
						if (this.runEvent('DragOut', source, target, move)) {
							source.forceSwitchFlag = true;
						}
					}
				}
				return this.NOT_FAIL;
			},
		},
		secondary: null,
		target: "self",
		type: "Normal",
	},
	//Indeedee
	butlerservice: {
		num: 3090,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Butler Service",
		desc: "The user puts itself in service of its ally. Depending on the ally's condition, the user will raise their ally's Atk. or Sp. Atk. stat or restore their HP.",
		shortDesc: "Goes first. Atk.+1 or SpA.+1 to ally, or heal ally if wounded.",
		pp: 5,
		priority: 5,
		flags: {bypasssub: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "After You", target);
		},
		onTry(source, target, move) {
			//Only a male Indeedee can use this move
			//An ally must be present on the field
			if (source.species.name === 'Indeedee') {
				return this.activePerHalf > 1;
			}
			//Wrong Indeedee form
			if (source.species.name === 'Indeedee-F') {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Butler Service', '[forme]');
				this.add('-message', `${source.name} could not perform the correct service!`);
				return null;
			}
			//Wrong species or any other failure case
			this.hint("Only a Pokemon whose form is Indeedee (Male) can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Butler Service');
			return null;
		},
		onTryHit(target, source, move) {
			if (target.hp * 2 <= target.maxhp) {
				move.boosts = {};
				move.heal = [1, 4];
				return;
			}
			if (target.getStat('spa', false, true) > target.getStat('atk', false, true)) move.boosts = { spa: 1, };
		},
		secondary: null,
		boosts: {
			atk: 1,
		},
		target: "adjacentAlly",
		type: "Normal",
	},
	//Indeedee-F
	maidservice: {
		num: 3091,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Maid Service",
		desc: "The user puts itself in service of its ally. Depending on the ally's condition, the user will raise their ally's Def. or Sp. Def. stat or restore their HP.",
		shortDesc: "Goes first. Def.+1 or SpD.+1 to ally, or heal ally if wounded.",
		pp: 5,
		priority: 5,
		flags: {bypasssub: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "After You", target);
		},
		onTry(source, target, move) {
			//Only a female Indeedee can use this move
			//An ally must be present on the field
			if (source.species.name === 'Indeedee-F') {
				return this.activePerHalf > 1;
			}
			//Wrong Indeedee form
			if (source.species.name === 'Indeedee') {
				this.attrLastMove('[still]');
				this.add('-fail', source, 'move: Maid Service', '[forme]');
				this.add('-message', `${source.name} could not perform the correct service!`);
				return null;
			}
			//Wrong species or any other failure case
			this.hint("Only a Pokemon whose form is Indeedee (Female) can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Maid Service');
			return null;
		},
		onTryHit(target, source, move) {
			if (target.hp * 2 <= target.maxhp) {
				move.boosts = {};
				move.heal = [1, 4];
				return;
			}
			if (target.getStat('def', false, true) > target.getStat('spd', false, true)) move.boosts = { spd: 1, };
		},
		secondary: null,
		boosts: {
			def: 1,
		},
		target: "adjacentAlly",
		type: "Normal",
	},
	//Spiritomb
	deathspiral: {
		num: 3092,
		accuracy: 75,
		basePower: 0,
		damage: 108,
		category: "Special",
		name: "Death Spiral",
		desc: "Vengeful spirits deal 108 points of damage to a Pokémon and traps them in a damaging spell for four or five turns.",
		shortDesc: "Deals 108 damage. Traps target for 4 or 5 turns.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		volatileStatus: 'partiallytrapped',
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Ominous Wind", target);
		},
		target: "normal",
		type: "Ghost",
	},
	//Ninetales
	cursedflames: {
		num: 3093,
		accuracy: 100,
		basePower: 75,
		category: "Special",
		name: "Cursed Flames",
		desc: "The user throws mysterious embers to deal damage. This move has a chance of burning the target or disabling the target's last move.",
		shortDesc: "10% chance of Burn. 30% chance of Disable.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Mystical Fire", target);
		},
		secondaries: [
			{
				chance: 10,
				status: 'brn',
			}, {
				chance: 30,
				volatileStatus: 'disable',
			},
		],
		target: "normal",
		type: "Fire",
	},
	//Ninetales-Alola
	palelight: {
		num: 3094,
		accuracy: 100,
		basePower: 75,
		category: "Special",
		name: "Pale Light",
		desc: "The user creates a mystical glow that deals damage. This move has a chance of freezing the target or disabling the target's last move.",
		shortDesc: "10% chance of Freeze. 30% chance of Disable.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dazzling Gleam", target);
		},
		secondaries: [
			{
				chance: 10,
				status: 'frz',
			}, {
				chance: 30,
				volatileStatus: 'disable',
			},
		],
		target: "normal",
		type: "Fairy",
	},
	//Shiftry
	verdantwind: {
		num: 3095,
		accuracy: 95,
		basePower: 95,
		category: "Physical",
		name: "Verdant Wind",
		desc: "The user disperses thin sharp leaves to the wind, causing them to cut the target from afar. This move gains power if Tailwind is active for the user.",
		shortDesc: "If Tailwind active: 33% damage increase.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Leaf Tornado", target);
		},
		onBasePower(basePower, source, target, move) {
			if (source.side.getSideCondition('tailwind')) {
				return this.chainModify([5461, 4096]);
			}
		},
		target: "normal",
		type: "Grass",
	},
	//Ludicolo
	partytime: {
		num: 3096,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Party Time",
		desc: "This move starts a fiesta on the battlefield. Each Pokémon can only use dance or sound-based moves until the end of the turn. This move only works on the first turn each time the user enters battle.",
		shortDesc: "Targets must use Sound/Dance moves for 1 turn. Works only each first active turn.",
		pp: 5,
		priority: 2,
		flags: {protect: 1, dance: 1, noassist: 1, failcopycat: 1},
		volatileStatus: 'partytime',
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Teeter Dance", target);
		},
		onTry(source) {
			if (source.activeMoveActions > 1) {
				this.hint("Party Time only works on your first turn out.");
				return false;
			}
		},
		onDisableMove(pokemon) {
			if (pokemon.activeMoveActions) {
				pokemon.disableMove('partytime');
			}
		},
		onHitField(target, source, move) {
			let result = false;
			let message = false;
			for (const pokemon of this.getAllActive()) {
				if (this.runEvent('Invulnerability', pokemon, source, move) === false) {
					this.add('-miss', source, pokemon);
					result = true;
				} else if (this.runEvent('TryHit', pokemon, source, move) === null) {
					result = true;
				} else if (!pokemon.volatiles['partytime']) {
					pokemon.addVolatile('partytime');
					//this.add('-start', pokemon, 'perish3', '[silent]');
					result = true;
					message = true;
				}
			}
			if (!result) return false;
			if (message) {
				this.add('-fieldactivate', 'move: Party Time');
				this.hint(`Pokémon affected by Party Time can only use Sound-based moves or Dance moves.`);
			}
		},
		condition: {
			duration: 1,
			onStart(target) {
				/*if (target.activeTurns && !this.queue.willMove(target)) {
					this.effectState.duration++;
				}*/
				this.add('-start', target, 'move: Party Time', '[silent]');
			},
			onBeforeMovePriority: 5,
			onBeforeMove(attacker, defender, move) {
				if (!move.isZ && !move.isMax && !move.flags['sound'] && !move.flags['dance']) {
					this.add('cant', attacker, 'move: Party Time');
					this.add('-message', `${attacker.name} got lost in the groove!`);
					return false;
				}
			},
			onModifyMove(move, pokemon, target) {
				if (!move.isZ && !move.isMax && !move.flags['sound'] && !move.flags['dance']) {
					this.add('cant', pokemon, 'move: Party Time');
					this.add('-message', `${pokemon.name} got lost in the groove!`);
					return false;
				}
			},
			onResidualOrder: 22,
			onEnd(target) {
				this.add('-end', target, 'Party Time', '[silent]');
			},
		},
		secondary: null,
		target: "all",
		type: "Normal",
	},
	//Meganium
	breathoflife: {
		num: 3097,
		accuracy: 100,
		basePower: 95,
		category: "Special",
		name: "Breath of Life",
		desc: "The user exhales a sweet breath to attack a foe and heal itself and its allies. This move can also be used on an ally to restore more of its HP.",
		shortDesc: "Heals 12.5% HP of all allies. On ally: heals 50% HP on target.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, heal: 1, allyanim: 1, metronome: 1,},
		self: {
			onHit(target, source, move) {
				for (const pokemon of source.alliesAndSelf()) {
					this.heal(pokemon.maxhp / 8, pokemon, source, move);
				}
			},
		},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dragon Breath", target);
		},
		onTryHit(target, source, move) {
			if (source.isAlly(target)) {
				move.basePower = 0;
				move.infiltrates = true;
				move.self = {};
			}
		},
		onTryMove(source, target, move) {
			if (source.isAlly(target) && source.volatiles['healblock']) {
				this.attrLastMove('[still]');
				this.add('cant', source, 'move: Heal Block', move);
				return false;
			}
		},
		onHit(target, source, move) {
			if (source.isAlly(target)) {
				if (!this.heal(Math.floor(target.baseMaxhp * 0.5))) {
					if (target.volatiles['healblock'] && target.hp !== target.maxhp) {
						this.attrLastMove('[still]');
						// Wrong error message, correct one not supported yet
						this.add('cant', source, 'move: Heal Block', move);
					} else {
						this.add('-immune', target);
					}
					return this.NOT_FAIL;
				}
			}
		},
		target: "normal",
		type: "Grass",
	},
	exploruption: {
		num: 3098,
		accuracy: 100,
		basePower: 50,
		category: "Special",
		name: "Exploruption",
		desc: "The user gathers its built-up energy and launches a barrage of fireballs. The number of hits increases as the user takes damage during battle.",
		shortDesc: "Number of hits raises by 1 each time the user is hit (Max: 5).",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Incinerate", target);
		},
		onModifyMove(move, source, target) {
			move.multihit = Math.min(5, 1 + source.timesAttacked);
		},
		secondary: null,
		target: "normal",
		type: "Fire",
	},
	//Feraligatr
	brutalbite: {
		num: 3099,
		accuracy: 100,
		basePower: 40,
		category: "Physical",
		name: "Brutal Bite",
		desc: "The user bites the target with haste and ferocity. This move goes first and lowers the target's Defense stat.",
		shortDesc: "Goes first. Lowers the target's Def by 1.",
		pp: 10,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fishious Rend", target);
		},
		secondary: {
			chance: 100,
			boosts: {
				def: -1,
			},
		},
		target: "normal",
		type: "Water",
	},
	//Serperior
	sunradiance: {
		num: 3100,
		accuracy: 100,
		basePower: 110,
		basePowerCallback(pokemon, target, move) {
			if (['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather())) {
				this.debug("BP changed under sunlight.");
				return 140;
			}
			return move.basePower;
		},
		category: "Special",
		name: "Sun Radiance",
		desc: "The user attacks using its stored solar energy. This move lowers the user's Defense and Sp. Defense stats.",
		shortDesc: "Hits all foes. Lowers user's Def. and SpD. by 1.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Flash", target);
		},
		self: {
			boosts: {
				def: -1,
				spd: -1,
			},
		},
		target: "allAdjacentFoes",
		type: "Grass",
	},
	//Emboar
	roastedpunch: {
		num: 3101,
		accuracy: 95,
		basePower: 100,
		category: "Physical",
		name: "Roasted Punch",
		desc: "The user delivers a flaming-hot punch attack that can leave the target with a burn.",
		shortDesc: "30% chance of Burn.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fire Punch", target);
		},
		secondary: {
			chance: 30,
			status: 'brn',
		},
		target: "normal",
		type: "Fighting",
	},
	//Samurott
	shellsplitter: {
		num: 3102,
		accuracy: 100,
		basePower: 15,
		category: "Physical",
		name: "Shell Splitter",
		desc: "The user quickly draws its shell blade to open the enemy defenses and deal damage. This move usually goes first and will break all kinds of protections.",
		shortDesc: "Goes first. Lifts Protect and screens.",
		pp: 10,
		priority: 1,
		flags: {mirror: 1, slicing: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sacred Sword", target);
		},
		onTryHit(pokemon) {
			// will shatter screens through sub, before you hit
			pokemon.side.removeSideCondition('reflect');
			pokemon.side.removeSideCondition('lightscreen');
			pokemon.side.removeSideCondition('auroraveil');
		},
		breaksProtect: true, // Breaking protection implemented in scripts.js
		secondary: null,
		target: "normal",
		type: "Water",
	},
	//Aerodactyl
	meteordive: {
		num: 3103,
		accuracy: 95,
		basePower: 130,
		category: "Physical",
		name: "Meteor Dive",
		desc: "The user makes its heavy body fall onto its target with high velocity. If the move misses, the user takes damage instead.",
		shortDesc: "User takes damage if move fails.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, gravity: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Flying Press", target);
		},
		hasCrashDamage: true,
		onMoveFail(target, source, move) {
			this.damage(source.baseMaxhp / 2, source, source, this.dex.conditions.get('High Jump Kick'));
		},
		secondary: null,
		target: "normal",
		type: "Rock",
	},
	//Gliscor
	skystinger: {
		num: 3104,
		accuracy: 100,
		basePower: 65,
		category: "Physical",
		name: "Sky Stinger",
		desc: "The user glides silently and delivers a fatal blow with its tail. This move gains power if the target's HP is at half or less.",
		shortDesc: "Damage *2 if target HP is equal or less than 50%.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Aerial Ace", target);
		},
		onBasePower(basePower, pokemon, target) {
			if (target.hp * 2 <= target.maxhp) {
				return this.chainModify(2);
			}
		},
		secondary: null,
		target: "any",
		type: "Flying",
	},
	//Reuniclus
	psychocrush: {
		num: 3105,
		accuracy: 100,
		basePower: 95,
		category: "Physical",
		name: "Psycho Crush",
		desc: "The user compresses its target using psychic power encoated in its big arms. The higher the user's Special Attack stat, the greater the damage this move deals.",
		shortDesc: "Uses Special Atk stat to calculate damage.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Smelling Salts", target);
		},
		overrideOffensiveStat: 'spa',
		secondary: null,
		target: "normal",
		type: "Psychic",
	},
	//Metagross
	seekanddestroy: {
		num: 3106,
		accuracy: true,
		basePower: 200,
		category: "Physical",
		name: "Seek and Destroy",
		desc: "A desperate move where the user selects a target for a precise yet powerful explosion. This move cannot miss, but the user will faint upon using it.",
		shortDesc: "Can't miss. User faints.",
		pp: 5,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, noparentalbond: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Smart Strike", target);
			this.add('-anim', source, "Self-Destruct", target);
		},
		selfdestruct: "always",
		secondary: null,
		target: "normal",
		type: "Steel",
	},
	//Banette
	puppetstrings: {
		num: 3107,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Puppet Strings",
		desc: "The user controls the target with puppet strings. The target is forced to keep using its last move and cannot flee for three turns.",
		shortDesc: "Traps target and makes it repeat its last used move for 3 turns.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1, failencore: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "String Shot", target);
		},
		volatileStatus: 'puppetstrings',
		condition: {
			duration: 3,
			noCopy: true, // doesn't get copied by Z-Baton Pass
			onStart(pokemon, source) {
				let move: Move | ActiveMove | null = pokemon.lastMove;
				if (!move || pokemon.volatiles['dynamax']) return false;

				if (move.isMax && move.baseMove) move = this.dex.moves.get(move.baseMove);
				const moveIndex = pokemon.moves.indexOf(move.id);
				if (move.isZ || move.flags['failencore'] || !pokemon.moveSlots[moveIndex] || pokemon.moveSlots[moveIndex].pp <= 0) {
					// it failed
					return false;
				}
				this.effectState.move = move.id;
				this.add('-start', pokemon, 'move: Puppet Strings', '[of] ' + source);
				if (!this.queue.willMove(pokemon)) {
					this.effectState.duration++;
				}
			},
			onOverrideAction(pokemon, target, move) {
				if (move.id !== this.effectState.move) return this.effectState.move;
			},
			onResidualOrder: 14,
			onResidual(pokemon) {
				const source = this.effectState.source;
				if (source && (!source.isActive || source.hp <= 0 || !source.activeTurns)) {
					delete pokemon.volatiles['puppetstrings'];
					this.add('-end', pokemon, 'Puppet Strings', '[partiallytrapped]', '[silent]');
					return;
				}

				if (!pokemon.moves.includes(this.effectState.move) ||
					pokemon.moveSlots[pokemon.moves.indexOf(this.effectState.move)].pp <= 0) {
					// early termination if you run out of PP
					pokemon.removeVolatile('puppetstrings');
				}
			},
			onTrapPokemon(pokemon) {
				if (this.effectState.source && this.effectState.source.isActive) pokemon.tryTrap();
			},
			onEnd(target) {
				this.add('-end', target, 'Puppet Strings');
			},
			onDisableMove(pokemon) { //Disable has priority over Encore when using the move
				if (!this.effectState.move || !pokemon.hasMove(this.effectState.move)) {
					return;
				}
				for (const moveSlot of pokemon.moveSlots) {
					if (moveSlot.id !== this.effectState.move) {
						pokemon.disableMove(moveSlot.id);
					}
				}
			},
		},
		secondary: null,
		target: "normal",
		type: "Ghost",
	},
	//Milotic
	venuswave: {
		num: 3108,
		accuracy: 95,
		basePower: 65,
		category: "Special",
		name: "Venus Wave",
		desc: "The user strikes its foes with dazzling clear water. This move may lower the foes' Attack or make them infatuated with the user if they are of the opposing gender.",
		shortDesc: "Hits all foes. 80% chance of Atk-1 or 20% chance of Infatuation.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Surf", target);
		},
		secondary: {
			chance: 100,
			onHit(target, source, move) {
				const result = this.random(5);
				const genderCheck = ((source.gender === 'M' && target.gender === 'F') || (source.gender === 'F' && target.gender === 'M'));
				if (result === 0 && genderCheck) { //20% chance of Attract if target is of opposite gender
					target.addVolatile('attract', source, move);
				} else {
					this.boost({atk: -1}, target, source, null, false, true);
				}
			}
		},
		target: "allAdjacentFoes",
		type: "Water",
	},
	//Tyrantrum
	rexfang: {
		num: 3109,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Rex Fang",
		desc: "The user bites its foe with power fit for a king. If the target has a higher Attack stat than the user, the user will raise its Attack stat before attacking.",
		shortDesc: "Before attacking: Raises user's Atk if target's Atk is higher.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Hyper Fang", target);
		},
		onTryMove(attacker, defender, move) {
			//Boosts user's Atk once before damage if it's lower than the target's AtK.
			if (defender.getStat('atk', false, true) > attacker.getStat('atk', false, true)) { 
				this.boost({atk: 1}, attacker, attacker, move);
				this.attrLastMove('[still]');
				this.addMove('-anim', attacker, move.name, defender);
				return;
			}
		},
		secondary: null,
		hasSheerForce: true,
		target: "normal",
		type: "Dragon",
	},
	//Mamoswine
	iceivory: {
		num: 3110,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Ice Ivory",
		desc: "The user charges with its ice-fortified tusks. This move damages the user quite a lot, but may also raise the user's Speed.",
		shortDesc: "10% chance of Spe+1 to user. 33% Recoil damage.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Double-Edge", target);
		},
		recoil: [33, 100],
		secondary: {
			chance: 10,
			self: {
				boosts: {
					spe: 1,
				},
			},
		},
		target: "normal",
		type: "Ice",
	},
	//Audino
	audiotherapy: {
		num: 3111,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Audio Therapy",
		desc: "The user emits relaxing sounds to heal all allies on the field by 25% of their max HP and raise their Attack and Special Attack by one stage.",
		shortDesc: "Heal 25% HP and Atk+1 & SpA+1 to user and allies on field.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, heal: 1, bypasssub: 1, sound: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Round", target);
		},
		heal: [1, 4],
		boosts: {
			atk: 1,
			spa: 1,
		},
		secondary: null,
		target: "allies",
		type: "Normal",
	},
	//Pelipper
	aquadrop: {
		num: 3112,
		accuracy: 100,
		basePower: 75,
		basePowerCallback(pokemon, target) {
			let bp = move.basePower;
			const targetWeight = target.getWeight();
			const pokemonWeight = pokemon.getWeight();
			if (this.field.getPseudoWeather('gravity')) {
				bp = 100;
			}
			if (pokemonWeight > targetWeight) {
				bp *= 1.5;
			}			
			this.debug('BP: ' + bp);
			return bp;
		},
		category: "Special",
		name: "Aqua Drop",
		desc: "The user drops sea water on the target using its bill. If the target is lighter than the user, this move powers up as the target gets dropped with the move.",
		shortDesc: "BP * 1.5 if target is lighter than user. 100 BP under Gravity.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Soak", target);
		},
		secondary: null,
		target: "normal",
		type: "Water",
	},
	//Aggron
	scrapmetal: {
		num: 3113,
		accuracy: 100,
		basePower: 50,
		basePowerCallback(pokemon) {
			return Math.min(350, 50 + 50 * pokemon.timesAttacked);
		},
		category: "Physical",
		name: "Scrap Metal",
		desc: "The user charges with battle-hardened steel to attack. The more times the user has been hit by attacks, the greater the move's power.",
		shortDesc: "+50 BP/hit on user. Max 6 hits. Resets on switch-out.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Iron Head", target);
		},
		secondary: null,
		target: "normal",
		type: "Steel",
	},
	//Vileplume
	pollenburst: {
		num: 3114,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Pollen Burst",
		desc: "An eruption of pollen submerges all surrounding Pokémon, which cause them to be afflicted with a random status effect.",
		shortDesc: "Randomly inflicts Poison, Paralysis, Burn or Sleep on each target.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, noparentalbond: 1, powder: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Lava Plume", target);
		},
		secondary: {
			chance: 100,
			onHit(target, source) {
				const result = this.random(4);
				if (result === 0) {
					target.trySetStatus('psn', source);
				} else if (result === 1) {
					target.trySetStatus('par', source);
				} else if (result === 2) {
					target.trySetStatus('brn', source);
				} else {
					target.trySetStatus('slp', source);
				}
			},
		},
		target: "allAdjacent",
		type: "Grass",
	},
	//Meowstic-Male
	//May need some optimisation (see Magic Coat)
	mysticshield: {
		num: 3115,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Mystic Shield",
		desc: "The user protects itself and its allies from all moves for this turn. The user must recharge next turn if no move was blocked during the turn.",
		shortDesc: "Protects user and allies from all moves. Must recharge next turn unless at least 1 move has been blocked.",
		pp: 5,
		priority: 3,
		flags: {snatch: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		stallingMove: true, //Cannot combo with other Protection moves
		sideCondition: 'mysticshield',
		onPrepareHit(pokemon) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Wide Guard", pokemon);
			return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
		},
		onTry(source) {
			if (source.species.name === 'Meowstic') {
				return;
			}
			this.hint("Only a Pokemon whose form is Meowstic (Male) can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Mystic Shield');
			return null;
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		condition: {
			duration: 1,
			onSideStart(target, source) {
				this.add('-singleturn', source, 'move: Mystic Shield');
			},
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (!move.flags['protect']) {
					if (['gmaxoneblow', 'gmaxrapidflow'].includes(move.id)) return;
					if (move.isZ || move.isMax) target.getMoveHitData(move).zBrokeProtect = true;
					return;
				}
				if (move && move.target === 'self') return;
				if (move.smartTarget) {
					move.smartTarget = false;
				} else {
					this.add('-activate', target, 'move: Mystic Shield', move.name);
				}
				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				//If the target of the move is protected by Mystic Shield, and the target's or its ally's last used move is Mystic Shield, then their recharge turn from Mystic Shield is removed.
				for (const pokemon of target.alliesAndSelf()) {
					const blockcheck = (pokemon.getVolatile('mustrecharge') && pokemon.lastMoveUsed.id === 'mysticshield');
					if (blockcheck) {
						pokemon.volatiles['mustrecharge'].duration = 1;
						this.add('-message', `${pokemon.name}'s Mystic Shield successfully defended the party!`);
					}
				}
				return this.NOT_FAIL;
			},
			onHit(target, source, move) {
				for (const pokemon of target.alliesAndSelf()) {
					const blockcheck = (move.isZOrMaxPowered && pokemon.getVolatile('mustrecharge') && pokemon.lastMoveUsed.id === 'mysticshield');
					if (blockcheck) {
						pokemon.volatiles['mustrecharge'].duration = 1;
						this.add('-message', `${pokemon.name}'s Mystic Shield reduced damage for the party!`);
					}
				}
			},
		},
		self: {
			volatileStatus: 'mustrecharge',
		},
		secondary: null,
		target: "allySide",
		type: "Psychic",
	},
	//Meowstic-Female
	mysticforce: {
		num: 3116,
		accuracy: 100,
		basePower: 120,
		category: "Special",
		name: "Mystic Force",
		desc: "The target's stat boosts don't affect the damage inflicted by this move, but if they exist, they will cause the user to stagger on their next turn.",
		shortDesc: "Ignores boosts in SpD and Evasion. If target has any stat boost: user must recharge.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Psychic", target);
		},
		ignoreEvasion: true,
		ignoreDefensive: true,
		onModifyMove(move, pokemon, target) {
			if (target.positiveBoosts() > 0) {
				move.self = {volatileStatus: 'mustrecharge'};
			}
		},
		secondary: null,
		target: "normal",
		type: "Psychic",
	},
	//Beedrill
	venomstingers: {
		num: 3117,
		accuracy: 95,
		basePower: 50,
		category: "Physical",
		name: "Venom Stingers",
		desc: "The user stabs the target twice in succession with its stingers. This may also poison the target.",
		shortDesc: "Hits 2 times. 30% chance of Poison on target.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Twineedle", target);
		},
		multihit: 2,
		secondary: {
			chance: 30,
			status: 'psn',
		},
		target: "normal",
		type: "Poison",
	},
	//Pidgeot
	mach5: {
		num: 3118,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Mach 5",
		desc: "The user adjusts its flight for combat. This move raises both the user's Speed and its chances of landing a critical hit.",
		shortDesc: "Spe +2 and Crit Ratio +2 to user.",
		pp: 15,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Agility", target);
		},
		volatileStatus: 'focusenergy',
		boosts: {
			spe: 2,
		},
		secondary: null,
		target: "self",
		type: "Flying",
	},
	//Arbok
	cruelviper: {
		num: 3119,
		accuracy: 100,
		basePower: 80,
		basePowerCallback(pokemon, target, move) {
			if (target.status || target.hasAbility('comatose')) return move.basePower * 2;
			return move.basePower;
		},
		category: "Physical",
		name: "Cruel Viper",
		desc: "The user bites the target with fangs encoated with a special venom. This move's power doubles if the target is affected by a status effect.",
		shortDesc: "BP doubles if target has a status effect.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Poison Fang", target);
		},
		secondary: null,
		target: "normal",
		type: "Poison",
	},
	//Clefable
	clairdelune: {
		num: 3120,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Clair de Lune",
		desc: "The user flees the moonlit battlefield. It switches places with a party Pokémon in waiting, if any, and the replacement's HP is restored by up to a third of the user's max HP.",
		shortDesc: "User switches out. Heals replacement for 1/3 of user's max HP (if needed).",
		pp: 5,
		priority: 0,
		flags: {heal: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Wish", target);
		},
		slotCondition: 'clairdelune',
		condition: {
			onStart(pokemon, source) {
				this.effectState.hp = source.maxhp / 3;
			},
			onSwap(target) {
				if (!target.fainted && target.hp < target.maxhp) {
					target.heal(this.effectState.hp);
					this.add('-heal', target, target.getHealth, '[from] move: Clair de Lune');
					target.side.removeSlotCondition(target, 'clairdelune');
				}
			},
		},
		selfSwitch: true,
		secondary: null,
		target: "self",
		type: "Fairy",
	},
	//Arcanine
	//Arcanine-Hisui
	fiercefang: {
		num: 3121,
		accuracy: 95,
		basePower: 60,
		category: "Physical",
		name: "Fierce Fang",
		desc: "The user bites with dangerous fire-coated fangs that may burn the target. This move's power is doubled if the target's HP is at more than half.",
		shortDesc: "10% chance of Burn. BP doubles if target's HP is higher or equal to 50%.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fire Fang", target);
		},
		onBasePower(basePower, pokemon, target) {
			if (target.hp * 2 >= target.maxhp) {
				return this.chainModify(2);
			}
		},
		secondary: {
			chance: 10,
			status: 'brn',
		},
		target: "normal",
		type: "Fire",
	},
	//Machamp
	multimagnum: {
		num: 3122,
		accuracy: 85,
		basePower: 25,
		category: "Physical",
		name: "Multi-Magnum",
		desc: "The user wallops the target with quick punches from every angle. This risky move hits 4 times in a row if it lands.",
		shortDesc: "Goes first. Hits 4 times.",
		pp: 5,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bullet Punch", target);
		},
		multihit: 4,
		secondary: null,
		target: "normal",
		type: "Fighting",
	},
	//Kangaskhan
	repercussions: {
		num: 3123,
		accuracy: 100,
		basePower: 75,
		category: "Physical",
		name: "Repercussions",
		desc: "The user takes revenge for a fainted ally. This move's power is boosted if an ally fainted during the turn or in the previous turn. This move cannot be used twice in a row.",
		shortDesc: "BP doubled if an ally fainted this turn or the turn before. Cannot be used twice in a row.",
		pp: 5,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, cantusetwice: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Thrash", target);
		},
		//Power doubles if ally fainted last turn (Retaliate)
		onBasePower(basePower, pokemon) {
			if (pokemon.side.faintedLastTurn) {
				this.debug('Boosted for a faint last turn');
				return this.chainModify(2);
			}
		},
		//Power also doubles if ally fainted this turn (Commander ability)
		onTryHit(target, source, move) {
			if (this.gameType !== 'doubles') return; //I don't think Triples will return unfortunately :(

			const ally = source.allies()[0];
			if (!source.side.faintedLastTurn && ally.fainted) { //Won't stack with boost from ally fainted last turn
				this.debug('Boosted for a faint this turn');
				move.basePower *= 2;
			}			
		},
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Starmie
	resonance: {
		num: 3124,
		accuracy: 100,
		basePower: 85,
		category: "Special",
		name: "Resonance",
		desc: "The user uses a great power from beyond to attack. The target's stat changes don't affect the damage inflicted by this move.",
		shortDesc: "Ignores boosts in SpD and Evasion.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Psychic", target);
		},
		ignoreEvasion: true,
		ignoreDefensive: true,
		secondary: null,
		target: "normal",
		type: "Psychic",
	},
	//Pinsir
	pincerpress: {
		num: 3125,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Pincer Press",
		desc: "The user attacks with its giant pincers and lowers the targets' Defense stat. This move does more damage if the target's HP is at half or less.",
		shortDesc: "Inflicts Def -1 on target. BP*1.5 if target's HP is lower or equal to 50%.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Vise Grip", target);
		},
		onBasePower(basePower, pokemon, target) {
			if (target.hp * 2 <= target.maxhp) {
				return this.chainModify(1.5);
			}
		},
		secondary: {
			chance: 100,
			boosts: {
				def: -1,
			},
		},
		target: "normal",
		type: "Bug",
	},
	//Gyarados
	cataclysm: {
		num: 3126,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Cataclysm",
		desc: "The user attacks with furious waves that rends anything for two to three turns. The user then becomes confused.",
		shortDesc: "Move repeats for 2-3 turns before the user becomes confused.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, failinstruct: 1},
		self: {
			volatileStatus: 'lockedmove',
		},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Wave Crash", target);
		},
		onAfterMove(pokemon) {
			if (pokemon.volatiles['lockedmove'] && pokemon.volatiles['lockedmove'].duration === 1) {
				pokemon.removeVolatile('lockedmove');
			}
		},
		secondary: null,
		target: "randomNormal",
		type: "Water",
	},
	//Politoed
	rainsong: {
		num: 3127,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Rain Song",
		desc: "The user sings a song to cheer itself up and recover some HP. During rainy weather, this move also raises the Special Attack stat of the user and its allies.",
		shortDesc: "Heal 50% HP. In Rain: SpA+1 to user and allies on field.",
		pp: 5,
		priority: 0,
		flags: {snatch: 1, heal: 1, bypasssub: 1, sound: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Round", target);
		},
		heal: [1, 2],
		self: {
			onHit(source) {
				if (!['raindance', 'primordialsea'].includes(source.effectiveWeather())) return;
				for (const pokemon of source.alliesAndSelf()) {
					this.boost({spa: 1}, pokemon);
				}
			},
		},
		secondary: null,
		target: "self",
		type: "Water",
	},
	//Forretress
	solidshell: {
		num: 3128,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Solid Shell",
		desc: "The user fires a projectile composed of the hardest parts of its shell to deal damage. This move also lowers the user's Defense stat.",
		shortDesc: "Inflicts Def-1 to user.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Seed Bomb", target);
		},
		self: {
			boosts: {
				def: -1,
			},
		},
		secondary: null,
		target: "normal",
		type: "Bug",
	},
	//Steelix
	groundrift: {
		num: 3129,
		accuracy: 100,
		basePower: 100,
		category: "Physical",
		name: "Ground Rift",
		desc: "The user creates a breach on the ground which opposing Pokémon fall into. The cavity also removes barriers and hazards from the target's side of the field.",
		shortDesc: "Removes barriers and hazards from the target's side of the field.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fissure", target);
		},
		onHit(target, source, move) {
			let success = false;
			const removeTarget = [
				'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist', 'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge',
			];
			for (const targetCondition of removeTarget) {
				if (target.side.removeSideCondition(targetCondition)) {
					if (!removeAll.includes(targetCondition)) continue;
					this.add('-sideend', target.side, this.dex.conditions.get(targetCondition).name, '[from] move: Ground Rift', '[of] ' + source);
					success = true;
				}
			}
			return success;
		},
		secondary: null,
		target: "allAdjacentFoes",
		type: "Ground",
	},
	//Scizor
	irongrip: {
		num: 3130,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Iron Grip",
		desc: "A high-powered pincer grips and compresses the target to deal damage. This move greatly reduce the target's Defense stat.",
		shortDesc: "Inflicts Def-2 on target.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Hard Press", target);
		},
		secondary: {
			chance: 100,
			boosts: {
				def: -2,
			},
		},
		target: "normal",
		type: "Steel",
	},
	//Heracross
	beetlebash: {
		num: 3131,
		accuracy: 90,
		basePower: 25,
		basePowerCallback(pokemon, target, move) {
			return 20 + (5 * move.hit);
		},
		category: "Physical",
		name: "Beetle Bash",
		desc: "The user strikes the target multiple times with every part of its body. The attack gets more powerful with each successful hit.",
		shortDesc: "Hits 2-4 times. BP increases by 5 after each hit.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Thrash", target);
		},
		multihit: [2, 4],
		secondary: null,
		target: "normal",
		type: "Fighting",
	},
	//Skarmory
	bladewing: {
		num: 3132,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Blade Wing",
		desc: "The user cuts the target with its sharp wings. This move has a heightened chance of landing a critical hit.",
		shortDesc: "High critical hit ratio.",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		critRatio: 2,
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Slash", target);
		},
		secondary: null,
		target: "normal",
		type: "Flying",
	},
	//Houndoom
	grimfire: {
		num: 3133,
		accuracy: 90,
		basePower: 90,
		category: "Special",
		name: "Grim Fire",
		desc: "The user releases a dangerous fire breath that hurts the target to a deep level. This move also leaves the target burned or badly poisoned.",
		shortDesc: "Inflicts Burn or Bad Poison.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Inferno", target);
		},
		secondary: {
			chance: 100,
			onHit(target, source) {
				const result = this.random(2);
				if (result === 0) {
					target.trySetStatus('brn', source);
				} else {
					target.trySetStatus('tox', source);
				}
			},
		},
		target: "normal",
		type: "Fire",
	},
	//Gardevoir
	loyalheart: {
		num: 3134,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Loyal Heart",
		desc: "The user focuses its heart to protect its friends. With a vow, it increases its Sp. Attack and Sp. Defense, and restores the HP of itself and all allies on the field.",
		shortDesc: "SpA+1 and SpD+1. Heal 25% HP to user and allies on field.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, heal: 1, bypasssub: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Calm Mind", target);
		},
		self: {
			onHit(source) {
				for (const pokemon of source.alliesAndSelf()) {
					this.heal(pokemon.maxhp / 4, pokemon, source, move);
				}
			},
		},
		boosts: {
			spa: 1,
			spd: 1,
		},
		secondary: null,
		target: "self",
		type: "Fairy",
	},
	//Sableye
	eyeshine: {
		num: 3135,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Eye Shine",
		desc: "A sinister power envelops the user, allowing it to steal the effects of any healing move or stat-changing move for two turns.",
		shortDesc: "Snatches the effects of any Status move targeting their user for two turns.",
		pp: 5,
		priority: 4,
		flags: {bypasssub: 1, mustpressure: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Snatch", target);
		},
		volatileStatus: 'eyeshine',
		condition: {
			duration: 2,
			onStart(pokemon) {
				this.add('-start', pokemon, 'Eye Shine');
			},
			onAnyPrepareHitPriority: -1,
			onAnyPrepareHit(source, target, move) {
				const snatchUser = this.effectState.source;
				if (snatchUser.isSkyDropped()) return;
				if (source === snatchUser) return;
				if (!move || move.isZ || move.isMax || !move.flags['snatch'] || move.sourceEffect === 'snatch') {
					return;
				}
				this.add('-activate', snatchUser, 'move: Eye Shine', '[of] ' + source);
				this.actions.useMove(move.id, snatchUser);
				return null;
			},
			onResidualOrder: 20,
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Eye Shine');
			},
		},
		secondary: null,
		target: "self",
		type: "Dark",
	},
	//Medicham
	mantra: {
		num: 3136,
		accuracy: true,
		basePower: 130,
		category: "Physical",
		name: "Mantra",
		desc: "The user focuses its spirit before delivering a punch of psychic energy. This move usually goes last, but it never misses and can even hit unseen targets.",
		shortDesc: "Usually goes last. Cannot miss. Bypasses Substitute.",
		pp: 5,
		priority: -1,
		flags: {protect: 1, punch: 1, bypasssub: 1, noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Focus Punch", target);
		},
		onAnyInvulnerability(target, source, move) {
			if (move && (source === this.effectState.target || target === this.effectState.target)) return 0;
		},
		secondary: null,
		target: "normal",
		type: "Psychic",
	},
	//Manectric
	thundercharge: {
		num: 3137,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Thunder Charge",
		desc: "The user creates a lightning bolt to charge itself and its allies on the field, boosting the power of the next Electric-type move they use. This also boosts their Sp. Def stat.",
		shortDesc: "SpD+1 and Charge effect to user and allies.",
		pp: 15,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Thunderbolt", target);
		},
		volatileStatus: 'charge',
		boosts: {
			spd: 1,
		},
		secondary: null,
		target: "allies",
		type: "Electric",
	},
	//Sharpedo
	riptide: {
		num: 3138,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Riptide",
		desc: "The user charges all fangs out to bite its target as if it was prey. This move is super effective aganst Water types.",
		shortDesc: "Super effective against Water-types.",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bite: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Fishious Rend", target);
		},
		onEffectiveness(typeMod, target, type) {
			if (type === 'Water') return 1;
		},
		secondary: null,
		target: "normal",
		type: "Water",
	},
	//Camerupt
	magmachamber: {
		num: 3139,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Magma Chamber",
		desc: "The user makes its lava hotter to power up its next move. In this state, Water-type and Ice-type moves are neutralized against the user.",
		shortDesc: "Grants immunity to Water and Ice until next move. Boosts next move by 50%.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Burning Bulwark", target);
		},
		volatileStatus: 'magmachamber',
		condition: {
			onStart(pokemon, source, effect) {
				this.add('-start', pokemon, 'move: Magma Chamber');
			},
			onBasePowerPriority: 9,
			onBasePower(basePower, attacker, defender, move) {
				this.debug('magma chamber boost');
				return this.chainModify(1.5);
			},
			onTryHit(target, source, move) {
				//If move from outside source is Water-type or Ice-type, user will be immune
				if (target !== source && ['Water', 'Ice'].includes(move.type)) {
					this.add('-immune', target, '[from] move: Magma Chamber');
				}
				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				return this.NOT_FAIL;
			},
			onMoveAborted(pokemon, target, move) {
				if (move.id !== 'magmachamber') {
					pokemon.removeVolatile('magmachamber');
				}
			},
			onAfterMove(pokemon, target, move) {
				if (move.id !== 'magmachamber') {
					pokemon.removeVolatile('magmachamber');
				}
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'Magma Chamber', '[silent]');
			},
		},
		secondary: null,
		target: "self",
		type: "Fire",
	},
	//Torkoal
	blacksmoke: {
		num: 3140,
		accuracy: 90,
		basePower: 0,
		category: "Status",
		name: "Black Smoke",
		desc: "The user exhausts a blast of coal smoke that eliminates every stat change among opposing Pokémon. It may also lower their Accuracy.",
		shortDesc: "Clear targets' stat changes. 10% chance of Accuracy-1.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Smokescreen", target);
		},
		onHit(target) {
			target.clearBoosts();
			this.add('-clearboost', target);
		},
		boosts: {
			accuracy: -1,
		},
		secondary: null,
		target: "allAdjacentFoes",
		type: "Fire",
	},
	//Altaria
	anthem: {
		num: 3141,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Anthem",
		desc: "The user raises its team's spirits with a song, increasing the Attack and Special Attack of itself and its allies on the field, and also boosting their chance of critical hit.",
		shortDesc: "Atk+1, SpA+1 and Crit Ratio +1 to user and allies.",
		pp: 5,
		priority: 0,
		flags: {snatch: 1, sound: 1, bypasssub: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dragon Cheer", target);
		},
		volatileStatus: 'anthem',
		condition: {
			onStart(target, source, effect) {
				if (target.volatiles['focusenergy'] || target.volatiles['dragoncheer']) return false;
				if (effect && (['costar', 'imposter', 'psychup', 'transform'].includes(effect.id))) {
					this.add('-start', target, 'move: Anthem', '[silent]');
				} else {
					this.add('-start', target, 'move: Anthem');
				}
			},
			onModifyCritRatio(critRatio, source) {
				return critRatio + 1;
			},
			//Anthem's crit boost won't stack with other moves that boosts crit ratio, it gets overwritten instead.
			//Laser Focus is not considered since it applies to one move only and is a guaranteed crit anyways.
			onUpdate(pokemon) {
				if (pokemon.volatiles['focusenergy'] || pokemon.volatiles['dragoncheer']) {
					this.debug('Removing Anthem volatile on ' + pokemon);
					pokemon.removeVolatile('anthem');
				}
			},
		},
		boosts: {
			atk: 1,
			spa: 1,
		},
		secondary: null,
		target: "allies",
		type: "Dragon",
	},
	//Chimecho
	quietbell: {
		num: 3142,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Quiet Bell",
		desc: "The user makes a chime sound that lowers the target's Attack. This move goes first and flinches the target, but works only on the first turn each time the user enters battle.",
		shortDesc: "Goes first. Inflicts Atk-1 and Flinch. Only works first turn out.",
		pp: 10,
		priority: 3,
		flags: {protect: 1, reflectable: 1, sound: 1, bypasssub: 1, allyanim: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Echoed Voice", target);
		},
		onTry(source) {
			if (source.activeMoveActions > 1) {
				this.hint("Quiet Bell only works on your first turn out.");
				return false;
			}
		},
		onDisableMove(pokemon) {
			if (pokemon.activeMoveActions) {
				pokemon.disableMove('quietbell');
			}
		},
		boosts: {
			atk: -1,
		},
		secondary: {
			chance: 100,
			volatileStatus: 'flinch',
		},
		target: "normal",
		type: "Psychic",
	},
	//Glalie
	coldstare: {
		num: 3143,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Cold Stare",
		desc: "The user freeze the air around the target, harshly lowering its Speed stat. The target becomes weaker to Ice-type moves.",
		shortDesc: "Inflicts Speed -3. Target gains Ice-type weakness.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Scary Face", target);
		},
		volatileStatus: 'coldstare',
		condition: {
			onStart(pokemon) {
				if (pokemon.terastallized) return false;
				this.add('-start', pokemon, 'Cold Stare');
			},
			onEffectivenessPriority: -2,
			onEffectiveness(typeMod, target, type, move) {
				if (move.type !== 'Ice') return;
				if (!target) return;
				if (type !== target.getTypes()[0]) return;
				return typeMod + 1;
			},
		},
		boosts: {
			spe: -3,
		},
		secondary: null,
		target: "normal",
		type: "Ice",
	},
	//Runerigus
	runecurse: {
		num: 3144,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Rune Curse",
		desc: "The user unleashes an ancient curse at its foe. If the target's Ability is Wandering Spirit, this move has no effect.",
		shortDesc: "Targets with the Ability Wandering Spirit are immune.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Curse", target);
		},
		onTryImmunity(target, source) {
			if (target.ability === 'wanderingspirit') {
				return false;
			}
		},
		secondary: null,
		target: "normal",
		type: "Ghost",
	},
	//Mr. Rime
	icestep: {
		num: 3145,
		accuracy: 100,
		basePower: 75,
		category: "Special",
		name: "Ice Step",
		desc: "The user distracts its target with a tap dance show and ends with a cold damaging shockwave. This move lowers the target's Speed and Evasiveness.",
		shortDesc: "Lowers Speed and Evasion by 1.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, dance: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Revelation Dance", target);
		},
		secondary: {
			chance: 100,
			boosts: {
				spe: -1,
				evasion: -1,
			},
		},
		target: "normal",
		type: "Ice",
	},
	//Drampa
	patientbeam: {
		num: 3146,
		accuracy: 100,
		basePower: 80,
		basePowerCallback(pokemon, target, move) {
			if (!pokemon.lastMoveUsed || pokemon.activeMoveActions <= 1) {
				return move.basePower;
			}
			if (pokemon.lastMoveUsed.category === 'Status' && pokemon.lastMoveUsed.id !== 'mefirst') {
				this.debug('doubling Patient Beam BP');
				return move.basePower * 2;
			}
			if (pokemon.lastMoveUsed.id === 'patientbeam') {
				this.debug('reducing Patient Beam BP');
				return 10;
			}
			return move.basePower;
		},
		category: "Special",
		name: "Patient Beam",
		desc: "The user attacks with a refined laser beam. This move's power is doubled if the user's previous move was not an offensive move. But using it twice in a row will result in low damage.",
		shortDesc: "Double Power if previous move was a Status move. Power is 10 on successive uses.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Hyper Beam", target);
		},
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Araquanid
	bubblelauncher: {
		num: 3147,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Bubble Launcher",
		desc: "The user catches its foe in a web of bubbles, giving it a weakness to Water-type moves. If used on an ally, a friendly bubble will replace the target's Ability with Water Bubble instead.",
		shortDesc: "Target gains Water-type weakness. On Ally: Ability changes to Water Bubble.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bubble Beam", target);
		},
		volatileStatus: 'bubbleweb', //Water-type weakness
		condition: {
			onStart(pokemon) {
				if (pokemon.terastallized) return false;
				this.add('-start', pokemon, 'Bubble Launcher');
			},
			onEffectivenessPriority: -2,
			onEffectiveness(typeMod, target, type, move) {
				if (move.type !== 'Water') return;
				if (!target) return;
				if (type !== target.getTypes()[0]) return;
				return typeMod + 1;
			},
		},
		onTryImmunity(target, source) {
			// Only if target is an ally
			// Truant and Insomnia have special treatment; they fail before
			// checking accuracy and will double Stomping Tantrum's BP
			if (source.isAlly(target) && (target.ability === 'truant' || target.ability === 'waterbubble')) {
				return false;
			}
		},
		onTryHit(target, source, move) {
			if (source.isAlly(target)) {
				move.volatileStatus = null;
				move.infiltrates = true;
				if (target.getAbility().flags['cantsuppress']) {
					return false;
				}
			}
		},
		onHit(target, source, move) {
			if (source.isAlly(target)) {
				const oldAbility = pokemon.setAbility('waterbubble');
				if (oldAbility) {
					this.add('-ability', pokemon, 'Water Bubble', '[from] move: Bubble Launcher');
					if (pokemon.status === 'brn') {
						pokemon.cureStatus();
					}
					return;
				}
				return oldAbility as false | null;
			}
		},
		secondary: null,
		target: "normal",
		type: "Water",
	},
	//Lycanroc-Midnight
	//Lycanroc-Dusk
	aggravarock: {
		num: 3148,
		accuracy: 100,
		basePower: 10,
		category: "Physical",
		name: "Aggravarock",
		desc: "The user throws a pebble to enrage its target. This move goes first, and the target can only use attacking moves for the three turns.",
		shortDesc: "Target is Taunted.",
		pp: 10,
		priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Rock Throw", target);
		},
		secondary: {
			chance: 100,
			volatileStatus: 'taunt',
		},
		target: "normal",
		type: "Rock",
	},
	//Avalugg
	icebergcrash: {
		num: 3149,
		accuracy: 100,
		basePower: 0,
		basePowerCallback(pokemon, target) {
			const targetWeight = target.getWeight();
			const pokemonWeight = pokemon.getWeight();
			let bp;
			if (pokemonWeight >= targetWeight * 5) {
				bp = 120;
			} else if (pokemonWeight >= targetWeight * 4) {
				bp = 100;
			} else if (pokemonWeight >= targetWeight * 3) {
				bp = 80;
			} else if (pokemonWeight >= targetWeight * 2) {
				bp = 60;
			} else {
				bp = 40;
			}
			this.debug('BP: ' + bp);
			return bp;
		},
		category: "Physical",
		name: "Iceberg Crash",
		desc: "The user charges at its target with its massive cold body. The more the user outweights the target, the greater the move's power.",
		shortDesc: "Higher damage if user outweights target.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Body Slam", target);
		},
		onTryHit(target, pokemon, move) {
			if (target.volatiles['dynamax']) {
				this.add('-fail', pokemon, 'Dynamax');
				this.attrLastMove('[still]');
				return null;
			}
		},
		secondary: null,
		target: "normal",
		type: "Ice",
	},
	//Torterra
	worldshell: {
		num: 3150,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "World Shell",
		desc: "The user and its allies take a moment to rest, benefitting from the user's shell. This move restores some of their HP and resets all their negative stat changes.",
		shortDesc: "Heal 25% HP and remove debuffs on user and allies.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, heal: 1, bypasssub: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Synthesis", target);
		},
		heal: [1, 4],
		//For some reason "clearnegativeboost" is only available as a z-move effect so here is the same effect hard-coded :(
		onHit(target) {
			let success = false;
			let i: BoostID;
			for (i in target.boosts) {
				if (target.boosts[i] >= 0) continue;
				target.boosts[i] = 0;
				success = true;
			}
			if (success) this.add('-message', `Negative stat changes have been removed for ${target.name}!`);
		},
		secondary: null,
		target: "allies",
		type: "Grass",
	},
	//Infernape
	blazingarts: {
		num: 3151,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Blazing Arts",
		desc: "The user improvises a new technique to hit its foe. This move is either physical or special—whichever will inflict more damage, and may burn the target.",
		shortDesc: "Becomes Special if more damaging. 20% chance of Burn.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Flare Blitz", target); //No custom animation!
		},
		onModifyMove(move, pokemon, target) {
			if (!target) return;
			const atk = pokemon.getStat('atk', false, true);
			const spa = pokemon.getStat('spa', false, true);
			const def = target.getStat('def', false, true);
			const spd = target.getStat('spd', false, true);
			const physical = Math.floor(Math.floor(Math.floor(Math.floor(2 * pokemon.level / 5 + 2) * 90 * atk) / def) / 50);
			const special = Math.floor(Math.floor(Math.floor(Math.floor(2 * pokemon.level / 5 + 2) * 90 * spa) / spd) / 50);
			if (physical < special || (physical === special && this.random(2) === 0)) {
				move.category = 'Special';
				move.flags.contact = 0;
			}
		},
		onHit(target, source, move) {
			//Copied from Shell Side Arm btw
			//"Shell Side Arm normally reveals its category via animation on cart, but doesn't play either custom animation against allies"
			if (!source.isAlly(target)) this.hint(move.category + " Blazing Arts");
		},
		onAfterSubDamage(damage, target, source, move) {
			if (!source.isAlly(target)) this.hint(move.category + " Blazing Arts");
		},
		secondary: {
			chance: 20,
			status: 'brn',
		},
		target: "normal",
		type: "Fire",
	},
	//Empoleon
	imperialsteel: {
		num: 3152,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Imperial Steel",
		desc: "The user strikes its foe with a sharp wing attack. This move lowers the target's Defense and Special Defense stats.",
		shortDesc: "Lowers target's Def. and SpD. by 1.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Slash", target);
		},
		secondary: {
			chance: 100,
			boosts: {
				def: -1,
				spd: -1,
			},
		},
		target: "normal",
		type: "Steel",
	},
	//Luxray
	huntingbolt: {
		num: 3153,
		accuracy: true,
		basePower: 40,
		category: "Physical",
		name: "Hunting Bolt",
		desc: "A precise attack that goes first and never misses. This move can also hit a target hidden behind a substitute.",
		shortDesc: "Goes first and bypasses Substitute.",
		pp: 10,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, bypasssub: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Spark", target);
		},
		secondary: null,
		target: "normal",
		type: "Electric",
	},
	//Lopunny
	flipkick: {
		num: 3154,
		accuracy: 95,
		basePower: 70,
		category: "Physical",
		name: "Flip Kick",
		desc: "The user throws an impressive kick that makes the target flinch. This move goes first but works only on the first turn each time the user enters battle.",
		shortDesc: "Goes first and inflicts Flinch. Works only on first turn out.",
		pp: 5,
		priority: 3,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Jump Kick", target);
		},
		onTry(source) {
			if (source.activeMoveActions > 1) {
				this.hint("Flip Kick only works on your first turn out.");
				return false;
			}
		},
		onDisableMove(pokemon) {
			if (pokemon.activeMoveActions) {
				pokemon.disableMove('flipkick');
			}
		},
		secondary: {
			chance: 100,
			volatileStatus: 'flinch',
		},
		target: "normal",
		type: "Normal",
	},
	//Rampardos
	headstart: {
		num: 3155,
		accuracy: 95,
		basePower: 60,
		category: "Physical",
		name: "Headstart",
		desc: "The user scans its target by delivering a headbutt to it. This move raises the user's stats depending on who moves first.",
		shortDesc: "Raises user's Atk by 1 if moves before target. Spe +1 if moves after target.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Headbutt", target);
		},
		onModifyMove(move, pokemon, target) {
			if (target.newlySwitched || this.queue.willMove(target)) {
				this.debug('User first: Atk boost');
				return;
			}
			this.debug('Target first: Spe boost');
			move.secondaries = [];
			move.secondaries.push({
				chance: 100,
				self: {
					boosts: {
						spe: 1,
					},
				},
			});
		},
		secondary: {
			chance: 100,
			self: {
				boosts: {
					atk: 1,
				},
			},
		},
		target: "normal",
		type: "Rock",
	},
	//Bastiodon
	stronghold: {
		num: 3156,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Stronghold",
		desc: "The user protects its allies from targeted attacks using its metal face. This move raises the user's stats depending on the damage taken during the turn.",
		shortDesc: "Draws foes' moves to the user. Raises Def or SpD depending on type of damage.",
		pp: 10,
		priority: 2,
		flags: {noassist: 1, failcopycat: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Iron Defense", target);
		},
		volatileStatus: 'stronghold',
		onTry(source) {
			return this.activePerHalf > 1;
		},
		condition: {
			duration: 1,
			onStart(target, source, effect) {
				if (effect?.id === 'zpower') {
					this.add('-singleturn', target, 'move: Stronghold', '[zeffect]');
				} else {
					this.add('-singleturn', target, 'move: Stronghold');
				}
			},
			onFoeRedirectTargetPriority: 1,
			onFoeRedirectTarget(target, source, source2, move) {
				if (!this.effectState.target.isSkyDropped() && this.validTarget(this.effectState.target, source, move.target)) {
					if (move.smartTarget) move.smartTarget = false;
					this.debug("Stronghold redirected target of move");
					return this.effectState.target;
				}
			},
			onDamagingHit(damage, target, source, move) {
				if (move.category === 'Physical') {
					this.boost({def: 1});
				}
				if (move.category === 'Special') {
					this.boost({spd: 1});
				}
			},
		},
		secondary: null,
		target: "self",
		type: "Steel",
		//left in for technicality but won't be used without z-moves
		zMove: {effect: 'clearnegativeboost'},
	},
	//Garchomp
	razorfin: {
		num: 3157,
		accuracy: 100,
		basePower: 40,
		category: "Physical",
		name: "Razorfin",
		desc: "The user quickly slices its target with one of its fins. This move always goes first.",
		shortDesc: "Goes first.",
		pp: 15,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Slash", target);
		},
		secondary: null,
		target: "normal",
		type: "Ground",
	},
	//Hippowdon
	sandcannon: {
		num: 3158,
		accuracy: 90,
		basePower: 110,
		category: "Physical",
		name: "Sand Cannon",
		desc: "The user exhales a blast of sand at full-force to attack opposing Pokémon. This move may also lower their Accuracy.",
		shortDesc: "Hits all foes. 10% chance to lower targets' Accuracy by 1.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sand Attack", target);
		},
		secondary: {
			chance: 10,
			boosts: {
				accuracy: -1,
			},
		},
		target: "allAdjacentFoes",
		type: "Ground",
	},
	//Toxicroak
	toxicnails: {
		num: 3159,
		accuracy: 95,
		basePower: 25,
		category: "Physical",
		name: "Toxic Nails",
		desc: "The user strikes its target multiple times with its claws, aiming to inflict Poison. The potency of the poison increases with the number of hits.",
		shortDesc: "Hits 2-5 times. Inflicts Poison or Toxic Poison depending on number of hits.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Poison Jab", target);
		},
		onModifyMove(move, pokemon, target) {
			if (move.multihit === 2 || move.multihit === 3) {
				move.status = 'psn';
			}
			else if (move.multihit === 4 || move.multihit === 5) {
				move.status = 'tox';
			}
		},
		multihit: [2, 5],
		secondary: null,
		target: "normal",
		type: "Poison",
	},
	//Abomasnow
	hailstorm: {
		num: 3160,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Hailstorm",
		desc: "The user attacks its target with small pinecones encoated with ice. This move's power goes up and damages all opposing Pokémon during snow weather.",
		shortDesc: "Hits all foes and 50% boost during Snow weather.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Hail", target);
		},
		onBasePower(basePower, source) {
			if (['hail', 'snow'].includes(source.effectiveWeather())) {
				this.debug('weather buff');
				return this.chainModify(1.5);
			}
		},
		onModifyMove(move, source, target) {
			if (['hail', 'snow'].includes(source.effectiveWeather())) {
				move.target = 'allAdjacentFoes';
			}
		},
		secondary: null,
		target: "normal",
		type: "Ice",
	},
	//Rotom
	overcharge: {
		num: 3161,
		accuracy: 90,
		basePower: 110,
		category: "Special",
		name: "Overcharge",
		desc: "The user attacks by surcharging the target's held item with electricity. The move fails if the target does not hold an item.",
		shortDesc: "Fails if the target is not holding an item.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Discharge", target);
		},
		onTry(source, target) {
			return !!target.item;
		},
		onTryHit(target, source, move) {
			this.add('-activate', target, 'move: Overcharge', this.dex.items.get(target.item).name);
		},
		secondary: null,
		target: "normal",
		type: "Electric",
	},
	//Rotom-Heat
	//Rotom-Wash
	//Rotom-Frost
	//Rotom-Fan
	//Rotom-Mow
	maintenance: {
		num: 3162,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Maintenance",
		desc: "The user performs quick upgrades on its engine, boosting its Special Attack, Speed and Accuracy.",
		shortDesc: "Raises user's SpA. Spe. and Accuracy by 1.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Shift Gear", target);
		},
		boosts: {
			spa: 1,
			spe: 1,
			accuracy: 1,
		},
		secondary: null,
		target: "self",
		type: "Electric",
	},
	//Watchog
	scout: {
		num: 3163,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Scout",
		desc: "The user goes on a recon mission to clear the target's barriers and protections, as well as lower the target's Defense.",
		shortDesc: "Goes first. Removes target's Protect, barriers & lowers Def. by 1.",
		pp: 5,
		priority: 2,
		flags: {reflectable: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Tidy Up", target);
		},
		breaksProtect: true,
		onHit(target, source, move) {
			let success = false;
			//Scout will not work on a Substitute!
			if (!target.volatiles['substitute'] || move.infiltrates) success = !!this.boost({def: -1});
			const removeTarget = [
				'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist',
			];
			for (const targetCondition of removeTarget) {
				if (target.side.removeSideCondition(targetCondition)) {
					if (!removeAll.includes(targetCondition)) continue;
					this.add('-sideend', target.side, this.dex.conditions.get(targetCondition).name, '[from] move: Scout', '[of] ' + source);
					success = true;
				}
			}
			return success;
		},
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Liepard
	treachery: {
		num: 3164,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Treachery",
		desc: "The user tricks its target and attacks from behind. This move cannot be blocked and is either physical or special—whichever will inflict more damage.",
		shortDesc: "Becomes Special if more damaging. Ignores Protect.",
		pp: 5,
		priority: 0,
		flags: {mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dark Pulse", target); //No custom animation!
		},
		onModifyMove(move, pokemon, target) {
			if (!target) return;
			const atk = pokemon.getStat('atk', false, true);
			const spa = pokemon.getStat('spa', false, true);
			const def = target.getStat('def', false, true);
			const spd = target.getStat('spd', false, true);
			const physical = Math.floor(Math.floor(Math.floor(Math.floor(2 * pokemon.level / 5 + 2) * 90 * atk) / def) / 50);
			const special = Math.floor(Math.floor(Math.floor(Math.floor(2 * pokemon.level / 5 + 2) * 90 * spa) / spd) / 50);
			if (physical < special || (physical === special && this.random(2) === 0)) {
				move.category = 'Special';
			}
		},
		onHit(target, source, move) {
			//Copied from Shell Side Arm btw
			//"Shell Side Arm normally reveals its category via animation on cart, but doesn't play either custom animation against allies"
			if (!source.isAlly(target)) this.hint(move.category + " Treachery");
		},
		onAfterSubDamage(damage, target, source, move) {
			if (!source.isAlly(target)) this.hint(move.category + " Treachery");
		},
		secondary: null,
		target: "normal",
		type: "Dark",
	},
	//Simisage
	wildleaf: {
		num: 3165,
		accuracy: 100,
		basePower: 75,
		category: "Physical",
		name: "Wild Leaf",
		desc: "After using this unruly move, the user taunts the target, preventing them from using Status moves for three turns. It has a high chance of landing a critical hit.",
		shortDesc: "High critical hit ratio. Target is Taunted.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		critRatio: 2,
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Vine Whip", target);
		},
		secondary: {
			chance: 100,
			volatileStatus: 'taunt',
		},
		target: "normal",
		type: "Grass",
	},
	//Simisear
	slickfire: {
		num: 3166,
		accuracy: 95,
		basePower: 60,
		category: "Special",
		name: "Slick Fire",
		desc: "The user scatters mysterious embers on opposing Pokémon to damage them. This move prevents the targets from repeating moves and has a chance of burning them.",
		shortDesc: "Hits all foes. Inflicts Torment. 30% chance to Burn.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Ember", target);
		},
		secondaries: [
			{
				chance: 30,
				status: 'brn',
			}, {
				chance: 100,
				volatileStatus: 'torment',
			},
		],
		target: "allAdjacentFoes",
		type: "Fire",
	},
	//Simipour
	coolstream: {
		num: 3167,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Cool Stream",
		desc: "The user launches a drizzle of clean water to heal both itself and its allies on the field. The water also washes away hazards such as Spikes from the user's side of the field.",
		shortDesc: "Heal 25% HP to user and allies on field. Removes hazards on user's side.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, heal: 1, bypasssub: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Life Dew", target);
		},
		heal: [1, 4],
		onHit(target, source, move) {
			let success = false;
			const removeAll = [
				'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge',
			];
			for (const sideCondition of removeAll) {
				if (source.side.removeSideCondition(sideCondition)) {
					this.add('-sideend', source.side, this.dex.conditions.get(sideCondition).name, '[from] move: Cool Stream', '[of] ' + source);
					success = true;
				}
			}
			return success;
		},
		secondary: null,
		target: "allies",
		type: "Water",
	},
	//Excadrill
	drilldozer: {
		num: 3168,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Drill Dozer",
		desc: "The user rotates at high speed and spin-charges onto the target. This also damages the user quite a lot and may reduce the target's Defense.",
		shortDesc: "10% chance of Def-1 to target. 33% Recoil damage.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Smart Strike", target);
		},
		recoil: [33, 100],
		secondary: {
			chance: 10,
			boosts: {
				def: -1,
			},
		},
		target: "normal",
		type: "Steel",
	},
	//Conkeldurr
	piledriver: {
		num: 3169,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Piledriver",
		desc: "The user crushes its target using the tools at its disposal. This may also leave the target with paralysis.",
		shortDesc: "30% chance of Paralysis.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Hammer Arm", target);
		},
		secondary: {
			chance: 30,
			status: 'par',
		},
		target: "normal",
		type: "Fighting",
	},
	ridethewind: {
		num: 3170,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Ride The Wind",
		desc: "The user summons a whirlwind that boosts the Speed stats of its allies for four turns, then flies away to switch places with a party Pokémon in waiting.",
		shortDesc: "Doubles allies' Speed for 4 turns. User switches out.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1, wind: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Tailwind", target);
		},
		sideCondition: 'tailwind',
		selfSwitch: true,
		secondary: null,
		target: "allySide",
		type: "Flying",
	},
	//Krookodile
	overrule: {
		num: 3171,
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		name: "Overrule",
		desc: "The user steps on the target and suppresses it to make its move go last this turn.",
		shortDesc: "Makes target move last if it did not move before the user.",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Stomp", target);
		},
		onAfterHit(target, source, move) {
			if (this.activePerHalf === 1) return; // No additional effect in singles
			if (!move.hasSheerForce && target.hp) {
				const action = this.queue.willMove(target);
				if (!action) return;

				action.order = 201;
				this.add('-activate', target, 'move: Overrule');
			}
		},
		onAfterSubDamage(target, source, move) {
			if (this.activePerHalf === 1) return; // No additional effect in singles
			if (!move.hasSheerForce && move.infiltrates && target.hp) { // On Sub damage: Additional effect only if move is affected be Infiltration
				const action = this.queue.willMove(target);
				if (!action) return;

				action.order = 201;
				this.add('-activate', target, 'move: Overrule');
			}
		},
		secondary: {}, // Sheer Force-boosted
		target: "normal",
		type: "Dark",
	},
	//Cofagrigus
	necromancy: {
		num: 3172,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Necromancy",
		desc: "The user unleashes an powerful curse, damaging all surrounding Pokémon with the Mummy Ability and draining their HP. This may also lower their Special Defense.",
		shortDesc: "Hits all adjacent targets with Mummy and 50% chance of SpD-1. Heals user for 50% damage.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, heal: 1, metronome: 1},
		drain: [1, 2],
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dark Pulse", target);
		},
		onTryImmunity(target, source) { // Targets without the Mummy ability are immune
			if (target.ability !== 'mummy') {
				return false;
			}
		},
		secondary: {
			chance: 50,
			boosts: {
				spd: 1,
			},
		},
		target: "allAdjacent",
		type: "Ghost",
	},
	//Garbodor
	stinkbomb: {
		num: 3173,
		accuracy: 100,
		basePower: 100,
		category: "Physical",
		name: "Stink Bomb",
		desc: "The user throws a explosive made of filth and trash at its target. This move's power is boosted more than usual if it's a supereffective hit.",
		shortDesc: "BP*1.3 if super effective.",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, bullet: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sludge Bomb", target);
		},
		// Immunities through abilities are handled withing each ability.
		// To improve(?): add a funny message before the move goes off (i.e. Chilly Reception)
		onBasePower(basePower, source, target, move) {
			if (target.runEffectiveness(move) > 0) {
				// Placeholder
				this.debug(`Stink Bomb super effective buff`);
				return this.chainModify([5461, 4096]);
			}
		},
		secondary: null,
		target: "normal",
		type: "Poison",
	},
	//Vanilluxe
	snowcannon: {
		num: 3174,
		accuracy: 100,
		basePower: 80,
		category: "Special",
		name: "Snow Cannon",
		desc: "The user spins and projects snow everywhere around itself to attack. This may also freeze any Pokémon it hits.",
		shortDesc: "Hits all adjacent targets. 20% chance of Freeze.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Powder Snow", target);
		},
		secondary: {
			chance: 20,
			status: 'frz',
		},
		target: "allAdjacent",
		type: "Ice",
	},
	//Emolga
	flyingsparks: {
		num: 3175,
		accuracy: 95,
		basePower: 50,
		category: "Special",
		name: "Flying Sparks",
		desc: "The user scatters electric sparks on opposing Pokémon to damage them. This move has a high chance of paralysing its targets.",
		shortDesc: "Hits all foes. 50% chance of Paralysis.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Shock Wave", target);
		},
		secondary: {
			chance: 50,
			status: 'par',
		},
		target: "allAdjacentFoes",
		type: "Electric",
	},
	//Chandelure
	soulfire: {
		num: 3176,
		accuracy: 100,
		basePower: 50,
		basePowerCallback(pokemon, target) {
			let power = 50 + 50 * target.positiveBoosts();
			if (power > 250) power = 250;
			this.debug('BP: ' + power);
			return power;
		},
		category: "Special",
		name: "Soulfire",
		desc: "This move gains power the more the target has powered up with stat changes, but these stat changes will be removed afterwards.",
		shortDesc: "BP+50 for each stat boost on target (max: 250). Removes boosts to stats and crit chance.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Inferno", target);
		},
		onHit(target) {
			target.clearBoosts();
			this.add('-clearboost', target);
		},
		secondary: null,
		target: "normal",
		type: "Fire",
	},
	//Stunfisk
	shocktrap: {
		num: 3177,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Shock Trap",
		desc: "After charging up, the user boosts the damage of its next Electric-type move. Making direct contact with the Pokémon while it's charging makes it lose focus, but results in paralysis for the attacker.",
		shortDesc: "Charge at end of turn unless hit by contact. Paralyzes any Pokémon that makes contact.",
		pp: 15,
		priority: -3,
		flags: {failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Spark", target);
		},
		priorityChargeCallback(pokemon) {
			pokemon.addVolatile('shocktrap');
		},
		beforeMoveCallback(pokemon) {
			if (pokemon.volatiles['shocktrap']?.lostFocus) {
				this.add('cant', pokemon, 'Shock Trap', 'Shock Trap');
				return true;
			}
		},
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-singleturn', pokemon, 'move: Shock Trap');
			},
			onHit(target, source, move) {
				if (this.checkMoveMakesContact(move, source, target)) {
					source.trySetStatus('par', target);
					this.effectState.lostFocus = true;
				}
			},
			onTryAddVolatile(status, pokemon) {
				if (status.id === 'flinch') return null;
			},
		},
		// FIXME: onMoveAborted(pokemon) {pokemon.removeVolatile('shocktrap')}, (taken from Beak Blast)
		onAfterMove(pokemon) {
			pokemon.removeVolatile('shocktrap');
		},
		volatileStatus: 'charge',
		secondary: null,
		target: "self",
		type: "Electric",
	},
	//Golurk
	titanomachia: {
		num: 3178,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Titanomachia",
		desc: "A dangerous move that taps into an ancient power. The user cannot choose the target of this move.",
		shortDesc: "Hits a random adjacent foe.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Dynamic Punch", target);
		},
		secondary: null,
		target: "randomNormal",
		type: "Ghost",
	},
	//Furfrou
	poshparade: {
		num: 3179,
		accuracy: 100,
		basePower: 95,
		category: "Physical",
		name: "Posh Parade",
		desc: "The user charges onto the target and strikes a pose. An elegant attack which behaves differently if Furfrou has been trimmed.",
		shortDesc: "Trimmed Furfrou: 80 BP, Atk-2 & SpA-1 to target.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Return", target);
		},
		onTry(source) {
			if (source.species.name === 'Furfrou') {
				return;
			}
			this.hint("Only a Pokemon whose form is Furfrou can use this move.");
			this.attrLastMove('[still]');
			this.add('-fail', source, 'move: Posh Parade');
			this.add('-message', `${source.name} could not pull off the elegance of the move!`);
			return null;
		},
		onModifyMove(move, pokemon) { // Trim check
			const trimForm = ["Furfrou-Dandy", "Furfrou-Debutante", "Furfrou-Diamond", "Furfrou-Heart", "Furfrou-Kabuki", "Furfrou-La Reine", "Furfrou-Matron", "Furfrou-Pharaoh", "Furfrou-Star"];
			if (trimForm.includes(pokemon.species.name)) {
				move.basePower = 80;
				move.secondaries = [];
				move.secondaries.push({
					chance: 100,
					boosts: {
						atk: -2,
						spa: -1,
					},
				});
			}
		},
		secondary: null,
		target: "normal",
		type: "Normal",
	},
	//Aromatisse
	heavyperfume: {
		num: 3180,
		accuracy: 90,
		basePower: 60,
		category: "Special",
		name: "Heavy Perfume",
		desc: "The user vaporizes a mystical perfume that sticks and causes the target's Sp. Atk. stat to drop each turn for three turns.",
		shortDesc: "SpA-1 on target each turn for 3 turns.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Aromatic Mist", target);
		},
		condition: {
			noCopy: true,
			duration: 4,
			onStart(pokemon) {
				this.add('-start', pokemon, 'Heavy Perfume');
			},
			onUpdate(pokemon) {
				if (this.effectState.source && !this.effectState.source.isActive) {
					pokemon.removeVolatile('heavyperfume');
				}
			},
			onResidualOrder: 14,
			onResidual(pokemon) {
				this.boost({spa: -1}, pokemon, this.effectState.source);
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'Heavy Perfume', '[silent]');
			},
		},
		secondary: {
			chance: 100,
			volatileStatus: 'heavyperfume',
		},
		target: "normal",
		type: "Fairy",
	},
	//Slurpuff
	sugarrush: {
		num: 3181,
		accuracy: 100,
		basePower: 20,
		category: "Physical",
		name: "Sugar Rush",
		desc: "The user launches itself onto its target to attack and leave a sweet scent that lowers its evasiveness. This move usually goes first.",
		shortDesc: "Goes first. Lowers the target's Evasion by 1.",
		pp: 10,
		priority: 1,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Quick Attack", target);
		},
		secondary: {
			chance: 100,
			boosts: {
				evasion: -1,
			},
		},
		target: "normal",
		type: "Fairy",
	},
	//Aurorus
	whitewall: {
		num: 3182,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "White Wall",
		desc: "The user freezes the air to create a shield and protect itself from incoming damage. This move harshly lowers the Special Defense of any attacker that makes direct contact.",
		shortDesc: "Protects from attacking moves. SpD-2 on attacker if contact.",
		pp: 5,
		priority: 4,
		flags: {noassist: 1, failcopycat: 1, failinstruct: 1},
		stallingMove: true,
		volatileStatus: 'whitewall',
		onPrepareHit(pokemon) {
			this.attrLastMove('[still]');
			this.add('-anim', pokemon, "Barrier", pokemon);
			return !!this.queue.willAct() && this.runEvent('StallMove', pokemon);
		},
		onHit(pokemon) {
			pokemon.addVolatile('stall');
		},
		condition: {
			duration: 1,
			onStart(target) {
				this.add('-singleturn', target, 'Protect');
			},
			onTryHitPriority: 3,
			onTryHit(target, source, move) {
				if (!move.flags['protect'] || move.category === 'Status') {
					if (['gmaxoneblow', 'gmaxrapidflow'].includes(move.id)) return;
					if (move.isZ || move.isMax) target.getMoveHitData(move).zBrokeProtect = true;
					return;
				}
				if (move.smartTarget) {
					move.smartTarget = false;
				} else {
					this.add('-activate', target, 'move: Protect');
				}
				const lockedmove = source.getVolatile('lockedmove');
				if (lockedmove) {
					// Outrage counter is reset
					if (source.volatiles['lockedmove'].duration === 2) {
						delete source.volatiles['lockedmove'];
					}
				}
				if (this.checkMoveMakesContact(move, source, target)) {
					this.boost({spd: -2}, source, target, this.dex.getActiveMove("White Wall"));
				}
				return this.NOT_FAIL;
			},
			onHit(target, source, move) {
				if (move.isZOrMaxPowered && this.checkMoveMakesContact(move, source, target)) {
					this.boost({spd: -2}, source, target, this.dex.getActiveMove("White Wall"));
				}
			},
		},
		secondary: null,
		target: "self",
		type: "Ice",
	},
	//Dedenne
	radiosignal: {
		num: 3183,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Radio Signal",
		desc: "The user sends an electric wave then switches places with a party Pokémon. The replacing ally recieves the frequency and is granted a Speed boost.",
		shortDesc: "User switches out. Speed+1 to replacement Pokémon.",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Thunder Wave", target);
		},
		onTryHit(source) {
			if (!this.canSwitch(source.side)) {
				this.attrLastMove('[still]');
				this.add('-fail', source);
				return this.NOT_FAIL;
			}
		},
		slotCondition: 'radiosignal',
		condition: {
			onSwap(target) {
				if (!target.fainted && target.boosts.spe < 6) {
					this.boost({spe: 1}, target);
					this.add('-message', `${target.name} recieved the transmission!`);
					target.side.removeSlotCondition(target, 'radiosignal');
				}
			},
		},
		selfSwitch: true,
		secondary: null,
		target: "self",
		type: "Electric",
	},
	//Goodra
	slimebody: {
		num: 3184,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Slime Body",
		desc: "The user covers its or its ally's body with slime to greatly boost their Speed stat. However, this move also slightly lowers their Accuracy.",
		shortDesc: "Spe+3 & Accuracy-1 on user or ally. Rain: No Acc. debuff.",
		pp: 10,
		priority: 0,
		flags: {bypasssub: 1, allyanim: 1, snatch: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Sludge Bomb", target);
		},
		onModifyMove(move, pokemon, target) {
			if (['raindance', 'primordialsea'].includes(target.effectiveWeather())) {
				move.boosts = { spe: 3, };
			}
		},
		boosts: {
			spe: 3,
			accuracy: -1,
		},
		secondary: null,
		target: "adjacentAllyOrSelf",
		type: "Poison",
	},
	//Mudsdale
	heavymud: {
		num: 3185,
		accuracy: 100,
		basePower: 0,
		category: "Status",
		name: "Heavy Mud",
		desc: "The user spits a special mud that reduces the target's Speed and prevents it from remaining airborne.",
		shortDesc: "Spe-2. Target becomes grounded. Can hit Sky-High.",
		pp: 10,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, nonsky: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Mud Bomb", target);
		},
		volatileStatus: 'smackdown',
		boosts: {
			spe: -2,
		},
		secondary: null,
		target: "normal",
		type: "Ground",
	},
	//Crabominable
	icefoam: {
		num: 3186,
		accuracy: 95,
		basePower: 0,
		category: "Status",
		name: "Ice Foam",
		desc: "The user throws icy bubbles to stop the target in its tracks and make it move last during the next turn.",
		shortDesc: "Target moves last on following turn.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Bubble Beam", target);
		},
		volatileStatus: 'icefoam',
		condition: {
			noCopy: true, // doesn't get copied by Baton Pass
			duration: 2,
			onFractionalPriority(priority, pokemon, target, move) {
				//This unsures that the stall effect does not activate on the turn where Ice Foam is applied
				if (pokemon.volatiles['icefoam'].duration === 1) {
					return -0.1;
				}
			},
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Ice Foam');
			},
			onResidualOrder: 23,
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Ice Foam', '[silent]');
			},
		},
		secondary: null,
		target: "normal",
		type: "Ice",
	},
	//Incineroar
	alolanwhip: {
		num: 3187,
		accuracy: 95,
		basePower: 90,
		category: "Physical",
		name: "Alolan Whip",
		desc: "The user throws the target on the ropes and follows-up with a wrestling move. This may also leave the target confused or unable to use sound moves.",
		shortDesc: "40% chance to prevent sound moves (2 turns) or Confusion.",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[still]');
			this.add('-anim', source, "Circle Throw", target);
		},
		secondary: {
			chance: 40,
			onHit(target, source) {
				const result = this.random(2);
				if (result === 0) {
					target.addVolatile('confusion', source);
				} else {
					target.addVolatile('throatchop', source);
				}
			},
		},
		target: "normal",
		type: "Dark",
	},
	//Signature moves remixed
	//Raticate
	//Raticate-Alola
	hyperfang: {
		inherit: true,
		desc: "The user bites hard on the target with its sharp front fangs. This may also make the target flinch.",
		shortDesc: "30% chance of Flinch on target.",
		accuracy: 100,
		basePower: 100,
		pp: 10,
		secondary: {
			chance: 30,
			volatileStatus: 'flinch',
		},
	},
	//Exeggutor
	//Exeggutor-Alola
	barrage: {
		inherit: true,
		desc: "Round objects are hurled at the target to strike two to five times in a row. This move may confuse the target.",
		shortDesc: "Hits 2-5 times. 20% chance of Confusion on target.",
		accuracy: 85,
		basePower: 25,
		pp: 10,
		secondary: {
			chance: 20,
			volatileStatus: 'confusion',
		},
		type: "Grass",
	},
	//Alakazam
	kinesis: {
		inherit: true,
		desc: "The user distracts the target by bending a spoon. This lowers the target's Special Attack, Special Defense and Accuracy stats.",
		shortDesc: "Inflicts SpA -1, SpD -1 and Accuracy -1 to target.",
		boosts: {
			spa: -1,
			spd: -1,
			accuracy: -1,
		},
	},
	//Vivillon
	powder: {
		inherit: true,
		desc: "The user covers the target in a combustible powder. If the target uses or is damaged by a Fire-type move, the powder explodes and damages the target.",
		shortDesc: "Inflicts Powder: Damages target that is hit by or attempts a Fire type move (once per turn).",
		volatileStatus: 'powder',
		condition: {
			duration: 1,
			onStart(target) {
				this.add('-singleturn', target, 'Powder');
			},
			onAfterMoveSecondary(target, source, move) {
				if (!target.hp) return;
				if (target.isActive && move.type === 'Fire') {
					this.add('-activate', target, 'move: Powder');
					this.damage(this.clampIntRange(Math.round(target.maxhp / 4), 1));
					target.removeVolatile('powder');
				}
			},
			onTryMovePriority: -1,
			onTryMove(pokemon, target, move) {
				if (move.type === 'Fire') {
					this.add('-activate', pokemon, 'move: Powder');
					this.damage(this.clampIntRange(Math.round(pokemon.maxhp / 4), 1));
					this.attrLastMove('[still]');
					pokemon.removeVolatile('powder');
					return false;
				}
			},
		},
	},
	//Old moves remixed (for technicality)
	//[Heal block] status is defined in the 'Heal Block' move, so the duration of the status effect is set inside the move itself
	//For 'Secret Thorns'
	healblock: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(target, source, effect) {
				if (effect?.name === "Psychic Noise" || effect?.name === "Secret Thorns") {
					return 2;
				}
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Heal Block');
					return 7;
				}
				return 5;
			},
			onStart(pokemon, source) {
				this.add('-start', pokemon, 'move: Heal Block');
				source.moveThisTurnResult = true;
			},
			onDisableMove(pokemon) {
				for (const moveSlot of pokemon.moveSlots) {
					if (this.dex.moves.get(moveSlot.id).flags['heal']) {
						pokemon.disableMove(moveSlot.id);
					}
				}
			},
			onBeforeMovePriority: 6,
			onBeforeMove(pokemon, target, move) {
				if (move.flags['heal'] && !move.isZ && !move.isMax) {
					this.add('cant', pokemon, 'move: Heal Block', move);
					return false;
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.flags['heal'] && !move.isZ && !move.isMax) {
					this.add('cant', pokemon, 'move: Heal Block', move);
					return false;
				}
			},
			onResidualOrder: 20,
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Heal Block');
			},
			onTryHeal(damage, target, source, effect) {
				if ((effect?.id === 'zpower') || this.effectState.isZ) return damage;
				return false;
			},
			onRestart(target, source, effect) {
				if (effect?.name === 'Psychic Noise') return;

				this.add('-fail', target, 'move: Heal Block'); // Succeeds to supress downstream messages
				if (!source.moveThisTurnResult) {
					source.moveThisTurnResult = false;
				}
			},
		},
	},
	//Moves boosted against a target that used Minimize are defined inside the move itself
	//For 'Poison Wheel', 'Iceberg Crash', 'Piledriver'
	minimize: {
		inherit: true,
		condition: {
			noCopy: true,
			onRestart: () => null,
			onSourceModifyDamage(damage, source, target, move) {
				const boostedMoves = [
					'stomp', 'steamroller', 'bodyslam', 'flyingpress', 'dragonrush', 'heatcrash', 'heavyslam', 'maliciousmoonsault',
					'poisonwheel', 'icebergcrash', 'piledriver',
				];
				if (boostedMoves.includes(move.id)) {
					return this.chainModify(2);
				}
			},
			onAccuracy(accuracy, target, source, move) {
				const boostedMoves = [
					'stomp', 'steamroller', 'bodyslam', 'flyingpress', 'dragonrush', 'heatcrash', 'heavyslam', 'maliciousmoonsault',
					'poisonwheel', 'icebergcrash', 'piledriver',
				];
				if (boostedMoves.includes(move.id)) {
					return true;
				}
				return accuracy;
			},
		},
	},
	//Moves that grants aerial invulnerability (Fly, Bounce, Sky Drop) have specific checks that need to be defined within the move itself
	//For 'Air Strike', 'Heavy Mud'
	bounce: {
		inherit: true,
		condition: {
			duration: 2,
			onInvulnerability(target, source, move) {
				if (['gust', 'twister', 'skyuppercut', 'thunder', 'hurricane', 'smackdown', 'thousandarrows', 'airstrike', 'heavymud',].includes(move.id)) {
					return;
				}
				return false;
			},
			onSourceBasePower(basePower, target, source, move) {
				if (move.id === 'gust' || move.id === 'twister') {
					return this.chainModify(2);
				}
			},
		},
	},
	fly: {
		inherit: true,
		condition: {
			duration: 2,
			onInvulnerability(target, source, move) {
				if (['gust', 'twister', 'skyuppercut', 'thunder', 'hurricane', 'smackdown', 'thousandarrows', 'airstrike', 'heavymud',].includes(move.id)) {
					return;
				}
				return false;
			},
			onSourceBasePower(basePower, target, source, move) {
				if (move.id === 'gust' || move.id === 'twister') {
					return this.chainModify(2);
				}
			},
		},
	},
	skydrop: {
		inherit: true,
		condition: {
			duration: 2,
			onAnyDragOut(pokemon) {
				if (pokemon === this.effectState.target || pokemon === this.effectState.source) return false;
			},
			onFoeTrapPokemonPriority: -15,
			onFoeTrapPokemon(defender) {
				if (defender !== this.effectState.source) return;
				defender.trapped = true;
			},
			onFoeBeforeMovePriority: 12,
			onFoeBeforeMove(attacker, defender, move) {
				if (attacker === this.effectState.source) {
					attacker.activeMoveActions--;
					this.debug('Sky drop nullifying.');
					return null;
				}
			},
			onRedirectTargetPriority: 99,
			onRedirectTarget(target, source, source2) {
				if (source !== this.effectState.target) return;
				if (this.effectState.source.fainted) return;
				return this.effectState.source;
			},
			onAnyInvulnerability(target, source, move) {
				if (target !== this.effectState.target && target !== this.effectState.source) {
					return;
				}
				if (source === this.effectState.target && target === this.effectState.source) {
					return;
				}
				if (['gust', 'twister', 'skyuppercut', 'thunder', 'hurricane', 'smackdown', 'thousandarrows', 'airstrike', 'heavymud',].includes(move.id)) {
					return;
				}
				return false;
			},
			onAnyBasePower(basePower, target, source, move) {
				if (target !== this.effectState.target && target !== this.effectState.source) {
					return;
				}
				if (source === this.effectState.target && target === this.effectState.source) {
					return;
				}
				if (move.id === 'gust' || move.id === 'twister') {
					this.debug('BP doubled on midair target');
					return this.chainModify(2);
				}
			},
			onFaint(target) {
				if (target.volatiles['skydrop'] && target.volatiles['twoturnmove'].source) {
					this.add('-end', target.volatiles['twoturnmove'].source, 'Sky Drop', '[interrupt]');
				}
			},
		},
	},
	//Field effects have special interactions with specific moves
	//Court Change - For 'Still Water', 'Magic Garden' (all flowers)
	courtchange: {
		inherit: true,
		onHitField(target, source) {
			const sideConditions = [
				'mist', 'lightscreen', 'reflect', 'spikes', 'safeguard', 'tailwind', 'toxicspikes', 'stealthrock', 'waterpledge', 'firepledge', 'grasspledge', 'stickyweb', 'auroraveil', 'gmaxsteelsurge', 'gmaxcannonade', 'gmaxvinelash', 'gmaxwildfire',
				'stillwater', 'whiteflowergarden', 'orangeflowergarden', 'redflowergarden', 'blueflowergarden', 'yellowflowergarden',
			];
			let success = false;
			if (this.gameType === "freeforall") {
				// random integer from 1-3 inclusive
				const offset = this.random(3) + 1;
				// the list of all sides in counterclockwise order
				const sides = [this.sides[0], this.sides[2]!, this.sides[1], this.sides[3]!];
				const temp: {[k: number]: typeof source.side.sideConditions} = {0: {}, 1: {}, 2: {}, 3: {}};
				for (const side of sides) {
					for (const id in side.sideConditions) {
						if (!sideConditions.includes(id)) continue;
						temp[side.n][id] = side.sideConditions[id];
						delete side.sideConditions[id];
						const effectName = this.dex.conditions.get(id).name;
						this.add('-sideend', side, effectName, '[silent]');
						success = true;
					}
				}
				for (let i = 0; i < 4; i++) {
					const sourceSideConditions = temp[sides[i].n];
					const targetSide = sides[(i + offset) % 4]; // the next side in rotation
					for (const id in sourceSideConditions) {
						targetSide.sideConditions[id] = sourceSideConditions[id];
						const effectName = this.dex.conditions.get(id).name;
						let layers = sourceSideConditions[id].layers || 1;
						for (; layers > 0; layers--) this.add('-sidestart', targetSide, effectName, '[silent]');
					}
				}
			} else {
				const sourceSideConditions = source.side.sideConditions;
				const targetSideConditions = source.side.foe.sideConditions;
				const sourceTemp: typeof sourceSideConditions = {};
				const targetTemp: typeof targetSideConditions = {};
				for (const id in sourceSideConditions) {
					if (!sideConditions.includes(id)) continue;
					sourceTemp[id] = sourceSideConditions[id];
					delete sourceSideConditions[id];
					success = true;
				}
				for (const id in targetSideConditions) {
					if (!sideConditions.includes(id)) continue;
					targetTemp[id] = targetSideConditions[id];
					delete targetSideConditions[id];
					success = true;
				}
				for (const id in sourceTemp) {
					targetSideConditions[id] = sourceTemp[id];
				}
				for (const id in targetTemp) {
					sourceSideConditions[id] = targetTemp[id];
				}
				this.add('-swapsideconditions');
			}
			if (!success) return false;
			this.add('-activate', source, 'move: Court Change');
		},
	},
	//Moves that can bypass move-restricting volatile statuses (Taunt) are defined within the move itself
	//Taunt - For 'Shell Reaction'
	taunt: {
		inherit: true,
		condition: {
			duration: 3,
			onStart(target) {
				if (target.activeTurns && !this.queue.willMove(target)) {
					this.effectState.duration++;
				}
				this.add('-start', target, 'move: Taunt');
			},
			onResidualOrder: 15,
			onEnd(target) {
				this.add('-end', target, 'move: Taunt');
			},
			onDisableMove(pokemon) {
				for (const moveSlot of pokemon.moveSlots) {
					const move = this.dex.moves.get(moveSlot.id);
					if (move.category === 'Status' && move.id !== 'mefirst' && move.id !== 'shellreaction') {
						pokemon.disableMove(moveSlot.id);
					}
				}
			},
			onBeforeMovePriority: 5,
			onBeforeMove(attacker, defender, move) {
				if (!move.isZ && !move.isMax && move.category === 'Status' && move.id !== 'mefirst' && move.id !== 'shellreaction') {
					this.add('cant', attacker, 'move: Taunt', move);
					return false;
				}
			},
		},
	},
	//Moves that visibly charge at the start of the turn and activate at the end of the turn have a specific check to make the move Instruct fail
	//For 'Fake Branch', 'Armor Lance', 'Pyromancy', 'Shock Trap'
	instruct: {
		inherit: true,
		onHit(target, source) {
			if (!target.lastMove || target.volatiles['dynamax']) return false;
			const lastMove = target.lastMove;
			const moveIndex = target.moves.indexOf(lastMove.id);
			if (
				lastMove.flags['failinstruct'] || lastMove.isZ || lastMove.isMax ||
				lastMove.flags['charge'] || lastMove.flags['recharge'] ||
				target.volatiles['beakblast'] || target.volatiles['focuspunch'] || target.volatiles['shelltrap'] || 
				target.volatiles['fakebranch'] || target.volatiles['armorlance'] || target.volatiles['pyromancy'] || target.volatiles['shocktrap'] || 
				(target.moveSlots[moveIndex] && target.moveSlots[moveIndex].pp <= 0)
			) {
				return false;
			}
			this.add('-singleturn', target, 'move: Instruct', '[of] ' + source);
			this.queue.prioritizeAction(this.queue.resolveAction({
				choice: 'move',
				pokemon: target,
				moveid: target.lastMove.id,
				targetLoc: target.lastMoveTargetLoc!,
			})[0] as MoveAction);
		},
	},
	//The Charge effect is removed if the user uses any Electric move besides Charge, so other exceptions are defined within the move itself
	//For 'Solar Charge', 'Thunder Charge', 'Shock Trap'
	charge: {
		inherit: true,
		condition: {
			onStart(pokemon, source, effect) {
				if (effect && ['Electromorphosis', 'Wind Power'].includes(effect.name)) {
					this.add('-start', pokemon, 'Charge', this.activeMove!.name, '[from] ability: ' + effect.name);
				} else {
					this.add('-start', pokemon, 'Charge');
				}
			},
			onRestart(pokemon, source, effect) {
				if (effect && ['Electromorphosis', 'Wind Power'].includes(effect.name)) {
					this.add('-start', pokemon, 'Charge', this.activeMove!.name, '[from] ability: ' + effect.name);
				} else {
					this.add('-start', pokemon, 'Charge');
				}
			},
			onBasePowerPriority: 9,
			onBasePower(basePower, attacker, defender, move) {
				if (move.type === 'Electric') {
					this.debug('charge boost');
					return this.chainModify(2);
				}
			},
			onMoveAborted(pokemon, target, move) {
				if (move.type === 'Electric' && !['charge', 'solarcharge', 'thundercharge', 'shocktrap'].includes(move.id)) {
					pokemon.removeVolatile('charge');
				}
			},
			onAfterMove(pokemon, target, move) {
				if (move.type === 'Electric' && !['charge', 'solarcharge', 'thundercharge', 'shocktrap'].includes(move.id)) {
					pokemon.removeVolatile('charge');
				}
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'Charge', '[silent]');
			},
		},
	},
	//Moves weakened by Grassy Terrain are defined inside the move itself
	//For 'Ground Rift'
	grassyterrain: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('terrainextender')) {
					return 8;
				}
				return 5;
			},
			onBasePowerPriority: 6,
			onBasePower(basePower, attacker, defender, move) {
				const weakenedMoves = ['earthquake', 'bulldoze', 'magnitude', 'groundrift'];
				if (weakenedMoves.includes(move.id) && defender.isGrounded() && !defender.isSemiInvulnerable()) {
					this.debug('move weakened by grassy terrain');
					return this.chainModify(0.5);
				}
				if (move.type === 'Grass' && attacker.isGrounded()) {
					this.debug('grassy terrain boost');
					return this.chainModify([5325, 4096]);
				}
			},
			onFieldStart(field, source, effect) {
				if (effect?.effectType === 'Ability') {
					this.add('-fieldstart', 'move: Grassy Terrain', '[from] ability: ' + effect.name, '[of] ' + source);
				} else {
					this.add('-fieldstart', 'move: Grassy Terrain');
				}
			},
			onResidualOrder: 5,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (pokemon.isGrounded() && !pokemon.isSemiInvulnerable()) {
					this.heal(pokemon.baseMaxhp / 16, pokemon, pokemon);
				} else {
					this.debug(`Pokemon semi-invuln or not grounded; Grassy Terrain skipped`);
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Grassy Terrain');
			},
		},
	},
};

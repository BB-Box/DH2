export const Scripts: ModdedBattleScriptsData = {
	inherit: 'champions',
	teambuilderConfig: {
		excludeStandardTiers: true,
		customTiers: ['Uber', 'OU', 'UUBL', 'UU', 'NFE', '(OU)'], //Previously ["Sign", "NoSign"],
	},
	gen: 9,
	init() {
		// This new function comes from the creator of Umbremons! I did NOT make it myself! Explanations below:

		// Hematite note: "I added a new function for this so it would be easier to list movepool additions in Data Mod!
		// You can add multiple moves to the same Pokémon and/or add the same move to multiple Pokémon in one line;
		// if you want that, just put ['brackets'] around the list - see the slate 1 examples below!"
		const addMove = (movelist, pokemonlist) => {
			if (!movelist || !pokemonlist) return;
			const moves = [];
			const pokemon = [];
			if (Array.isArray(movelist)) for (const move of movelist) if (!moves.includes(move)) moves.push(move);
			if (typeof movelist === 'string') moves.push(movelist);
			if (Array.isArray(pokemonlist)) for (const mon of pokemonlist) if (!pokemon.includes(mon)) pokemon.push(mon);
			if (typeof pokemonlist === 'string') pokemon.push(pokemonlist);

			for (const move of moves) {
				for (const mon of pokemon) {
					this.modData('Learnsets', mon).learnset[move] = ['9M'];
					if (this.dataCache.Pokedex[mon] && this.dataCache.Moves[move]) {
						if (!this.dataCache.Pokedex[mon].movepoolAdditions) this.dataCache.Pokedex[mon].movepoolAdditions = [];
						this.dataCache.Pokedex[mon].movepoolAdditions.push(this.dataCache.Moves[move].name);
					}
				}
			}
		}

		//Add signature moves to learnsets (by dex number order)
		//Gen 1
		addMove('greatflower', 'venusaur');
		addMove('greatflame', 'charizard');
		addMove('greatflood', 'blastoise');
		addMove('venomstingers', 'beedrill');
		addMove('mach5', 'pidgeot');
		addMove('cruelviper', 'arbok');
		addMove('clairdelune', 'clefable');
		addMove('cursedflames', 'ninetales');
		addMove('palelight', 'ninetalesalola');
		addMove('pollenburst', 'vileplume');
		addMove('tripledig', ['dugtrio', 'dugtrioalola']);
		addMove('fiercefang', ['arcanine', 'arcaninehisui']);
		addMove('kinesis', 'alakazam');
		addMove('multimagnum', 'machamp');
		addMove('acidambush', 'victreebel');
		addMove('tentacoil', 'tentacruel');
		addMove('shellreaction', 'slowbro');
		addMove('costlyescape', 'cloyster');
		addMove('shadowcreep', 'gengar');
		addMove('electroblast', 'electrode');
		addMove('repercussions', 'kangaskhan');
		addMove('resonance', 'starmie');
		addMove('pincerpress', 'pinsir');
		addMove('cataclysm', 'gyarados');
		addMove('bouncybubble', 'vaporeon');
		addMove('buzzybuzz', 'jolteon');
		addMove('sizzlyslide', 'flareon');
		addMove('meteordive', 'aerodactyl');
		addMove('bellyflop', 'snorlax');
		addMove('icestorm', 'articuno');
		addMove('thunderstorm', 'zapdos');
		addMove('firestorm', 'moltres');
		addMove('dracoforce', 'dragonite');

		//Gen 2
		addMove('breathoflife', 'meganium');
		addMove('exploruption', 'typhlosion');
		addMove('brutalbite', 'feraligatr');
		addMove('superstarcombo', 'ledian');
		addMove('stunlight', 'lanturn');
		addMove('lightburst', 'ampharos');
		addMove('bubbleball', 'azumarill');
		addMove('fakebranch', 'sudowoodo');
		addMove('rainsong', 'politoed');
		addMove('sunshinebloom', 'sunflora');
		addMove('glitzyglow', 'espeon');
		addMove('baddybad', 'umbreon');
		addMove('respite', 'wobbuffet');
		addMove('solidshell', 'forretress');
		addMove('groundrift', 'steelix');
		addMove('irongrip', 'scizor');
		addMove('beetlebash', 'heracross');
		addMove('airsurf', 'mantine');
		addMove('bladewing', 'skarmory');
		addMove('grimfire', 'houndoom');
		addMove('landslide', 'tyranitar');

		//Gen 3
		addMove('linedash', 'linoone');
		addMove('partytime', 'ludicolo');
		addMove('verdantwind', 'shiftry');
		addMove('aquadrop', 'pelipper');
		addMove('loyalheart', 'gardevoir');
		addMove('procrastinate', 'slaking');
		addMove('carteblanche', 'delcatty');
		addMove('eyeshine', 'sableye');
		addMove('chompchomp', 'mawile');
		addMove('scrapmetal', 'aggron');
		addMove('mantra', 'medicham');
		addMove('thundercharge', 'manectric');
		addMove('riptide', 'sharpedo');
		addMove('magmachamber', 'camerupt');
		addMove('blacksmoke', 'torkoal');
		addMove('spintowin', 'spinda');
		addMove('scarecrow', 'cacturne');
		addMove('anthem', 'altaria');
		addMove('whiteclaw', 'zangoose');
		addMove('blackstab', 'seviper');
		addMove('gyropulse', 'claydol');
		addMove('venuswave', 'milotic');
		addMove('meteoforce', 'castform');
		addMove('puppetstrings', 'banette');
		addMove('quietbell', 'chimecho');
		addMove('badomen', 'absol');
		addMove('coldstare', 'glalie');
		addMove('stillwater', 'relicanth');
		addMove('loveadvice', 'luvdisc');
		addMove('seekanddestroy', 'metagross');

		//Gen 4
		addMove('worldshell', 'torterra');
		addMove('blazingarts', 'infernape');
		addMove('imperialsteel', 'empoleon');
		addMove('huntingbolt', 'luxray');
		addMove('secretthorns', 'roserade');
		addMove('headstart', 'rampardos');
		addMove('stronghold', 'bastiodon');
		addMove('razzia', 'mothim');
		addMove('stickyslime', 'gastrodon');
		addMove('flipkick', 'lopunny');
		addMove('vileorders', 'honchkrow');
		addMove('belltoll', 'bronzong');
		addMove('deathspiral', 'spiritomb');
		addMove('razorfin', 'garchomp');
		addMove('aurastorm', 'lucario');
		addMove('sandcannon', 'hippowdon');
		addMove('toxicnails', 'toxicroak');
		addMove('flytrap', 'carnivine');
		addMove('hailstorm', 'abomasnow');
		addMove('sinisterclaw', 'weavile');
		addMove('tastetest', 'lickilicky');
		addMove('sappyseed', 'leafeon');
		addMove('freezyfrost', 'glaceon');
		addMove('skystinger', 'gliscor');
		addMove('iceivory', 'mamoswine');
		addMove('curseofsnow', 'froslass');
		addMove('overcharge', 'rotom');
		addMove('maintenance', ['rotomheat', 'rotomwash', 'rotomfrost', 'rotomfan', 'rotommow']);

		//Gen 5
		addMove('sunradiance', 'serperior');
		addMove('roastedpunch', 'emboar');
		addMove('shellsplitter', 'samurott');
		addMove('scout', 'watchog');
		addMove('treachery', 'liepard');
		addMove('wildleaf', 'simisage');
		addMove('slickfire', 'simisear');
		addMove('coolstream', 'simipour');
		addMove('drilldozer', 'excadrill');
		addMove('audiotherapy', 'audino');
		addMove('piledriver', 'conkeldurr');
		addMove('tailormade', 'leavanny');
		addMove('poisonwheel', 'scolipede');
		addMove('ridethewind', 'whimsicott');
		addMove('sublimescent', 'lilligant');
		addMove('overrule', 'krookodile');
		addMove('burningwill', ['darmanitan', 'darmanitangalar']);
		addMove('holdup', 'scrafty');
		addMove('necromancy', 'cofagrigus');
		addMove('stinkbomb', 'garbodor');
		addMove('psychocrush', 'reuniclus');
		addMove('snowcannon', 'vanilluxe');
		addMove('flyingsparks', 'emolga');
		addMove('armorlance', 'escavalier');
		addMove('exhaustion', 'eelektross');
		addMove('soulfire', 'chandelure');
		addMove('iceclaw', 'beartic');
		addMove('shocktrap', 'stunfisk');
		addMove('titanomachia', 'golurk');
		addMove('frontguard', 'durant');
		addMove('triplethreat', 'hydreigon');

		//Gen 6
		addMove('burbash', 'chesnaught');
		addMove('pyromancy', 'delphox');
		addMove('topple', 'diggersby');
		addMove('airstrike', 'talonflame');
		addMove('powder', 'vivillon');
		addMove('magicgarden', 'florges');
		addMove('haymaker', 'pangoro');
		addMove('poshparade', 'furfrou');
		addMove('mysticshield', 'meowstic');
		addMove('mysticforce', 'meowsticf');
		addMove('heavyperfume', 'aromatisse');
		addMove('sugarrush', 'slurpuff');
		addMove('revolution', 'malamar');
		addMove('waterbombshell', 'clawitzer');
		addMove('solarcharge', 'heliolisk');
		addMove('rexfang', 'tyrantrum');
		addMove('whitewall', 'aurorus');
		addMove('sparklyswirl', 'sylveon');
		addMove('radiosignal', 'dedenne');
		addMove('slimebody', 'goodra');
		addMove('icebergcrash', 'avalugg');
		addMove('killerwail', 'noivern');

		//Gen 7
		addMove('alolanwhip', 'incineroar');
		addMove('finaldeduction', 'gumshoos');
		addMove('icefoam', 'crabominable');
		addMove('aggravarock', ['lycanrocmidnight', 'lycanrocdusk']);
		addMove('heavymud', 'mudsdale');
		addMove('bubblelauncher', 'araquanid');
		addMove('bighug', 'bewear');
		addMove('touchdown', 'passimian');
		addMove('snuggle', 'mimikyu');
		addMove('patientbeam', 'drampa');

		//Gen 8
		addMove('berrysnack', 'greedent');
		addMove('armorwing', 'corviknight');
		addMove('callingcard', 'thievul');
		addMove('bouncyshield', 'dubwool');
		addMove('siroccoshot', 'sandaconda');
		addMove('ghastlywail', 'cursola');
		addMove('icestep', 'mrrime');
		addMove('runecurse', 'runerigus');
		addMove('iceblock', 'eiscue');
		addMove('butlerservice', 'indeedee');
		addMove('maidservice', 'indeedeef');
		addMove('abyssalboost', ['basculegion', 'basculegionf']);

		//Gen 9
		addMove('evilkick', 'lokix');
		addMove('breadflavor', 'dachsbun');
		addMove('bellyspot', 'bellibolt');
		addMove('tentacoil', 'toedscruel');
		addMove('pummeling', 'orthworm');
		
		/*
		//Remove reworked signature moves to Pokémon who got them in later generations (by move, then dex order)
		//Hyper Fang (Raticate/Raticate-Alola)
		delete this.modData('Learnsets', 'bidoof').learnset.hyperfang;
		delete this.modData('Learnsets', 'bibarel').learnset.hyperfang;
		delete this.modData('Learnsets', 'pachirisu').learnset.hyperfang;
		delete this.modData('Learnsets', 'patrat').learnset.hyperfang;
		delete this.modData('Learnsets', 'watchog').learnset.hyperfang;
		delete this.modData('Learnsets', 'yungoos').learnset.hyperfang;
		delete this.modData('Learnsets', 'gumshoos').learnset.hyperfang;

		//Water Shuriken (Greninja)
		delete this.modData('Learnsets', 'accelgor').learnset.watershuriken;
		*/
	}
};

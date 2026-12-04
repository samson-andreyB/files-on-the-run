import { Room, defineRoom, defineServer } from "colyseus";
import { schema, t } from "@colyseus/schema";
// server/rooms/schema/HelloState.ts
var HelloPlayer = schema({ lane: t.int8() });
var HelloState = schema({
	/** Seed трассы: общий для всех игроков комнаты. */
	seed: t.uint32(),
	players: t.map(HelloPlayer)
});
// shared/data/tuning.ts
var TUNING = {
	lanes: {
		count: 3,
		width: 2.2,
		switchTime: .12
	},
	run: {
		startSpeed: 9,
		maxSpeed: 20,
		accel: .06,
		stepsPerSecond: 5.2
	},
	jump: {
		/** Высота вершины, м, и время до неё, с: ускорение выводится из них. */
		height: 1.3,
		apexTime: .28,
		/** Во сколько раз падение быстрее подъёма. */
		fallGravity: 1.25,
		/** Скорость резкого спуска (↓ в воздухе), м/с. */
		dropSpeed: 16
	},
	roll: { duration: .55 },
	input: { buffer: .12 },
	/** Хитбокс героя меньше картинки (лист 0,92 × 1,56 м): касание краем прощается. */
	hit: {
		halfWidth: .25,
		halfDepth: .15,
		height: 1.45,
		rollHeight: .75
	},
	stumble: {
		/** Доля скорости сразу после удара и время её возврата, с. */
		slow: .6,
		recover: 1.2,
		invuln: 1,
		stagger: .4,
		/** Стоп-кадр удара в одиночном забеге, с: мир замирает, удар читается как удар. */
		hitStop: .06
	},
	/** Чистильщик (M03). Отрыв от него — запас ошибок забега, м: кончился — файл удалён. */
	cleaner: {
		lead: 14,
		/** Сколько отрыва съедает удар, сколько возвращают секунда бега и проход впритирку. */
		hitCost: 10,
		regain: 1,
		nearMiss: 1,
		/** Он выглядывает из-под нижнего края кадра, когда отрыв меньше show, м. */
		show: 9,
		/** Размер модели и доля высоты кадра, до которой поднимается его верх при отрыве 0. */
		scale: .6,
		rise: .25
	},
	nearMiss: { margin: .3 },
	/** Твёрдая часть препятствий: полуширина, глубина и высоты низа и верха, м. */
	/**
	* Коробки препятствий. length — сколько метров препятствие тянется за передней гранью (0 —
	* обычное), ramp — длина наклонного въезда, walk — по верху можно бежать (1) или нет (0).
	*/
	obstacles: {
		wall: {
			halfWidth: .95,
			depth: .4,
			yMin: 0,
			yMax: 2,
			length: 0,
			ramp: 0,
			walk: 0
		},
		bar: {
			halfWidth: .95,
			depth: .45,
			yMin: 0,
			yMax: .6,
			length: 0,
			ramp: 0,
			walk: 0
		},
		gate: {
			halfWidth: .95,
			depth: .35,
			yMin: 1.05,
			yMax: 2.8,
			length: 0,
			ramp: 0,
			walk: 0
		},
		hop: {
			halfWidth: .95,
			depth: .4,
			yMin: 0,
			yMax: 2,
			length: 0,
			ramp: 0,
			walk: 0
		},
		cabinet: {
			halfWidth: .95,
			depth: .4,
			yMin: 0,
			yMax: 1.6,
			length: 14,
			ramp: 0,
			walk: 1
		},
		ramp: {
			halfWidth: .95,
			depth: .4,
			yMin: 0,
			yMax: 1.6,
			length: 18,
			ramp: 4.5,
			walk: 1
		},
		shelf: {
			halfWidth: .95,
			depth: .35,
			yMin: 1.05,
			yMax: 2.8,
			length: 9,
			ramp: 0,
			walk: 0
		},
		packet: {
			halfWidth: .95,
			depth: .6,
			yMin: 0,
			yMax: 2,
			length: 0,
			ramp: 0,
			walk: 0
		},
		gap: {
			halfWidth: 1.1,
			depth: 3.6,
			yMin: -1,
			yMax: .05,
			length: 0,
			ramp: 0,
			walk: 0
		},
		shift: {
			halfWidth: .95,
			depth: 1.4,
			yMin: -1,
			yMax: .05,
			length: 0,
			ramp: 0,
			walk: 0
		}
	},
	/** Зоны (M11). */
	zone: {
		/** Ярлык: за сколько метров до бегуна он трогается и сколько метров пути длится переезд. */
		hopAt: 26,
		hopSlide: 8,
		/** Ступенька, на которую герой заходит без прыжка, м. */
		stepUp: .4,
		/**
		* Пакет данных: на какую долю быстрее прочих он сближается с бегуном и с какого запаса
		* пути, м, летит. Встреча — там же, где стояло бы обычное препятствие.
		*/
		packetRatio: .6,
		packetAhead: 18
	},
	/** Трасса из фраз (M02): интервалы — в секундах пути, дистанции — в метрах. */
	track: {
		/** Пустой разгон после старта, м. */
		lead: 24,
		/** Секунд между рядами фразы на стартовой и на предельной скорости. */
		gapStart: 1.15,
		gapEnd: .8,
		/** Пауза между фразами, в интервалах. */
		rest: 1.45,
		/** С какой дистанции открываются уровни сложности 2–5, м. */
		tier2: 300,
		tier3: 1050,
		tier4: 2600,
		tier5: 4500,
		/** Во сколько раз чаще выпадают фразы самого нового уровня. */
		fresh: 3,
		/** Сколько прошлых уровней остаётся в ходу: фразы старше уходят с трассы. */
		keep: 2,
		/** Строчка байтов раз в столько секунд пути и сколько байтов в строчке. */
		byteEvery: 2.5,
		byteCount: 5
	},
	/**
	* Комната (M04): общий Чистильщик по таймеру забирает хвост — последнего бегуна. Раунд длится
	* length секунд при любом числе игроков: оставшееся время делится поровну на оставшиеся уборки.
	*/
	room: {
		length: 180,
		/** Разгон: первая уборка позже остальных во столько раз. */
		warmup: 1.5,
		/** Полная ничья за хвост: уборка откладывается на столько секунд; чаще уборок не бывает. */
		sweepRetry: 10,
		/** Отставания ближе этого, м, считаются равными: дальше решают байты. */
		tie: 1,
		/** Хвост меняется, только если новый держится столько секунд: снимки приходят не разом. */
		tailHold: 1,
		/** Отсчёт перед стартом раунда, с. */
		countdown: 3,
		/** Бегун столько секунд не шлёт свой забег — он хвост. */
		stall: 3,
		/** Последние секунды до уборки: таймер оранжевый, к хвосту выглядывает Чистильщик. */
		warn: 5,
		/** Сколько раз в секунду клиент шлёт свой забег и насколько плотны соперники в кадре. */
		sendRate: 15,
		ghostOpacity: .5
	},
	/** Бонусы на себя (M05): предмет с трассы ложится в запас (один), клавиша E включает его. */
	bonus: {
		/** Первый предмет — не раньше стольких секунд пути, дальше — раз в столько секунд. */
		first: 20,
		every: 16,
		/** Магнит: сколько секунд и с какого расстояния вбок тянет байты, м. */
		magnetTime: 8,
		magnetReach: 5,
		/** Антивирус: сколько секунд ждёт удара и сколько длится неуязвимость после него. */
		shieldTime: 10,
		shieldGrace: .6,
		/** Турбо: сколько секунд и на какую долю быстрее; препятствия разлетаются. */
		dashTime: 1.5,
		dashBoost: .4,
		/** Двойной клик: сколько секунд байт считается за два. */
		doubleTime: 8,
		/** Page Up: сколько секунд и какой высоты прыжок, м (окно ошибки — 2 м); время прыжка то же. */
		jumpTime: 8,
		jumpHeight: 2.6
	},
	/** Пакости сопернику (M06): клавиша Q кидает пакость-пару предмета, цель выбирает сервер. */
	prank: {
		/** От броска до эффекта у жертвы, с: за это время она видит, что летит и от кого. */
		warn: 1,
		/** Один игрок кидает не чаще раза в столько секунд (считает сервер). */
		cooldown: 1,
		/** В того, кто получил пакость меньше стольких секунд назад, целятся в последнюю очередь. */
		guard: 4,
		/** Всплывающее окно: сколько секунд закрывает середину кадра и какую долю его высоты. */
		popupTime: 3,
		popupSize: .34,
		/** Песочные часы: сколько секунд и на какую долю медленнее бег. */
		slowTime: 2.5,
		slowBy: .2,
		/** Зависание: столько секунд клавиши не доходят до героя. */
		freezeTime: .5,
		/** Переворот стрелок: сколько секунд; flipAll = 1 — меняются местами и прыжок с подкатом. */
		flipTime: 4,
		flipAll: 0,
		/** Какую долю предметов автопилот кидает пакостью, а не включает себе. */
		botThrow: .5
	},
	/** Байты и магазин (M07): призы комнаты, цены героев и обновлений бонусов. */
	economy: {
		/** Приз за первое, второе и третье место в комнате, байт. */
		place1: 100,
		place2: 50,
		place3: 25,
		/** Цены героев по порядку в магазине; первый герой — стартовый, бесплатный. */
		hero2: 500,
		hero3: 1e3,
		hero4: 2e3,
		hero5: 3500,
		/** Обновление бонуса: цена первого уровня, во сколько раз дороже следующий, сколько уровней. */
		upgradeBase: 200,
		upgradeGrowth: 2,
		upgradeLevels: 3,
		/** На какую долю дольше действует бонус за каждый уровень; в комнате уровни не действуют. */
		upgradeStep: .25
	},
	/** Особенности героев (M09): только одиночный забег. Правила — shared/heroes.ts. */
	heroes: {
		/** Тэкс «Черновик»: во сколько раз быстрее возвращается отрыв; доля длительности бонусов. */
		txtRegain: 1.5,
		txtBonus: .75,
		/** Бит «В ритме»: проход впритирку — байт и во сколько раз больше отрыва; дольше в себя после удара. */
		mp3NearBytes: 3,
		mp3NearLead: 3,
		mp3Recover: 1.5,
		/** Зип «Плотный архив»: во сколько раз больше байт даёт подбор; доля возврата отрыва. */
		zipBytes: 1.5,
		zipRegain: .75,
		/** Снимок «Вспышка»: сколько ударов за забег не отнимают отрыв; во сколько раз дольше смена полосы. */
		jpgSpare: 1,
		jpgSwitch: 1.4,
		/** Экзе «Автозапуск»: бонус включается сам; во сколько раз дольше он действует. */
		exeBonus: 1.5
	},
	/**
	* Автозагрузка (M15): в первые секунды одиночного забега клавиша E включает выбранную в
	* магазине программу и списывает её цену. Правила — shared/startup.ts.
	*/
	startup: {
		/** Сколько секунд с начала забега действует предложение. */
		window: 3,
		/** С какого по счёту забега игрока оно появляется: новичку сначала хватает управления. */
		fromRun: 3,
		/** Цена запуска, байт, и сколько секунд программа действует со старта. */
		dashPrice: 40,
		dashTime: 4,
		shieldPrice: 50,
		shieldTime: 30,
		magnetPrice: 30,
		magnetTime: 40
	},
	/** Задания дня (M10): множители целей и наград шаблонов из shared/data/tasks.ts. */
	tasks: {
		goalScale: 1,
		rewardScale: 1
	},
	/** Вступление и реплики Чистильщика (M08). */
	story: {
		/** Темп сценки: во сколько раз быстрее идёт её время. */
		pace: 1,
		/** Сколько секунд держать клавишу, чтобы пропустить сценку. */
		skipHold: .7,
		/** Реплика Чистильщика: секунд в окне, пауза между обычными, тишина до реплики «от скуки». */
		barkShow: 3.2,
		barkGap: 8,
		barkIdle: 20,
		/** Память о прошлом забеге: короче shortRun метров — «короткий», от farRun — «далёкий». */
		shortRun: 150,
		farRun: 1e3,
		/** Финиш, м: конец зоны «Сеть» — модем, файл уходит в интернет. Добежал — забег выигран. */
		finish: 5e3
	},
	camera: {
		height: 2.6,
		distance: 5,
		pitchDeg: 14,
		fov: 62,
		fovMax: 72,
		follow: .5
	}
};
/** Ползунки панели настройки: путь к числу → [минимум, максимум, шаг]. */
var TUNING_RANGES = {
	"lanes.switchTime": [
		.04,
		.3,
		.01
	],
	"run.startSpeed": [
		5,
		24,
		.5
	],
	"run.maxSpeed": [
		9,
		30,
		.5
	],
	"run.accel": [
		0,
		.5,
		.01
	],
	"jump.height": [
		.8,
		2.2,
		.05
	],
	"jump.apexTime": [
		.15,
		.5,
		.01
	],
	"jump.fallGravity": [
		1,
		2.5,
		.05
	],
	"jump.dropSpeed": [
		6,
		30,
		1
	],
	"roll.duration": [
		.25,
		1.2,
		.05
	],
	"input.buffer": [
		0,
		.3,
		.01
	],
	"stumble.slow": [
		.3,
		1,
		.05
	],
	"stumble.recover": [
		.2,
		3,
		.1
	],
	"stumble.invuln": [
		.2,
		3,
		.1
	],
	"stumble.hitStop": [
		0,
		.15,
		.01
	],
	"cleaner.lead": [
		6,
		30,
		1
	],
	"cleaner.hitCost": [
		2,
		20,
		1
	],
	"cleaner.regain": [
		0,
		4,
		.1
	],
	"cleaner.nearMiss": [
		0,
		6,
		.5
	],
	"cleaner.show": [
		2,
		20,
		.5
	],
	"cleaner.scale": [
		.3,
		1,
		.05
	],
	"cleaner.rise": [
		.05,
		.4,
		.01
	],
	"track.gapStart": [
		.7,
		2,
		.05
	],
	"track.gapEnd": [
		.5,
		1.5,
		.05
	],
	"track.rest": [
		1,
		3,
		.05
	],
	"track.tier2": [
		50,
		1e3,
		10
	],
	"track.tier3": [
		100,
		3e3,
		50
	],
	"track.tier4": [
		200,
		6e3,
		100
	],
	"track.tier5": [
		300,
		9e3,
		100
	],
	"track.fresh": [
		1,
		6,
		.5
	],
	"track.byteEvery": [
		1,
		6,
		.1
	],
	"room.length": [
		30,
		600,
		15
	],
	"room.warmup": [
		1,
		3,
		.25
	],
	"room.sweepRetry": [
		3,
		30,
		1
	],
	"room.tie": [
		0,
		5,
		.25
	],
	"room.countdown": [
		1,
		6,
		.5
	],
	"room.warn": [
		2,
		10,
		1
	],
	"room.sendRate": [
		5,
		30,
		1
	],
	"room.ghostOpacity": [
		.15,
		1,
		.05
	],
	"bonus.first": [
		3,
		60,
		1
	],
	"bonus.every": [
		4,
		40,
		1
	],
	"bonus.magnetTime": [
		2,
		20,
		.5
	],
	"bonus.magnetReach": [
		1,
		6,
		.5
	],
	"bonus.shieldTime": [
		2,
		30,
		1
	],
	"bonus.shieldGrace": [
		0,
		2,
		.1
	],
	"bonus.dashTime": [
		.5,
		4,
		.1
	],
	"bonus.dashBoost": [
		.1,
		1,
		.05
	],
	"bonus.doubleTime": [
		2,
		20,
		.5
	],
	"bonus.jumpTime": [
		2,
		20,
		.5
	],
	"bonus.jumpHeight": [
		1.4,
		3.6,
		.1
	],
	"prank.warn": [
		.5,
		3,
		.1
	],
	"prank.cooldown": [
		0,
		5,
		.5
	],
	"prank.guard": [
		0,
		10,
		.5
	],
	"prank.popupTime": [
		1,
		8,
		.5
	],
	"prank.popupSize": [
		.15,
		.6,
		.05
	],
	"prank.slowTime": [
		1,
		8,
		.5
	],
	"prank.slowBy": [
		.05,
		.6,
		.05
	],
	"prank.freezeTime": [
		.2,
		2,
		.1
	],
	"prank.flipTime": [
		1,
		10,
		.5
	],
	"prank.flipAll": [
		0,
		1,
		1
	],
	"prank.botThrow": [
		0,
		1,
		.1
	],
	"economy.place1": [
		0,
		500,
		25
	],
	"economy.place2": [
		0,
		300,
		25
	],
	"economy.place3": [
		0,
		200,
		25
	],
	"economy.hero2": [
		100,
		3e3,
		50
	],
	"economy.hero3": [
		100,
		5e3,
		50
	],
	"economy.hero4": [
		100,
		8e3,
		100
	],
	"economy.hero5": [
		100,
		12e3,
		100
	],
	"economy.upgradeBase": [
		50,
		1e3,
		50
	],
	"economy.upgradeGrowth": [
		1,
		3,
		.25
	],
	"economy.upgradeStep": [
		.05,
		.5,
		.05
	],
	"heroes.txtRegain": [
		1,
		3,
		.1
	],
	"heroes.txtBonus": [
		.3,
		1,
		.05
	],
	"heroes.mp3NearBytes": [
		0,
		10,
		1
	],
	"heroes.mp3NearLead": [
		1,
		6,
		.5
	],
	"heroes.mp3Recover": [
		1,
		3,
		.1
	],
	"heroes.zipBytes": [
		1,
		3,
		.1
	],
	"heroes.zipRegain": [
		.3,
		1,
		.05
	],
	"heroes.jpgSpare": [
		0,
		3,
		1
	],
	"heroes.jpgSwitch": [
		1,
		2.5,
		.1
	],
	"heroes.exeBonus": [
		1,
		2.5,
		.1
	],
	"startup.window": [
		1,
		8,
		.5
	],
	"startup.fromRun": [
		0,
		10,
		1
	],
	"startup.dashPrice": [
		0,
		200,
		5
	],
	"startup.dashTime": [
		1,
		10,
		.5
	],
	"startup.shieldPrice": [
		0,
		200,
		5
	],
	"startup.shieldTime": [
		5,
		90,
		5
	],
	"startup.magnetPrice": [
		0,
		200,
		5
	],
	"startup.magnetTime": [
		5,
		90,
		5
	],
	"tasks.goalScale": [
		.1,
		3,
		.1
	],
	"tasks.rewardScale": [
		.2,
		3,
		.1
	],
	"story.pace": [
		.5,
		2,
		.1
	],
	"story.skipHold": [
		.2,
		1.5,
		.1
	],
	"story.barkShow": [
		1.5,
		6,
		.1
	],
	"story.barkGap": [
		2,
		20,
		1
	],
	"story.barkIdle": [
		8,
		40,
		1
	],
	"story.finish": [
		200,
		6e3,
		50
	],
	"zone.hopAt": [
		12,
		40,
		1
	],
	"zone.hopSlide": [
		2,
		16,
		.5
	],
	"zone.packetRatio": [
		0,
		1.5,
		.1
	],
	"zone.packetAhead": [
		0,
		30,
		1
	],
	"camera.fov": [
		45,
		80,
		1
	],
	"camera.fovMax": [
		45,
		95,
		1
	],
	"camera.height": [
		1.5,
		4.5,
		.1
	],
	"camera.distance": [
		3,
		9,
		.1
	],
	"camera.follow": [
		0,
		1,
		.05
	]
};
// shared/lanes.ts
/** Индекс полосы после шага влево (-1) или вправо (+1); за край трассы выйти нельзя. */
function stepLane(lane, dir, laneCount) {
	const next = lane + dir;
	if (next < 0) return 0;
	if (next > laneCount - 1) return laneCount - 1;
	return next;
}
// server/rooms/HelloRoom.ts
/** Комната проверки окружения: держит список игроков и их полосы. */
var HelloRoom = class extends Room {
	constructor(..._args) {
		super(..._args);
		this.maxClients = 8;
		this.state = new HelloState();
		this.messages = { lane: (client, dir) => {
			const player = this.state.players.get(client.sessionId);
			if (!player) return;
			const step = dir < 0 ? -1 : dir > 0 ? 1 : 0;
			player.lane = stepLane(player.lane, step, TUNING.lanes.count);
		} };
	}
	onCreate() {
		this.state.seed = Math.random() * 0xffffffff >>> 0;
	}
	onJoin(client) {
		this.state.players.set(client.sessionId, new HelloPlayer({ lane: 1 }));
	}
	onLeave(client) {
		this.state.players.delete(client.sessionId);
	}
};
// server/rooms/schema/RaceState.ts
/** Бегун комнаты: судейские поля ведёт сервер, снимок забега присылает сам игрок. */
var RacePlayer = schema({
	/** Номер файла: имя, расширение и цвет — src/data/files.ts. */
	slot: t.uint8(),
	/** STATUS, место и WHY — shared/round.ts. */
	status: t.uint8().default(0),
	place: t.uint8().default(0),
	why: t.uint8().default(0),
	/** Снимок забега: по времени и дистанции все считают отставание. */
	time: t.float32().default(0),
	distance: t.float32().default(0),
	bytes: t.uint16().default(0),
	near: t.uint16().default(0),
	/** Только для кадра у соперников: полоса, высота, поза (POSE — shared/round.ts). */
	lane: t.uint8(),
	y: t.float32().default(0),
	pose: t.uint8().default(0),
	/** Биты действующих бонусов и пакостей (packSnap — shared/round.ts): значки над соперником. */
	fx: t.uint16().default(0)
});
var RaceState = schema({
	/** PHASE — shared/round.ts. */
	phase: t.uint8().default(0),
	/** Зерно трассы раунда: одно на всех. */
	seed: t.uint32().default(0),
	round: t.uint8().default(0),
	/** Хозяин комнаты запускает первый раунд. */
	host: t.string().default(""),
	/** Целых секунд до уборки и кого она заберёт (пусто — ничья). */
	sweepIn: t.uint16().default(0),
	tail: t.string().default(""),
	players: t.map(RacePlayer)
});
// shared/prank.ts
var PRANK_KINDS = [
	"popup",
	"slow",
	"freeze",
	"flip"
];
// shared/bonus.ts
var BONUS_KINDS = [
	"magnet",
	"shield",
	"dash",
	"double",
	"jump"
];
// shared/round.ts
var PHASE = {
	lobby: 0,
	countdown: 1,
	race: 2,
	results: 3
};
/** idle — ждёт следующего раунда: только что вошёл или опоздал к старту. */
var STATUS = {
	idle: 0,
	running: 1,
	out: 2
};
/** Почему бегун сошёл: свой Чистильщик, уборка хвоста, вышел из комнаты. */
var WHY = {
	none: 0,
	caught: 1,
	swept: 2,
	left: 3
};
BONUS_KINDS.length;
/** Дистанция бега без единой ошибки за time секунд, м: разгон ровный до предельной скорости. */
function idealDistance(time, t) {
	if (time <= 0) return 0;
	const { maxSpeed, accel } = t.run;
	const start = Math.min(t.run.startSpeed, maxSpeed);
	if (accel <= 0) return start * time;
	const ramp = (maxSpeed - start) / accel;
	if (time <= ramp) return start * time + accel * time * time / 2;
	return start * ramp + accel * ramp * ramp / 2 + maxSpeed * (time - ramp);
}
/**
* Отставание, м: сколько бегун потерял на спотыканиях против бега без ошибок. Считается из его
* же времени и дистанции, поэтому не зависит от задержки сети: место на трассе у всех честное.
*/
function lagOf(time, distance, t) {
	return Math.max(0, idealDistance(time, t) - distance);
}
/**
* Хвост — кого заберёт уборка: самое большое отставание; при равном (ближе tie метров) —
* меньше байтов, затем меньше проходов впритирку. null — полная ничья.
*/
function findTail(list, tie) {
	if (list.length < 2) return null;
	let worst = -1e400;
	for (const item of list) worst = Math.max(worst, item.lag);
	let last = list.filter((item) => item.lag >= worst - tie);
	for (const key of ["bytes", "near"]) {
		if (last.length < 2) break;
		const fewest = Math.min(...last.map((item) => item[key]));
		last = last.filter((item) => item[key] === fewest);
	}
	return last.length === 1 ? last[0].id : null;
}
function createRound() {
	return {
		phase: PHASE.lobby,
		seed: 0,
		number: 0,
		startAt: 0,
		sweepAt: 0,
		endAt: 0,
		tail: "",
		candidate: "",
		candidateAt: 0,
		racers: []
	};
}
function addRacer(round, id) {
	const racer = {
		id,
		status: STATUS.idle,
		place: 0,
		why: WHY.none,
		time: 0,
		distance: 0,
		bytes: 0,
		near: 0,
		seenAt: 0,
		threwAt: -1e400,
		prankedAt: -1e400
	};
	round.racers.push(racer);
	return racer;
}
var runners = (round) => round.racers.filter((r) => r.status === STATUS.running);
var racing = (round) => round.phase === PHASE.countdown || round.phase === PHASE.race;
/**
* План уборок раунда на count бегунов, с: через сколько первая и сколько между следующими. Уборок
* на одну меньше, чем бегунов, последняя — в конце раунда: он длится room.length при любом числе
* игроков. Первой ждать дольше в warmup раз: разгон.
*/
function sweepPlan(count, t) {
	const sweeps = Math.max(1, count - 1);
	const first = t.room.length * t.room.warmup / (sweeps - 1 + t.room.warmup);
	return {
		first,
		gap: sweeps > 1 ? (t.room.length - first) / (sweeps - 1) : 0
	};
}
/** Следующая уборка после выбывания: остаток раунда делится поровну на оставшиеся уборки. */
function nextSweep(round, now, t) {
	const sweeps = Math.max(1, runners(round).length - 1);
	return now + Math.max(t.room.sweepRetry, (round.endAt - now) / sweeps);
}
/** Новый раунд: все, кто в комнате, встают на старт. Нужны хотя бы двое; идущий раунд не прервать. */
function startRound(round, seed, now, t) {
	if (racing(round) || round.racers.length < 2) return false;
	round.phase = PHASE.countdown;
	round.seed = seed;
	round.number++;
	round.startAt = now + t.room.countdown;
	round.tail = round.candidate = "";
	round.candidateAt = now;
	for (const racer of round.racers) {
		racer.status = STATUS.running;
		racer.place = 0;
		racer.why = WHY.none;
		racer.time = racer.distance = racer.bytes = racer.near = 0;
		racer.seenAt = now;
		racer.threwAt = racer.prankedAt = -1e400;
	}
	return true;
}
/** Снимок забега от бегуна. Назад во времени снимки не откатывают. */
function takeSnap(round, id, snap, now) {
	if (round.phase !== PHASE.race) return;
	const racer = round.racers.find((r) => r.id === id);
	if (!racer || racer.status !== STATUS.running || snap.time < racer.time) return;
	racer.time = snap.time;
	racer.distance = snap.distance;
	racer.bytes = snap.bytes;
	racer.near = snap.near;
	racer.seenAt = now;
}
/**
* Бегун сошёл с трассы. Место — по числу тех, кто ещё бежал; остался один — он победил, раунд
* окончен. Чистильщику нужен один файл за уборку: после любого выбывания остаток раунда заново
* делится на оставшиеся уборки.
*/
function retire(round, id, why, now, t) {
	if (!racing(round)) return;
	const racer = round.racers.find((r) => r.id === id);
	if (!racer || racer.status !== STATUS.running) return;
	racer.place = runners(round).length;
	racer.status = STATUS.out;
	racer.why = why;
	if (round.tail === id) round.tail = "";
	if (round.candidate === id) {
		round.candidate = "";
		round.candidateAt = now;
	}
	round.sweepAt = nextSweep(round, now, t);
	const alive = runners(round);
	if (alive.length > 1) return;
	if (alive.length === 1) alive[0].place = 1;
	round.phase = PHASE.results;
	round.tail = "";
}
/** Игрок вышел из комнаты: в идущем раунде он сходит с трассы, затем убирается из списка. */
function removeRacer(round, id, now, t) {
	retire(round, id, WHY.left, now, t);
	round.racers = round.racers.filter((r) => r.id !== id);
}
/** Шаг раунда: конец отсчёта, выбор хвоста, уборка. */
function stepRound(round, now, t) {
	if (round.phase === PHASE.countdown && now >= round.startAt) {
		round.phase = PHASE.race;
		round.endAt = now + t.room.length;
		round.sweepAt = now + sweepPlan(runners(round).length, t).first;
		for (const racer of round.racers) racer.seenAt = now;
	}
	if (round.phase !== PHASE.race) return;
	const candidate = findTail(runners(round).map((racer) => ({
		id: racer.id,
		lag: now - racer.seenAt > t.room.stall ? 1e400 : lagOf(racer.time, racer.distance, t),
		bytes: racer.bytes,
		near: racer.near
	})), t.room.tie) ?? "";
	if (candidate !== round.candidate) {
		round.candidate = candidate;
		round.candidateAt = now;
	}
	if (now - round.candidateAt >= t.room.tailHold) round.tail = candidate;
	if (now < round.sweepAt) return;
	if (round.tail) retire(round, round.tail, WHY.swept, now, t);
	else round.sweepAt = now + t.room.sweepRetry;
}
/**
* Бросок пакости (M06): кто её получит. Ближайший бегун впереди — тот, кто отстал меньше; впереди
* никого — ближайший позади. Идущие вровень с ним (ближе room.tie метров) — по жребию roll (0–1).
* В того, кто получил пакость меньше prank.guard секунд назад, целятся в последнюю очередь.
* Пустая строка — броска нет: раунд не идёт, бегун сошёл, соперников нет или он кидал меньше
* prank.cooldown секунд назад.
*/
function throwPrank(round, id, now, t, roll) {
	if (round.phase !== PHASE.race) return "";
	const me = round.racers.find((r) => r.id === id);
	if (!me || me.status !== STATUS.running || now - me.threwAt < t.prank.cooldown) return "";
	const others = runners(round).filter((r) => r !== me);
	if (others.length === 0) return "";
	const open = others.filter((r) => now - r.prankedAt >= t.prank.guard);
	const mine = lagOf(me.time, me.distance, t);
	const pool = (open.length > 0 ? open : others).map((racer) => ({
		racer,
		gap: lagOf(racer.time, racer.distance, t) - mine
	}));
	const ahead = pool.filter((p) => p.gap < 0);
	let near;
	if (ahead.length > 0) {
		const closest = Math.max(...ahead.map((p) => p.gap));
		near = ahead.filter((p) => p.gap >= closest - t.room.tie);
	} else {
		const closest = Math.min(...pool.map((p) => p.gap));
		near = pool.filter((p) => p.gap <= closest + t.room.tie);
	}
	const target = near[Math.min(near.length - 1, Math.max(0, Math.floor(roll * near.length)))];
	me.threwAt = now;
	target.racer.prankedAt = now;
	return target.racer.id;
}
/** Целых секунд до ближайшей уборки. */
function sweepIn(round, now) {
	return round.phase === PHASE.race ? Math.max(0, Math.ceil(round.sweepAt - now)) : 0;
}
// server/rooms/RaceRoom.ts
var SEATS = 8;
/** Как часто сервер шагает раунд, мс. */
var TICK = 100;
/** Числа раунда, которые хозяин комнаты присылает вместе со стартом. */
var HOST_NUMBERS = [
	"length",
	"warmup",
	"sweepRetry",
	"tie",
	"countdown"
];
/** Числа пакостей, которые считает сервер: их хозяин тоже присылает со стартом. */
var HOST_PRANK_NUMBERS = ["cooldown", "guard"];
var now = () => performance.now() / 1e3;
/**
* Комната забега (M04): судья раунда без физики. Каждый игрок сам шагает свой забег и шлёт
* снимки; сервер хранит их, ведёт отсчёт, уборку хвоста и места. Правила — shared/round.ts.
* Пакости (M06): сервер выбирает цель броска и объявляет его всем; эффект считает клиент жертвы.
*/
var RaceRoom = class extends Room {
	constructor(..._args) {
		super(..._args);
		this.maxClients = SEATS;
		this.state = new RaceState();
		this.round = createRound();
		this.tuning = structuredClone(TUNING);
		this.baseSeed = null;
		this.messages = {
			/** Старт раунда: первый — хозяин комнаты, реванш после итогов — любой игрок. */
			start: (client, numbers) => {
				const { round, state } = this;
				if (round.phase === PHASE.lobby && client.sessionId !== state.host) return;
				if (client.sessionId === state.host) this.takeNumbers(numbers);
				if (!startRound(round, this.baseSeed === null ? Math.random() * 0xffffffff >>> 0 : this.baseSeed + round.number >>> 0, now(), this.tuning)) return;
				const middle = Math.floor(this.tuning.lanes.count / 2);
				state.players.forEach((player) => {
					player.lane = middle;
					player.y = 0;
					player.pose = 0;
					player.fx = 0;
				});
				this.sync();
			},
			/** Снимок забега: [время, дистанция, байты, впритирку, полоса, высота, поза, эффекты]. */
			snap: (client, snap) => {
				if (!Array.isArray(snap) || snap.length !== 8 || !snap.every(Number.isFinite)) return;
				const [time, distance, bytes, near, lane, y, pose, fx] = snap;
				takeSnap(this.round, client.sessionId, {
					time,
					distance,
					bytes,
					near
				}, now());
				const player = this.state.players.get(client.sessionId);
				if (!player || player.status !== STATUS.running || this.round.phase !== PHASE.race) return;
				player.lane = lane;
				player.y = y;
				player.pose = pose;
				player.fx = fx;
				this.sync();
			},
			/** Бросок пакости: номер вида по PRANK_KINDS. Цель выбирает сервер и объявляет всем. */
			prank: (client, kind) => {
				if (typeof kind !== "number" || !PRANK_KINDS[kind]) return;
				const to = throwPrank(this.round, client.sessionId, now(), this.tuning, Math.random());
				if (to) this.broadcast("prank", [
					client.sessionId,
					to,
					kind
				]);
			},
			/** Жертва отбила пакость антивирусом: весть тому, кто кидал. */
			blocked: (client, from) => {
				if (typeof from !== "string") return;
				this.clients.getById(from)?.send("blocked", client.sessionId);
			},
			/** Игрока догнал его собственный Чистильщик. */
			out: (client) => {
				retire(this.round, client.sessionId, WHY.caught, now(), this.tuning);
				this.sync();
			}
		};
	}
	onCreate() {
		this.setPrivate();
		this.setSimulationInterval(() => {
			stepRound(this.round, now(), this.tuning);
			this.sync();
		}, TICK);
	}
	onJoin(client, options) {
		if (this.round.racers.length === 0 && this.round.number === 0 && typeof options?.seed === "number" && Number.isFinite(options.seed)) this.baseSeed = options.seed >>> 0;
		const taken = /* @__PURE__ */ new Set();
		this.state.players.forEach((player) => taken.add(player.slot));
		let slot = 0;
		while (taken.has(slot)) slot++;
		addRacer(this.round, client.sessionId);
		this.state.players.set(client.sessionId, new RacePlayer({
			slot,
			lane: Math.floor(this.tuning.lanes.count / 2)
		}));
		if (!this.state.host) this.state.host = client.sessionId;
		this.sync();
	}
	onLeave(client) {
		removeRacer(this.round, client.sessionId, now(), this.tuning);
		this.state.players.delete(client.sessionId);
		if (this.state.host === client.sessionId) this.state.host = this.round.racers[0]?.id ?? "";
		this.sync();
	}
	takeNumbers(numbers) {
		for (const key of HOST_NUMBERS) {
			const value = numbers?.[key];
			const range = TUNING_RANGES[`room.${key}`];
			if (typeof value !== "number" || !Number.isFinite(value) || !range) continue;
			this.tuning.room[key] = Math.min(range[1], Math.max(range[0], value));
		}
		for (const key of HOST_PRANK_NUMBERS) {
			const value = numbers?.[key];
			const range = TUNING_RANGES[`prank.${key}`];
			if (typeof value !== "number" || !Number.isFinite(value) || !range) continue;
			this.tuning.prank[key] = Math.min(range[1], Math.max(range[0], value));
		}
	}
	/** Итог шага правил — в рассылаемое состояние. Пишется только изменившееся. */
	sync() {
		const { round, state } = this;
		const left = Math.min(65535, sweepIn(round, now()));
		if (state.phase !== round.phase) state.phase = round.phase;
		if (state.seed !== round.seed) state.seed = round.seed;
		if (state.round !== round.number) state.round = round.number;
		if (state.tail !== round.tail) state.tail = round.tail;
		if (state.sweepIn !== left) state.sweepIn = left;
		for (const racer of round.racers) {
			const player = this.state.players.get(racer.id);
			if (!player) continue;
			if (player.status !== racer.status) player.status = racer.status;
			if (player.place !== racer.place) player.place = racer.place;
			if (player.why !== racer.why) player.why = racer.why;
			if (player.time !== racer.time) player.time = racer.time;
			if (player.distance !== racer.distance) player.distance = racer.distance;
			if (player.bytes !== racer.bytes) player.bytes = racer.bytes;
			if (player.near !== racer.near) player.near = racer.near;
		}
	}
};
// server/app.config.ts
var server = defineServer({ rooms: {
	hello: defineRoom(HelloRoom),
	race: defineRoom(RaceRoom)
} });
export { server as default, server };

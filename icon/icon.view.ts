namespace $ {

	const icons = {
		food: $mol_icon_basket_outline, home: $mol_icon_home_outline, car: $mol_icon_car_outline, cafe: $mol_icon_silverware_fork_knife, bus: $mol_icon_train,
		hygiene: $mol_icon_toothbrush, fun: $mol_icon_movie_open_outline, sport: $mol_icon_dumbbell, taxi: $mol_icon_taxi, health: $mol_icon_heart_pulse,
		clothes: $mol_icon_tshirt_crew_outline, phone: $mol_icon_phone_outline, gift: $mol_icon_gift_outline, pet: $mol_icon_paw_outline, cash: $mol_icon_circle_multiple_outline,
		piggy: $mol_icon_piggy_bank_outline, bank: $mol_icon_bank_outline, bill: $mol_icon_file_document_outline, gadget: $mol_icon_laptop, family: $mol_icon_account_group_outline,
		promo: $mol_icon_bullhorn_outline, work: $mol_icon_briefcase_outline, study: $mol_icon_school_outline, book: $mol_icon_book_open_outline, pill: $mol_icon_pill,
		hammer: $mol_icon_wrench_outline, debt: $mol_icon_hand_coin_outline, chart: $mol_icon_sack_outline, plane: $mol_icon_airplane, baby: $mol_icon_baby_face_outline,
		cart: $mol_icon_cart_outline, wallet: $mol_icon_wallet_outline, card: $mol_icon_credit_card_outline, safe: $mol_icon_safe_square_outline, tag: $mol_icon_tag_outline, transfer: $mol_icon_swap_horizontal,
	}

	export const $bog_molefy_icon_names = Object.keys( icons ) as readonly string[]

	const legacy: Record< number, string > = {
		0: 'bill', 2: 'bank', 11: 'promo', 13: 'car', 15: 'card', 16: 'pet', 18: 'work', 20: 'clothes', 21: 'cash', 22: 'phone', 27: 'gadget', 28: 'pill',
		30: 'cafe', 34: 'fun', 39: 'food', 43: 'gift', 47: 'health', 52: 'book', 53: 'chart', 54: 'piggy', 60: 'home', 71: 'sport', 76: 'taxi',
		80: 'hygiene', 83: 'bus', 86: 'study', 94: 'family', 96: 'tag', 101: 'cart', 104: 'debt',
	}

	const words: [ RegExp, string ][] = [
		[ /ед[аы]|продукт|food|grocer/i, 'food' ], [ /дом|жиль|house|home|rent/i, 'home' ], [ /такси|taxi/i, 'taxi' ], [ /машин|авто|car$/i, 'car' ],
		[ /кафе|рест|eating|cafe/i, 'cafe' ], [ /транспорт|transport/i, 'bus' ], [ /гигиен|toilet/i, 'hygiene' ], [ /развлеч|entertain/i, 'fun' ],
		[ /спорт|sport/i, 'sport' ], [ /здоров|health/i, 'health' ], [ /одежд|cloth/i, 'clothes' ], [ /связь|communic/i, 'phone' ], [ /подар|gift/i, 'gift' ],
		[ /питом|pets?/i, 'pet' ], [ /зарплат|доход|налич|salary|cash/i, 'cash' ], [ /сбереж|копил|кубыш|saving/i, 'piggy' ], [ /депоз|банк|deposit/i, 'bank' ],
		[ /счет|налог|нолог|bills/i, 'bill' ], [ /гадж|техник/i, 'gadget' ], [ /семь|family/i, 'family' ], [ /обуч|образ|стипен|educ/i, 'study' ],
		[ /медиц|лекар/i, 'pill' ], [ /долг|друз/i, 'debt' ], [ /инвест/i, 'chart' ], [ /продвиж|реклам/i, 'promo' ], [ /работ|фриланс/i, 'work' ],
	]

	export function $bog_molefy_icon_legacy( code: number ) {
		return legacy[ code ] ?? ''
	}

	export function $bog_molefy_icon_guess( title: string, fallback: string ) {
		return words.find( ([ word ])=> word.test( title ) )?.[1] ?? fallback
	}

	export function $bog_molefy_icon_path( name: string ) {
		return ( icons[ name as keyof typeof icons ] ?? icons.tag ).make({}).path()
	}

	const colors: Record< string, string > = {
		food: '#ee7fab', home: '#5ba9dd', car: '#6f7f9c', cafe: '#6cc493', bus: '#ef7a74', hygiene: '#56789f', fun: '#eb9a3f', sport: '#5fbca2',
		taxi: '#dc9c12', health: '#e14848', clothes: '#a865cf', phone: '#a984ad', gift: '#bf9a9a', pet: '#5fc792', cash: '#4f9a52', bill: '#d9a90f',
		chart: '#5fae84', piggy: '#6bbf4e', bank: '#5560c0', gadget: '#22c9b8', study: '#1fb8d8', card: '#e14848', wallet: '#22b98a', transfer: '#6cc493',
	}

	const palette = [ '#ee7fab', '#5ba9dd', '#6f7f9c', '#ef7a74', '#dc9c12', '#6cc493', '#a865cf', '#eb9a3f', '#56789f', '#e14848', '#5fbca2', '#a984ad' ]

	export function $bog_molefy_icon_color( name: string ) {
		const index = Math.max( 0, $bog_molefy_icon_names.indexOf( name ) )
		return colors[ name ] ?? palette[ index % palette.length ]
	}

	export function $bog_molefy_icon_ink( name: string ) {
		return `color-mix( in srgb, ${ $bog_molefy_icon_color( name ) } 72%, black )`
	}

}

namespace $.$$ {

	export class $bog_molefy_icon extends $.$bog_molefy_icon {

		@ $mol_mem
		path() {
			return $bog_molefy_icon_path( this.name() )
		}

	}

}

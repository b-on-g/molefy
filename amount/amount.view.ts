namespace $ {

	export function $bog_molefy_amount_split( text: string ) {
		const found = /^(.*?\d)(,\d+)?(\D*)$/.exec( text )
		if( !found ) return [ text, '' ]
		return [ found[1], ( found[2] ?? '' ) + found[3] ]
	}

}

namespace $.$$ {

	export class $bog_molefy_amount extends $.$bog_molefy_amount {

		whole() {
			return $bog_molefy_amount_split( this.value() )[0]
		}

		rest() {
			return $bog_molefy_amount_split( this.value() )[1]
		}

	}

}

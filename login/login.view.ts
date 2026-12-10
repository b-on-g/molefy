namespace $.$$ {

	export class $bog_molefy_login extends $.$bog_molefy_login {

		id_enter() {
			const pass = this.$.$giper_baza_auth.current().pass().toString()
			this.$.$bog_id_login( this.provider(), pass, 'molefy' )
				.then( given => $mol_wire_async( this.$ ).$bog_id_land_take( given ) )
				.then( grant => this.grant( grant ) )
				.catch( error => this.status( error.message ) )
		}

		key_enter() {
			const key = decodeURIComponent( this.key().trim() )
			if( key.length < 160 || /\s/.test( key ) ) return this.status( 'Это не ключ' )
			this.key( '' )
			this.own( key )
		}

	}

}

namespace $.$$ {

	export class $bog_molefy_settings extends $.$bog_molefy_settings {

		currency( next?: string ) {
			return this.book().currency( next?.trim().toUpperCase() )
		}

		rate_rows() {
			const all = [ ... this.book().accounts().values() ].map( row => row.cur )
			return [ ... new Set( all ) ].filter( cur => cur !== this.book().currency() ).map( cur => this.Rate( cur ) )
		}

		rate_title( cur: string ) {
			return `1 ${ cur } в ${ this.book().currency() }`
		}

		rate( cur: string, next?: string ) {
			return this.book().rate( cur, next )
		}

		budget( next?: string ) {
			return this.book().setting( 'budget', next )
		}

		carry( next?: boolean ) {
			return this.book().setting( 'carry', next === undefined ? undefined : next ? 'yes' : 'no' ) === 'yes'
		}

		icon_names() {
			return $bog_molefy_icon_names
		}

		account( id: string, next?: Partial< $bog_molefy_account > ) {
			const row = this.book().accounts().get( id )!
			if( next ) this.book().account_put( id, { ... row, ... next } )
			return next ? { ... row, ... next } : row
		}

		account_rows() {
			return [ ... this.book().accounts().keys() ].map( id => this.Account( id ) )
		}

		account_balance( id: string ) {
			return $bog_molefy_money( this.book().balance([ id, '9999-12-31' ]), this.account( id ).cur )
		}

		@ $mol_mem
		section( next?: string ) {
			return next ?? ''
		}

		section_toggle( name: string ) {
			this.section( this.section() === name ? '' : name )
		}

		open_categories() {
			this.section_toggle( 'categories' )
		}

		open_accounts() {
			this.section_toggle( 'accounts' )
		}

		open_currencies() {
			this.section_toggle( 'currencies' )
		}

		open_settings() {
			this.section_toggle( 'settings' )
		}

		section_rows() {
			switch( this.section() ) {
				case 'categories': return [ this.Hub_categories(), this.Out_head(), this.Out_list(), this.In_head(), this.In_list() ]
				case 'accounts': return [ this.Hub_accounts(), this.Accounts_head(), this.Account_list() ]
				case 'currencies': return [ this.Hub_currencies(), this.Money(), ... this.rate_rows().length ? [ this.Rates_head(), this.Rates() ] : [] ]
				case 'settings': return [
					this.Hub_settings(), this.Budget(), this.Carry(),
					this.Repeats_head(), this.Repeat_list(),
					this.Backup_head(), this.Export(), this.Restore_list(),
					this.Key_head(), this.Key_list(),
				]
			}
			return [ this.Hub_categories(), this.Hub_accounts(), this.Hub_currencies(), this.Hub_settings() ]
		}

		@ $mol_mem
		currency_names() {
			const names = new Intl.DisplayNames( [ 'ru' ], { type: 'currency' } )
			const popular = [ 'RUB', 'USD', 'EUR', 'CNY', 'KZT', 'BYN', 'UAH', 'GBP', 'TRY', 'GEL', 'AMD', 'AED', 'THB', 'JPY' ]
			const known = ( Intl as unknown as { supportedValuesOf?( key: 'currency' ): string[] } ).supportedValuesOf?.( 'currency' ) ?? []
			const codes = new Set( [ this.book().currency(), ... popular, ... known, ... [ ... this.book().accounts().values() ].map( row => row.cur ), this.book().currency() ] )
			return Object.fromEntries( [ ... codes ].filter( Boolean ).map( code => [ code, `${ code } ${ names.of( code ) ?? '' }` ] ) )
		}

		account_name( id: string, next?: string ) {
			return this.account( id, next === undefined ? undefined : { name: next } ).name
		}

		account_cur( id: string, next?: string ) {
			return this.account( id, next === undefined ? undefined : { cur: next.trim().toUpperCase() } ).cur
		}

		@ $mol_mem_key
		account_init( id: string, next?: string ) {
			if( next === undefined ) return String( this.account( id ).init / 100 )
			this.account( id, { init: $bog_molefy_cents( next ) } )
			return next
		}

		account_icon( id: string, next?: string ) {
			return this.account( id, next === undefined ? undefined : { icon: next } ).icon
		}

		account_total( id: string, next?: boolean ) {
			return this.account( id, next === undefined ? undefined : { total: next } ).total
		}

		account_off( id: string, next?: boolean ) {
			return this.account( id, next === undefined ? undefined : { off: next } ).off
		}

		@ $mol_action
		account_add() {
			const book = this.book()
			book.account_put( $mol_guid(), { name: 'Новый счёт', icon: 'card', cur: book.currency(), init: 0, total: true, off: false, pos: book.accounts().size } )
		}

		category( id: string, next?: Partial< $bog_molefy_category > ) {
			const row = this.book().categories().get( id )!
			if( next ) this.book().category_put( id, { ... row, ... next } )
			return next ? { ... row, ... next } : row
		}

		kind_rows( kind: $bog_molefy_kind ) {
			return [ ... this.book().categories() ]
				.filter( ([ , row ])=> row.kind === kind )
				.sort( ( [ , a ], [ , b ] )=> a.name.localeCompare( b.name ) )
				.map( ([ id ])=> this.Category( id ) )
		}

		out_rows() {
			return this.kind_rows( 'out' )
		}

		in_rows() {
			return this.kind_rows( 'in' )
		}

		option_icon( name: string ) {
			return name
		}

		category_name( id: string, next?: string ) {
			return this.category( id, next === undefined ? undefined : { name: next } ).name
		}

		category_icon( id: string, next?: string ) {
			return this.category( id, next === undefined ? undefined : { icon: next } ).icon
		}

		category_off( id: string, next?: boolean ) {
			return this.category( id, next === undefined ? undefined : { off: next } ).off
		}

		category_make( kind: $bog_molefy_kind ) {
			const book = this.book()
			book.category_put( $mol_guid(), { name: 'Новая категория', kind, icon: 'tag', off: false, pos: book.categories().size } )
		}

		@ $mol_action
		category_add_out() {
			this.category_make( 'out' )
		}

		@ $mol_action
		category_add_in() {
			this.category_make( 'in' )
		}

		repeat_rows() {
			return [ ... this.book().repeats().keys() ].map( id => this.Repeat( id ) )
		}

		repeat_title( id: string ) {
			const row = this.book().repeats().get( id )!
			const book = this.book()
			const cur = book.accounts().get( row.op.account )?.cur ?? ''
			const name = book.categories().get( row.op.category )?.name ?? 'Перевод'
			return `${ name }, ${ $bog_molefy_money( row.op.sum, cur ) }, следующий ${ row.next }`
		}

		@ $mol_action
		repeat_drop( id: string ) {
			this.book().repeat_drop( id )
		}

		@ $mol_mem
		dump() {
			const file = this.files().at( -1 )
			if( !file ) return null
			return $bog_molefy_restore_parse( new Uint8Array( $mol_wire_sync( file ).arrayBuffer() ) )
		}

		found() {
			const dump = this.dump()
			return dump ? `Операций: ${ dump.ops.length }, счетов: ${ dump.accounts.length }, категорий: ${ dump.categories.length }` : ''
		}

		restore_rows() {
			return [
				this.Restore_row(),
				... this.files().length ? [ this.Found(), this.Append(), this.Replace() ] : [],
				this.Restore_status(),
			]
		}

		restore_append() {
			$mol_wire_async( this ).restore( false )
		}

		restore_replace() {
			if( !this.$.$mol_dom_context.confirm( 'Операции, счета и категории, которых нет в файле, удалятся. Заменить?' ) ) return
			$mol_wire_async( this ).restore( true )
		}

		restore( replace: boolean ) {
			const dump = this.dump()
			if( !dump ) return
			const report = $bog_molefy_restore( this.book(), dump, replace )
			this.files([])
			this.restore_status( `Добавлено: ${ report.added }, уже было: ${ report.same }, удалено: ${ report.dropped }` )
		}

		export() {
			const text = $bog_molefy_csv_export( this.book() )
			const doc = this.$.$mol_dom_context.document
			const link = doc.createElement( 'a' )
			link.href = URL.createObjectURL( new Blob( [ text ], { type: 'text/csv' } ) )
			link.download = `molefy-${ $bog_molefy_today() }.csv`
			link.click()
		}

		key_rows(): readonly $mol_view[] {
			return this.account_key()
				? [ this.Lord(), this.Key_hint(), this.Qr(), this.Login() ]
				: [ this.Lord(), this.Leave() ]
		}

	}

}

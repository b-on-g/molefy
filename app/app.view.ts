namespace $ {

	export type $bog_molefy_app_glance = {
		key: string
		empty: boolean
		title: string
		currency: string
		parts: $bog_molefy_ring_part[]
		income: string
		expense: string
		balance: string
		minus: boolean
		budget: string
	}

}

namespace $.$$ {

	export class $bog_molefy_app extends $.$bog_molefy_app {

		auto() {
			this.glance_keep()
			this.own_store()
			this.store()
			this.lands_keep()
			if( !this.grant() && !this.own_store() ) this.own_start()
			if( this.ready() && this.Book().repeats_due().length ) this.repeats_start()
		}

		@ $mol_mem
		lands_keep() {
			const glob = this.$.$giper_baza_glob
			const grant = this.grant()
			const lands = [
				... grant ? [ glob.Land( new $giper_baza_link( grant.pointer ) ), this.$.$bog_id_land( grant.pointer ) ] : [],
				this.own_store()?.land(),
			].filter( ( land ): land is $giper_baza_land => Boolean( land ) )
			for( const land of lands ) land.persisted( true )
			if( lands.length ) this.$.$mol_storage.persisted( true )
			return lands
		}

		@ $mol_mem
		own_start() {
			const worker = this.$.$mol_dom_context.navigator?.serviceWorker
			const delay = worker && !worker.controller ? 6000 : 0
			return new this.$.$mol_after_timeout( delay, ()=> $mol_wire_async( this ).own_make() )
		}

		@ $mol_mem
		repeats_start() {
			return new this.$.$mol_after_tick( ()=> $mol_wire_async( this.Book() ).repeats_run() )
		}

		arg( key: string, next?: string | null ) {
			return this.$.$mol_state_arg.value( key, next ) ?? ''
		}

		mode( next?: 'own' | null ) {
			return this.$.$mol_state_local.value( 'bog_molefy_mode', next ) ?? null
		}

		grant( next?: $bog_id_login_grant | null ) {
			return this.$.$mol_state_local.value( 'bog_molefy_grant', next ) ?? null
		}

		home() {
			return this.$.$giper_baza_glob.home().land().Data( $bog_molefy_home )
		}

		own_store() {
			const link = this.home().Land()?.val()
			return link ? this.$.$giper_baza_glob.Land( new $giper_baza_link( link ) ).Data( $bog_molefy_store ) : null
		}

		store() {
			const grant = this.grant()
			if( grant ) return this.$.$bog_id_land( grant.pointer )?.Data( $bog_molefy_store ) ?? null
			return this.own_store()
		}

		ready() {
			try {
				return Boolean( this.store() )
			} catch( error ) {
				if( $mol_promise_like( error ) && this.glance_saved() ) return true
				throw error
			}
		}

		glance_key() {
			return [ this.grant()?.pointer ?? '', this.account(), this.period(), ... this.range() ].join( ' ' )
		}

		@ $mol_mem
		glance_saved( next?: $bog_molefy_app_glance | null ) {
			return this.$.$mol_state_local.value( 'bog_molefy_glance', next ) as $bog_molefy_app_glance | null
		}

		glance< Field extends keyof $bog_molefy_app_glance >( field: Field, fresh: ()=> $bog_molefy_app_glance[ Field ] ) {
			try {
				return fresh()
			} catch( error ) {
				const saved = this.glance_saved()
				if( !$mol_promise_like( error ) || saved?.key !== this.glance_key() ) throw error
				return saved[ field ]
			}
		}

		@ $mol_mem
		glance_fresh(): $bog_molefy_app_glance {
			return {
				key: this.glance_key(),
				empty: this.Book().empty(),
				title: this.account_title_fresh(),
				currency: this.currency_fresh(),
				parts: this.parts_fresh(),
				income: this.income_fresh(),
				expense: this.expense_fresh(),
				balance: this.balance_sum_fresh(),
				minus: this.balance_minus_fresh(),
				budget: this.budget_fresh(),
			}
		}

		@ $mol_mem
		glance_keep() {
			try {
				const fresh = this.glance_fresh()
				if( !$mol_compare_deep( fresh, this.glance_saved() ) ) this.glance_saved( fresh )
			} catch( error ) {
				if( !$mol_promise_like( error ) ) $mol_fail_log( error )
			}
			return null
		}

		account_title() {
			return this.glance( 'title', ()=> this.account_title_fresh() )
		}

		currency() {
			return this.glance( 'currency', ()=> this.currency_fresh() )
		}

		parts() {
			return this.glance( 'parts', ()=> this.parts_fresh() )
		}

		income_text() {
			return this.glance( 'income', ()=> this.income_fresh() )
		}

		expense_text() {
			return this.glance( 'expense', ()=> this.expense_fresh() )
		}

		balance_sum() {
			return this.glance( 'balance', ()=> this.balance_sum_fresh() )
		}

		balance_minus() {
			return this.glance( 'minus', ()=> this.balance_minus_fresh() )
		}

		budget_text() {
			return this.glance( 'budget', ()=> this.budget_fresh() )
		}

		own_enter( key?: string ) {
			if( key === undefined ) return null
			if( key === 'make' ) this.own_make()
			else this.own_switch( key )
			return null
		}

		own_make() {
			if( !this.own_store() ) {
				const land = this.$.$giper_baza_glob.land_grab([[ null, $giper_baza_rank_deny ]])
				const book = $bog_molefy_book.make({ store: ()=> land.Data( $bog_molefy_store ) })
				book.seed()
				this.home().Land( 'auto' )!.val( land.link().str )
			}
			this.mode( 'own' )
		}

		own_switch( key: string ) {
			this.mode( 'own' )
			this.glance_saved( null )
			this.$.$giper_baza_auth.current( $giper_baza_auth.from( key ) )
			this.$.$mol_dom_context.location.reload()
		}

		@ $mol_action
		leave() {
			this.grant( null )
			this.mode( null )
			this.glance_saved( null )
			this.close()
		}

		account_key() {
			if( this.grant() ) return ''
			const auth = this.$.$giper_baza_auth.current()
			return auth.toString() + auth.toStringPrivate()
		}

		account_lord() {
			const grant = this.grant()
			return grant ? `Гипер ID: ${ grant.name || grant.lord }` : `Свой ключ: ${ this.$.$giper_baza_auth.current().pass().lord().str }`
		}

		merge_rows() {
			const offer = this.grant() && this.ready()
				&& !this.$.$mol_state_local.value( 'bog_molefy_merged' )
				&& !this.Own_book().empty()
			return offer ? [ this.Merge_text(), this.Merge_run(), this.Merge_skip() ] : []
		}

		merge() {
			$mol_wire_async( this ).merge_run()
		}

		merge_run() {
			this.Book().copy_from( this.Own_book() )
			this.$.$mol_state_local.value( 'bog_molefy_merged', true )
		}

		merge_skip() {
			this.$.$mol_state_local.value( 'bog_molefy_merged', true )
		}

		wait_rows() {
			return this.grant() ? [ this.Wait_logo(), this.Wait_text(), this.Wait_leave() ] : [ this.Wait_logo() ]
		}

		pages() {
			if( !this.ready() ) return [ this.Wait() ]
			return [ this.Main(), ... this.details() ]
		}

		main_body() {
			if( this.glance( 'empty', ()=> this.Book().empty() ) ) return [ this.Seed() ]
			if( this.listed() ) return [ this.Period_bar(), this.Balance_row(), this.Groups() ]
			return [ this.Period_bar(), this.Ring(), ... this.budget_text() ? [ this.Budget() ] : [], this.Balance_row() ]
		}

		listed() {
			return this.arg( 'view' ) === 'list'
		}

		view_arg() {
			return { ... this.target( '' ), view: this.listed() ? null : 'list' }
		}

		@ $mol_action
		list_show() {
			if( this.listed() || this.Book().empty() ) return
			this.$.$mol_state_arg.dict( this.view_arg() )
		}

		@ $mol_action
		list_hide() {
			if( !this.listed() ) return
			if( this.Main().Body().scroll_top() > 0 ) return
			this.$.$mol_state_arg.dict( this.view_arg() )
		}

		list_hint() {
			return this.listed() ? 'Диаграмма' : super.list_hint()
		}

		seed() {
			return $mol_wire_async( this.Book() ).seed()
		}

		details() {
			const open = this.arg( 'open' )
			if( open === 'menu' ) return [ this.Shade(), this.Menu() ]
			if( open === 'settings' ) return [ this.Shade(), this.Settings() ]
			if( open === 'search' ) return [ this.Search() ]
			if( open === 'entry' ) return [ this.Entry([ this.arg( 'kind' ), this.arg( 'op' ), this.arg( 'category' ) ].join( ':' )) ]
			return []
		}

		@ $mol_action
		close() {
			const open = this.arg( 'open' )
			if( open !== 'menu' && open !== 'settings' ) return this.$.$mol_state_arg.dict( this.target( '' ) )
			if( this.leaving() ) return
			this.leaving( open )
			new this.$.$mol_after_timeout( 180, ()=> {
				this.leaving( '' )
				this.$.$mol_state_arg.dict( this.target( '' ) )
			} )
		}

		@ $mol_mem
		leaving( next?: string ) {
			return next ?? ''
		}

		drawer_toggle( open: string ) {
			if( this.arg( 'open' ) === open ) this.close()
			else this.$.$mol_state_arg.dict( this.target( open ) )
		}

		@ $mol_action
		menu_toggle() {
			this.drawer_toggle( 'menu' )
		}

		@ $mol_action
		settings_toggle() {
			this.drawer_toggle( 'settings' )
		}

		@ $mol_mem
		slide( next?: string ) {
			return next ?? ''
		}

		target( open: string, kind = '', op = '', category = '' ) {
			return {
				... this.$.$mol_state_arg.dict(),
				open: open || null,
				kind: kind || null,
				op: op || null,
				category: category || null,
			}
		}

		account_title_fresh() {
			return this.account_name( this.account() )
		}

		account_current_icon() {
			return this.account_icon( this.account() )
		}

		account_current_balance() {
			return this.account_balance( this.account() )
		}

		@ $mol_mem
		account_pick_showed( next?: boolean ) {
			return next ?? false
		}

		search_arg() {
			return this.target( 'search' )
		}

		minus_arg() {
			return this.target( 'entry', 'out' )
		}

		plus_arg() {
			return this.target( 'entry', 'in' )
		}

		transfer_arg() {
			return this.target( 'entry', 'transfer' )
		}

		account() {
			return this.arg( 'account' )
		}

		currency_fresh() {
			return this.Book().accounts().get( this.account() )?.cur ?? this.Book().currency()
		}

		money( cents: number ) {
			return $bog_molefy_money( cents, this.currency() )
		}

		period( next?: string ) {
			const period = this.arg( 'period', next ) || 'month'
			if( next && next !== 'range' ) this.close()
			return period
		}

		day( next?: string ) {
			return this.arg( 'day', next ) || $bog_molefy_today()
		}

		range_from( next?: string ) {
			return this.arg( 'from', next ) || $bog_molefy_range( 'month', this.day() )[0]
		}

		range_till( next?: string ) {
			return this.arg( 'till', next ) || $bog_molefy_range( 'month', this.day() )[1]
		}

		range_fields() {
			return this.period() === 'range' ? [ this.Range_from(), this.Range_till() ] : []
		}

		@ $mol_mem
		range(): [ string, string ] {
			if( this.period() === 'range' ) return [ this.range_from(), this.range_till() ]
			return $bog_molefy_range( this.period() as $bog_molefy_period, this.day() )
		}

		move( count: number ) {
			const period = this.period()
			if( period === 'all' || period === 'range' ) return
			this.day( $bog_molefy_shift( this.day(), period, count ) )
			const turn = this.slide().endsWith( '0' ) ? '1' : '0'
			this.slide( ( count > 0 ? 'next' : 'prev' ) + turn )
		}

		@ $mol_action
		prev() {
			this.move( -1 )
		}

		@ $mol_action
		next() {
			this.move( 1 )
		}

		range_title( [ from, till ]: readonly [ string, string ] ) {
			const text = ( day: string, mask: string )=> new $mol_time_moment( day ).toString( mask, 'ru' )
			const year = from.slice( 0, 4 ) === $bog_molefy_today().slice( 0, 4 ) ? '' : ' YYYY'
			const period = this.period()
			if( period === 'all' ) return 'Всё время'
			if( period === 'day' ) return text( from, 'D Month' + year )
			if( period === 'month' ) {
				const month = text( from, 'Month' + year )
				return month[0].toUpperCase() + month.slice( 1 )
			}
			if( period === 'year' ) return from.slice( 0, 4 )
			return text( from, 'DD.MM.YY' ) + ' – ' + text( till, 'DD.MM.YY' )
		}

		@ $mol_mem
		period_title() {
			return this.range_title( this.range() )
		}

		side_title( count: number ) {
			const period = this.period()
			if( period === 'all' || period === 'range' ) return ''
			return this.range_title( $bog_molefy_range( period as $bog_molefy_period, $bog_molefy_shift( this.day(), period, count ) ) )
		}

		prev_title() {
			return this.side_title( -1 )
		}

		next_title() {
			return this.side_title( 1 )
		}

		@ $mol_mem
		ops() {
			return this.Book().ops_between( this.range() ).filter( ([ , op ])=> this.Book().op_accounts( op ).some( id => this.Book().visible( id, this.account() ) ) )
		}

		op_value( op: $bog_molefy_op ) {
			const cur = this.Book().accounts().get( op.account )?.cur ?? this.currency()
			return this.account() ? op.sum : this.Book().convert( op.sum, cur )
		}

		@ $mol_mem
		category_sums() {
			const sums = new Map< string, number >()
			for( const [ , op ] of this.ops() ) {
				if( op.to === undefined ) sums.set( op.category, ( sums.get( op.category ) ?? 0 ) + this.op_value( op ) )
			}
			return sums
		}

		@ $mol_mem
		parts_fresh() {
			const sums = this.category_sums()
			return [ ... this.Book().categories() ]
				.filter( ([ id, row ])=> row.kind === 'out' && ( !row.off || sums.has( id ) ) )
				.map( ([ id, row ])=> ({ id, name: row.name, icon: row.icon, sum: - ( sums.get( id ) ?? 0 ) }) )
		}

		kind_sum( kind: $bog_molefy_kind ) {
			let sum = 0
			for( const [ id, value ] of this.category_sums() ) {
				if( ( this.Book().categories().get( id )?.kind ?? 'out' ) === kind ) sum += value
			}
			return sum
		}

		income_fresh() {
			return this.money( this.kind_sum( 'in' ) )
		}

		expense_fresh() {
			return this.money( - this.kind_sum( 'out' ) )
		}

		carry() {
			return this.Book().setting( 'carry' ) === 'yes'
		}

		@ $mol_mem
		period_balance() {
			const [ from, till ] = this.range()
			const book = this.Book()
			if( this.carry() || this.period() === 'all' ) return book.balance([ this.account(), till ])
			return book.ops_between([ from, till ]).reduce( ( sum, [ , op ] )=> sum + book.op_effect( op, this.account() ), 0 )
		}

		balance_minus_fresh() {
			return this.period_balance() < 0
		}

		balance_sum_fresh() {
			return this.money( this.period_balance() )
		}

		@ $mol_mem
		budget_fresh() {
			const budget = $bog_molefy_cents( this.Book().setting( 'budget' ) )
			if( !budget || this.period() !== 'month' || this.account() ) return ''
			const rest = budget + this.kind_sum( 'out' )
			return rest >= 0 ? `Осталось из бюджета ${ this.money( rest ) }` : `Бюджет превышен на ${ this.money( - rest ) }`
		}

		part_pick( id?: string ) {
			if( id ) this.$.$mol_state_arg.dict( this.target( 'entry', 'out', '', id ) )
			return ''
		}

		account_links() {
			return [ '', ... [ ... this.Book().accounts() ].filter( ([ , row ])=> !row.off ).map( ([ id ])=> id ) ].map( id => this.Account( id ) )
		}

		account_arg( id: string ) {
			return { ... this.target( '' ), account: id || null }
		}

		account_icon( id: string ) {
			return id ? this.Book().accounts().get( id )?.icon ?? '' : 'wallet'
		}

		account_name( id: string ) {
			return id ? this.Book().accounts().get( id )?.name ?? '' : super.account_name( id )
		}

		account_balance( id: string ) {
			const cur = this.Book().accounts().get( id )?.cur ?? this.Book().currency()
			return $bog_molefy_money( this.Book().balance([ id, '9999-12-31' ]), cur )
		}

		by_day() {
			return this.arg( 'sort' ) === 'day'
		}

		@ $mol_action
		sort_toggle() {
			this.$.$mol_state_arg.value( 'sort', this.by_day() ? null : 'day' )
		}

		sort_hint() {
			return this.by_day() ? 'По категориям' : 'По дням'
		}

		sort_sub() {
			return [ this.by_day() ? this.Sort_category_icon() : this.Sort_day_icon() ]
		}

		balance_row() {
			return [ this.List_left(), this.Balance(), this.listed() ? this.Sort() : this.List_right() ]
		}

		@ $mol_mem
		groups() {
			const groups = new Map< string, string[] >()
			const by_day = this.by_day()
			for( const [ id, op ] of this.ops() ) {
				const key = by_day ? op.day : op.to === undefined ? op.category : 'transfer'
				groups.set( key, [ ... groups.get( key ) ?? [], id ] )
			}
			return groups
		}

		@ $mol_mem_key
		group_total( id: string ) {
			return ( this.groups().get( id ) ?? [] ).reduce( ( sum, op_id )=> {
				const op = this.op_index().get( op_id )
				return op && op.to === undefined ? sum + this.op_value( op ) : sum
			}, 0 )
		}

		group_rows() {
			const keys = [ ... this.groups().keys() ]
			if( this.by_day() ) return keys.sort().reverse().map( id => this.Group( id ) )
			const size = ( id: string )=> Math.abs( this.group_total( id ) )
			return keys.sort( ( a, b )=> size( b ) - size( a ) ).map( id => this.Group( id ) )
		}

		group_label( id: string ) {
			const tail = [ this.Group_name( id ), this.Group_count( id ), this.Group_sum( id ) ]
			return this.by_day() ? tail : [ this.Group_icon( id ), ... tail ]
		}

		group_icon( id: string ) {
			if( id === 'transfer' ) return 'transfer'
			return this.Book().categories().get( id )?.icon ?? 'tag'
		}

		group_color( id: string ) {
			return $bog_molefy_icon_color( this.group_icon( id ) )
		}

		group_ink( id: string ) {
			if( this.by_day() ) return ''
			return $bog_molefy_icon_ink( this.group_icon( id ) )
		}

		account_color( id: string ) {
			return $bog_molefy_icon_color( this.account_icon( id ) )
		}

		group_name( id: string ) {
			if( this.by_day() ) {
				const text = new $mol_time_moment( id ).toString( 'D Month, WD', 'ru' )
				return text[0].toUpperCase() + text.slice( 1 )
			}
			if( id === 'transfer' ) return 'Переводы'
			return this.Book().categories().get( id )?.name ?? 'Без категории'
		}

		group_count( id: string ) {
			return String( this.groups().get( id )?.length ?? 0 )
		}

		group_sum( id: string ) {
			if( id === 'transfer' && !this.by_day() ) return ''
			return this.money( this.group_total( id ) )
		}

		group_minus( id: string ) {
			return this.group_total( id ) < 0
		}

		group_op_sub( id: string ) {
			return this.by_day()
				? [ this.Group_op_icon( id ), this.Group_op_sum( id ), this.Group_op_note( id ) ]
				: [ this.Group_op_dot( id ), this.Group_op_sum( id ), this.Group_op_note( id ), this.Group_op_day( id ) ]
		}

		group_ops( id: string ) {
			return ( this.groups().get( id ) ?? [] ).map( op => this.Group_op( op ) )
		}

		op_minus( id: string ) {
			return ( this.op_index().get( id )?.sum ?? 0 ) < 0
		}

		op_note( id: string ) {
			const op = this.op_index().get( id )
			if( !op ) return ''
			return this.by_day() ? [ this.op_name( op ), op.note ].filter( Boolean ).join( ', ' ) : op.note
		}

		op_day( id: string ) {
			const day = this.op_index().get( id )?.day
			return day ? new $mol_time_moment( day ).toString( 'D Mon', 'ru' ) : ''
		}

		op_color( id: string ) {
			return $bog_molefy_icon_color( this.op_icon( id ) )
		}

		@ $mol_mem
		op_index() {
			return new Map( this.Book().ops_between([ '0000-01-01', '9999-12-31' ]) )
		}

		op_kind( op: $bog_molefy_op ) {
			return op.to !== undefined ? 'transfer' : this.Book().categories().get( op.category )?.kind ?? ( op.sum < 0 ? 'out' : 'in' )
		}

		op_arg( id: string ) {
			const op = this.op_index().get( id )
			return this.target( 'entry', op ? this.op_kind( op ) : '', id )
		}

		op_icon( id: string ) {
			const op = this.op_index().get( id )
			return op?.to !== undefined ? 'transfer' : this.Book().categories().get( op?.category ?? '' )?.icon ?? 'tag'
		}

		op_name( op: $bog_molefy_op ) {
			const name = ( id: string )=> this.Book().accounts().get( id )?.name ?? 'удалённый счёт'
			return op.to !== undefined ? `${ name( op.account ) } → ${ name( op.to ) }` : this.Book().categories().get( op.category )?.name ?? ''
		}

		op_title( id: string ) {
			const op = this.op_index().get( id )
			if( !op ) return ''
			return [ op.day.split( '-' ).reverse().join( '.' ), this.op_name( op ), op.note ].filter( Boolean ).join( ', ' )
		}

		op_sum( id: string ) {
			const op = this.op_index().get( id )
			if( !op ) return ''
			const account = this.Book().accounts().get( op.account || op.to! )
			return $bog_molefy_money( op.sum, account?.cur ?? '' )
		}

		@ $mol_mem
		found_rows() {
			const query = this.query().trim()
			if( !query ) return []
			const match = $mol_match_text( query, ( [ , op ]: [ string, $bog_molefy_op ] )=> [ op.note, this.op_name( op ), String( Math.abs( op.sum ) / 100 ) ] )
			return [ ... this.op_index() ].filter( match ).map( ([ id ])=> this.Op( id ) )
		}

		entry_flip( key: string, next?: Event | null ) {
			if( next === undefined ) return null
			const kind = this.entry_kind( key ) === 'in' ? 'out' : 'in'
			this.$.$mol_state_arg.dict( this.target( 'entry', kind ) )
			return null
		}

		entry_kind( key: string ) {
			return key.split( ':' )[0] || 'out'
		}

		entry_id( key: string ) {
			return key.split( ':' )[1]
		}

		entry_category( key: string ) {
			return key.split( ':' )[2]
		}

	}

}

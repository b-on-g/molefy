namespace $ {

	function app_make( $: $ ) {
		const app = $bog_molefy_app.make({ $ }) as $$.$bog_molefy_app
		app.store = ()=> $.$giper_baza_glob.home().land().Data( $bog_molefy_store )
		new $mol_wire_atom( 'bog_molefy_test_keep', ()=> app.store() ).fresh()
		$.$mol_state_arg.dict({})
		app.Book().seed()
		return app
	}

	function spend( app: $$.$bog_molefy_app, key: string, sum: string, category: string ) {
		const entry = app.Entry( key ) as $$.$bog_molefy_entry
		entry.text( sum )
		if( category ) entry.category_pick( category )
		else entry.submit()
	}

	$mol_test({

		'expense and income change balance and ring'( $ ) {
			const app = app_make( $ )
			spend( app, 'out::', '200+50', 'food' )
			spend( app, 'in::', '1000', 'in_cash' )

			$mol_assert_equal( app.period_balance(), 75000 )
			$mol_assert_equal( app.parts().find( part => part.id === 'food' )!.sum, 25000 )
			$mol_assert_equal( app.account_balance( 'cash' ), $bog_molefy_money( 75000, 'RUB' ) )
			$mol_assert_equal( ( app.Entry( 'out::' ) as $$.$bog_molefy_entry ).text(), '' )
		},

		'category is chosen only after amount'( $ ) {
			const app = app_make( $ )
			const entry = app.Entry( 'out::' ) as $$.$bog_molefy_entry
			$mol_assert_equal( entry.filled(), false )
			entry.press( '7' )
			$mol_assert_equal( entry.filled(), true )
			entry.choose()
			$mol_assert_equal( entry.fields(), [ entry.Amount_row(), entry.Categories() ] )
			entry.category_pick( 'food' )
			$mol_assert_equal( entry.choosing(), false )
			$mol_assert_equal( app.period_balance(), -700 )
		},

		'operation moves to other month and drops'( $ ) {
			const app = app_make( $ )
			spend( app, 'out::', '10', 'food' )
			const id = app.ops()[0][0]
			const entry = app.Entry( `out:${ id }:` ) as $$.$bog_molefy_entry
			entry.day( '2020-02-29' )
			entry.submit()

			$mol_assert_equal( app.ops().length, 0 )
			app.day( '2020-02-01' )
			$mol_assert_equal( app.ops().map( pair => pair[0] ), [ id ] )
			entry.drop()
			$mol_assert_equal( app.ops().length, 0 )
		},

		'transfer keeps total'( $ ) {
			const app = app_make( $ )
			spend( app, 'transfer::', '300', '' )

			const book = app.Book()
			$mol_assert_equal( book.balance([ 'cash', '9999-12-31' ]), -30000 )
			$mol_assert_equal( book.balance([ 'card', '9999-12-31' ]), 30000 )
			$mol_assert_equal( book.balance([ '', '9999-12-31' ]), 0 )
		},

		'other currency is converted by rate'( $ ) {
			const app = app_make( $ )
			const book = app.Book()
			book.account_put( 'usd', { name: 'USD', icon: 'card', cur: 'USD', init: 1000, total: true, off: false, pos: 9 } )
			book.rate( 'USD', '90' )
			$mol_assert_equal( book.balance([ '', '9999-12-31' ]), 90000 )
			$mol_assert_equal( book.balance([ 'usd', '9999-12-31' ]), 1000 )
		},

		'repeat creates missed operations once and keeps month end'( $ ) {
			const app = app_make( $ )
			const book = app.Book()
			const op = { day: '2020-01-31', time: '', account: 'cash', category: 'food', sum: -100, note: '' }
			book.repeat_put( 'r', { every: 'month', next: '2020-02-29', op } )
			book.repeats_run()

			$mol_assert_equal( [ ... book.month_ops( '2020-02' ).values() ].map( row => row.day ), [ '2020-02-29' ] )
			$mol_assert_equal( [ ... book.month_ops( '2020-03' ).values() ].map( row => row.day ), [ '2020-03-31' ] )
			$mol_assert_equal( book.repeats_due().length, 0 )
		},

		'budget and carry'( $ ) {
			const app = app_make( $ )
			const settings = app.Settings() as $$.$bog_molefy_settings
			settings.budget( '100' )
			spend( app, 'out::', '130', 'food' )
			$mol_assert_equal( app.budget_text(), `Бюджет превышен на ${ app.money( 3000 ) }` )

			app.next()
			$mol_assert_equal( app.period_balance(), 0 )
			settings.carry( true )
			$mol_assert_equal( app.period_balance(), -13000 )
		},

		async 'empty book offers ready accounts'( $ ) {
			const app = app_make( $ )
			for( const id of [ 'cash', 'card' ] ) app.Book().store()!.Accounts()!.has( id, false )
			$mol_assert_equal( app.main_body(), [ app.Seed() ] )
			await app.seed()
			$mol_assert_equal( app.main_body(), [ app.Period_bar(), app.Ring(), app.Balance_row() ] )
		},

		'list sorts by categories or by days'( $ ) {
			const app = app_make( $ )
			app.day( '2025-03-10' )
			const entry = app.Entry( 'out::' ) as $$.$bog_molefy_entry
			entry.day( '2025-03-02' )
			spend( app, 'out::', '100', 'food' )
			entry.day( '2025-03-05' )
			spend( app, 'out::', '30', 'food' )
			spend( app, 'out::', '20', 'taxi' )
			$.$mol_state_arg.dict( app.view_arg() )

			$mol_assert_equal( app.group_rows(), [ app.Group( 'food' ), app.Group( 'taxi' ) ] )
			$mol_assert_equal( app.group_total( 'food' ), -13000 )
			$mol_assert_equal( app.balance_row(), [ app.List_left(), app.Balance(), app.Sort() ] )

			app.sort_toggle()
			$mol_assert_equal( app.group_rows(), [ app.Group( '2025-03-05' ), app.Group( '2025-03-02' ) ] )
			$mol_assert_equal( app.group_total( '2025-03-05' ), -5000 )
			$mol_assert_equal( app.group_count( '2025-03-05' ), '2' )
			app.sort_toggle()
			$mol_assert_equal( app.by_day(), false )
		},

		async 'book from Hyper ID is kept on device for offline'( $ ) {
			const app = $bog_molefy_app.make({ $ }) as $$.$bog_molefy_app
			const kept = await $mol_wire_async( ()=> {
				const glob = $.$giper_baza_glob
				const data = glob.land_grab()
				const pointer = glob.land_grab()
				pointer.Data( $giper_baza_atom_text ).val( data.link().str )
				data.persisted( false )
				pointer.persisted( false )
				app.grant( { lord: '', name: '', pointer: pointer.link().str } )
				const count = app.lands_keep().length
				return [ count, data.persisted(), pointer.persisted() ]
			} )()
			app.grant( null )
			$mol_assert_equal( kept, [ 2, true, true ] )
		},

		'swipe up opens list, swipe down returns to ring'( $ ) {
			const app = app_make( $ )
			app.Main_swipe().to_up( null )
			$mol_assert_equal( app.listed(), true )
			app.Main_swipe().to_up( null )
			$mol_assert_equal( app.listed(), true )
			app.Main_swipe().to_down( null )
			$mol_assert_equal( app.listed(), false )
		},

		'balance lines switch ring to list and back'( $ ) {
			const app = app_make( $ )
			$.$mol_state_arg.dict( app.view_arg() )
			$mol_assert_equal( app.main_body(), [ app.Period_bar(), app.Balance_row(), app.Groups() ] )
			$.$mol_state_arg.dict( app.view_arg() )
			$mol_assert_equal( app.main_body(), [ app.Period_bar(), app.Ring(), app.Balance_row() ] )
		},

		'drawers open over main and swipe turns period'( $ ) {
			const app = app_make( $ )
			app.menu_toggle()
			$mol_assert_equal( app.pages(), [ app.Main(), app.Shade(), app.Menu() ] )
			app.menu_toggle()
			$mol_assert_equal( app.leaving(), 'menu' )
			$mol_assert_equal( app.pages(), [ app.Main(), app.Shade(), app.Menu() ] )
			$mol_after_mock_warp()
			$mol_assert_equal( app.leaving(), '' )
			$mol_assert_equal( app.pages(), [ app.Main() ] )
			app.menu_toggle()
			app.Menu_swipe().to_left( null )
			$mol_after_mock_warp()
			$mol_assert_equal( app.pages(), [ app.Main() ] )
			app.day( '2025-03-10' )
			app.Main_swipe().to_left( null )
			$mol_assert_equal( app.day(), '2025-04-10' )
			$mol_assert_equal( app.slide(), 'next0' )
			app.Main_swipe().to_right( null )
			$mol_assert_equal( app.day(), '2025-03-10' )
			$mol_assert_equal( app.slide(), 'prev1' )
		},

		'no entrance screen, Hyper ID lives in settings'( $ ) {
			const fresh = $bog_molefy_app.make({ $ }) as $$.$bog_molefy_app
			$mol_assert_equal( fresh.pages(), [ fresh.Wait() ] )
			$mol_assert_equal( fresh.wait_rows(), [ fresh.Wait_logo() ] )

			const app = app_make( $ )
			const settings = app.Settings() as $$.$bog_molefy_settings
			$mol_assert_equal( settings.key_rows().includes( settings.Login() ), true )
		},

		async 'own key makes encrypted book, data moves to granted land'( $ ) {
			const app = $bog_molefy_app.make({ $ }) as $$.$bog_molefy_app
			new $mol_wire_atom( 'bog_molefy_test_own', ()=> app.own_store() ).fresh()
			await $mol_wire_async( app ).own_make()
			$mol_assert_equal( app.own_store()!.land().encrypted(), true )
			$mol_assert_equal( app.pages(), [ app.Main() ] )

			const target = $bog_molefy_book.make({ $, store: ()=> $.$giper_baza_glob.home().land().Data( $bog_molefy_store ) })
			await $mol_wire_async( target ).copy_from( app.Own_book() )
			$mol_assert_equal( target.categories().size, app.Own_book().categories().size )
		},

		'category opens entry and closes'( $ ) {
			const app = app_make( $ )
			app.part_pick( 'food' )
			$mol_assert_equal( app.details(), [ app.Entry( 'out::food' ) ] )
			app.close()
			$mol_assert_equal( app.details(), [] )
		},

		'money from last visit is shown while the book loads'( $ ) {
			const app = app_make( $ )
			spend( app, 'out::', '300', 'food' )
			app.glance_keep()
			const saved = app.glance_saved()!
			$mol_assert_equal( saved.balance, app.balance_sum() )

			const loading = ()=> { throw new Promise( ()=> {} ) }
			$mol_assert_equal( app.glance( 'balance', loading ), saved.balance )
			$mol_assert_equal( app.glance( 'parts', loading ), saved.parts )

			app.next()
			let thrown: unknown = null
			try { app.glance( 'balance', loading ) } catch( error ) { thrown = error }
			$mol_assert_equal( $mol_promise_like( thrown ), true )
			app.prev()
			app.leave()
			$mol_assert_equal( app.glance_saved(), null )
		},

		'cleanup'( $ ) {
			$.$mol_state_arg.dict({})
		},

	})

}

namespace $ {

	$mol_test({

		'only long horizontal move is swipe'( $ ) {
			const log = [] as string[]
			const swipe = $bog_molefy_swipe.make({ $, to_left: ()=> log.push( 'left' ), to_right: ()=> log.push( 'right' ) }) as $$.$bog_molefy_swipe
			const drag = ( x: number, y: number )=> {
				const at = ( x: number, y: number )=> ({ isPrimary: true, button: 0, clientX: x, clientY: y, pointerId: 1 }) as PointerEvent
				swipe.start( at( 100, 100 ) )
				swipe.end( at( 100 + x, 100 + y ) )
			}
			drag( -80, 10 )
			drag( 80, -10 )
			drag( 30, 0 )
			drag( 80, 70 )
			$mol_assert_equal( log, [ 'left', 'right' ] )
		},

		'long vertical touch is swipe up or down'( $ ) {
			const log = [] as string[]
			const swipe = $bog_molefy_swipe.make({ $, to_up: ()=> log.push( 'up' ), to_down: ()=> log.push( 'down' ) }) as $$.$bog_molefy_swipe
			const touch = ( x: number, y: number )=> {
				swipe.touch_start( { touches: [ { clientX: 100, clientY: 300 } ] } as unknown as TouchEvent )
				swipe.touch_end( { changedTouches: [ { clientX: 100 + x, clientY: 300 + y } ] } as unknown as TouchEvent )
			}
			touch( 5, 120 )
			touch( -5, -120 )
			touch( 0, 30 )
			touch( 90, 100 )
			$mol_assert_equal( log, [ 'down', 'up' ] )
		},

		'content follows finger only along swipe and returns on release'( $ ) {
			const swipe = $bog_molefy_swipe.make({ $, dom_node: ()=> $.$mol_dom_context.document.createElement( 'div' ) }) as $$.$bog_molefy_swipe
			const at = ( x: number, y: number )=> ({ isPrimary: true, button: 0, clientX: x, clientY: y, pointerId: 1 }) as PointerEvent
			swipe.start( at( 100, 100 ) )
			swipe.move( at( 95, 140 ) )
			$mol_assert_equal( swipe.drag(), 0 )
			swipe.move( at( 40, 105 ) )
			$mol_assert_equal( swipe.drag_px(), '-60px' )
			swipe.end( at( 40, 105 ) )
			$mol_assert_equal( swipe.dragging(), false )
		},

	})

}

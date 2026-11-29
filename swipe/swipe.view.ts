namespace $.$$ {

	export class $bog_molefy_swipe extends $.$bog_molefy_swipe {

		from = null as null | { x: number, y: number }
		locked = false

		@ $mol_mem
		drag( next?: number ) {
			return next ?? 0
		}

		dragging() {
			return this.drag() !== 0
		}

		drag_px() {
			return this.drag() + 'px'
		}

		start( event: PointerEvent ) {
			if( event.isPrimary && !event.button ) this.from = { x: event.clientX, y: event.clientY }
			this.locked = false
		}

		move( event: PointerEvent ) {
			if( !this.from || !event.isPrimary ) return
			const x = event.clientX - this.from.x
			const y = event.clientY - this.from.y
			if( !this.locked ) {
				if( Math.abs( x ) < 12 || Math.abs( x ) < Math.abs( y ) ) return
				this.locked = true
				this.dom_node().setPointerCapture?.( event.pointerId )
			}
			this.drag( x )
		}

		end( event: PointerEvent ) {
			const from = this.from
			if( !from || !event.isPrimary ) return
			this.from = null
			this.locked = false
			this.drag( 0 )
			const x = event.clientX - from.x
			if( event.pointerType === 'mouse' ) this.vertical( x, event.clientY - from.y, event )
			if( Math.abs( x ) < 48 || Math.abs( x ) < Math.abs( event.clientY - from.y ) * 2 ) return
			if( x < 0 ) this.to_left( event )
			else this.to_right( event )
		}

		touch_from = null as null | { x: number, y: number }

		touch_start( event: TouchEvent ) {
			const touch = event.touches[0]
			this.touch_from = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null
		}

		touch_end( event: TouchEvent ) {
			const from = this.touch_from
			const touch = event.changedTouches[0]
			this.touch_from = null
			if( !from || !touch ) return
			this.vertical( touch.clientX - from.x, touch.clientY - from.y, event )
		}

		vertical( x: number, y: number, event: Event ) {
			if( Math.abs( y ) < 60 || Math.abs( y ) < Math.abs( x ) * 2 ) return
			if( y > 0 ) this.to_down( event )
			else this.to_up( event )
		}

		cancel() {
			this.from = null
			this.locked = false
			this.drag( 0 )
		}

	}

}

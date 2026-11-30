namespace $ {

	export type $bog_molefy_ring_part = { id: string, name: string, icon: string, sum: number }

}

namespace $.$$ {

	export class $bog_molefy_ring extends $.$bog_molefy_ring {

		part( id: string ) {
			return this.parts().find( part => part.id === id )!
		}

		total() {
			return this.parts().reduce( ( sum, part )=> sum + Math.max( 0, part.sum ), 0 )
		}

		arcs() {
			const used = this.used()
			return [
				... used.filter( part => this.layout().has( part.id ) && this.line_near( part.id ) && this.line_clear( part.id ) ).map( part => this.Line( part.id ) ),
				... used.map( part => this.Arc( part.id ) ),
				... used.map( part => this.Edge( part.id ) ),
				... used.map( part => this.Hit( part.id ) ),
				... used.length ? [ this.Hollow() ] : [],
			]
		}

		part_ink( id: string ) {
			return $bog_molefy_icon_ink( this.part( id ).icon )
		}

		spots() {
			const layout = this.layout()
			return this.parts().filter( part => layout.has( part.id ) ).map( part => this.Spot( part.id ) )
		}

		part_name( id: string ) {
			return this.part( id ).name
		}

		part_icon( id: string ) {
			return this.part( id ).icon
		}

		part_color( id: string ) {
			return $bog_molefy_icon_color( this.part( id ).icon )
		}

		part_share( id: string ) {
			const sum = this.part( id ).sum
			if( sum <= 0 ) return ''
			const share = Math.round( sum / this.total() * 100 )
			return share ? share + '%' : '<1%'
		}

		hold_timer = null as $mol_after_timeout | null
		held = false

		part_pick( id: string ) {
			if( this.held ) return void( this.held = false )
			this.pick( id )
		}

		spot_down( id: string ) {
			this.spot_up( id )
			this.held = false
			this.hold_timer = new this.$.$mol_after_timeout( 400, ()=> {
				this.held = true
				this.selected( id )
			} )
		}

		spot_up( id: string ) {
			this.hold_timer?.destructor()
			this.hold_timer = null
		}

		spot_menu( id: string, event?: Event ) {
			event?.preventDefault()
		}

		@ $mol_mem
		selected( next?: string ) {
			const id = next ?? ''
			return this.parts().some( part => part.id === id ) ? id : ''
		}

		chosen() {
			return Boolean( this.selected() )
		}

		part_current( id: string ) {
			return this.selected() === id
		}

		arc_pick( id: string ) {
			this.selected( this.selected() === id ? '' : id )
		}

		unselect() {
			this.selected( '' )
		}

		center() {
			return this.chosen() ? [ this.Choice() ] : [ this.Income(), this.Expense() ]
		}

		choice_name() {
			return this.part( this.selected() )?.name ?? ''
		}

		choice_sum() {
			const part = this.part( this.selected() )
			return part ? $bog_molefy_money( part.sum, this.currency() ) : ''
		}

		@ $mol_mem_key
		arc_range( id: string ) {
			let from = 0
			for( const part of this.parts() ) {
				if( part.id === id ) break
				from += Math.max( 0, part.sum )
			}
			const total = this.total()
			return [ from / total, Math.min( this.part( id ).sum / total, .9999 ) ]
		}

		@ $mol_mem
		aspect() {
			const rect = this.view_rect()
			const ratio = rect?.width ? rect.height / rect.width : 1.2
			return Math.round( Math.min( 2, Math.max( .8, ratio ) ) * 100 ) / 100
		}

		middle() {
			return this.aspect() * 50
		}

		view_box() {
			return `0 0 100 ${ this.aspect() * 100 }`
		}

		used() {
			return this.parts().filter( part => part.sum > 0 )
		}

		spot_angle( id: string ) {
			return this.slot_angle( this.layout().get( id ) ?? 0 )
		}

		turn() {
			return -.25
		}

		slot_count() {
			return Math.min( 16, Math.max( 8, Math.ceil( this.parts().length / 4 ) * 4 ) )
		}

		slot_place( slot: number ) {
			const side = this.slot_count() / 4
			const along = slot % side / side * 84
			return [ [ 8 + along, 7 ], [ 92, 7 + along ], [ 92 - along, 91 ], [ 8, 91 - along ] ][ Math.floor( slot / side ) ]
		}

		slot_angle( slot: number ) {
			const [ left, top ] = this.slot_place( slot )
			return Math.atan2( top * this.aspect() - this.middle(), left - 50 ) / Math.PI / 2
		}

		@ $mol_mem
		layout() {
			const free = new Set( Array.from( { length: this.slot_count() }, ( _, slot )=> slot ) )
			const layout = new Map< string, number >()
			const miss = ( a: number, b: number )=> Math.abs( a - b - Math.round( a - b ) )
			const used = [ ... this.used() ].sort( ( a, b )=> b.sum - a.sum )
			for( const { id } of used ) {
				if( !free.size ) break
				const [ from, size ] = this.arc_range( id )
				const middle = from + size / 2 + this.turn()
				const slot = [ ... free ].reduce( ( best, slot )=> miss( this.slot_angle( slot ), middle ) < miss( this.slot_angle( best ), middle ) ? slot : best )
				free.delete( slot )
				layout.set( id, slot )
			}
			const turn = ( angle: number )=> angle - Math.floor( angle )
			const middle = ( id: string )=> turn( this.arc_range( id )[0] + this.arc_range( id )[1] / 2 + this.turn() )
			const placed = [ ... layout.keys() ].sort( ( a, b )=> middle( a ) - middle( b ) )
			const seats = [ ... layout.values() ].sort( ( a, b )=> turn( this.slot_angle( a ) ) - turn( this.slot_angle( b ) ) )
			const cost = ( shift: number )=> placed.reduce( ( sum, id, index )=> sum + miss( this.slot_angle( seats[ ( index + shift ) % seats.length ] ), middle( id ) ), 0 )
			const shift = seats.map( ( _, shift )=> shift ).reduce( ( best, shift )=> cost( shift ) < cost( best ) ? shift : best, 0 )
			placed.forEach( ( id, index )=> layout.set( id, seats[ ( index + shift ) % seats.length ] ) )
			for( const { id } of this.parts() ) {
				if( !free.size ) break
				if( layout.has( id ) ) continue
				const slot = Math.min( ... free )
				free.delete( slot )
				layout.set( id, slot )
			}
			return layout
		}

		point( share: number, radius: number ) {
			const angle = ( share + this.turn() ) * Math.PI * 2
			return [ 50 + Math.cos( angle ) * radius, this.middle() + Math.sin( angle ) * radius ]
		}

		arc_at( id: string, radius: number ) {
			const [ from, size ] = this.arc_range( id )
			const start = this.point( from, radius ).map( num => num.toFixed( 3 ) ).join( ' ' )
			const end = this.point( from + size, radius ).map( num => num.toFixed( 3 ) ).join( ' ' )
			return `M ${ start } A ${ radius } ${ radius } 0 ${ size > .5 ? 1 : 0 } 1 ${ end }`
		}

		arc_geometry( id: string ) {
			return this.arc_at( id, 23 )
		}

		edge_geometry( id: string ) {
			return this.arc_at( id, 29.4 )
		}

		hollow_geometry() {
			const middle = this.middle()
			return `M 33.6 ${ middle } A 16.4 16.4 0 1 1 66.4 ${ middle } A 16.4 16.4 0 1 1 33.6 ${ middle }`
		}

		line_near( id: string ) {
			const [ from, size ] = this.arc_range( id )
			const gap = this.spot_angle( id ) - from - size / 2 - this.turn()
			return Math.abs( gap - Math.round( gap ) ) <= .16
		}

		line_clear( id: string ) {
			const [ from, size ] = this.arc_range( id )
			const [ x, y ] = this.point( from + size / 2, 32 )
			const [ left, top ] = this.spot_place( id )
			return Array.from( { length: 20 }, ( _, step )=> step / 20 ).every( part =>
				Math.hypot( x + ( left - x ) * part - 50, y + ( top * this.aspect() - y ) * part - this.middle() ) >= 31.5
			)
		}

		line_geometry( id: string ) {
			const [ from, size ] = this.arc_range( id )
			const [ x, y ] = this.point( from + size / 2, 31 )
			const [ left, top ] = this.spot_place( id )
			const [ dx, dy ] = [ left - x, top * this.aspect() - y ]
			const keep = Math.max( 0, 1 - 8 / Math.hypot( dx, dy ) )
			return `M ${ x.toFixed( 3 ) } ${ y.toFixed( 3 ) } L ${ ( x + dx * keep ).toFixed( 3 ) } ${ ( y + dy * keep ).toFixed( 3 ) }`
		}

		spot_place( id: string ) {
			return this.slot_place( this.layout().get( id ) ?? 0 )
		}

		spot_left( id: string ) {
			return this.spot_place( id )[0] + '%'
		}

		spot_top( id: string ) {
			return this.spot_place( id )[1] + '%'
		}

	}

}

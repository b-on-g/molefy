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
				... used.filter( part => this.line_near( part.id ) && this.line_clear( part.id ) ).map( part => this.Line( part.id ) ),
				... used.map( part => this.Arc( part.id ) ),
				... used.map( part => this.Edge( part.id ) ),
				... used.length ? [ this.Hollow() ] : [],
			]
		}

		part_ink( id: string ) {
			return $bog_molefy_icon_ink( this.part( id ).icon )
		}

		spots() {
			return this.parts().map( part => this.Spot( part.id ) )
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

		part_pick( id: string ) {
			this.pick( id )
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
			const [ left, top ] = this.spot_place( id )
			return Math.atan2( top * this.aspect() - this.middle(), left - 50 ) / Math.PI / 2
		}

		@ $mol_mem
		turn() {
			const gaps = this.used().map( ({ id })=> {
				const [ from, size ] = this.arc_range( id )
				return this.spot_angle( id ) - from - size / 2
			} )
			const miss = ( turn: number )=> gaps.reduce( ( sum, gap )=> sum + Math.abs( gap - turn - Math.round( gap - turn ) ), 0 )
			const turns = Array.from( { length: 72 }, ( _, step )=> step / 72 )
			return turns.reduce( ( best, turn )=> miss( turn ) < miss( best ) ? turn : best, 0 )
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
			return Math.abs( gap - Math.round( gap ) ) <= .1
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

		@ $mol_mem_key
		spot_place( id: string ) {
			const index = this.parts().findIndex( part => part.id === id )
			const slots = Math.max( 2, Math.ceil( this.parts().length / 4 ) )
			const side = index / slots
			const along = index % slots / slots * 84
			return [ [ 8 + along, 7 ], [ 92, 7 + along ], [ 92 - along, 91 ], [ 8, 91 - along ] ][ Math.floor( side ) ]
		}

		spot_left( id: string ) {
			return this.spot_place( id )[0] + '%'
		}

		spot_top( id: string ) {
			return this.spot_place( id )[1] + '%'
		}

	}

}

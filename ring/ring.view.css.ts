namespace $.$$ {

	const { rem } = $mol_style_unit

	$mol_style_define( $bog_molefy_ring, {
		position: 'relative',
		flex: { grow: 1 },
		minHeight: rem(22),
		width: '100%',
		alignSelf: 'center',
		Chart: {
			position: 'absolute',
			inset: '0px',
			width: '100%',
			height: '100%',
		},
		Arc: {
			fill: 'none',
			strokeWidth: '14px',
		},
		Edge: {
			fill: 'none',
			strokeWidth: '1.2px',
			opacity: .45,
		},
		Hollow: {
			fill: 'none',
			strokeWidth: '1.4px',
			stroke: '#00000018',
		},
		Line: {
			fill: 'none',
			strokeWidth: '.4px',
			opacity: .8,
		},
		Center: {
			position: 'absolute',
			inset: '0px',
			flex: { direction: 'column' },
			align: { items: 'center' },
			justify: { content: 'center' },
			textAlign: 'center',
			pointerEvents: 'none',
		},
		Income: {
			color: '#5cc08a',
			font: { size: rem(1.2), weight: 'bold' },
		},
		Expense: {
			color: '#d26a66',
			font: { size: rem(1.2), weight: 'bold' },
		},
		Spot: {
			position: 'absolute',
			transform: 'translate(-50%,-50%)',
			flex: { direction: 'column' },
			align: { items: 'center' },
			justify: { content: 'center' },
			padding: 0,
			minWidth: rem(3.5),
			minHeight: rem(4),
			gap: 0,
			background: { color: 'transparent' },
		},
		Spot_icon: {
			width: rem(2.6),
			height: rem(2.6),
		},
		Spot_share: {
			font: { size: rem(.9), weight: 'bold' },
			minHeight: rem(1.25),
			lineHeight: rem(1.25),
		},
	} )

}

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
			color: '#3daa6a',
			font: { size: rem(1.3) },
			padding: 0,
		},
		Expense: {
			color: '#c8605c',
			font: { size: rem(1.3) },
			padding: 0,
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
			font: { size: rem(.95) },
			minHeight: rem(1.25),
			lineHeight: rem(1.25),
		},
	} )

}

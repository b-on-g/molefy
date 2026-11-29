namespace $.$$ {

	const { rem } = $mol_style_unit

	$mol_style_define( $bog_molefy_app, {
		flex: { grow: 1 },
		justify: { content: 'center' },
		Frame: {
			position: 'relative',
			overflow: { x: 'hidden', y: 'hidden' },
			width: '100%',
			maxWidth: rem(28),
			height: '100%',
		},
		Login: {
			flex: { grow: 1 },
			Body_content: { padding: $mol_gap.block },
		},
		Wait: {
			flex: { grow: 1 },
			Body_content: { padding: $mol_gap.block },
		},
		Menu: {
			width: '80%',
			Body_content: { padding: $mol_gap.block, gap: $mol_gap.block },
		},
		Account: {
			justify: { content: 'space-between' },
		},
		Account_name: {
			flex: { grow: 1 },
		},
		Main: {
			flex: { grow: 1 },
			Body_content: { flex: { direction: 'column', grow: 1 } },
			Head: { align: { items: 'center' } },
			Foot: {
				flex: { direction: 'column' },
				align: { items: 'stretch' },
				gap: rem(1),
				padding: { top: rem(.5), bottom: rem(1), left: rem(1), right: rem(1) },
			},
		},
		Account_title: {
			flex: { grow: 1, direction: 'column' },
			justify: { content: 'center' },
			padding: { left: rem(.5) },
		},
		Logo: {
			font: { size: rem(1.4), style: 'italic', weight: 'bold', family: 'cursive' },
			lineHeight: '1.2',
		},
		Account_name_head: {
			font: { size: rem(.85) },
			lineHeight: '1.2',
		},
		Period_bar: {
			align: { items: 'center' },
		},
		Period_title: {
			flex: { grow: 1 },
			justify: { content: 'center' },
			textAlign: 'center',
		},
		Budget: {
			textAlign: 'center',
		},
		Balance_row: {
			align: { items: 'center' },
			gap: rem(1.5),
		},
		Balance: {
			flex: { grow: 1 },
			align: { items: 'center' },
			justify: { content: 'center' },
			minHeight: rem(3),
			border: { radius: rem(.25) },
			font: { size: rem(1.25) },
			color: '#ffffff',
		},
		Buttons: {
			justify: { content: 'space-around' },
		},
		Minus: {
			width: rem(6),
			height: rem(6),
			minWidth: rem(6),
			padding: 0,
			align: { items: 'center' },
			justify: { content: 'center' },
			border: { radius: '50%', width: rem(.55), style: 'solid', color: '#f28682' },
			color: '#f28682',
		},
		Minus_icon: {
			width: rem(3),
			height: rem(3),
		},
		Plus: {
			width: rem(6),
			height: rem(6),
			minWidth: rem(6),
			padding: 0,
			align: { items: 'center' },
			justify: { content: 'center' },
			border: { radius: '50%', width: rem(.55), style: 'solid', color: '#74d09b' },
			color: '#74d09b',
		},
		Plus_icon: {
			width: rem(3),
			height: rem(3),
		},
		Search: {
			Body_content: { padding: $mol_gap.block },
		},
		Group_icon: {
			width: rem(2),
			height: rem(2),
			margin: { right: rem(.5) },
		},
		Group_name: {
			font: { size: rem(1.1) },
		},
		Group_count: {
			align: { items: 'center' },
			justify: { content: 'center' },
			minWidth: rem(1.4),
			height: rem(1.4),
			margin: { left: rem(.4) },
			padding: { left: rem(.35), right: rem(.35) },
			border: { radius: rem(.7) },
			font: { size: rem(.8), weight: 'bold' },
			color: '#ffffff',
			background: { color: '#7bc995' },
		},
		Group_sum: {
			flex: { grow: 1 },
			justify: { content: 'flex-end' },
			whiteSpace: 'nowrap',
			color: '#3daa6a',
		},
		Op: {
			justify: { content: 'space-between' },
			padding: { left: rem(2.5) },
		},
		Op_title: {
			flex: { grow: 1 },
		},
		Op_sum: {
			whiteSpace: 'nowrap',
		},
	} )

}

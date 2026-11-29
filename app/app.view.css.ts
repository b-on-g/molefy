namespace $.$$ {

	const { rem } = $mol_style_unit

	$mol_style_define( $bog_molefy_app, {
		flex: { grow: 1 },
		justify: { content: 'center' },
		Frame: {
			position: 'relative',
			overflow: { x: 'hidden', y: 'hidden' },
			width: '100%',
			height: '100%',
			'@media': {
				'(min-width: 48rem)': {
					maxWidth: rem(28),
				},
			},
		},
		Wait: {
			flex: { grow: 1 },
			Body_content: {
				padding: $mol_gap.block,
				flex: { grow: 1 },
				align: { items: 'center' },
				justify: { content: 'center' },
				textAlign: 'center',
			},
		},
		Wait_logo: {
			width: rem(6),
			height: rem(6),
			border: { radius: rem(1.25) },
		},
		Menu: {
			Body_content: { padding: rem(1), gap: rem(.75) },
		},
		Account_pick: {
			alignSelf: 'stretch',
		},
		Account_current: {
			align: { items: 'center' },
			gap: rem(.75),
			flex: { grow: 1 },
		},
		Account_current_icon: {
			width: rem(2.25),
			height: rem(2.25),
		},
		Account_current_text: {
			flex: { direction: 'column' },
			align: { items: 'flex-start' },
		},
		Account_current_balance: {
			font: { size: rem(.8) },
			color: $mol_theme.shade,
		},
		Accounts: {
			padding: { top: rem(.25), bottom: rem(.25) },
		},
		Account: {
			align: { items: 'center' },
			gap: rem(.75),
			padding: { top: rem(.4), bottom: rem(.4), left: rem(.75), right: rem(1.5) },
			color: $mol_theme.text,
		},
		Account_icon: {
			width: rem(2.25),
			height: rem(2.25),
		},
		Account_text: {
			flex: { direction: 'column' },
		},
		Account_balance: {
			font: { size: rem(.8) },
			color: $mol_theme.shade,
		},
		Period: {
			flex: { direction: 'column' },
			gap: rem(.6),
			margin: { top: rem(.5) },
		},
		Menu_tools: {
			justify: { content: 'space-between' },
			margin: { top: 'auto' },
		},
		Main: {
			flex: { grow: 1 },
			Body_content: { flex: { direction: 'column', grow: 1 }, padding: 0 },
			Head: {
				align: { items: 'center' },
				minHeight: rem(4),
				padding: { left: rem(.25), right: rem(.25) },
			},
			Foot: {
				justify: { content: 'space-around' },
				padding: { top: rem(.5), bottom: rem(1), left: rem(1), right: rem(1) },
			},
		},
		Menu_icon: {
			width: rem(1.5),
			height: rem(1.5),
		},
		Account_title: {
			flex: { grow: 1, direction: 'column' },
			justify: { content: 'center' },
			padding: { left: rem(.5) },
			overflow: { x: 'hidden' },
		},
		Logo: {
			height: rem(2),
			width: 'auto',
			alignSelf: 'flex-start',
			objectFit: 'contain',
			margin: { left: rem(-.25) },
		},
		Account_name_head: {
			font: { size: rem(.85) },
			lineHeight: '1.2',
			whiteSpace: 'nowrap',
		},
		Period_bar: {
			display: 'grid',
			gridTemplateColumns: '1fr auto 1fr',
			align: { items: 'center' },
			overflow: { x: 'hidden' },
			minHeight: rem(2.75),
		},
		Prev: {
			justify: { content: 'flex-start' },
			margin: { left: rem(-2) },
			opacity: .4,
			whiteSpace: 'nowrap',
		},
		Next: {
			justify: { content: 'flex-end' },
			margin: { right: rem(-2) },
			opacity: .4,
			whiteSpace: 'nowrap',
		},
		Period_title: {
			justify: { content: 'center' },
			textAlign: 'center',
			font: { size: rem(1.1) },
			padding: { left: rem(1), right: rem(1) },
		},
		Budget: {
			textAlign: 'center',
		},
		Balance_row: {
			align: { items: 'center' },
			gap: rem(1.25),
			padding: { top: rem(.5), bottom: rem(.5), left: rem(1), right: rem(1) },
		},
		List_left: {
			flex: { shrink: 0 },
			width: rem(3),
			height: rem(2.5),
			padding: 0,
		},
		List_right: {
			flex: { shrink: 0 },
			width: rem(3),
			height: rem(2.5),
			padding: 0,
		},
		Sort: {
			flex: { shrink: 0 },
			width: rem(3),
			height: rem(2.5),
			padding: 0,
			justify: { content: 'center' },
			align: { items: 'center' },
		},
		Sort_day_icon: {
			width: rem(2),
			height: rem(2),
		},
		Sort_category_icon: {
			width: rem(2),
			height: rem(2),
		},
		Group_op_icon: {
			flex: { shrink: 0 },
			width: rem(1.75),
			height: rem(1.75),
		},
		Balance: {
			flex: { grow: 1 },
			align: { items: 'baseline' },
			justify: { content: 'center' },
			gap: rem(.5),
			minHeight: rem(3),
			padding: { top: rem(.6), bottom: rem(.6) },
			border: { radius: rem(.2) },
			font: { size: rem(1.25) },
			color: '#ffffff',
		},
		Balance_amount: {
			font: { size: rem(1.05) },
		},
		Groups: {
			padding: { left: rem(.5), right: rem(1), bottom: rem(1) },
		},
		Group_icon: {
			width: rem(2.4),
			height: rem(2.4),
			margin: { right: rem(.6) },
		},
		Group_name: {
			font: { size: rem(1.1) },
		},
		Group_count: {
			align: { items: 'center' },
			justify: { content: 'center' },
			alignSelf: 'flex-start',
			minWidth: rem(1.1),
			height: rem(1.1),
			margin: { left: rem(.3), top: rem(.2) },
			padding: { left: rem(.25), right: rem(.25) },
			border: { radius: rem(.55) },
			font: { size: rem(.7) },
			color: '#ffffff',
			background: { color: '#7bc995' },
		},
		Group_sum: {
			margin: { left: 'auto' },
			font: { size: rem(1.1) },
			color: '#3daa6a',
		},
		Group_op: {
			align: { items: 'center' },
			gap: rem(.75),
			padding: { top: rem(.6), bottom: rem(.6), left: rem(3.5), right: rem(.5) },
			color: $mol_theme.shade,
		},
		Group_op_dot: {
			flex: { shrink: 0 },
			width: rem(.6),
			height: rem(.6),
			border: { radius: '50%' },
			background: { color: '#3daa6a' },
		},
		Group_op_sum: {
			font: { size: rem(1.05) },
		},
		Group_op_note: {
			flex: { grow: 1, shrink: 1 },
			overflow: { x: 'hidden' },
			textOverflow: 'ellipsis',
			whiteSpace: 'nowrap',
			font: { size: rem(.85) },
		},
		Group_op_day: {
			whiteSpace: 'nowrap',
		},
		Buttons: {
			flex: { grow: 1 },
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
		Op: {
			align: { items: 'center' },
			gap: rem(.5),
		},
		Op_icon: {
			width: rem(1.75),
			height: rem(1.75),
		},
		Op_title: {
			flex: { grow: 1 },
			color: $mol_theme.text,
		},
		Op_sum: {
			color: '#3daa6a',
		},
	} )

}

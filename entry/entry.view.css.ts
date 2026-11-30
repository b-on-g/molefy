namespace $.$$ {

	const { rem } = $mol_style_unit

	$mol_style_define( $bog_molefy_entry, {
		Head: {
			flexWrap: 'nowrap',
			align: { items: 'center' },
		},
		Cancel: {
			font: { size: rem(1.15) },
		},
		Title: {
			flex: { grow: 1 },
			font: { size: rem(1.2), weight: 'bold' },
		},
		Body_content: {
			gap: rem(.75),
			padding: rem(.75),
			minHeight: '100%',
		},
		Day: {
			alignSelf: 'center',
			align: { items: 'center' },
			gap: rem(.35),
			font: { size: rem(1.1) },
			margin: { top: rem(.5), bottom: rem(1.5) },
		},
		Day_icon: {
			width: rem(1.5),
			height: rem(1.5),
		},
		Accounts: {
			align: { items: 'center' },
			justify: { content: 'center' },
		},
		Amount_row: {
			align: { items: 'center' },
			minHeight: rem(5),
			padding: { left: rem(.25), right: rem(.5) },
			border: { radius: rem(.2) },
			color: '#ffffff',
		},
		From: {
			flex: { direction: 'column', shrink: 0 },
			align: { items: 'center' },
			justify: { content: 'center' },
			padding: { left: rem(.5), right: rem(.75) },
			minHeight: rem(4),
			gap: 0,
		},
		From_icon: {
			width: rem(2),
			height: rem(2),
		},
		From_cur: {
			font: { size: rem(.85) },
			opacity: .8,
		},
		Amount: {
			flex: { grow: 1 },
			font: { size: rem(3) },
			textAlign: 'right',
			background: { color: 'transparent' },
			color: '#ffffff',
			boxShadow: 'none',
		},
		Back: {
			color: '#ffffff',
		},
		Back_icon: {
			width: rem(2),
			height: rem(2),
		},
		Note_row: {
			align: { items: 'center' },
			gap: rem(.5),
			margin: { top: rem(1) },
			padding: { left: rem(.25) },
		},
		Note_icon: {
			width: rem(1.5),
			height: rem(1.5),
			flex: { shrink: 0 },
		},
		Note: {
			flex: { grow: 1 },
			background: { color: 'transparent' },
			boxShadow: 'none',
			border: { radius: 0 },
		},
		Repeat: {
			alignSelf: 'flex-start',
			font: { size: rem(.9) },
		},
		Keys: {
			display: 'grid',
			gridTemplateColumns: 'repeat(4,1fr)',
			gap: rem(.3),
			margin: { top: 'auto' },
		},
		Key: {
			justify: { content: 'center' },
			align: { items: 'center' },
			font: { size: rem(2) },
			minHeight: rem(4.25),
			border: { radius: rem(.2), width: '1px', style: 'solid', color: '#7bc995' },
		},
		Choose: {
			justify: { content: 'center' },
			minHeight: rem(4),
			align: { items: 'center' },
			border: { radius: rem(.2), width: '1px', style: 'solid', color: '#7bc995' },
			textTransform: 'uppercase',
			font: { size: rem(1.05) },
		},
		Save: {
			justify: { content: 'center' },
			minHeight: rem(4),
			align: { items: 'center' },
			gap: rem(.5),
			border: { radius: rem(.2), width: '1px', style: 'solid', color: '#7bc995' },
			textTransform: 'uppercase',
			font: { size: rem(1.05) },
		},
		Save_icon: {
			width: rem(2.25),
			height: rem(2.25),
		},
		Categories: {
			display: 'grid',
			gridTemplateColumns: 'repeat(3,1fr)',
			gap: rem(.5),
		},
		Category: {
			flex: { direction: 'column' },
			align: { items: 'center' },
			gap: rem(.25),
			textAlign: 'center',
		},
		Category_icon: {
			width: rem(2.75),
			height: rem(2.75),
		},
		Category_name: {
			font: { size: rem(.85) },
			color: $mol_theme.text,
			wordBreak: 'break-word',
		},
	} )

}

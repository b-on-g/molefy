namespace $.$$ {

	const { rem } = $mol_style_unit

	$mol_style_define( $bog_molefy_entry, {
		Day: {
			alignSelf: 'center',
		},
		Amount_row: {
			align: { items: 'center' },
			minHeight: rem(4.5),
			padding: { left: rem(.5), right: rem(.5) },
			border: { radius: rem(.25) },
			color: '#ffffff',
		},
		Amount: {
			flex: { grow: 1 },
			font: { size: rem(2.5) },
			textAlign: 'center',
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
		Accounts: {
			align: { items: 'center' },
		},
		Body_content: {
			gap: $mol_gap.block,
			padding: $mol_gap.block,
		},
		Keys: {
			display: 'grid',
			gridTemplateColumns: 'repeat(4,1fr)',
			gap: rem(.25),
		},
		Key: {
			justify: { content: 'center' },
			align: { items: 'center' },
			font: { size: rem(1.75) },
			minHeight: rem(4),
			border: { radius: rem(.2), width: '1px', style: 'solid', color: '#7bc995' },
		},
		Choose: {
			justify: { content: 'center' },
			minHeight: rem(3.5),
			align: { items: 'center' },
			border: { radius: rem(.2), width: '1px', style: 'solid', color: '#7bc995' },
			textTransform: 'uppercase',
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

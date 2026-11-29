namespace $.$$ {

	const { rem } = $mol_style_unit

	const hub = {
		flex: { direction: 'column' },
		align: { items: 'center' },
		justify: { content: 'center' },
		gap: rem(.5),
		padding: { top: rem(1.25), bottom: rem(1.25) },
		font: { size: rem(1.1) },
	} as const

	const hub_icon = {
		width: rem(3.5),
		height: rem(3.5),
		color: '#2fc98e',
	} as const

	const head = {
		align: { items: 'center' },
		justify: { content: 'space-between' },
		minHeight: rem(2.75),
		padding: { left: rem(1), right: rem(.25) },
		textTransform: 'uppercase',
		font: { size: rem(.95) },
	} as const

	$mol_style_define( $bog_molefy_settings, {
		Body_content: {
			padding: 0,
			gap: 0,
		},
		Hub_categories: hub,
		Hub_accounts: hub,
		Hub_currencies: hub,
		Hub_settings: hub,
		Hub_categories_icon: hub_icon,
		Hub_accounts_icon: hub_icon,
		Hub_currencies_icon: hub_icon,
		Hub_settings_icon: hub_icon,
		Out_head: head,
		In_head: head,
		Accounts_head: { ... head, textTransform: 'none' },
		Rates_head: head,
		Repeats_head: head,
		Backup_head: head,
		Key_head: head,
		Category: {
			padding: { left: rem(.5), right: rem(.5) },
		},
		Category_icon_view: {
			width: rem(2),
			height: rem(2),
			margin: { right: rem(.5) },
		},
		Account: {
			padding: { left: rem(.5), right: rem(.5) },
		},
		Account_icon_view: {
			width: rem(2),
			height: rem(2),
			margin: { right: rem(.5) },
		},
		Account_text: {
			flex: { direction: 'column' },
			align: { items: 'flex-start' },
		},
		Account_balance: {
			font: { size: rem(.8) },
		},
		Money: {
			flex: { direction: 'column' },
			padding: rem(1),
			gap: rem(.5),
		},
		Rate: {
			align: { items: 'center' },
			justify: { content: 'space-between' },
			padding: { left: rem(1), right: rem(.5) },
		},
		Budget: {
			align: { items: 'center' },
			justify: { content: 'space-between' },
			padding: { left: rem(1), right: rem(.5) },
		},
		Budget_value: {
			width: rem(6),
			textAlign: 'right',
		},
		Carry: {
			padding: { left: rem(.75), right: rem(1) },
		},
		Repeat: {
			justify: { content: 'space-between' },
			padding: { left: rem(.5) },
		},
		Export: {
			justify: { content: 'space-between' },
			padding: { left: rem(1), right: rem(1) },
		},
		Restore_row: {
			align: { items: 'center' },
			justify: { content: 'space-between' },
			padding: { left: rem(1), right: rem(.5) },
		},
		Restore_list: {
			padding: { bottom: rem(.5) },
		},
		Key_list: {
			padding: { left: rem(.5), right: rem(.5), bottom: rem(1) },
		},
	} )

}

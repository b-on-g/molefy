namespace $.$$ {

	const { rem } = $mol_style_unit

	$mol_style_define( $bog_molefy_login, {
		Id: {
			justify: { content: 'space-between' },
			padding: { left: rem(.5), right: rem(.5) },
		},
		Key_row: {
			align: { items: 'center' },
			gap: rem(.25),
		},
		Key: {
			flex: { grow: 1, shrink: 1 },
			minWidth: 0,
		},
	} )

}

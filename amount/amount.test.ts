namespace $ {

	$mol_test({

		'whole part apart from cents and currency'() {
			$mol_assert_equal( $bog_molefy_amount_split( '1 027 000,00 ₽' ), [ '1 027 000', ',00 ₽' ] )
			$mol_assert_equal( $bog_molefy_amount_split( '-50,5' ), [ '-50', ',5' ] )
			$mol_assert_equal( $bog_molefy_amount_split( '12' ), [ '12', '' ] )
		},

	})

}

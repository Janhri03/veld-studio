<?php
defined( 'ABSPATH' ) || exit;

// Keep the original meta keys so existing projects need no migration.
add_action( 'add_meta_boxes_veld_project', function () {
    add_meta_box( 'veld_details', 'Project details', 'veld_details_box', 'veld_project', 'side', 'high' );
} );

function veld_details_box( $post ) {
    wp_nonce_field( 'veld_details_' . $post->ID, 'veld_nonce' );
    ?>
    <p>
        <label for="veld_location">Location</label>
        <input class="widefat" id="veld_location" name="veld_location" type="text"
               placeholder="Eindhoven" value="<?php echo esc_attr( get_post_meta( $post->ID, 'location', true ) ); ?>">
    </p>
    <p>
        <label for="veld_year">Completion year</label>
        <input class="widefat" id="veld_year" name="veld_year" type="text" inputmode="numeric"
               pattern="[1-9][0-9]{3}" maxlength="4" placeholder="2026"
               value="<?php echo esc_attr( get_post_meta( $post->ID, 'year', true ) ); ?>">
    </p>
    <p class="description">Leave either field blank to hide it. Add a featured image and select a discipline for the portfolio.</p>
    <?php
}

add_action( 'save_post_veld_project', function ( $id ) {
    if ( wp_is_post_autosave( $id ) || wp_is_post_revision( $id ) || ! current_user_can( 'edit_post', $id ) ) {
        return;
    }
    if ( ! isset( $_POST['veld_nonce'] ) || ! is_string( $_POST['veld_nonce'] )
        || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['veld_nonce'] ) ), 'veld_details_' . $id ) ) {
        return;
    }
    foreach ( [ 'location', 'year' ] as $key ) {
        $input = $_POST[ 'veld_' . $key ] ?? null;
        if ( ! is_string( $input ) ) {
            continue;
        }
        $value = sanitize_text_field( wp_unslash( $input ) );
        if ( '' === $value ) {
            delete_post_meta( $id, $key );
        } elseif ( 'location' === $key || preg_match( '/^[1-9][0-9]{3}$/D', $value ) ) {
            update_post_meta( $id, $key, wp_slash( $value ) );
        }
    }
} );

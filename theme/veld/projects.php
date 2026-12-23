<?php
defined( 'ABSPATH' ) || exit;

// Demo content never writes to the database. Publishing a project replaces the set.
function veld_projects() {
    $posts = get_posts( [
        'post_type' => 'veld_project',
        'posts_per_page' => -1,
        'orderby' => [ 'menu_order' => 'ASC', 'date' => 'DESC' ],
    ] );
    if ( $posts ) {
        return array_map( 'veld_project', $posts );
    }

    $examples = require __DIR__ . '/examples.php';
    foreach ( $examples as $slug => &$item ) {
        $item['url'] = add_query_arg( 'visit', $slug, home_url( '/' ) );
        $item['image'] = get_theme_file_uri( "assets/$slug.webp" );
    }
    return $examples;
}

function veld_project( $post ) {
    $terms = get_the_terms( $post, 'discipline' );
    $image = get_post_thumbnail_id( $post );
    return [
        'title' => get_the_title( $post ),
        'location' => get_post_meta( $post->ID, 'location', true ),
        'year' => get_post_meta( $post->ID, 'year', true ),
        'types' => $terms && ! is_wp_error( $terms ) ? wp_list_pluck( $terms, 'name' ) : [],
        'url' => get_permalink( $post ),
        'image' => get_the_post_thumbnail_url( $post, 'full' ),
        'alt' => get_post_meta( $image, '_wp_attachment_image_alt', true ),
    ];
}

// Use the same order as the grid, including when a discipline is selected.
function veld_browse( $current ) {
    $type = isset( $_GET['collection'] ) && is_string( $_GET['collection'] )
        ? sanitize_text_field( wp_unslash( $_GET['collection'] ) ) : '';
    if ( ! in_array( $type, $current['types'], true ) ) {
        $type = '';
    }
    $items = array_values( array_filter( veld_projects(), static function ( $item ) use ( $type ) {
        return '' === $type || in_array( $type, $item['types'], true );
    } ) );
    $index = array_search( $current['url'], array_column( $items, 'url' ), true );
    $next = false !== $index && count( $items ) > 1 ? $items[ ( $index + 1 ) % count( $items ) ] : null;
    $back = home_url( '/#work' );
    if ( '' !== $type ) {
        $back = add_query_arg( 'collection', rawurlencode( $type ), $back );
        if ( $next ) {
            $next['url'] = add_query_arg( 'collection', rawurlencode( $type ), $next['url'] );
        }
    }
    return [ $type, $back, $next ];
}

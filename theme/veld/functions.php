<?php
defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', function () {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'responsive-embeds' );
} );

add_action( 'wp_enqueue_scripts', function () {
    $version = wp_get_theme()->get( 'Version' );
    wp_enqueue_style( 'veld', get_stylesheet_uri(), [], $version );
    wp_enqueue_script( 'veld', get_theme_file_uri( 'assets/work.js' ), [], $version, true );
    if ( is_front_page() ) {
        wp_enqueue_script( 'veld-models', get_theme_file_uri( 'assets/models.js' ), [ 'veld' ], $version, true );
        if ( isset( $_GET['visit'] ) ) {
            wp_enqueue_script( 'veld-tour', get_theme_file_uri( 'assets/tour.js' ), [ 'veld-models' ], $version, true );
        }
    }
} );

require_once __DIR__ . '/projects.php';
require_once __DIR__ . '/project-editor.php';

add_action( 'init', function () {
    register_post_type( 'veld_project', [
        'labels' => [ 'name' => 'Projects', 'singular_name' => 'Project' ],
        'public' => true,
        'show_in_rest' => true,
        'rewrite' => false,
        'menu_icon' => 'dashicons-building',
        'supports' => [ 'title', 'editor', 'thumbnail', 'custom-fields', 'page-attributes' ],
    ] );
    register_taxonomy( 'discipline', 'veld_project', [
        'label' => 'Disciplines',
        'hierarchical' => true,
        'show_in_rest' => true,
        'show_admin_column' => true,
        'rewrite' => false,
    ] );
} );

add_action( 'customize_register', function ( $customizer ) {
    $customizer->add_section( 'veld_services', [ 'title' => 'Studio services' ] );
    foreach ( veld_services() as $name => $description ) {
        $key = 'veld_' . sanitize_key( $name );
        $customizer->add_setting( $key, [
            'default' => $description, 'sanitize_callback' => 'sanitize_textarea_field',
        ] );
        $customizer->add_control( $key, [
            'section' => 'veld_services', 'type' => 'textarea', 'label' => $name,
        ] );
    }
    $customizer->add_setting( 'veld_intro', [ 'sanitize_callback' => 'sanitize_textarea_field' ] );
    $customizer->add_control( 'veld_intro', [
        'section' => 'title_tagline', 'type' => 'textarea', 'label' => 'About Veld Studio',
    ] );
    $customizer->add_setting( 'veld_email', [ 'sanitize_callback' => 'sanitize_email' ] );
    $customizer->add_control( 'veld_email', [
        'section' => 'title_tagline', 'type' => 'email', 'label' => 'Contact email',
    ] );
} );

function veld_services() {
    return [
        'Architecture' => 'We design new homes around the site, the light and your daily routines. We guide you from early sketches and planning applications through construction.',
        'Interiors' => 'We plan rooms, draw bespoke cabinetry and select materials and lighting. You receive detailed drawings and a schedule of finishes for your contractor.',
        'Renovation' => 'We survey your existing home and explore what to keep, open up or extend. Together we compare layouts before committing to structural changes.',
    ];
}

add_filter( 'document_title_parts', function ( $parts ) {
    if ( is_front_page() && 'My WordPress Website' === get_bloginfo( 'name' ) ) {
        $parts['title'] = 'Veld Studio | Architecture & Interiors';
    }
    return $parts;
} );

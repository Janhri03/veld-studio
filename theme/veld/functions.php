<?php
defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', function () {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'responsive-embeds' );
} );

add_action( 'wp_enqueue_scripts', function () {
    wp_enqueue_style( 'veld', get_stylesheet_uri(), [], '1.0' );
} );

require_once __DIR__ . '/projects.php';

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

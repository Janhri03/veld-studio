<?php
defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', function () {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'responsive-embeds' );
} );

add_action( 'wp_enqueue_scripts', function () {
    wp_enqueue_style( 'veld', get_stylesheet_uri(), [], '1.0' );
    wp_enqueue_script( 'veld', get_theme_file_uri( 'assets/work.js' ), [], '1.0', true );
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

add_action( 'customize_register', function ( $customizer ) {
    $customizer->add_setting( 'veld_intro', [ 'sanitize_callback' => 'sanitize_textarea_field' ] );
    $customizer->add_control( 'veld_intro', [
        'section' => 'title_tagline', 'type' => 'textarea', 'label' => 'Studio introduction',
    ] );
    $customizer->add_setting( 'veld_email', [ 'sanitize_callback' => 'sanitize_email' ] );
    $customizer->add_control( 'veld_email', [
        'section' => 'title_tagline', 'type' => 'email', 'label' => 'Contact email',
    ] );
} );

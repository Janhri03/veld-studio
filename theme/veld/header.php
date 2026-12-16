<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip" href="#main">Skip to content</a>
<header class="mast<?php echo ! empty( $args[ 'overlay' ] ) ? ' overlay' : ''; ?>">
    <a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
        <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden="true">
            <path fill="currentColor" d="M0 2h8l8 20-4 10zm12 0h8l2 5-4 10zm15 0h9L24 32h-9z"/>
        </svg>Veld Studio
    </a>
    <button type="button" class="menu-toggle" hidden aria-controls="primary" aria-expanded="false">Menu</button>
    <nav id="primary" aria-label="Primary">
        <?php foreach ( [ 'work', 'studio', 'services', 'contact' ] as $section ) : ?>
            <a href="<?php echo esc_url( home_url( '/#' . $section ) ); ?>"><?php echo esc_html( ucfirst( $section ) ); ?></a>
        <?php endforeach; ?>
    </nav>
</header>

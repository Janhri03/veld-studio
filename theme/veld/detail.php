<?php get_header(); ?>
<main class="page" id="main">
    <a href="<?php echo esc_url( home_url( '/#work' ) ); ?>">← All projects</a>
    <h1><?php echo esc_html( $args['title'] ); ?></h1>
    <p><?php echo esc_html( implode( ' · ', array_filter( [ $args['location'], $args['year'], implode( ', ', $args['types'] ) ] ) ) ); ?></p>
    <?php if ( $args['image'] ) : ?>
        <img src="<?php echo esc_url( $args['image'] ); ?>" alt="<?php echo esc_attr( $args['alt'] ); ?>">
    <?php endif; ?>
    <div class="story">
        <?php if ( isset( $args['story'] ) ) : ?>
            <p><?php echo esc_html( $args['story'] ); ?></p>
        <?php else : ?>
            <?php the_content(); ?>
        <?php endif; ?>
    </div>
</main>
<?php get_footer(); ?>

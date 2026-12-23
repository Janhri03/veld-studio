<?php
[ $collection, $back, $next ] = veld_browse( $args );
get_header();
?>
<main class="page" id="main">
    <a class="back" href="<?php echo esc_url( $back ); ?>">&larr; <?php echo esc_html( $collection ?: 'All projects' ); ?></a>
    <div class="project-heading">
        <h1><?php echo esc_html( $args['title'] ); ?></h1>
        <dl class="facts">
            <?php foreach ( array_filter( [ 'Location' => $args['location'], 'Year' => $args['year'], 'Discipline' => implode( ', ', $args['types'] ) ] ) as $label => $value ) : ?>
                <div><dt><?php echo esc_html( $label ); ?></dt><dd><?php echo esc_html( $value ); ?></dd></div>
            <?php endforeach; ?>
        </dl>
    </div>
    <?php if ( $args['image'] ) : ?>
        <img src="<?php echo esc_url( $args['image'] ); ?>" alt="<?php echo esc_attr( $args['alt'] ); ?>">
    <?php endif; ?>
    <section class="project-story">
    <h2 class="meta">The project</h2>
    <div class="story">
        <?php if ( isset( $args['story'] ) ) : ?>
            <p><?php echo esc_html( $args['story'] ); ?></p>
        <?php else : ?>
            <?php the_content(); ?>
        <?php endif; ?>
    </div>
    </section>
    <?php if ( $next ) : ?>
        <a class="next-work" href="<?php echo esc_url( $next['url'] ); ?>">
            <?php if ( $next['image'] ) : ?>
                <img loading="lazy" src="<?php echo esc_url( $next['image'] ); ?>" alt="">
            <?php endif; ?>
            <div><span class="meta">Next project</span><h2><?php echo esc_html( $next['title'] ); ?></h2></div>
            <span class="next-arrow" aria-hidden="true">&rarr;</span>
        </a>
    <?php endif; ?>
</main>
<?php get_footer(); ?>

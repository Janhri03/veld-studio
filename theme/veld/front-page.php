<?php
$projects = veld_projects();
$visit = isset( $_GET['visit'] ) && is_string( $_GET['visit'] ) ? sanitize_key( wp_unslash( $_GET['visit'] ) ) : '';
if ( isset( $projects[ $visit ]['story'] ) ) {
    get_template_part( 'detail', null, $projects[ $visit ] );
    return;
}
$types = array_unique( array_merge( ...array_values( array_column( $projects, 'types' ) ) ) );
$featured = array_slice( $projects, 0, 3 );
get_header();
?>
<main id="main">
    <section class="hero" aria-label="Featured projects">
        <?php foreach ( array_values( $featured ) as $i => $item ) : ?>
            <a class="slide" href="<?php echo esc_url( $item['url'] ); ?>" <?php echo $i ? 'hidden' : ''; ?>>
                <?php if ( $item['image'] ) : ?>
                    <img src="<?php echo esc_url( $item['image'] ); ?>" alt="<?php echo esc_attr( $item['alt'] ); ?>" <?php echo $i ? 'loading="lazy"' : 'fetchpriority="high"'; ?>>
                <?php endif; ?>
                <div class="caption">
                    <span class="meta"><?php echo esc_html( implode( '  /  ', array_filter( [ $item['location'], $item['year'] ] ) ) ); ?></span>
                    <h1><?php echo esc_html( $item['title'] ); ?></h1>
                    <span class="view">View project <span class="out" aria-hidden="true">&rarr;</span></span>
                </div>
            </a>
        <?php endforeach; ?>
        <div class="controls" hidden>
            <span class="counter" aria-live="polite" aria-atomic="true"></span>
            <button type="button" aria-label="Previous project">←</button>
            <button type="button" aria-label="Next project">→</button>
        </div>
    </section>
    <section id="work">
        <div class="toolbar">
            <h2>Selected work <sup><?php echo esc_html( '(' . count( $projects ) . ')' ); ?></sup></h2>
            <div class="filters" role="group" aria-label="Filter projects" hidden>
                <button aria-pressed="true" data-type="">All</button>
                <?php foreach ( $types as $type ) : ?>
                    <button aria-pressed="false" data-type="<?php echo esc_attr( $type ); ?>"><?php echo esc_html( $type ); ?></button>
                <?php endforeach; ?>
            </div>
        </div>
        <div class="grid">
            <?php foreach ( $projects as $item ) : ?>
                <a class="card" href="<?php echo esc_url( $item['url'] ); ?>" data-types="<?php echo esc_attr( wp_json_encode( $item['types'] ) ); ?>">
                    <div class="photo">
                        <?php if ( $item['image'] ) : ?>
                            <img loading="lazy" src="<?php echo esc_url( $item['image'] ); ?>" alt="<?php echo esc_attr( $item['alt'] ); ?>">
                        <?php endif; ?>
                    </div>
                    <h3><?php echo esc_html( $item['title'] ); ?> <span class="out" aria-hidden="true">→</span></h3>
                    <small><?php echo esc_html( implode( ' · ', array_filter( [ $item['location'], $item['year'] ] ) ) ); ?></small>
                </a>
            <?php endforeach; ?>
        </div>
    </section>
    <section id="about" aria-labelledby="studio">
        <h2 id="studio">About us</h2>
        <p><?php echo esc_html( get_theme_mod( 'veld_intro', 'Veld Studio is an architecture and interior design practice based in Eindhoven. We design new homes, renovate existing spaces and create custom interiors, from the first floor plan to the last piece of cabinetry.' ) ); ?></p>
    </section>
    <section id="services">
        <h2>Services</h2>
        <div class="scope">
            <?php foreach ( veld_services() as $name => $description ) : ?>
                <details>
                    <summary><?php echo esc_html( $name ); ?></summary>
                    <p><?php echo esc_html( get_theme_mod( 'veld_' . sanitize_key( $name ), $description ) ); ?></p>
                </details>
            <?php endforeach; ?>
        </div>
    </section>
</main>
<?php get_footer(); ?>

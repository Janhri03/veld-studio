<?php get_header(); ?>
<main id="main" class="page">
    <?php while ( have_posts() ) : the_post(); ?>
        <article>
            <h1><?php the_title(); ?></h1>
            <?php the_content(); ?>
        </article>
    <?php endwhile; ?>
    <?php the_posts_navigation(); ?>
</main>
<?php get_footer(); ?>

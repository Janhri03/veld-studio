<?php
while ( have_posts() ) {
    the_post();
    get_template_part( 'detail', null, veld_project( get_post() ) );
}

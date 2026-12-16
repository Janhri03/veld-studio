<footer>
    <section id="studio">
        <h2>Studio</h2>
        <p><?php echo esc_html( get_theme_mod( 'veld_intro', 'Veld Studio is an architecture and interiors practice in Eindhoven. We design homes around the way people use them, from the first light in the kitchen to the last seat at the table.' ) ); ?></p>
    </section>
    <?php $email = sanitize_email( get_theme_mod( 'veld_email', 'hello@veld.example' ) ); ?>
    <div id="contact">
        <a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?> <span class="out" aria-hidden="true">→</span></a>
        <a href="#main">Back to top ↑</a>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>

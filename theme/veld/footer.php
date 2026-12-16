<footer>
    <?php $email = sanitize_email( get_theme_mod( 'veld_email', 'hello@veld.example' ) ); ?>
    <div id="contact">
        <a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?> <span class="out" aria-hidden="true">→</span></a>
        <a href="#main">Back to top ↑</a>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>

<?php
/**
 * Render a fresh queue for each request without changing the global post.
 *
 * @var array $attributes Block settings validated by WordPress.
 */
defined( 'ABSPATH' ) || exit;

$heading  = trim( $attributes['heading'] ?? __( 'Read next', 'reading-queue' ) );
$category = absint( $attributes['categoryId'] ?? 0 );
$limit    = max( 1, min( 6, (int) ( $attributes['count'] ?? 3 ) ) );
$ink      = 'ink' === ( $attributes['tone'] ?? 'paper' );
$args     = array(
	'post_type'           => 'post',
	'post_status'         => 'publish',
	'posts_per_page'      => $limit,
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true,
	'orderby'             => array( 'date' => 'DESC', 'ID' => 'DESC' ),
	'has_password'        => false,
);

if ( $category ) {
	$args['category__in'] = array( $category );
}

$queue = new WP_Query( $args );
if ( ! $queue->posts ) {
	return;
}

$classes = $ink ? 'rq rq--ink' : 'rq';
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => $classes ) ); ?>>
	<?php if ( '' !== $heading ) : ?>
		<h2 class="rq__heading"><?php echo esc_html( $heading ); ?></h2>
	<?php endif; ?>
	<ol class="rq__list" role="list">
		<?php foreach ( $queue->posts as $index => $item ) : ?>
			<?php $title = trim( get_the_title( $item ) ); ?>
			<li class="rq__item">
				<span class="rq__index" aria-hidden="true"><?php echo esc_html( sprintf( '%02d', $index + 1 ) ); ?></span>
				<a class="rq__link" href="<?php echo esc_url( get_permalink( $item ) ); ?>">
					<?php echo esc_html( '' !== $title ? $title : __( 'Untitled post', 'reading-queue' ) ); ?>
				</a>
				<?php if ( $attributes['showDate'] ?? true ) : ?>
					<time class="rq__date" datetime="<?php echo esc_attr( get_the_date( DATE_W3C, $item ) ); ?>"><?php echo esc_html( get_the_date( '', $item ) ); ?></time>
				<?php endif; ?>
				<span class="rq__arrow" aria-hidden="true">&rarr;</span>
			</li>
		<?php endforeach; ?>
	</ol>
</div>

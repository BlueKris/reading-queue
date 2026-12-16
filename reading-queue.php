<?php
/**
 * Plugin Name: Reading Queue
 * Description: A Gutenberg block for a curated list of recent posts by category.
 * Version: 1.0.0
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 * Text Domain: reading-queue
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'init',
	static function () {
		register_block_type( __DIR__ );
	}
);

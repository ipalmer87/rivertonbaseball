<?php
/**
 * Plugin Name: Riverton League
 * Description: League data (important dates, divisions, tournaments, sponsors, board members, settings) and the custom blocks used by the Riverton Baseball theme.
 * Version: 1.0.0
 * Requires at least: 6.6
 * Requires PHP: 7.4
 * Author: Riverton Baseball
 * Text Domain: riverton-league
 */

defined( 'ABSPATH' ) || exit;

define( 'RIVERTON_LEAGUE_VERSION', '1.0.0' );
define( 'RIVERTON_LEAGUE_DIR', plugin_dir_path( __FILE__ ) );
define( 'RIVERTON_LEAGUE_URL', plugin_dir_url( __FILE__ ) );

require_once RIVERTON_LEAGUE_DIR . 'inc/data.php';
require_once RIVERTON_LEAGUE_DIR . 'inc/admin.php';
require_once RIVERTON_LEAGUE_DIR . 'inc/shortcodes.php';
require_once RIVERTON_LEAGUE_DIR . 'inc/icons.php';
require_once RIVERTON_LEAGUE_DIR . 'inc/blocks.php';
require_once RIVERTON_LEAGUE_DIR . 'inc/blocks-site.php';
require_once RIVERTON_LEAGUE_DIR . 'inc/blocks-league.php';
require_once RIVERTON_LEAGUE_DIR . 'inc/setup.php';

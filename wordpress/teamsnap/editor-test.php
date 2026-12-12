<?php
add_action('template_redirect', function(){
  if (!isset($_GET['edtest'])) return;
  wp_set_current_user(1);
  ?><!doctype html><html><head><?php wp_head(); ?></head><body><?php
  wp_editor('', 'rbtest', array('tinymce'=>true,'quicktags'=>true,'media_buttons'=>false));
  _WP_Editors::enqueue_scripts();
  wp_footer();
  _WP_Editors::editor_js();
  ?></body></html><?php exit;
});

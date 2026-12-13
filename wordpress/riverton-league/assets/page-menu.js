/* The "Menu" box in the page editor sidebar: icon, phone tab bar, hide from menu. */
( function ( wp ) {
	const el = wp.element.createElement;
	const { SelectControl, ToggleControl } = wp.components;
	const { useSelect } = wp.data;
	const { useEntityProp } = wp.coreData;
	const Panel = ( wp.editor && wp.editor.PluginDocumentSettingPanel ) || wp.editPost.PluginDocumentSettingPanel;
	const icons = ( window.RIVERTON_ICONS || [] ).map( ( n ) => ( { label: n, value: n } ) );

	function MenuPanel() {
		const postType = useSelect( ( s ) => s( 'core/editor' ).getCurrentPostType(), [] );
		const parent = useSelect( ( s ) => s( 'core/editor' ).getEditedPostAttribute( 'parent' ), [] );
		const [ meta, setMeta ] = useEntityProp( 'postType', postType, 'meta' );
		if ( postType !== 'page' || ! meta ) return null;
		const set = ( k ) => ( v ) => setMeta( { ...meta, [ k ]: v } );
		return el( Panel, { name: 'riverton-menu', title: 'Menu' },
			el( SelectControl, { label: 'Menu icon', value: meta.rb_icon || '', options: [ { label: '(default)', value: '' }, ...icons ], onChange: set( 'rb_icon' ) } ),
			! parent && el( ToggleControl, { label: 'Show in the phone tab bar', checked: !! meta.rb_tab_bar, onChange: set( 'rb_tab_bar' ), help: 'Phones show up to 4 tabs plus More.' } ),
			! parent && el( ToggleControl, { label: 'Hide from the menu', checked: !! meta.rb_hide_in_menu, onChange: set( 'rb_hide_in_menu' ) } ),
			el( 'p', { className: 'components-base-control__help' }, 'Top-level published pages appear in the menu, Home first and then A to Z. Pages with a parent appear in their section menu.' )
		);
	}
	wp.plugins.registerPlugin( 'riverton-page-menu', { render: MenuPanel } );
} )( window.wp );

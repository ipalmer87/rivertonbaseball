/* Editor side of the Riverton blocks: a live preview plus a few settings in the sidebar. */
( function ( wp ) {
	const el = wp.element.createElement;
	const { registerBlockType } = wp.blocks;
	const { InspectorControls, InnerBlocks, useBlockProps } = wp.blockEditor;
	const { PanelBody, TextControl, ToggleControl, SelectControl, Disabled } = wp.components;
	const SSR = wp.serverSideRender;
	const icons = [ { label: '(none)', value: '' } ].concat( ( window.RIVERTON_ICONS || [] ).map( ( n ) => ( { label: n, value: n } ) ) );

	function controls( def, props ) {
		if ( ! def.fields.length ) return null;
		const a = props.attributes;
		return el( InspectorControls, null, el( PanelBody, { title: 'Settings', initialOpen: true },
			def.fields.map( ( f ) => {
				const set = ( v ) => props.setAttributes( { [ f.key ]: v } );
				if ( f.type === 'toggle' ) return el( ToggleControl, { key: f.key, label: f.label, checked: !! a[ f.key ], onChange: set } );
				if ( f.type === 'icon' ) return el( SelectControl, { key: f.key, label: f.label, value: a[ f.key ] || '', options: icons, onChange: set } );
				if ( f.type === 'select' ) return el( SelectControl, { key: f.key, label: f.label, value: a[ f.key ] || '', options: Object.keys( f.options ).map( ( k ) => ( { label: f.options[ k ], value: k } ) ), onChange: set } );
				return el( TextControl, { key: f.key, label: f.label, value: a[ f.key ] || '', onChange: set, __nextHasNoMarginBottom: true } );
			} )
		) );
	}

	( window.RIVERTON_BLOCKS || [] ).forEach( ( def ) => {
		if ( def.inner ) {
			registerBlockType( def.name, {
				edit( props ) {
					const a = props.attributes;
					const blockProps = useBlockProps( { className: a.className } );
					let label = null;
					if ( def.name === 'riverton/tab' ) label = el( 'div', { className: 'rb-editor-label' }, 'Tab: ' + ( a.label || '(no name)' ) );
					if ( def.name === 'riverton/link-box' ) label = el( 'div', { className: 'rb-editor-label' }, 'Links to: ' + ( a.url || '(no link)' ) );
					return el( 'div', blockProps, controls( def, props ), label,
						el( InnerBlocks, def.name === 'riverton/tabs' ? { allowedBlocks: [ 'riverton/tab' ], template: [ [ 'riverton/tab', { label: 'Tab 1' } ] ] } : {} ) );
				},
				save: () => el( InnerBlocks.Content ),
			} );
		} else {
			registerBlockType( def.name, {
				edit( props ) {
					return el( 'div', useBlockProps( { className: 'rb-ssr' } ), controls( def, props ),
						el( Disabled, null, el( SSR, { block: def.name, attributes: props.attributes, skipBlockSupportAttributes: false } ) ) );
				},
				save: () => null,
			} );
		}
	} );
} )( window.wp );

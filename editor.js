( function ( wp ) {
	'use strict';

	const { createElement: el, Fragment } = wp.element;
	const { InspectorControls, useBlockProps } = wp.blockEditor;
	const { PanelBody, RangeControl, SelectControl, TextControl, ToggleControl, Placeholder } = wp.components;
	const { __ } = wp.i18n;
	const { decodeEntities } = wp.htmlEntities;
	// Older WordPress versions expose the component as the default export.
	const Preview = wp.serverSideRender.ServerSideRender || wp.serverSideRender;
	const categoryQuery = { per_page: -1, orderby: 'name', order: 'asc' };

	function EmptyQueue() {
		return el( Placeholder, { label: __( 'Reading Queue', 'reading-queue' ) },
			__( 'No matching posts. Choose another category or publish a post first.', 'reading-queue' )
		);
	}

	function Edit( { attributes, setAttributes, name } ) {
		const { heading, categoryId, count, showDate, tone } = attributes;
		const { records, isResolving } = wp.coreData.useEntityRecords( 'taxonomy', 'category', categoryQuery );
		const categories = ( records || [] ).map( ( term ) => ( {
			label: decodeEntities( term.name ), value: String( term.id ),
		} ) );
		categories.unshift( { label: __( 'All categories', 'reading-queue' ), value: '0' } );
		if ( categoryId && ! categories.some( ( item ) => item.value === String( categoryId ) ) ) {
			categories.push( { label: __( 'Category unavailable', 'reading-queue' ), value: String( categoryId ) } );
		}

		const settings = el( PanelBody, { title: __( 'Queue settings', 'reading-queue' ) },
			el( TextControl, {
				label: __( 'Heading', 'reading-queue' ),
				value: heading ?? __( 'Read next', 'reading-queue' ),
				onChange: ( value ) => setAttributes( { heading: value } ),
			} ),
			el( SelectControl, {
				label: __( 'Category', 'reading-queue' ),
				value: String( categoryId ), options: categories, disabled: isResolving,
				onChange: ( value ) => setAttributes( { categoryId: Number( value ) } ),
			} ),
			el( RangeControl, {
				label: __( 'Number of posts', 'reading-queue' ), min: 1, max: 6, value: count,
				onChange: ( value ) => setAttributes( { count: value } ),
			} ),
			el( ToggleControl, {
				label: __( 'Show publication dates', 'reading-queue' ), checked: showDate,
				onChange: ( value ) => setAttributes( { showDate: value } ),
			} ),
			el( SelectControl, {
				label: __( 'Color scheme', 'reading-queue' ), value: tone,
				options: [
					{ label: __( 'Paper', 'reading-queue' ), value: 'paper' },
					{ label: __( 'Ink', 'reading-queue' ), value: 'ink' },
				],
				onChange: ( value ) => setAttributes( { tone: value } ),
			} )
		);

		return el( Fragment, null,
			el( InspectorControls, null, settings ),
			el( 'div', useBlockProps(),
				el( wp.components.Disabled, null,
					el( Preview, { block: name, attributes, EmptyResponsePlaceholder: EmptyQueue } )
				)
			)
		);
	}

	wp.blocks.registerBlockType( 'bluekris/reading-queue', { edit: Edit, save: () => null } );
} )( window.wp );

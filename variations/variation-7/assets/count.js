/* About and hero: numbers count up once when they scroll into view. The final text is always in the HTML. */
( () => {
	if ( ! ( 'IntersectionObserver' in window ) || matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) return;

	const count = ( el ) => {
		const text = el.textContent;
		const match = text.match( /\d[\d,]*/ );
		if ( ! match ) return;
		const target = Number( match[ 0 ].replace( /,/g, '' ) );
		const start = performance.now();
		el.style.minWidth = el.getBoundingClientRect().width + 'px'; // No text shifting while counting.
		const tick = ( now ) => {
			const t = Math.min( Math.max( ( now - start ) / 1600, 0 ), 1 );
			if ( t === 1 ) {
				el.textContent = text;
				el.style.minWidth = '';
				return;
			}
			const value = Math.round( target * ( 1 - ( 1 - t ) ** 3 ) );
			el.textContent = text.replace( match[ 0 ], value.toLocaleString( 'en-US' ) );
			requestAnimationFrame( tick );
		};
		requestAnimationFrame( tick );
	};

	const io = new IntersectionObserver( ( entries ) => entries.forEach( ( e ) => {
		if ( ! e.isIntersecting ) return;
		io.unobserve( e.target );
		count( e.target );
	} ), { rootMargin: '0px 0px -12% 0px' } );

	document.querySelectorAll( '.dk-facts strong, .dk-visual b' ).forEach( ( el ) => io.observe( el ) );
} )();

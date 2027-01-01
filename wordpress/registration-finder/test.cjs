// Run: node wordpress/registration-finder/test.cjs [folder for screenshots]
// Uses a pretend WordPress server with its own clock and made-up form numbers.
const { chromium } = require( 'playwright' );
const assert = require( 'assert' ), fs = require( 'fs' ), path = require( 'path' );
const src = fs.readFileSync( path.join( __dirname, 'finder.html' ), 'utf8' );
const shots = process.argv[ 2 ];
const photo = path.join( __dirname, '../../public/fields.jpg' );
const open = Date.parse( '2027-01-01T10:00:00-07:00' );
// first and last birthdate of each division
const D = [
	[ '2023-05-01', '2024-04-30', 'Tee Ball 3', '$150 fee' ], [ '2022-05-01', '2023-04-30', 'Tee Ball 4', '$150 fee' ],
	[ '2021-05-01', '2022-04-30', 'Coach Pitch 5', '$150 fee' ], [ '2020-05-01', '2021-04-30', 'Rookie 6', '$150 fee' ],
	[ '2018-05-01', '2020-04-30', 'PeeWee (7-8)', '$230 fee' ], [ '2016-05-01', '2018-04-30', 'Minor (9-10)', '$230 fee' ],
	[ '2014-05-01', '2016-04-30', 'Major (11-12)', '$230 fee' ], [ '2013-05-01', '2014-04-30', '13U', '$250 fee' ],
	[ '2011-05-01', '2013-04-30', '14u/15u', '$250 fee' ], [ '2008-05-01', '2011-04-30', '16u/18u', '$250 fee' ],
].map( ( d, i ) => [ ...d, 'https://registration.teamsnap.com/form/' + ( 101 + i ) ] );
const page = [ { content: { rendered: '<ul>' + D.map( ( d ) => '<li><a href="' + d[ 4 ] + '">' + d[ 2 ] + '</a></li>' ).join( '' ) + '</ul>' } } ];
( async () => {
	const b = await chromium.launch();
	let n = 0;
	const ok = ( a, e, m ) => { assert.deepStrictEqual( a, e, m ); n++; };
	ok( /teamsnap\.com\/form\/\d|\b9\d{4}\b/.test( src ), false, 'no form numbers in the finder code' );
	// at = the visitor's clock. server.live = has WordPress published the links page yet.
	const load = async ( { at, ios, live = true, width = 1100, dark, timezoneId = 'America/Denver', server } ) => {
		const c = await b.newContext( { viewport: { width, height: 760 }, timezoneId } );
		const p = await c.newPage();
		p.on( 'pageerror', ( e ) => { throw e; } );
		await p.clock.install( { time: at } );
		await p.route( '**/*', ( r ) => {
			const u = r.request().url();
			if ( u.includes( '/form/' ) ) return r.abort();
			if ( u.endsWith( '.jpg' ) ) return fs.existsSync( photo ) ? r.fulfill( { path: photo } ) : r.abort();
			if ( u.includes( 'rest-nonce' ) ) return r.fulfill( { body: 'n1' } );
			if ( u.includes( '/wp-json/' ) ) {
				server.calls = ( server.calls || 0 ) + 1;
				if ( server.down ) return r.fulfill( { status: 503, body: 'busy' } );
				return r.fulfill( { json: server.live || r.request().headers()[ 'x-wp-nonce' ] ? page : [] } );
			}
			return r.fulfill( { contentType: 'text/html', body: '<!doctype html><html class="' + ( dark ? 'dark' : '' ) + '" style="font-size:10px"><meta name=viewport content="width=device-width"><body style="margin:16px;background:' + ( dark ? '#121212' : '#fff' ) + '">' + ( live ? src.replace( ' data-test="1"', '' ) : src ).replace( ios ? '@supports (-webkit-touch-callout:none)' : '~', '@supports (display:flex)' ) } );
		} );
		await p.goto( 'http://site.test/' );
		return p;
	};
	const vis = ( p, k ) => p.locator( '[data-rf="' + k + '"]' ).isVisible();
	const txt = ( p, k ) => p.locator( '[data-rf="' + k + '"]' ).textContent();
	const run = async ( p, ms ) => { for ( let i = 0; i < ms; i += 1000 ) { await p.clock.runFor( 1000 ); await p.evaluate( () => fetch( '/tick' ) ); } };

	for ( const timezoneId of [ 'America/Denver', 'America/New_York' ] ) {
		const server = {};
		const p = await load( { at: open - 60000, timezoneId, server } );
		ok( await p.locator( '.rf-test' ).isVisible(), false, 'no test bar on the public version' );
		for ( const [ a, z, name ] of D ) for ( const dob of [ a, z ] ) {
			await p.fill( '#rf-dob', dob );
			ok( [ await txt( p, 'name' ), await vis( p, 'go' ), await txt( p, 'wait' ) ], [ name, false, 'Opens January 1 at 10 AM' ], 'locked ' + dob );
		}
		await run( p, 65000 );
		ok( [ await vis( p, 'go' ), await txt( p, 'wait' ) ], [ false, 'Opening now. Your link will show here.' ], 'time is up but WordPress has not published yet' );
		server.live = true;
		await run( p, 13000 );
		ok( await vis( p, 'go' ), true, 'link appears by itself within 13 seconds' );
		for ( const [ a, z, name, fee, href ] of D ) for ( const dob of [ a, z ] ) {
			await p.fill( '#rf-dob', dob );
			ok( [ await txt( p, 'name' ), await txt( p, 'fee' ), await p.locator( '.rf-go' ).getAttribute( 'href' ), await vis( p, 'wait' ) ], [ name, fee, href, false ], 'open ' + dob );
			ok( await vis( p, 'friends' ), fee !== '$150 fee', 'friend line only from PeeWee up ' + dob );
		}
		for ( const dob of [ '2024-05-01', '2008-04-30' ] ) { await p.fill( '#rf-dob', dob ); ok( [ await vis( p, 'bad' ), await vis( p, 'go' ) ], [ true, false ], 'out of range ' + dob ); }
		await p.fill( '#rf-dob', '' ); ok( await vis( p, 'empty' ), true, 'empty' );
		await p.context().close();
	}
	{ // someone sets their clock ahead before opening: nothing to find
		const server = {}; const p = await load( { at: open + 3600000, server } );
		await p.fill( '#rf-dob', '2018-06-14' ); await run( p, 30000 );
		ok( [ await vis( p, 'go' ), ( await p.content() ).includes( '/form/1' ) ], [ false, false ], 'changing the clock reveals nothing' );
		server.down = true; await run( p, 12000 ); server.down = false; server.live = true; await run( p, 13000 );
		ok( await vis( p, 'go' ), true, 'recovers after the server was busy' );
		await p.context().close();
	}
	{ // a device whose clock is 5 minutes slow still opens on time
		const server = {}; const p = await load( { at: open - 300000, server } );
		await p.fill( '#rf-dob', '2018-06-14' ); server.live = true; await run( p, 13000 );
		ok( await vis( p, 'go' ), true, 'slow clock' );
		await p.context().close();
	}
	{ // days before: few requests
		const server = {}; const p = await load( { at: open - 86400000, server } ); await run( p, 60000 );
		ok( server.calls, 1, 'one request in the first minute' ); await p.context().close();
	}
	const t = await load( { at: open - 86400000 * 3, live: false, server: {} } );
	await t.fill( '#rf-dob', '2018-06-14' );
	ok( await vis( t, 'go' ), false, 'test page starts locked' );
	await t.click( '[data-rf-sim=after]' ); await t.locator( '.rf-go' ).waitFor( { timeout: 5000 } ); ok( await vis( t, 'go' ), true, 'test switch opens it' );
	await t.click( '[data-rf-sim=before]' ); ok( await vis( t, 'go' ), false, 'test switch locks it' );
	for ( const [ name, o ] of Object.entries( { desktop: { width: 1100 }, phone: { width: 390 }, 'phone-dark': { width: 390, dark: true }, 'ios-rules': { width: 390, ios: true }, 'ios-rules-dark': { width: 390, dark: true, ios: true } } ) ) {
		const p = await load( { at: open + 1000, server: { live: name !== 'phone' }, ...o } );
		await p.fill( '#rf-dob', '2015-06-14' ); await p.waitForTimeout( 200 );
		ok( await p.evaluate( () => document.documentElement.scrollWidth <= innerWidth ), true, 'no sideways scroll ' + name );
		ok( await p.locator( '.rf-up a' ).getAttribute( 'href' ), '/about/contact/', 'play-up note ' + name );
		ok( await p.evaluate( () => {
			const i = document.querySelector( '#rf-dob' ), b = i.getBoundingClientRect(), box = i.parentElement.getBoundingClientRect(), c = getComputedStyle( i );
			return [ b.left === box.left, b.right === box.right, b.height, c.display, c.boxSizing ];
		} ), [ true, true, 52, o.ios ? 'flex' : 'block', 'border-box' ], 'date box fits its card ' + name );
		ok( await p.locator( '.rf-fr' ).isVisible(), true, 'friend line ' + name );
		for ( const a of [ '.rf-fr a', '.rf-up a' ] ) ok( await p.locator( a ).evaluate( ( e ) => getComputedStyle( e ).color ), o.dark ? 'rgb(201, 163, 238)' : 'rgb(88, 44, 131)', 'link color ' + a + name );
		if ( shots ) await p.screenshot( { path: path.join( shots, name + '.png' ) } );
	}
	console.log( n + ' checks passed' );
	await b.close();
} )().catch( ( e ) => { console.error( e ); process.exit( 1 ); } );

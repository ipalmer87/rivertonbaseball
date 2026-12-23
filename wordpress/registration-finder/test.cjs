// Checks the finder in a real browser: node wordpress/registration-finder/test.cjs [screenshot folder]
const { chromium } = require( 'playwright' );
const fs = require( 'fs' ), path = require( 'path' ), assert = require( 'assert' );
const src = fs.readFileSync( path.join( __dirname, 'finder.html' ), 'utf8' );
const shots = process.argv[ 2 ];
const photo = fs.readFileSync( path.join( __dirname, '../../public/images/fields.jpg' ) );
const open = Date.parse( '2027-01-01T17:00:00Z' );
// first birthdate, last birthdate, name, fee, form
const D = [
	[ '2023-05-01', '2024-04-30', 'Tee Ball 3', '$125 fee', 92280 ], [ '2022-05-01', '2023-04-30', 'Tee Ball 4', '$125 fee', 92278 ],
	[ '2021-05-01', '2022-04-30', 'Coach Pitch 5', '$125 fee', 92277 ], [ '2020-05-01', '2021-04-30', 'Rookie 6', '$125 fee', 92274 ],
	[ '2018-05-01', '2020-04-30', 'PeeWee (7-8)', '$200 fee, tryouts required', 91947 ], [ '2016-05-01', '2018-04-30', 'Minor (9-10)', '$200 fee, tryouts required', 91949 ],
	[ '2014-05-01', '2016-04-30', 'Major (11-12)', '$200 fee, tryouts required', 92272 ], [ '2013-05-01', '2014-04-30', '13U', '$215 fee, tryouts required', 92281 ],
	[ '2011-05-01', '2013-04-30', '14u/15u', '$215 fee, tryouts required', 92282 ], [ '2008-05-01', '2011-04-30', '16u/18u', '$215 fee, tryouts required', 92283 ],
];
( async () => {
	const b = await chromium.launch();
	let n = 0;
	const load = async ( { at, live, width = 1100, dark, timezoneId = 'America/Denver' } ) => {
		const c = await b.newContext( { viewport: { width, height: 760 }, timezoneId } );
		const p = await c.newPage();
		p.on( 'pageerror', ( e ) => { throw e; } );
		await p.clock.install( { time: at } );
		await p.route( '**/*', ( r ) => r.request().url().endsWith( '.jpg' ) ? r.fulfill( { body: photo, contentType: 'image/jpeg' } )
			: r.fulfill( { contentType: 'text/html', body: '<!doctype html><meta name=viewport content="width=device-width"><html class="' + ( dark ? 'dark' : '' ) + '" style="font-size:10px"><body style="margin:16px;background:' + ( dark ? '#121212' : '#fff' ) + '">' + ( live ? src.replace( ' data-test="1"', '' ) : src ) } ) );
		await p.goto( 'http://site.test/' );
		return p;
	};
	const vis = ( p, k ) => p.locator( '[data-rf="' + k + '"]' ).isVisible();
	const txt = ( p, k ) => p.locator( '[data-rf="' + k + '"]' ).textContent();
	const ok = ( a, e, m ) => { assert.deepStrictEqual( a, e, m ); n++; };

	for ( const timezoneId of [ 'America/Denver', 'America/New_York' ] ) {
		let p = await load( { at: open - 60000, live: true, timezoneId } );
		ok( await p.locator( '.rf-test' ).isVisible(), false, 'no test bar on the public version' );
		for ( const [ a, z, name ] of D ) for ( const dob of [ a, z ] ) {
			await p.fill( '#rf-dob', dob );
			ok( [ await txt( p, 'name' ), await vis( p, 'go' ), await txt( p, 'wait' ) ], [ name, false, 'Opens January 1 at 10 AM' ], 'locked ' + dob );
		}
		await p.clock.runFor( 50000 ); ok( await vis( p, 'go' ), false, 'still locked 10 s before' );
		await p.clock.runFor( 16000 ); ok( await vis( p, 'go' ), true, 'unlocks by itself on an open page' );
		for ( const [ a, z, name, fee, form ] of D ) for ( const dob of [ a, z ] ) {
			await p.fill( '#rf-dob', dob );
			ok( [ await txt( p, 'name' ), await txt( p, 'fee' ), await p.locator( '.rf-go' ).getAttribute( 'href' ), await vis( p, 'wait' ) ], [ name, fee, 'https://registration.teamsnap.com/form/' + form, false ], 'open ' + dob );
		}
		for ( const dob of [ '2024-05-01', '2008-04-30' ] ) { await p.fill( '#rf-dob', dob ); ok( [ await vis( p, 'bad' ), await vis( p, 'go' ) ], [ true, false ], 'out of range ' + dob ); }
		await p.fill( '#rf-dob', '' ); ok( await vis( p, 'empty' ), true, 'empty' );
		await p.context().close();
	}
	const t = await load( { at: open - 86400000 * 5 } );
	await t.fill( '#rf-dob', '2018-06-14' );
	ok( await vis( t, 'go' ), false, 'test page starts locked' );
	await t.click( '[data-rf-sim=after]' ); ok( await vis( t, 'go' ), true, 'test switch opens it' );
	await t.click( '[data-rf-sim=before]' ); ok( await vis( t, 'go' ), false, 'test switch locks it' );
	for ( const [ name, o ] of Object.entries( { desktop: { width: 1100 }, phone: { width: 390 }, 'phone-dark': { width: 390, dark: true } } ) ) {
		const p = await load( { at: open + 1000, live: true, ...o } );
		await p.fill( '#rf-dob', '2015-06-14' );
		ok( await p.evaluate( () => document.documentElement.scrollWidth <= innerWidth ), true, 'no sideways scroll ' + name );
		if ( shots ) await p.screenshot( { path: path.join( shots, name + '.png' ) } );
	}
	console.log( n + ' checks passed' );
	await b.close();
} )().catch( ( e ) => { console.error( e ); process.exit( 1 ); } );

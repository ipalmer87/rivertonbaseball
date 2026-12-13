/* Riverton Baseball site script (built by wordpress/teamsnap/make-js.mjs). */
if (!window.RB_LOADED) { window.RB_LOADED = true;
window.RB_ICONS={"arrow-right":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" /></svg>","award":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /><circle cx=\"12\" cy=\"8\" r=\"6\" /></svg>","badge-dollar-sign":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\" /><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\" /><path d=\"M12 18V6\" /></svg>","book-open":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M12 5v16\" /><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" /></svg>","calculator":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" /><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\" /><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\" /><path d=\"M16 10h.01\" /><path d=\"M12 10h.01\" /><path d=\"M8 10h.01\" /><path d=\"M12 14h.01\" /><path d=\"M8 14h.01\" /><path d=\"M12 18h.01\" /><path d=\"M8 18h.01\" /></svg>","calendar-check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"m9 15 2 2 4-4\" /></svg>","calendar-clock":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 2v3\" /><path d=\"M17 15.5v1.7l1 .625\" /><path d=\"M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935\" /><path d=\"M3 9h9.873\" /><path d=\"M8 2v3\" /><circle cx=\"17\" cy=\"17\" r=\"5\" /></svg>","calendar-days":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M8 13h.01\" /><path d=\"M12 13h.01\" /><path d=\"M16 13h.01\" /><path d=\"M8 17h.01\" /><path d=\"M12 17h.01\" /><path d=\"M16 17h.01\" /></svg>","calendar":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /></svg>","check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M20 6 9 17l-5-5\" /></svg>","chevron-down":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m6 9 6 6 6-6\" /></svg>","chevron-up":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m18 15-6-6-6 6\" /></svg>","circle-alert":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" /></svg>","circle-check-big":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M21.801 10A10 10 0 1 1 17 3.335\" /><path d=\"m9 11 3 3L22 4\" /></svg>","circle-check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" /></svg>","circle-question-mark":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /><path d=\"M12 17h.01\" /></svg>","clipboard-list":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"M12 11h4\" /><path d=\"M12 16h4\" /><path d=\"M8 11h.01\" /><path d=\"M8 16h.01\" /></svg>","clock":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" /></svg>","cloud":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z\"/></svg>","copy":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" /></svg>","crown":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" /><path d=\"M5 21h14\" /></svg>","dollar-sign":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M12 3v18\" /><path d=\"M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6\" /></svg>","download":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" /></svg>","external-link":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M15 3h6v6\" /><path d=\"M10 14 21 3\" /><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" /></svg>","facebook":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z\"/></svg>","file-text":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" /></svg>","gift":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M12 7v14\" /><path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" /><path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\" /><rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\" /></svg>","graduation-cap":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /><path d=\"M22 10v6\" /><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" /></svg>","handshake":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /><path d=\"m21 3 1 11h-2\" /><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /><path d=\"M3 4h8\" /></svg>","heart-handshake":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\" /></svg>","house":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /></svg>","info":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" /></svg>","instagram":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z\"/></svg>","mail":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" /></svg>","map-pin":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /><circle cx=\"12\" cy=\"10\" r=\"3\" /></svg>","medal":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\" /><path d=\"M11 12 5.12 2.2\" /><path d=\"m13 12 5.88-9.8\" /><path d=\"M8 7h8\" /><circle cx=\"12\" cy=\"17\" r=\"5\" /><path d=\"M12 18v-2h-.5\" /></svg>","menu":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" /></svg>","moon":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" /></svg>","navigation":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /></svg>","search":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" /></svg>","share-2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"18\" cy=\"5\" r=\"3\" /><circle cx=\"6\" cy=\"12\" r=\"3\" /><circle cx=\"18\" cy=\"19\" r=\"3\" /><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" /></svg>","shield-alert":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"M12 8v4\" /><path d=\"M12 16h.01\" /></svg>","shield-check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" /></svg>","shield":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /></svg>","square-check-big":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344\" /><path d=\"m9 11 3 3L22 4\" /></svg>","star":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" /></svg>","sun":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"4\" /><path d=\"M12 2v2\" /><path d=\"M12 20v2\" /><path d=\"m4.93 4.93 1.41 1.41\" /><path d=\"m17.66 17.66 1.41 1.41\" /><path d=\"M2 12h2\" /><path d=\"M20 12h2\" /><path d=\"m6.34 17.66-1.41 1.41\" /><path d=\"m19.07 4.93-1.41 1.41\" /></svg>","tent":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M3.5 21 14 3\" /><path d=\"M20.5 21 10 3\" /><path d=\"M15.5 21 12 15l-3.5 6\" /><path d=\"M2 21h20\" /></svg>","ticket":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\" /><path d=\"M13 5v2\" /><path d=\"M13 17v2\" /><path d=\"M13 11v2\" /></svg>","trending-up":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" /></svg>","triangle-alert":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" /></svg>","trophy":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" /></svg>","user-plus":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" /></svg>","users":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /></svg>","utensils-crossed":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8\" /><path d=\"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0zm0 0 7 7\" /><path d=\"m2.1 21.8 6.4-6.3\" /><path d=\"m19 5-7 7\" /></svg>","x":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" /></svg>"};
window.RB_LOGOS={"light":"/wp-content/uploads/sites/1781/2026/12/rb-logo.png","dark":"/wp-content/uploads/sites/1781/2026/12/rb-logo-dark.png"};
/*
 * Riverton site chrome for the TeamSnap theme: sidebar, phone header and tab bar, page header and footer.
 * Built from the theme's own menu (Appearance > Menus), so editors change it there.
 * Menu item CSS classes (Appearance > Menus > Screen Options > CSS Classes):
 *   rb-i-<icon>  icon name, e.g. rb-i-book-open
 *   rb-tab-<n>   show in the phone tab bar, in order n (1-4)
 */
( function () {
	const html = document.documentElement;
	if ( ! html.classList.contains( 'rb-chrome' ) ) return;
	try {
		const I = window.RB_ICONS || {};
		const icon = ( name, cls ) => ( I[ name ] || I[ 'file-text' ] || '' ).replace( '<svg', '<svg class="rb-icon ' + cls + '" aria-hidden="true" focusable="false"' );
		const esc = ( s ) => String( s ).replace( /[&<>"]/g, ( c ) => ( { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } )[ c ] );
		const L = window.RB_LOGOS || {};
		const logo = ( cls, alt ) => '<img src="' + L.light + '" alt="' + esc( alt || 'Riverton Baseball' ) + '" class="dark:hidden ' + cls + '"><img src="' + ( L.dark || L.light ) + '" alt="' + esc( alt || 'Riverton Baseball' ) + '" class="hidden dark:block ' + cls + '">';
		const home = location.origin + '/';

		// Menu items from the theme's primary menu.
		const menu = document.querySelector( '.fl-page-header-primary .fl-page-nav ul.menu, .fl-page-nav ul.menu, .fl-page-nav ul.navbar-nav' );
		const items = menu ? Array.from( menu.children ).filter( ( li ) => li.tagName === 'LI' ).map( ( li ) => {
			const a = li.querySelector( ':scope > a' );
			const cls = li.className;
			const ic = ( cls.match( /\brb-i-([\w-]+)/ ) || [] )[ 1 ] || ( /\bmenu-item-home\b/.test( cls ) ? 'house' : 'file-text' );
			const tab = +( ( cls.match( /\brb-tab-(\d+)/ ) || [] )[ 1 ] || 0 );
			const active = /\bcurrent-menu-(item|ancestor|parent)\b|\bcurrent_page_(item|ancestor|parent)\b/.test( cls );
			const subs = Array.from( li.querySelectorAll( ':scope > ul > li > a' ) ).map( ( s ) => ( { title: s.textContent.trim(), active: /\bcurrent-menu-item\b/.test( s.parentElement.className ) } ) );
			return { title: a.textContent.trim(), url: a.href, icon: ic, tab, active, subs };
		} ) : [];

		// Phone views use a smaller button (toggleSm); the sidebar keeps the full size.
		const mkToggle = ( pad, sz ) => '<button type="button" data-rb-theme-toggle class="' + pad + ' rounded-lg transition-colors hover:bg-gray-200 dark:hover:bg-[#2a2a2a] text-riverton-silver hover:text-riverton-purple dark:hover:text-white" aria-label="Switch between light and dark mode" title="Switch between light and dark mode">'
			+ icon( 'moon', sz + ' dark:hidden transition-transform hover:rotate-12' ) + icon( 'sun', sz + ' hidden dark:block transition-transform hover:rotate-90' ) + '</button>';
		const toggle = mkToggle( 'p-2', 'w-5 h-5' );
		const toggleSm = mkToggle( 'p-1.5', 'w-4 h-4' );

		// Sidebar (tablet and up).
		const links = items.map( ( i ) => {
			const c = i.active
				? 'bg-riverton-purple/10 dark:bg-riverton-purple/20 text-riverton-purple border border-riverton-purple/20 dark:border-riverton-purple/30 shadow-[0_0_15px_rgba(88,44,131,0.1)] dark:shadow-[0_0_15px_rgba(88,44,131,0.2)]'
				: 'text-gray-600 dark:text-riverton-silver hover:bg-gray-200 dark:hover:bg-[#2a2a2a] hover:text-riverton-purple dark:hover:text-white';
			const ic = i.active ? 'w-5 h-5 text-riverton-purple' : 'w-5 h-5 group-hover:text-riverton-purple transition-colors duration-200';
			return '<a href="' + esc( i.url ) + '"' + ( i.active ? ' aria-current="page"' : '' ) + ' class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ' + c + '">' + icon( i.icon, ic ) + '<span class="font-medium">' + esc( i.title ) + '</span></a>';
		} ).join( '' );
		const sidebar = '<nav aria-label="Main" class="rb-root rb-sidebar hidden md:flex flex-col w-64 bg-[#f9f9f9] dark:bg-[#1a1a1a] border-r border-gray-200 dark:border-[#2a2a2a] overflow-y-auto transition-colors duration-300">'
			+ '<div class="p-6 flex flex-col items-center border-b border-gray-200 dark:border-[#2a2a2a]"><a href="' + esc( home ) + '">' + logo( 'w-32 h-auto hover:scale-105 transition-transform duration-300', 'Riverton Baseball Logo' ) + '</a></div>'
			+ '<div class="flex-1 py-6 px-4 flex flex-col gap-2">' + links + '</div>'
			+ '<div class="p-4 border-t border-gray-200 dark:border-[#2a2a2a] flex justify-center">' + toggle + '</div></nav>';

		// Headers: phone (logo + toggle) and desktop breadcrumb.
		const cur = items.find( ( i ) => i.active );
		let trail = [];
		if ( cur ) { trail.push( cur.title ); const s = cur.subs.find( ( x ) => x.active ); if ( s ) trail.push( s.title ); }
		else trail.push( document.title.replace( /^DRAFT \(new site\) [–-] /, '' ).split( / [–|] / )[ 0 ] );
		const crumbs = trail.map( ( n, k ) => ( k ? '<span class="text-gray-300 dark:text-gray-600">/</span>' : '' ) + '<span class="' + ( k === trail.length - 1 ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500 dark:text-gray-400 font-medium' ) + '">' + esc( n ) + '</span>' ).join( '' );
		const headers = '<div class="rb-root"><header class="rb-mhead sticky top-0 z-50 bg-[#f9f9f9]/80 dark:bg-[#1a1a1a]/80 backdrop-blur-md border-b border-gray-200 dark:border-[#2a2a2a] md:hidden transition-colors duration-300">'
			+ '<div class="flex justify-between items-center p-4"><a href="' + esc( home ) + '" class="flex items-center gap-3" aria-label="Riverton Baseball home">' + logo( 'h-8 w-auto transition-transform active:scale-95' ) + '</a>' + toggleSm + '</div></header>'
			+ '<header class="hidden md:flex h-16 items-center justify-between px-8 bg-white dark:bg-riverton-black border-b border-gray-200 dark:border-[#2a2a2a] transition-colors duration-300">'
			+ '<div class="flex items-center gap-2"><span class="text-gray-400 dark:text-gray-500 font-medium">Riverton Baseball</span><span class="text-gray-300 dark:text-gray-600">/</span>' + crumbs + '</div></header></div>';

		const footer = '<div class="rb-root container mx-auto px-4 md:px-8 pb-8 md:pb-12"><footer class="mt-16 pt-8 pb-4 border-t border-gray-200 dark:border-[#2a2a2a] text-center"><p class="text-gray-500 dark:text-riverton-silver text-sm">Riverton Baseball is a member of <a href="https://www.wasatchbaseball.com/" target="_blank" rel="noreferrer noopener" class="text-riverton-purple hover:text-purple-400 font-semibold transition-colors underline decoration-riverton-purple/30 underline-offset-4">Wasatch Baseball League</a>.</p></footer></div>';

		// Phone tab bar and the full-screen "More" menu.
		const tabs = items.filter( ( i ) => i.tab ).sort( ( a, b ) => a.tab - b.tab ).map( ( i ) => {
			const c = i.active ? 'text-riverton-purple bg-riverton-purple/10 scale-110' : 'text-gray-400 dark:text-gray-500 hover:text-riverton-purple dark:hover:text-riverton-purple';
			return '<a href="' + esc( i.url ) + '" class="flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ' + c + '">' + icon( i.icon, 'w-5 h-5 mb-0.5' ) + '<span class="text-[10px] font-bold leading-none capitalize">' + esc( i.title.split( ' ' )[ 0 ] ) + '</span></a>';
		} ).join( '' );
		const more = items.map( ( i ) => '<a href="' + esc( i.url ) + '" class="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-[#1a1a1a] hover:bg-riverton-purple/5 transition-colors">' + icon( i.icon, 'w-6 h-6 text-riverton-purple' ) + '<span class="text-lg font-bold">' + esc( i.title ) + '</span></a>' ).join( '' );
		const tabbar = '<div class="rb-root"><nav aria-label="Main" class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-lg border-t border-gray-200 dark:border-[#2a2a2a] transition-colors duration-300"><div class="flex justify-around items-center h-16 px-4">' + tabs
			+ '<button type="button" data-rb-menu-open aria-expanded="false" class="flex flex-col items-center justify-center w-12 h-12 text-gray-400 dark:text-gray-500">' + icon( 'menu', 'w-6 h-6' ) + '<span class="text-[10px] font-bold leading-none">More</span></button></div></nav>'
			+ '<div data-rb-menu hidden role="dialog" aria-modal="true" aria-label="Site menu" class="fixed inset-0 z-[100] bg-white dark:bg-riverton-black text-gray-900 dark:text-white md:hidden"><div class="flex flex-col h-full">'
			+ '<div class="flex justify-between items-center p-6 border-b border-gray-100 dark:border-[#2a2a2a]">' + logo( 'h-10 w-auto' )
			+ '<button type="button" data-rb-menu-close class="p-2 bg-gray-100 dark:bg-[#2a2a2a] rounded-full" aria-label="Close menu">' + icon( 'x', 'w-6 h-6' ) + '</button></div>'
			+ '<div class="flex-1 overflow-y-auto p-6 flex flex-col gap-4">' + more + '</div>'
			+ '<div class="p-8 text-center border-t border-gray-100 dark:border-[#2a2a2a]"><div class="flex justify-center">' + toggleSm + '</div><p class="mt-4 text-xs text-gray-400">© ' + new Date().getFullYear() + ' Riverton Baseball</p></div></div></div></div>';

		const page = document.querySelector( '.fl-page' ) || document.body;
		page.insertAdjacentHTML( 'afterbegin', headers );
		const content = document.querySelector( '.fl-page-content' );
		( content || page ).insertAdjacentHTML( content ? 'afterend' : 'beforeend', footer );
		document.body.insertAdjacentHTML( 'afterbegin', sidebar );
		document.body.insertAdjacentHTML( 'beforeend', tabbar );
		html.classList.add( 'rb-chrome-ready' );
	} catch ( e ) {
		html.classList.remove( 'rb-chrome' ); // Fall back to the theme's own header and menu.
		if ( window.console ) console.error( 'Riverton chrome', e );
	}
} )();

/*
 * Editable pages: interactive parts (calculator, division finder, live lists) live in their own
 * code blocks right after the text block they belong in. The text block holds a placeholder
 * <div data-rb-slot="id">; on the live site the part is moved into that spot. While the page is
 * open in Beaver Builder, nothing moves, so the editor never saves the part into the text.
 */
window.RB_EDIT = !! document.querySelector( 'html.fl-builder-edit, body.fl-builder-edit' ) || /[?&]fl_builder\b/.test( location.search );
( function () {
	if ( window.RB_EDIT ) return;
	document.querySelectorAll( '[data-rb-slot]' ).forEach( ( ph ) => {
		const mod = document.querySelector( '.fl-module.rb-slot-' + ph.getAttribute( 'data-rb-slot' ) );
		const box = mod && mod.querySelector( '.fl-html' );
		if ( ! box ) return;
		ph.replaceWith( ...box.childNodes );
		mod.style.display = 'none';
	} );
} )();

/*
 * League lists for the TeamSnap pages: reads the shared "League Lists" module (one text block that
 * editors change in Beaver Builder) and fills the dates card, sponsor lists and dates in sentences.
 * Format, one item per line, fields split with |:
 *   Season: 2027
 *   Dates
 *   Title | Date | Details | home        ("home" = show on the home page card)
 *   Sponsors
 *   Name | Website | Logo address | Description | home
 */
( function () {
	if ( ! document.querySelector( '[data-rb-list], [data-rb-token]' ) ) return;
	// The lists live on one page, "League Lists" (/league-lists/), in a Text module with the CSS class rb-data.
	const q = new URLSearchParams( location.search ).get( 'customize_changeset_uuid' );
	const own = document.querySelector( '.rb-data .fl-rich-text, [data-rb-data]' );
	( own ? Promise.resolve( own ) : fetch( '/league-lists/' + ( q ? '?customize_changeset_uuid=' + encodeURIComponent( q ) : '' ), { credentials: 'same-origin' } )
		.then( ( r ) => ( r.ok ? r.text() : '' ) )
		.then( ( t ) => new DOMParser().parseFromString( t, 'text/html' ).querySelector( '.rb-data .fl-rich-text, [data-rb-data]' ) ) )
		.then( ( src ) => { if ( src ) apply( src ); } ).catch( () => {} );

	function apply( src ) {
	const esc = ( s ) => String( s == null ? '' : s ).replace( /[&<>"]/g, ( c ) => ( { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } )[ c ] );
	const I = window.RB_ICONS || {};
	const icon = ( name, cls ) => ( I[ name ] || '' ).replace( '<svg', '<svg class="rb-icon ' + cls + '" aria-hidden="true" focusable="false"' );

	// Text with line breaks, even though the module is hidden.
	const c = src.cloneNode( true );
	c.querySelectorAll( 'br' ).forEach( ( b ) => b.replaceWith( '\n' ) );
	c.querySelectorAll( 'p, div, li, h1, h2, h3, h4, h5, h6' ).forEach( ( b ) => b.append( '\n' ) );
	const data = { season: '', dates: [], sponsors: [] };
	let section = '';
	c.textContent.split( '\n' ).map( ( l ) => l.replace( / /g, ' ' ).trim() ).filter( Boolean ).forEach( ( line ) => {
		if ( line.includes( '|' ) ) {
			const f = line.split( '|' ).map( ( x ) => x.trim() );
			if ( section === 'dates' ) data.dates.push( { title: f[ 0 ], date: f[ 1 ] || 'TBA', desc: f[ 2 ] || '', home: /home/i.test( f[ 3 ] || '' ) } );
			if ( section === 'sponsors' ) data.sponsors.push( { title: f[ 0 ], website: f[ 1 ] || '', logo: f[ 2 ] || '', desc: f[ 3 ] || '', home: /home/i.test( f[ 4 ] || '' ) } );
		} else if ( /^season\s*:/i.test( line ) ) {
			data.season = line.split( ':' )[ 1 ].trim();
		} else {
			section = line.toLowerCase().replace( /[^a-z]/g, '' );
		}
	} );
	window.RB_DATA = data;
	const tba = ( v ) => [ '', 'TBA', 'TBD' ].includes( String( v || '' ).trim().toUpperCase() );
	const date = ( title ) => data.dates.find( ( d ) => d.title.toLowerCase() === String( title ).toLowerCase() );

	// Values in sentences.
	document.querySelectorAll( '[data-rb-token]' ).forEach( ( el ) => {
		const t = el.dataset.rbToken; const d = date( el.dataset.rbKey );
		if ( t === 'season' && data.season ) el.textContent = data.season;
		if ( t === 'registration-year' ) { const n = new Date(); el.textContent = n.getMonth() >= 6 ? n.getFullYear() + 1 : n.getFullYear(); }
		if ( t === 'date' && d ) el.textContent = tba( d.date ) && el.dataset.rbTba ? el.dataset.rbTba : d.date;
		if ( t === 'games-begin' ) el.textContent = ! d || tba( d.date ) ? 'in early April (exact date TBA)' : 'on ' + d.date;
	} );

	const lists = {
		'dates-home': () => '<div class="bg-white dark:bg-[#151515] rounded-3xl border border-gray-200 dark:border-[#2a2a2a] overflow-hidden relative shadow-sm"><div class="absolute top-0 right-0 w-32 h-32 bg-riverton-purple/5 rounded-bl-full -mr-8 -mt-8"></div>'
			+ '<div class="p-6 relative z-10 space-y-6"><div class="flex items-center gap-3 mb-2">' + icon( 'calendar-days', 'w-6 h-6 text-riverton-purple' )
			+ '<h3 class="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider">' + esc( data.season ) + ' Season</h3></div><div class="space-y-5">'
			+ data.dates.filter( ( d ) => d.home ).map( ( d ) => '<div class="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-[-20px] before:w-[2px] before:bg-gray-200 dark:before:bg-[#2a2a2a] last:before:hidden">'
				+ '<div class="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-riverton-purple ring-4 ring-white dark:ring-[#151515]"></div>'
				+ '<div class="text-riverton-purple font-bold text-sm tracking-wide mb-1 flex items-center gap-2">' + esc( d.date ) + '</div>'
				+ '<h4 class="text-gray-900 dark:text-white font-bold leading-tight">' + esc( d.title ) + '</h4>'
				+ '<p class="text-sm text-gray-500 dark:text-riverton-silver mt-1 leading-snug">' + esc( d.desc ) + '</p></div>' ).join( '' ) + '</div></div></div>',
		'sponsors-logos': () => '<div class="grid grid-cols-2 sm:grid-cols-3 gap-6">' + data.sponsors.filter( ( s ) => s.home ).map( ( s ) => '<a href="' + esc( s.website ) + '" target="_blank" rel="noopener noreferrer" class="bg-white dark:bg-[#151515] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] p-4 flex items-center justify-center grayscale hover:grayscale-0 hover:border-riverton-purple/50 transition-all duration-300 group shadow-sm">'
			+ ( s.logo ? '<img src="' + esc( s.logo ) + '" alt="' + esc( s.title ) + '" class="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform">' : esc( s.title ) ) + '</a>' ).join( '' ) + '</div>',
		'sponsors-full': () => '<div class="space-y-8">' + data.sponsors.map( ( s ) => '<div class="bg-white dark:bg-[#151515] rounded-3xl border border-gray-200 dark:border-[#2a2a2a] p-8 flex flex-col md:flex-row gap-8 items-center md:items-start group hover:border-riverton-purple/30 transition-all duration-300 shadow-sm">'
			+ '<div class="w-48 h-48 shrink-0 flex items-center justify-center bg-gray-50 dark:bg-black/20 rounded-2xl p-6 group-hover:scale-105 transition-transform duration-500">'
			+ ( s.logo ? '<img src="' + esc( s.logo ) + '" alt="' + esc( s.title ) + '" class="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500">' : '' ) + '</div>'
			+ '<div class="flex-1 space-y-4 text-center md:text-left"><h3 class="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-wide">' + esc( s.title ) + '</h3>'
			+ '<p class="text-gray-600 dark:text-riverton-silver leading-relaxed">' + esc( s.desc ) + '</p>'
			+ ( s.website ? '<div class="pt-2"><a href="' + esc( s.website ) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-riverton-purple font-bold hover:gap-3 transition-all">Visit Website <span class="text-xl">→</span></a></div>' : '' )
			+ '</div></div>' ).join( '' ) + '</div>',
	};
	document.querySelectorAll( '[data-rb-list]' ).forEach( ( el ) => { const f = lists[ el.dataset.rbList ]; if ( f && ( data.dates.length || data.sponsors.length ) ) el.innerHTML = f(); } );
	}
} )();

/* Front-end behaviour for the Riverton blocks. Plain JavaScript, no build step. */
( function () {
	const $$ = ( sel, root ) => Array.from( ( root || document ).querySelectorAll( sel ) );

	// Light / dark mode (the theme sets the starting mode in the page head).
	$$( '[data-rb-theme-toggle]' ).forEach( ( b ) => b.addEventListener( 'click', () => {
		const dark = ! document.documentElement.classList.contains( 'dark' );
		document.documentElement.classList.toggle( 'dark', dark );
		document.documentElement.classList.toggle( 'light', ! dark );
		try { localStorage.setItem( 'theme', dark ? 'dark' : 'light' ); } catch ( e ) {}
	} ) );

	// Phone "More" menu.
	const menu = document.querySelector( '[data-rb-menu]' );
	const opener = document.querySelector( '[data-rb-menu-open]' );
	const setMenu = ( open ) => {
		if ( ! menu ) return;
		menu.hidden = ! open;
		if ( opener ) opener.setAttribute( 'aria-expanded', String( open ) );
		if ( open ) menu.querySelector( '[data-rb-menu-close]' ).focus();
	};
	if ( opener ) opener.addEventListener( 'click', () => setMenu( menu.hidden ) );
	$$( '[data-rb-menu-close]' ).forEach( ( b ) => b.addEventListener( 'click', () => setMenu( false ) ) );

	// Copy email buttons.
	$$( '[data-rb-copy]' ).forEach( ( b ) => b.addEventListener( 'click', () => {
		const show = ( done ) => {
			b.querySelectorAll( '.rb-copy-idle' ).forEach( ( e ) => e.classList.toggle( 'hidden', done ) );
			b.querySelectorAll( '.rb-copy-done' ).forEach( ( e ) => { e.classList.toggle( 'hidden', ! done ); e.classList.toggle( 'flex', done ); } );
			b.classList.toggle( 'rb-copied', done );
		};
		( navigator.clipboard ? navigator.clipboard.writeText( b.dataset.rbCopy ) : Promise.reject() ).then( () => {
			show( true );
			setTimeout( () => show( false ), 2000 );
		} ).catch( () => { window.location.href = 'mailto:' + b.dataset.rbCopy; } );
	} ) );

	// Tabs.
	( window.RB_EDIT ? [] : $$( '.rb-tabs' ) ).forEach( ( tabs ) => {
		const buttons = $$( '[data-rb-tab]', tabs );
		const panels = $$( '.rb-tab-panel', tabs );
		const select = ( i ) => {
			buttons.forEach( ( b, n ) => b.setAttribute( 'aria-selected', String( n === i ) ) );
			panels.forEach( ( p, n ) => { p.hidden = n !== i; } );
		};
		buttons.forEach( ( b, n ) => b.addEventListener( 'click', () => select( n ) ) );
		select( 0 );
		tabs.classList.add( 'rb-ready' );
	} );

	// Rules search: hides collapsible items (and matrix rows) that don't match.
	$$( '[data-rb-search]' ).forEach( ( input ) => input.addEventListener( 'input', () => {
		const q = input.value.trim().toLowerCase();
		$$( '.rb-tab-panel' ).forEach( ( panel ) => {
			let shown = 0;
			$$( ':scope > details', panel ).forEach( ( d ) => {
				const hit = ! q || d.textContent.toLowerCase().includes( q );
				d.hidden = ! hit;
				if ( hit ) shown++;
			} );
			const none = panel.querySelector( '.rb-no-results' );
			if ( none ) none.classList.toggle( 'hidden', shown > 0 );
		} );
		$$( '[data-rb-row]' ).forEach( ( r ) => { r.hidden = !! q && ! r.textContent.toLowerCase().replace( /\s+/g, ' ' ).includes( q ); } );
	} ) );

	// FAQ links like /faq/?open=fees,refunds open those entries and scroll to the first one.
	const open = new URLSearchParams( window.location.search ).get( 'open' );
	if ( open ) {
		open.split( ',' ).filter( Boolean ).forEach( ( id, n ) => {
			const d = document.getElementById( id );
			if ( d && d.tagName === 'DETAILS' ) {
				d.open = true;
				if ( n === 0 ) setTimeout( () => d.scrollIntoView( { behavior: 'smooth', block: 'start' } ), 100 );
			}
		} );
	}

	// Division finder: league age is the player's age on April 30 of the season year.
	$$( '[data-rb-finder]' ).forEach( ( box ) => {
		const divisions = JSON.parse( box.dataset.divisions || '[]' );
		const season = parseInt( box.dataset.season, 10 );
		const input = box.querySelector( 'input[type=date]' );
		const part = ( k ) => box.querySelector( '[data-rb-' + k + ']' );
		input.addEventListener( 'input', () => {
			part( 'empty' ).hidden = !! input.value;
			part( 'error' ).hidden = true;
			part( 'result' ).hidden = true;
			if ( ! input.value ) return;
			const [ y, m ] = input.value.split( '-' ).map( Number );
			const age = season - y - ( m >= 5 ? 1 : 0 );
			const d = divisions.find( ( x ) => age >= x.min && age <= x.max );
			if ( ! d ) { part( 'error' ).hidden = false; return; }
			part( 'age' ).textContent = d.min === d.max ? String( d.min ) : d.min + '-' + d.max;
			part( 'name' ).textContent = d.name;
			part( 'result' ).hidden = false;
		} );
	} );

	// Pitching rest calculator.
	$$( '[data-rb-calc]' ).forEach( ( box ) => {
		const q = ( k ) => box.querySelector( '[data-rb-calc-' + k + ']' );
		const run = () => {
			const opt = q( 'div' ).selectedOptions[ 0 ];
			const date = q( 'date' ).value;
			const p = Math.max( 0, Number( q( 'count' ).value ) );
			const ok = opt && date && q( 'count' ).value !== '' && ! isNaN( p ) && p > 0;
			q( 'empty' ).hidden = ok;
			q( 'result' ).hidden = ! ok;
			if ( ! ok ) return;
			const max = +opt.dataset.max, r0 = +opt.dataset.r0, r1 = +opt.dataset.r1;
			const rest = p <= r0 ? 0 : p <= r1 ? 1 : 2;
			const [ y, m, d ] = date.split( '-' ).map( Number );
			const pitched = new Date( y, m - 1, d );
			const next = new Date( pitched );
			next.setDate( pitched.getDate() + rest + 1 );
			q( 'max' ).textContent = max;
			q( 'rest' ).textContent = rest;
			q( 'next' ).textContent = next.toLocaleDateString( undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' } );
			q( 'note' ).textContent = '(Pitched on ' + pitched.toLocaleDateString( undefined, { weekday: 'long' } ) + '. ' + rest + ' full days of rest logic = ' +
				( rest === 1 ? 'Next eligible pitch date is 2 days later' : rest === 2 ? 'Next eligible pitch date is 3 days later' : 'Next eligible pitch date is tomorrow' ) + ')';
			q( 'over' ).hidden = p <= max;
			q( 'over-text' ).innerHTML = '<strong>Daily Max Exceeded:</strong> ';
			q( 'over-text' ).appendChild( document.createTextNode( 'A pitcher throwing ' + p + ' pitches exceeds the ' + max + ' pitch limit for the ' + opt.value + ' division.' ) );
		};
		[ 'div', 'date', 'count' ].forEach( ( k ) => q( k ).addEventListener( 'input', run ) );
	} );

	// GameChanger schedule pop-up.
	const modal = document.querySelector( '[data-rb-modal]' );
	if ( modal ) {
		const close = () => { modal.hidden = true; modal.querySelector( 'iframe' ).src = 'about:blank'; document.body.style.overflow = ''; };
		$$( '[data-rb-schedule]' ).forEach( ( b ) => b.addEventListener( 'click', () => {
			modal.querySelector( '[data-rb-modal-title]' ).textContent = b.dataset.rbName + ' - Live Schedule';
			modal.querySelector( 'iframe' ).src = 'https://widgets.gc.com/scoreboard/' + encodeURIComponent( b.dataset.rbSchedule ) + '?parent=' + encodeURIComponent( window.location.origin ) + '&id=gc-embedded-scoreboard-1&maxVerticalGamesVisible=6';
			modal.querySelector( '[data-rb-modal-org]' ).href = 'https://web.gc.com/organizations/' + encodeURIComponent( b.dataset.rbOrg ) + '/home';
			modal.hidden = false;
			document.body.style.overflow = 'hidden';
			modal.querySelector( '[data-rb-modal-close]' ).focus();
		} ) );
		modal.querySelector( '[data-rb-modal-close]' ).addEventListener( 'click', close );
		modal.addEventListener( 'click', ( e ) => { if ( e.target === modal ) close(); } );
		document.addEventListener( 'keydown', ( e ) => { if ( e.key === 'Escape' && ! modal.hidden ) close(); } );
	}
	document.addEventListener( 'keydown', ( e ) => { if ( e.key === 'Escape' && menu && ! menu.hidden ) setMenu( false ); } );
} )();

}

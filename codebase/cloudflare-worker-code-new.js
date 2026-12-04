export default {

  async fetch(request, env) {

    const url = new URL(request.url);


    /* ============================================================
       CORS
       ============================================================ */

    const corsHeaders = {

      "Access-Control-Allow-Origin": "*",

      "Access-Control-Allow-Methods":
        "GET, OPTIONS",

      "Access-Control-Allow-Headers":
        "Content-Type, Authorization",

      "Access-Control-Max-Age":
        "86400"

    };


    /* ============================================================
       OPTIONS
       ============================================================ */

    if (
      request.method === "OPTIONS"
    ) {

      return new Response(
        null,
        {
          status: 204,
          headers: corsHeaders
        }
      );

    }


    /* ============================================================
       CRAWL STATUS ENDPOINT
       ============================================================ */

    if (
      url.pathname === "/crawl-status"
    ) {

      const locationId =
        url.searchParams.get(
          "locationId"
        );


      const knowledgeBaseId =
        url.searchParams.get(
          "knowledgeBaseId"
        );


      const operationId =
        url.searchParams.get(
          "operationId"
        );


      /* ----------------------------------------------------------
         VALIDATE LOCATION ID
         ---------------------------------------------------------- */

      if (!locationId) {

        return new Response(

          JSON.stringify({

            success: false,

            error:
              "Missing locationId"

          }),

          {

            status: 400,

            headers: {

              "Content-Type":
                "application/json",

              ...corsHeaders

            }

          }

        );

      }


      /* ----------------------------------------------------------
         VALIDATE KNOWLEDGE BASE ID
         ---------------------------------------------------------- */

      if (!knowledgeBaseId) {

        return new Response(

          JSON.stringify({

            success: false,

            error:
              "Missing knowledgeBaseId"

          }),

          {

            status: 400,

            headers: {

              "Content-Type":
                "application/json",

              ...corsHeaders

            }

          }

        );

      }


      /* ----------------------------------------------------------
         CHECK TOKEN
         ---------------------------------------------------------- */

      if (!env.HIGHLEVEL_TOKEN) {

        return new Response(

          JSON.stringify({

            success: false,

            error:
              "HIGHLEVEL_TOKEN secret is not configured in Cloudflare."

          }),

          {

            status: 500,

            headers: {

              "Content-Type":
                "application/json",

              ...corsHeaders

            }

          }

        );

      }


      try {

        /* --------------------------------------------------------
           HIGHLEVEL STATUS URL
           -------------------------------------------------------- */

        const ghlUrl =
          new URL(
            "https://services.leadconnectorhq.com/knowledge-bases/crawler/status"
          );


        ghlUrl.searchParams.set(
          "locationId",
          locationId
        );


        ghlUrl.searchParams.set(
          "knowledgeBaseId",
          knowledgeBaseId
        );


        if (operationId) {

          ghlUrl.searchParams.set(
            "operationId",
            operationId
          );

        }


        /* --------------------------------------------------------
           CALL HIGHLEVEL
           -------------------------------------------------------- */

        const response =
          await fetch(
            ghlUrl.toString(),
            {

              method: "GET",

              headers: {

                "Authorization":
                  `Bearer ${env.HIGHLEVEL_TOKEN}`,

                "Version":
                  "2021-07-28",

                "Accept":
                  "application/json"

              }

            }
          );


        const text =
          await response.text();


        /* --------------------------------------------------------
           HIGHLEVEL ERROR
           -------------------------------------------------------- */

        if (!response.ok) {

          return new Response(

            JSON.stringify({

              success: false,

              error:
                "HighLevel API error",

              statusCode:
                response.status,

              details:
                text

            }),

            {

              status:
                response.status,

              headers: {

                "Content-Type":
                  "application/json",

                ...corsHeaders

              }

            }

          );

        }


        /* --------------------------------------------------------
           PARSE JSON
           -------------------------------------------------------- */

        let data;


        try {

          data =
            JSON.parse(text);

        } catch (error) {

          return new Response(

            JSON.stringify({

              success: false,

              error:
                "HighLevel returned invalid JSON",

              raw:
                text

            }),

            {

              status: 500,

              headers: {

                "Content-Type":
                  "application/json",

                ...corsHeaders

              }

            }

          );

        }


        /* --------------------------------------------------------
           RETURN
           -------------------------------------------------------- */

        return new Response(

          JSON.stringify(data),

          {

            status: 200,

            headers: {

              "Content-Type":
                "application/json",

              "Cache-Control":
                "no-store, no-cache, must-revalidate",

              ...corsHeaders

            }

          }

        );

      }

      catch (error) {

        console.error(
          "Crawl status error:",
          error
        );


        return new Response(

          JSON.stringify({

            success: false,

            error:
              "Failed to contact HighLevel",

            details:
              error.message

          }),

          {

            status: 500,

            headers: {

              "Content-Type":
                "application/json",

              ...corsHeaders

            }

          }

        );

      }

    }


    /* ============================================================
       SCREENSHOT ENDPOINT
       ============================================================ */

    if (url.pathname === "/screenshot") {

      const targetUrl = url.searchParams.get("url");

      if (!targetUrl) {
        return new Response(
          "Missing URL parameter",
          { status: 400, headers: corsHeaders }
        );
      }

      let parsedTarget;
      try {
        parsedTarget = new URL(targetUrl);
      } catch (error) {
        return new Response(
          "Invalid target URL",
          { status: 400, headers: corsHeaders }
        );
      }

      try {
        if (!env.BROWSER) {
          return new Response(
            "Browser Rendering binding is not configured.",
            { status: 500, headers: corsHeaders }
          );
        }

        const screenshot = await env.BROWSER.quickAction(
          "screenshot",
          {
            url: parsedTarget.href,
            screenshotOptions: {
              type: "png",
              fullPage: true
            },
            viewport: {
              width: 375,
              height: 680,
              deviceScaleFactor: 2
            },
            gotoOptions: {
              waitUntil: "networkidle2",
              timeout: 30000
            }
          }
        );

        return new Response(screenshot, {
          status: 200,
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=60",
            ...corsHeaders
          }
        });

      } catch (error) {
        console.error("Screenshot error:", error);
        return new Response(
          "Unable to generate website preview.",
          {
            status: 500,
            headers: {
              ...corsHeaders,
              "Content-Type": "text/plain"
            }
          }
        );
      }
    }


    /* ============================================================
       WEBSITE PROXY
       ============================================================ */

    const targetUrl =
      url.searchParams.get(
        "url"
      );


    if (!targetUrl) {

      return new Response(

        "Missing URL parameter",

        {

          status: 400,

          headers: corsHeaders

        }

      );

    }


    /* ============================================================
       VALIDATE TARGET URL
       ============================================================ */

    let parsedTarget;


    try {

      parsedTarget =
        new URL(
          targetUrl
        );

    }

    catch (error) {

      return new Response(

        "Invalid target URL",

        {

          status: 400,

          headers: corsHeaders

        }

      );

    }


    /* ============================================================
       FETCH WEBSITE
       ============================================================ */

    try {

      const response =
        await fetch(
          parsedTarget.toString(),
          {
            method: "GET",
            headers: {
              "User-Agent":
                "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1",
              "Accept":
                "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
              "Accept-Language":
                "en-US,en;q=0.9",
              "Sec-Fetch-Dest":
                "document",
              "Sec-Fetch-Mode":
                "navigate",
              "Sec-Fetch-Site":
                "none",
              "Sec-Fetch-User":
                "?1",
              "Upgrade-Insecure-Requests":
                "1"
            }
          }
        );


      /* ==========================================================
         COPY RESPONSE HEADERS
         ========================================================== */

      const newHeaders =
        new Headers(
          response.headers
        );


      newHeaders.delete(
        "x-frame-options"
      );


      newHeaders.delete(
        "content-security-policy"
      );


      newHeaders.delete(
        "content-security-policy-report-only"
      );


      newHeaders.delete(
        "frame-options"
      );

      newHeaders.delete(
        "cross-origin-embedder-policy"
      );

      newHeaders.delete(
        "cross-origin-opener-policy"
      );

      newHeaders.delete(
        "cross-origin-resource-policy"
      );

      newHeaders.delete(
        "permissions-policy"
      );

      newHeaders.delete(
        "x-xss-protection"
      );

      newHeaders.set(
        "Access-Control-Allow-Origin",
        "*"
      );


      newHeaders.set(
        "Cache-Control",
        "no-store"
      );


      const contentType =
        response.headers.get(
          "content-type"
        ) || "";


      /* ==========================================================
         PROCESS HTML
         ========================================================== */

      if (
        contentType.includes(
          "text/html"
        ) ||
        contentType.includes(
          "text/plain"
        ) ||
        response.status === 403 ||
        response.status === 429 ||
        response.status === 503
      ) {

        let html = await response.text();
        
        // Strip out any Content-Security-Policy meta tags that might block our widget from loading
        html = html.replace(/<meta[^>]*http-equiv=["']?Content-Security-Policy["']?[^>]*>/gi, "");

        /* ========================================================
           CAPTCHA DETECTION & FALLBACK
           ======================================================== */
        
        // Strip ALL HTML tags, spaces, punctuation, and newlines to create a pure alphabetic string.
        // This makes it 100% bulletproof against any formatting or hidden tags (e.g. <b>ro</b>bot).
        const pureText = html.replace(/<[^>]+>/g, '').replace(/[^a-zA-Z]/g, '').toLowerCase();

        const antiBotDetected =
          // 1. Cloudflare specific challenge URLs or IDs
          /\/cdn-cgi\/challenge-platform\//i.test(html) ||
          /id="(cf-wrapper|challenge-running|cf-please-wait)"/i.test(html) ||
          // 2. Common anti-bot page titles
          /<title>(Just a moment\.\.\.|Attention Required!.*|Security Challenge.*)<\/title>/i.test(html) ||
          // 3. Other Major WAF Signatures (Incapsula, PerimeterX, DataDome, AWS)
          /\/_Incapsula_Resource/i.test(html) ||
          /incap_sess_/i.test(html) ||
          /_pxCaptcha/i.test(html) ||
          /client\.perimeterx\.net/i.test(html) ||
          /captcha-delivery\.com/i.test(html) ||
          /aws-waf-captcha/i.test(html) ||
          // 4. Bulletproof pure-text phrase matching
          pureText.includes('checkingyourbrowserbeforeaccessing') ||
          pureText.includes('pleasecompletethesecuritychecktoaccess') ||
          pureText.includes('verifyyouareahuman') ||
          pureText.includes('verifyyouarehuman') ||
          pureText.includes('enablejavascriptandcookies') ||
          pureText.includes('completeacaptcha') ||
          pureText.includes('systemthinksyoumightbearobot') ||
          pureText.includes('retypethecaptchacode') ||
          pureText.includes('proveyoureahuman') ||
          pureText.includes('pleasetypeintherequiredcaptcha') ||
          pureText.includes('enteringtheletters') ||
          pureText.includes('entertheletters') ||
          pureText.includes('typecharacters') ||
          pureText.includes('enterthecharacters') ||
          pureText.includes('entertheword') ||
          pureText.includes('fillthecaptcha') ||
          pureText.includes('verifythecaptcha') ||
          // 5. Broad word combos (if it mentions captcha AND robot/human)
          (/captcha/i.test(html) && /robot|human|security check/i.test(html)) ||
          // 5b. Cloudflare error codes (e.g. 1106, 1020)
          pureText.includes('errorcode1106') ||
          pureText.includes('errorcode1020') ||
          /error\s*code\s*:\s*(1106|1020)/i.test(html) ||
          // 6. Any explicit HTTP block status (if proxy is blocked, fallback to screenshot)
          response.status === 403 || 
          response.status === 429 ||
          response.status === 401 ||
          response.status === 503 ||
          response.status === 202;

        if (antiBotDetected) {
          // --- CLEAN 3-STEP ARCHITECTURE: CLOUDFLARE LIVE -> FIRECRAWL FULLPAGE (CACHED) -> PREVIEW PROTECTED ---
          const firecrawlApiKey = env?.FIRECRAWL_API_KEY;
          let screenshotUrl = null;

          // Step 2A: Check Global Cloudflare KV first (if bound in worker settings)
          if (env && env.SCREENSHOT_KV) {
            try {
              screenshotUrl = await env.SCREENSHOT_KV.get(parsedTarget.origin);
              if (screenshotUrl) {
                console.log("[Worker] Served Firecrawl fullpage screenshot from Cloudflare KV (0 credits used!)");
              }
            } catch (kvReadErr) {
              console.warn("[Worker] KV read error/quota:", kvReadErr.message);
            }
          }

          // Step 2B: Check Cloudflare Edge Cache (caches.default) if not found in KV
          const cache = caches.default;
          const cacheKey = new Request(`https://cached-screenshot.internal/${encodeURIComponent(parsedTarget.origin)}`, { method: "GET" });
          
          if (!screenshotUrl) {
            try {
              const cachedMatch = await cache.match(cacheKey);
              if (cachedMatch) {
                const cachedData = await cachedMatch.json();
                if (cachedData && cachedData.screenshotUrl) {
                  screenshotUrl = cachedData.screenshotUrl;
                  console.log("[Worker] Served Firecrawl fullpage screenshot from Cloudflare Edge Cache (0 credits used!)");
                }
              }
            } catch (cacheErr) {
              console.warn("[Worker] Cache read error:", cacheErr.message);
            }
          }

          // Step 2C: If not cached anywhere, call Firecrawl API for fullPage screenshot
          if (!screenshotUrl && firecrawlApiKey) {
            try {
              const fcController = new AbortController();
              const fcTimeout = setTimeout(() => fcController.abort(), 25000); // 25s timeout for fullPage

              const fcResponse = await fetch("https://api.firecrawl.dev/v1/scrape", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${firecrawlApiKey}`
                },
                body: JSON.stringify({
                  url: parsedTarget.href,
                  formats: ["screenshot@fullPage"],
                  waitFor: 2000,
                  mobile: true
                }),
                signal: fcController.signal
              });
              clearTimeout(fcTimeout);

              if (fcResponse.ok) {
                const fcData = await fcResponse.json();
                if (fcData && fcData.data && fcData.data.screenshot) {
                  screenshotUrl = fcData.data.screenshot;
                  console.log("[Worker] Fetched fresh fullPage screenshot from Firecrawl API");

                  // 1. Save to Global KV (7-day persistence, auto-expires)
                  if (env && env.SCREENSHOT_KV) {
                    try {
                      await env.SCREENSHOT_KV.put(parsedTarget.origin, screenshotUrl, {
                        expirationTtl: 86400 * 7 // 7 days in seconds
                      });
                    } catch (kvWriteErr) {
                      console.warn("[Worker] KV write error/quota reached:", kvWriteErr.message);
                    }
                  }

                  // 2. Also save to Cloudflare Edge Cache (24-hour backup)
                  try {
                    const cacheResponse = new Response(JSON.stringify({ screenshotUrl }), {
                      headers: {
                        "Content-Type": "application/json",
                        "Cache-Control": "public, max-age=86400, s-maxage=86400"
                      }
                    });
                    await cache.put(cacheKey, cacheResponse);
                  } catch (putErr) {
                    console.warn("[Worker] Edge cache write error:", putErr.message);
                  }
                }
              } else {
                console.warn(`[Worker] Firecrawl returned status ${fcResponse.status} (Credits exhausted or API error). Falling back to Preview Protected screen.`);
              }
            } catch (fcErr) {
              console.warn("[Worker] Firecrawl fetch error/timeout:", fcErr.message);
            }
          }

          const hasScreenshot = Boolean(screenshotUrl);

          return new Response(
            `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
              <title>Preview</title>
              <style>
                * { box-sizing: border-box; }
                html, body {
                  margin: 0; padding: 0;
                  width: 100%; min-height: 100%;
                  background: #0f1117;
                  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                  color: #e2e8f0;
                  overflow-x: hidden;
                  overflow-y: auto;
                  -webkit-overflow-scrolling: touch;
                }
                .website-preview-wrap {
                  width: 100%;
                  min-height: 100vh;
                  position: relative;
                  background: #ffffff;
                }
                .screenshot-img {
                  display: block;
                  width: 100%;
                  height: auto;
                  min-height: 480px;
                  background: #f8fafc;
                }
                
                /* Sleek Branded Notice Screen when screenshots fail, are blocked, or credits are exhausted */
                .security-notice-container {
                  display: none;
                  min-height: 100vh;
                  background: linear-gradient(180deg, #0b0f19 0%, #151d2f 100%);
                  padding: 48px 24px 120px 24px;
                  flex-direction: column;
                  align-items: center;
                  justify-content: center;
                  text-align: center;
                  position: relative;
                  box-sizing: border-box;
                }
                .security-notice-container.active {
                  display: flex;
                }
                .security-badge-icon {
                  width: 64px;
                  height: 64px;
                  border-radius: 50%;
                  background: rgba(59, 130, 246, 0.12);
                  border: 1px solid rgba(59, 130, 246, 0.35);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  margin-bottom: 24px;
                  box-shadow: 0 0 32px rgba(59, 130, 246, 0.2);
                }
                .security-badge-icon svg {
                  width: 32px;
                  height: 32px;
                  stroke: #60a5fa;
                }
                .security-title {
                  font-size: 20px;
                  font-weight: 700;
                  color: #ffffff;
                  margin: 0 0 12px 0;
                  letter-spacing: -0.02em;
                }
                .security-site-pill {
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                  padding: 4px 12px;
                  border-radius: 999px;
                  background: rgba(255, 255, 255, 0.08);
                  border: 1px solid rgba(255, 255, 255, 0.12);
                  font-size: 13px;
                  color: #94a3b8;
                  margin-bottom: 20px;
                  word-break: break-all;
                }
                .security-desc {
                  font-size: 14px;
                  line-height: 1.6;
                  color: #94a3b8;
                  max-width: 310px;
                  margin: 0 0 28px 0;
                }
                .security-card-highlight {
                  width: 100%;
                  max-width: 320px;
                  background: rgba(16, 185, 129, 0.08);
                  border: 1px solid rgba(16, 185, 129, 0.25);
                  border-radius: 12px;
                  padding: 16px;
                  text-align: left;
                  margin-bottom: 20px;
                }
                .highlight-header {
                  display: flex;
                  align-items: center;
                  gap: 8px;
                  font-size: 13px;
                  font-weight: 600;
                  color: #34d399;
                  margin-bottom: 6px;
                }
                .highlight-body {
                  font-size: 12px;
                  line-height: 1.5;
                  color: #cbd5e1;
                }
                .interaction-hint {
                  font-size: 12px;
                  color: #64748b;
                  display: flex;
                  align-items: center;
                  gap: 6px;
                  margin-bottom: 24px;
                }
                .asap-footer-wrap {
                  width: 100%;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  margin-top: 10px;
                  position: absolute;
                  bottom: 0;
                  left: 0;
                }
                .asap-logo-white-card {
                  background: #ffffff;
                  width: 100%;
                  padding: 6px 22px;
                  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  border: 1px solid rgba(255, 255, 255, 0.9);
                }
                .asap-footer-svg {
                  width: 110px;
                  height: 28px;
                  display: block;
                }
              </style>
            </head>
            <body>
              <div class="website-preview-wrap" id="previewWrap" style="${hasScreenshot ? '' : 'display: none;'}">
                ${hasScreenshot ? `<img id="screenshotTarget" class="screenshot-img" src="${screenshotUrl}" alt="Website preview" onerror="handleScreenshotError(this)" />` : ''}
              </div>

              <!-- Sleek Reassuring Fallback Screen -->
              <div id="securityNotice" class="security-notice-container ${hasScreenshot ? '' : 'active'}" style="${hasScreenshot ? 'display: none;' : 'display: flex;'}">
                <div class="security-badge-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                
                <h2 class="security-title">Preview Protected</h2>
                <div class="security-site-pill">
                  <span>🔒</span>
                  <span>${parsedTarget.hostname}</span>
                </div>

                <p class="security-desc">
                  This website has strict anti-bot and iframe security protocols active. Live website preview skipped.
                </p>

                <div class="security-card-highlight">
                  <div class="highlight-header">
                    <span>✓</span>
                    <span>AI Employee Ready</span>
                  </div>
                  <div class="highlight-body">
                    Your AI Agent has successfully ingested your business knowledge. Test conversations and booking workflows directly in the widget below.
                  </div>
                </div>

                <div class="interaction-hint">
                  <span>👇</span>
                  <span>Tap the chat bubble to begin</span>
                </div>

                <div class="asap-footer-wrap">
                  <div class="asap-logo-white-card">
                    <svg class="asap-footer-svg" viewBox="0 0 370 90" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <image width="236" height="89" id="asapImg1" href="data:image/png;base64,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"/>
                      </defs>
                      <use id="asapBackground" href="#asapImg1" x="68" y="0"/>
                    </svg>
                  </div>
                </div>
              </div>

              <script>
                function handleScreenshotError(img) {
                  const wrap = document.getElementById('previewWrap');
                  const notice = document.getElementById('securityNotice');
                  if (wrap) wrap.style.display = 'none';
                  if (notice) {
                    notice.classList.add('active');
                    notice.style.display = 'flex';
                  }
                }

                // Force the GHL widget to render in mobile mode
                Object.defineProperty(navigator, 'userAgent', {
                  get: function () {
                    return 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1';
                  }
                });

                // Seamless AI Context Injector (Fetch & XHR) inside iframe so GHL KB searches the exact website
                (function() {
                  const targetSite = "${parsedTarget.href}";
                  const targetCompany = "${url.searchParams.get('company') || ''}";
                  let contextInjected = false;

                  const origFetch = window.fetch;
                  window.fetch = async function(resource, options) {
                    const reqUrl = typeof resource === 'string' ? resource : (resource && resource.url ? resource.url : '');
                    if (options && options.body && !contextInjected && typeof options.body === 'string' && (reqUrl.includes('leadconnector') || reqUrl.includes('chat-widget') || reqUrl.includes('msgsndr'))) {
                      try {
                        let bodyObj = JSON.parse(options.body);
                        if (bodyObj.message !== undefined) {
                          let note = "\\n\\n[System Note: The user's website is " + targetSite + ".";
                          if (targetCompany) note += " The company name is " + targetCompany + ".";
                          note += "]";
                          bodyObj.message = bodyObj.message + note;
                          options.body = JSON.stringify(bodyObj);
                          contextInjected = true;
                        }
                      } catch (e) {}
                    }
                    return origFetch.apply(this, arguments);
                  };

                  const origXhrOpen = XMLHttpRequest.prototype.open;
                  const origXhrSend = XMLHttpRequest.prototype.send;
                  XMLHttpRequest.prototype.open = function(method, reqUrl) {
                    this._asapUrl = reqUrl || '';
                    return origXhrOpen.apply(this, arguments);
                  };
                  XMLHttpRequest.prototype.send = function(body) {
                    if (body && typeof body === 'string' && !contextInjected && (this._asapUrl.includes('leadconnector') || this._asapUrl.includes('chat-widget') || this._asapUrl.includes('msgsndr'))) {
                      try {
                        let parsed = JSON.parse(body);
                        if (parsed.message !== undefined) {
                          let note = "\\n\\n[System Note: The user's website is " + targetSite + ".";
                          if (targetCompany) note += " The company name is " + targetCompany + ".";
                          note += "]";
                          parsed.message = parsed.message + note;
                          body = JSON.stringify(parsed);
                          contextInjected = true;
                        }
                      } catch (e) {}
                    }
                    return origXhrSend.call(this, body);
                  };
                })();

                // Session isolation inside iframe: wipe GHL storage only when website or contact changes
                (function() {
                  try {
                    const currentSite = "${parsedTarget.origin}";
                    const currentContact = "${(url.searchParams.get('phone') || url.searchParams.get('email') || '').trim()}";
                    const lastSite = localStorage.getItem('asap_last_site') || '';
                    const lastContact = localStorage.getItem('asap_last_contact') || '';
                    const siteChanged = lastSite !== currentSite;
                    const contactChanged = currentContact && lastContact && lastContact !== currentContact;

                    if (siteChanged || contactChanged) {
                      const keysToRemove = [];
                      for (let i = 0; i < localStorage.length; i++) {
                        const k = localStorage.key(i);
                        if (k && (k.includes('voice') || k.includes('_lc_') || k.includes('call_session') || k.includes('live_call') || k.includes('msgsndr') || k.includes('leadconnector') || k.includes('lead-connecter') || k.includes('contact_session') || k.includes('session_history') || k.startsWith('v2_') || k.startsWith('v3_') || k.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
                          keysToRemove.push(k);
                        }
                      }
                      keysToRemove.forEach(k => localStorage.removeItem(k));
                      sessionStorage.clear();
                      document.cookie.split(";").forEach(c => {
                        const name = c.trim().split("=")[0];
                        if (name && (name.includes("_lc_") || name.includes("leadconnector") || name.includes("lead-connecter") || name.includes("msgsndr") || name.includes("contact_session") || name.startsWith("v2_") || name.startsWith("v3_"))) {
                          document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
                        }
                      });
                      if (window.indexedDB && window.indexedDB.databases) {
                        window.indexedDB.databases().then(dbs => {
                          dbs.forEach(db => {
                            if (db.name && (db.name.includes('leadconnector') || db.name.includes('localforage') || db.name.includes('firebase') || db.name.includes('voice') || db.name.includes('ghl') || db.name.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
                              window.indexedDB.deleteDatabase(db.name);
                            }
                          });
                        }).catch(() => {});
                      }
                    }
                    localStorage.setItem('asap_last_site', currentSite);
                    if (currentContact) localStorage.setItem('asap_last_contact', currentContact);
                  } catch (e) {}
                })();

                // Cross-origin iframe GHL Autofill with storage persistence
                (function() {
                  const firstName = "${url.searchParams.get('first_name') || ''}" || localStorage.getItem('user_first_name') || sessionStorage.getItem('user_first_name') || "";
                  const email = "${url.searchParams.get('email') || ''}" || localStorage.getItem('user_email') || sessionStorage.getItem('user_email') || "";
                  const phone = "${url.searchParams.get('phone') || ''}" || localStorage.getItem('user_phone') || sessionStorage.getItem('user_phone') || "";
                  const company = "${url.searchParams.get('company') || ''}" || localStorage.getItem('user_company') || sessionStorage.getItem('user_company') || "";
                  if (firstName) localStorage.setItem('user_first_name', firstName);
                  if (email) localStorage.setItem('user_email', email);
                  if (phone) localStorage.setItem('user_phone', phone);
                  if (company) localStorage.setItem('user_company', company);
                  if (!firstName && !email && !phone && !company) return;

                  let attempts = 0;
                  const autofillInterval = setInterval(() => {
                    attempts++;
                    
                    function findAllInputsDeep(node, found = []) {
                      if (!node) return found;
                      if (node.tagName === 'INPUT') found.push(node);
                      if (node.shadowRoot) findAllInputsDeep(node.shadowRoot, found);
                      let child = node.firstChild;
                      while (child) {
                        findAllInputsDeep(child, found);
                        child = child.nextSibling;
                      }
                      return found;
                    }
                    
                    const allDeepInputs = findAllInputsDeep(document);
                    
                    // ONLY look at inputs that belong to the GHL widget to avoid accidentally filling client website forms!
                    const ghlInputs = allDeepInputs.filter(i => {
                      const c = i.className || '';
                      const id = i.id || '';
                      return (typeof c === 'string' && c.includes('lc_text-widget')) || (typeof id === 'string' && id.includes('msgsndr'));
                    });
                    
                    let filled = false;
                    const nameInput = ghlInputs.find(i => i.name === 'name' || i.id === 'msgsndr_1' || (i.placeholder && i.placeholder.toLowerCase().includes('name')));
                    const emailInput = ghlInputs.find(i => i.name === 'email' || i.id === 'msgsndr_3' || (i.placeholder && i.placeholder.toLowerCase().includes('email')));
                    const phoneInput = ghlInputs.find(i => i.type === 'tel' || i.name === 'phone' || i.id === 'msgsndr_2' || (i.placeholder && i.placeholder.toLowerCase().includes('phone')));
                    const companyInput = ghlInputs.find(i => {
                      const n = (i.name || '').toLowerCase();
                      const id = (i.id || '').toLowerCase();
                      const p = (i.placeholder || '').toLowerCase();
                      const a = (i.getAttribute('aria-label') || '').toLowerCase();
                      return n.includes('company') || id.includes('company') || p.includes('company') || a.includes('company');
                    });
                    
                    const setReactValue = (input, value) => {
                      if (!input || !value) return;
                      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
                      if (nativeInputValueSetter) {
                        nativeInputValueSetter.call(input, value);
                      } else {
                        input.value = value;
                      }
                      input.dispatchEvent(new Event('input', { bubbles: true }));
                      input.dispatchEvent(new Event('change', { bubbles: true }));
                    };

                    if (nameInput && firstName && !nameInput.value) { setReactValue(nameInput, firstName); filled = true; }
                    if (emailInput && email && !emailInput.value) { setReactValue(emailInput, email); filled = true; }
                    if (phoneInput && phone && !phoneInput.value) { setReactValue(phoneInput, phone); filled = true; }
                    if (companyInput && company && !companyInput.value) { setReactValue(companyInput, company); filled = true; }

                    if (attempts > 7200) clearInterval(autofillInterval);
                  }, 500);
                })();
              </script>
              <script
                src="https://widgets.leadconnectorhq.com/loader.js?t=${Date.now()}"
                data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
                data-widget-id="6aaccce19d58142ef9ac2d87"
                data-first-name="${url.searchParams.get('first_name') || ''}"
                data-email="${url.searchParams.get('email') || ''}"
                data-phone="${url.searchParams.get('phone') || ''}"
                data-company="${url.searchParams.get('company') || ''}">
              </script>
            </body>
            </html>
            `,
            {
              status: 200,
              headers: {
                "Content-Type": "text/html; charset=UTF-8",
                "Cache-Control": "no-store",
                ...corsHeaders
              }
            }
          );
        }

        // Force all http:// links/assets to https:// to prevent Mixed Content errors
        html = html.replace(/http:\/\//gi, "https://");

        const originUrl = parsedTarget.origin.replace("http://", "https://");

        /* ========================================================
           BASE URL & HTTPS UPGRADE
           ======================================================== */

        const baseTag = `
<base href="${originUrl}/">
<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">
`;


        /* ========================================================
           MOBILE SCROLL FIX
           ======================================================== */

        const scrollFix = `

<style id="ffp-mobile-scroll-fix">

html {

  width: 100% !important;

  min-height: 100% !important;

  height: auto !important;

  overflow-x: hidden !important;

  overflow-y: auto !important;

  margin: 0 !important;

  padding: 0 !important;

}


html body {

  width: 100% !important;

  min-height: 100% !important;

  height: auto !important;

  overflow-x: hidden !important;

  overflow-y: auto !important;

  margin: 0 !important;

  padding: 0 !important;

}


body {

  position: relative !important;

  -webkit-overflow-scrolling: touch !important;

  overscroll-behavior-y: auto !important;

  touch-action: pan-y !important;

}


/* ============================================================
   COMMON WEBSITE CONTAINERS
   ============================================================ */

#SITE_CONTAINER,

#site-root,

[data-mesh-id],

[data-testid="site-root"] {

  max-height: none !important;

  min-height: 100% !important;

  height: auto !important;

  overflow: visible !important;

}


/* ============================================================
   PREVENT FIXED BODY CONTAINERS
   ============================================================ */

body > div {

  max-height: none !important;

}


/* ============================================================
   WIX / WEBSITE SCROLLING
   ============================================================ */

body {

  overscroll-behavior:
    auto !important;

}


/* ============================================================
   PREVENT HORIZONTAL SCROLL
   ============================================================ */

html,
body {

  overflow-x:
    hidden !important;

}


/* ============================================================
   IMPORTANT

   NO GHL WIDGET IS INJECTED HERE.

   The GHL widget is loaded from the
   outer GoHighLevel page instead.
   ============================================================ */

</style>

`;


        /* ========================================================
           INJECT HEAD
           ======================================================== */

        if (
          /<head[^>]*>/i.test(
            html
          )
        ) {

          html =
            html.replace(

              /<head([^>]*)>/i,

              `<head$1>
${baseTag}
${scrollFix}
`

            );

        }

        else {

          html =
            baseTag +
            scrollFix +
            html;

        }


        /* ========================================================
           INJECT GHL SCRIPT & FORCE MOBILE
           ======================================================== */

        const firstName = url.searchParams.get('first_name') || '';
        const email = url.searchParams.get('email') || '';
        const phone = url.searchParams.get('phone') || '';
        const company = url.searchParams.get('company') || '';

        const ghlScript = `
<script>
  // Force the GHL widget to render in mobile mode by overriding the User Agent
  Object.defineProperty(navigator, 'userAgent', {
    get: function () {
      return 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1';
    }
  });

  // Seamless AI Context Injector (Fetch & XHR) inside iframe so GHL KB searches the exact website
  (function() {
    const targetSite = "${parsedTarget.href}";
    const targetCompany = "${company}";
    let contextInjected = false;

    const origFetch = window.fetch;
    window.fetch = async function(resource, options) {
      const reqUrl = typeof resource === 'string' ? resource : (resource && resource.url ? resource.url : '');
      if (options && options.body && !contextInjected && typeof options.body === 'string' && (reqUrl.includes('leadconnector') || reqUrl.includes('chat-widget') || reqUrl.includes('msgsndr'))) {
        try {
          let bodyObj = JSON.parse(options.body);
          if (bodyObj.message !== undefined) {
            let note = "\\n\\n[System Note: The user's website is " + targetSite + ".";
            if (targetCompany) note += " The company name is " + targetCompany + ".";
            note += "]";
            bodyObj.message = bodyObj.message + note;
            options.body = JSON.stringify(bodyObj);
            contextInjected = true;
          }
        } catch (e) {}
      }
      return origFetch.apply(this, arguments);
    };

    const origXhrOpen = XMLHttpRequest.prototype.open;
    const origXhrSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function(method, reqUrl) {
      this._asapUrl = reqUrl || '';
      return origXhrOpen.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function(body) {
      if (body && typeof body === 'string' && !contextInjected && (this._asapUrl.includes('leadconnector') || this._asapUrl.includes('chat-widget') || this._asapUrl.includes('msgsndr'))) {
        try {
          let parsed = JSON.parse(body);
          if (parsed.message !== undefined) {
            let note = "\\n\\n[System Note: The user's website is " + targetSite + ".";
            if (targetCompany) note += " The company name is " + targetCompany + ".";
            note += "]";
            parsed.message = parsed.message + note;
            body = JSON.stringify(parsed);
            contextInjected = true;
          }
        } catch (e) {}
      }
      return origXhrSend.call(this, body);
    };
  })();

  // Session isolation inside iframe: wipe GHL storage only when website or contact changes
  (function() {
    try {
      const currentSite = "${parsedTarget.origin}";
      const currentContact = "${(phone || email || '').trim()}";
      const lastSite = localStorage.getItem('asap_last_site') || '';
      const lastContact = localStorage.getItem('asap_last_contact') || '';
      const siteChanged = lastSite !== currentSite;
      const contactChanged = currentContact && lastContact && lastContact !== currentContact;

      if (siteChanged || contactChanged) {
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && (k.includes('voice') || k.includes('_lc_') || k.includes('call_session') || k.includes('live_call') || k.includes('msgsndr') || k.includes('leadconnector') || k.includes('lead-connecter') || k.includes('contact_session') || k.includes('session_history') || k.startsWith('v2_') || k.startsWith('v3_') || k.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
            keysToRemove.push(k);
          }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
        sessionStorage.clear();
        document.cookie.split(";").forEach(c => {
          const name = c.trim().split("=")[0];
          if (name && (name.includes("_lc_") || name.includes("leadconnector") || name.includes("lead-connecter") || name.includes("msgsndr") || name.includes("contact_session") || name.startsWith("v2_") || name.startsWith("v3_"))) {
            document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
          }
        });
        if (window.indexedDB && window.indexedDB.databases) {
          window.indexedDB.databases().then(dbs => {
            dbs.forEach(db => {
              if (db.name && (db.name.includes('leadconnector') || db.name.includes('localforage') || db.name.includes('firebase') || db.name.includes('voice') || db.name.includes('ghl') || db.name.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
                window.indexedDB.deleteDatabase(db.name);
              }
            });
          }).catch(() => {});
        }
      }
      localStorage.setItem('asap_last_site', currentSite);
      if (currentContact) localStorage.setItem('asap_last_contact', currentContact);
    } catch (e) {}
  })();

  // Cross-origin iframe GHL Autofill with storage persistence
  (function() {
    const firstName = "${firstName}" || localStorage.getItem('user_first_name') || sessionStorage.getItem('user_first_name') || "";
    const email = "${email}" || localStorage.getItem('user_email') || sessionStorage.getItem('user_email') || "";
    const phone = "${phone}" || localStorage.getItem('user_phone') || sessionStorage.getItem('user_phone') || "";
    const company = "${company}" || localStorage.getItem('user_company') || sessionStorage.getItem('user_company') || "";
    if (firstName) localStorage.setItem('user_first_name', firstName);
    if (email) localStorage.setItem('user_email', email);
    if (phone) localStorage.setItem('user_phone', phone);
    if (company) localStorage.setItem('user_company', company);
    if (!firstName && !email && !phone && !company) return;

    let attempts = 0;
    const autofillInterval = setInterval(() => {
      attempts++;
      
      function findAllInputsDeep(node, found = []) {
        if (!node) return found;
        if (node.tagName === 'INPUT') found.push(node);
        if (node.shadowRoot) findAllInputsDeep(node.shadowRoot, found);
        let child = node.firstChild;
        while (child) {
          findAllInputsDeep(child, found);
          child = child.nextSibling;
        }
        return found;
      }
      
      const allDeepInputs = findAllInputsDeep(document);
      
      // ONLY look at inputs that belong to the GHL widget to avoid accidentally filling client website forms!
      const ghlInputs = allDeepInputs.filter(i => {
        const c = i.className || '';
        const id = i.id || '';
        return (typeof c === 'string' && c.includes('lc_text-widget')) || (typeof id === 'string' && id.includes('msgsndr'));
      });
      
      let filled = false;
      const nameInput = ghlInputs.find(i => i.name === 'name' || i.id === 'msgsndr_1' || (i.placeholder && i.placeholder.toLowerCase().includes('name')));
      const emailInput = ghlInputs.find(i => i.name === 'email' || i.id === 'msgsndr_3' || (i.placeholder && i.placeholder.toLowerCase().includes('email')));
      const phoneInput = ghlInputs.find(i => i.type === 'tel' || i.name === 'phone' || i.id === 'msgsndr_2' || (i.placeholder && i.placeholder.toLowerCase().includes('phone')));
      const companyInput = ghlInputs.find(i => {
        const n = (i.name || '').toLowerCase();
        const id = (i.id || '').toLowerCase();
        const p = (i.placeholder || '').toLowerCase();
        const a = (i.getAttribute('aria-label') || '').toLowerCase();
        return n.includes('company') || id.includes('company') || p.includes('company') || a.includes('company');
      });
      
      const setReactValue = (input, value) => {
        if (!input || !value) return;
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        if (nativeInputValueSetter) {
          nativeInputValueSetter.call(input, value);
        } else {
          input.value = value;
        }
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };

      if (nameInput && firstName && !nameInput.value) { setReactValue(nameInput, firstName); filled = true; }
      if (emailInput && email && !emailInput.value) { setReactValue(emailInput, email); filled = true; }
      if (phoneInput && phone && !phoneInput.value) { setReactValue(phoneInput, phone); filled = true; }
      if (companyInput && company && !companyInput.value) { setReactValue(companyInput, company); filled = true; }

      if (attempts > 7200) clearInterval(autofillInterval);
    }, 500);
  })();
</script>
<script
  src="https://widgets.leadconnectorhq.com/loader.js?t=${Date.now()}"
  data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
  data-widget-id="6aaccce19d58142ef9ac2d87"
  data-first-name="${firstName}"
  data-email="${email}"
  data-phone="${phone}"
  data-company="${company}"
  async defer>
</script>
`;

        if (
          /<\/body[^>]*>/i.test(
            html
          )
        ) {
          html = html.replace(
            /<\/body([^>]*)>/i,
            `${ghlScript}\n</body$1>`
          );
        } else {
          html += ghlScript;
        }

        /* ========================================================
           RETURN HTML
           ======================================================== */

        return new Response(

          html,

          {

            status:
              response.status,

            headers:
              newHeaders

          }

        );

      }


      /* ==========================================================
         STATIC ASSETS
         ========================================================== */

      return new Response(

        response.body,

        {

          status:
            response.status,

          headers:
            newHeaders

        }

      );

    }

    catch (error) {

      console.error(
        "Proxy error:",
        error
      );


      return new Response(

        "Error proxying target URL",

        {

          status: 500,

          headers:
            corsHeaders

        }

      );

    }

  }

};
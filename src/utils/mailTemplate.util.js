import mjml2html from "mjml";

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const forgotPasswordTemplate = async (
  username,
  email,
  resetUrl,
  options = {}
) => {
  const safeUsername = escapeHtml(username);
  const safeEmail = escapeHtml(email);
  const safeUrl = escapeHtml(resetUrl);

  const issuedAt =
    options.issuedAt ||
    new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const expiryText = escapeHtml(options.expiryText || "30 minutes");
  const currentYear = new Date().getFullYear();

  const optionalLogRows = [
    options.device
      ? `<tr style="border-bottom: 1px dashed #c49d68;">
          <td style="padding: 7px 0; color: #6e4a27; font-weight: 700;">Vessel (Device)</td>
          <td style="padding: 7px 0; color: #2c1810; font-weight: 700; text-align: right;">${escapeHtml(options.device)}</td>
        </tr>`
      : "",
    options.location
      ? `<tr style="border-bottom: 1px dashed #c49d68;">
          <td style="padding: 7px 0; color: #6e4a27; font-weight: 700;">Island (Location)</td>
          <td style="padding: 7px 0; color: #2c1810; font-weight: 700; text-align: right;">${escapeHtml(options.location)}</td>
        </tr>`
      : "",
    options.ipAddress
      ? `<tr style="border-bottom: 1px dashed #c49d68;">
          <td style="padding: 7px 0; color: #6e4a27; font-weight: 700;">Coordinates (IP)</td>
          <td style="padding: 7px 0; color: #2c1810; font-weight: 700; font-family: 'Courier New', Courier, monospace; text-align: right;">${escapeHtml(options.ipAddress)}</td>
        </tr>`
      : "",
  ].join("");

  const { html, errors } = await mjml2html(`
  <mjml>
    <mj-head>
      <mj-title>Reset Your Password — Project Camp</mj-title>
      <mj-preview>A quick one-click link to safely reset your Project Camp password. Expires in ${expiryText}.</mj-preview>

      <mj-font
        name="Cinzel"
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&display=swap"
      />
      <mj-font
        name="Nunito"
        href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap"
      />

      <mj-attributes>
        <mj-all font-family="'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" />
        <mj-text font-size="15px" line-height="1.65" color="#3b2618" />
        <mj-section padding="0px" />
      </mj-attributes>

      <mj-style>
        /* Animations (Apple Mail, iOS Mail, Samsung Mail, Thunderbird) */
        @keyframes scrollUnfurl {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes treasureGlow {
          0%, 100% {
            text-shadow: 0 3px 0 #4a1c07, 0 5px 14px rgba(0, 0, 0, 0.72), 0 0 12px rgba(251, 191, 36, 0.35);
          }
          50% {
            text-shadow: 0 3px 0 #4a1c07, 0 5px 16px rgba(0, 0, 0, 0.75), 0 0 24px rgba(253, 224, 71, 0.75);
          }
        }

        @keyframes stampBob {
          0%, 100% {
            transform: rotate(7deg) translateY(0px);
          }
          50% {
            transform: rotate(5deg) translateY(-4px);
          }
        }

        @keyframes crimsonPulse {
          0%, 100% {
            box-shadow: 0 6px 18px rgba(185, 28, 28, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3);
          }
          50% {
            box-shadow: 0 10px 26px rgba(217, 119, 6, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.45);
          }
        }

        @keyframes waveFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        /* Outer Shell & Card Framing */
        .email-shell > table {
          border-radius: 20px !important;
          box-shadow: 0 16px 40px rgba(30, 58, 95, 0.14) !important;
          overflow: hidden !important;
        }

        .email-shell {
          animation: scrollUnfurl 0.75s ease-out both;
        }

        /* Rope Pill Badge */
        .rope-pill {
          display: inline-block;
          background-color: #f6ead4;
          border: 3px solid #9c6f44;
          outline: 1.5px dashed #d6b27c;
          outline-offset: -3px;
          border-radius: 999px;
          padding: 6px 14px;
          color: #4a2c11;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          box-shadow: 0 2px 6px rgba(74, 44, 17, 0.14);
        }

        /* Hero Title & Ribbon */
        .hero-section > table {
          border-radius: 12px 12px 0 0 !important;
          overflow: hidden !important;
        }

        .hero-overlay {
          background: linear-gradient(
            180deg,
            rgba(15, 38, 66, 0.10) 0%,
            rgba(15, 38, 66, 0.30) 48%,
            rgba(13, 33, 58, 0.88) 100%
          );
        }

        .recovery-ribbon {
          display: inline-block;
          background: linear-gradient(180deg, #f8eccf 0%, #e5cba0 100%);
          border: 2px solid #8c5e35;
          border-radius: 4px;
          padding: 5px 18px;
          color: #4a2c11;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
        }

        .pirate-title {
          font-family: 'Cinzel', Georgia, 'Times New Roman', serif !important;
          color: #fbbf24 !important;
          animation: treasureGlow 3.4s ease-in-out infinite;
        }

        /* Ocean Wave Divider Bar */
        .grandline-strip {
          height: 6px;
          width: 100%;
          background: linear-gradient(90deg, #1d4ed8, #38bdf8, #f59e0b, #dc2626, #38bdf8, #1d4ed8);
          background-size: 260% 100%;
          animation: waveFlow 5.5s ease infinite;
        }

        /* Aged Parchment Texture & Double Border */
        .parchment-section > table {
          background: radial-gradient(circle at 50% 30%, #fbf3df 0%, #f3e4c3 72%, #e6cfa1 100%) !important;
          border-left: 3px solid #b58c59 !important;
          border-right: 3px solid #b58c59 !important;
        }

        .parchment-bottom > table {
          background: radial-gradient(circle at 50% 20%, #f8edd3 0%, #eed9b0 75%, #e2c693 100%) !important;
          border-left: 3px solid #b58c59 !important;
          border-right: 3px solid #b58c59 !important;
          border-bottom: 3px solid #b58c59 !important;
          border-radius: 0 0 12px 12px !important;
        }

        /* Tilted Pirate Postage Stamp */
        .stamp-box {
          display: inline-block;
          background-color: #fbf4e4;
          border: 2px dashed #b58c59;
          padding: 6px 8px;
          text-align: center;
          box-shadow: 0 3px 8px rgba(74, 44, 17, 0.16);
          transform: rotate(7deg);
          animation: stampBob 4s ease-in-out infinite;
        }

        /* Rope-Framed Crimson CTA Button */
        .pirate-cta a {
          background: linear-gradient(180deg, #dc2626 0%, #b91c1c 55%, #991b1b 100%) !important;
          border: 3px solid #b8843b !important;
          outline: 1.5px dashed #f3d082 !important;
          outline-offset: -4px !important;
          animation: crimsonPulse 2.8s ease-in-out infinite;
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .pirate-cta a:hover {
          transform: translateY(-2px) !important;
          filter: brightness(1.06) !important;
        }

        /* Sub-cards inside Parchment */
        .tip-scroll > table {
          background-color: #fbf3df !important;
          border: 1.5px solid #c9a470 !important;
          border-radius: 10px !important;
        }

        /* Accessibility: Respect Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .email-shell,
          .pirate-title,
          .stamp-box,
          .pirate-cta a,
          .grandline-strip {
            animation: none !important;
            transition: none !important;
          }
        }

        /* Mobile Refinements */
        @media only screen and (max-width: 480px) {
          .pirate-title {
            font-size: 26px !important;
            line-height: 1.2 !important;
          }
          .scroll-pad {
            padding-left: 18px !important;
            padding-right: 18px !important;
          }
          .hide-mobile {
            display: none !important;
          }
        }
      </mj-style>
    </mj-head>

    <mj-body background-color="#e5eef6" width="620px">

      <!-- Top Outer Spacing -->
      <mj-section padding="24px 0 0 0">
        <mj-column>
          <mj-spacer height="1px" />
        </mj-column>
      </mj-section>

      <!-- White Rounded Email Shell -->
      <mj-wrapper css-class="email-shell" background-color="#ffffff" padding="18px 18px 22px 18px">

        <!-- Top Brand & Rope Security Pill Header -->
        <mj-section background-color="#ffffff" padding="6px 8px 18px 8px">
          <mj-column width="52%" vertical-align="middle">
            <mj-text align="left" padding="0px">
              <span style="font-family: 'Cinzel', Georgia, serif; font-size: 22px; font-weight: 900; letter-spacing: -0.5px; color: #b91c1c; text-shadow: 1px 1px 0 #fbbf24;">
                &#128082; Project<span style="color: #1e3a5f;">C&#9875;mp</span>
              </span>
            </mj-text>
          </mj-column>

          <mj-column width="48%" vertical-align="middle">
            <mj-text align="right" padding="0px">
              <span class="rope-pill">
                <span style="color: #1e3a5f; font-size: 13px;">&#9875;</span>&nbsp; Account Security
              </span>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- One Piece Hero Artwork Banner -->
        <mj-section
          css-class="hero-section"
          background-url="https://res.cloudinary.com/dbpiqyggk/image/upload/v1796891280/pirate-hunter-roronoa-zoro-wallpaper-3554x1999_53_bncpgd.jpg"
          background-color="#1b4965"
          background-size="cover"
          background-position="center top"
          background-repeat="no-repeat"
          padding="0px"
        >
          <mj-column padding="0px">
            <mj-spacer height="155px" />

            <mj-text align="center" padding="0px">
              <div class="hero-overlay" style="padding: 26px 24px 28px 24px;">
                <div style="margin-bottom: 10px;">
                  <span class="recovery-ribbon">Password Recovery</span>
                </div>

                <div class="pirate-title" style="font-size: 33px; font-weight: 900; line-height: 1.18; letter-spacing: 0.4px; margin: 0 0 8px 0;">
                  Reset Your Password
                </div>

                <div style="font-size: 15px; font-weight: 600; color: #f8fafc; text-shadow: 0 2px 6px rgba(0, 0, 0, 0.85); line-height: 1.5; max-width: 440px; margin: 0 auto;">
                  A quick one-click link to safely get back to your Project Camp crew.
                </div>
              </div>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Animated Grand Line Accent Strip -->
        <mj-section padding="0px">
          <mj-column>
            <mj-raw>
              <div class="grandline-strip"></div>
            </mj-raw>
          </mj-column>
        </mj-section>

        <!-- Parchment Scroll Body: Greeting + Postmark Stamp + Main Copy -->
        <mj-section css-class="parchment-section scroll-pad" background-color="#f3e4c3" padding="28px 32px 10px 32px">
          <mj-column width="74%" vertical-align="top">
            <mj-text font-size="18px" font-weight="800" color="#2c1810" padding="6px 0 10px 0">
              Hi ${safeUsername},
            </mj-text>

            <mj-text font-size="15px" color="#3b2618" line-height="1.7" padding="0 8px 0 0">
              We received a request to reset the password for your <strong style="color: #1f120b;">Project Camp</strong> account associated with <strong style="color: #1f120b;">${safeEmail}</strong>. Click the button below to choose a new password and get back to your projects.
            </mj-text>
          </mj-column>

          <!-- Decorative Pirate Postage Stamp -->
          <mj-column width="26%" vertical-align="top" css-class="hide-mobile">
            <mj-text align="right" padding="0px">
              <div class="stamp-box">
                <div style="font-size: 24px; line-height: 1;">&#9760;&#65039;</div>
                <div style="font-size: 9px; font-weight: 800; color: #8c5e35; letter-spacing: 0.9px; text-transform: uppercase; margin-top: 3px;">
                  Grand Line
                </div>
                <div style="font-size: 8px; color: #a17449; font-weight: 700;">
                  POST &bull; 30M
                </div>
              </div>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Rope-Bordered Crimson CTA & Expiry Timer -->
        <mj-section css-class="parchment-section scroll-pad" background-color="#f3e4c3" padding="18px 32px 24px 32px">
          <mj-column>
            <mj-button
              css-class="pirate-cta"
              href="${safeUrl}"
              background-color="#c81e1e"
              color="#ffffff"
              font-size="16px"
              font-weight="800"
              inner-padding="15px 34px"
              border-radius="10px"
              align="center"
              padding="4px 0 18px 0"
            >
              &#128082;&nbsp; Reset My Password &rarr;
            </mj-button>

            <mj-text align="center" padding="0px">
              <span style="display: inline-block; background-color: #fbf3df; border: 1.5px solid #c99b52; color: #78350f; font-size: 13px; font-weight: 700; padding: 7px 16px; border-radius: 999px;">
                &#9203;&nbsp; This secure Log Pose link expires in <strong style="color: #991b1b;">${expiryText}</strong>
              </span>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Voyage Log / Request Details Box -->
        <mj-section css-class="parchment-section scroll-pad" background-color="#f3e4c3" padding="0px 32px 22px 32px">
          <mj-column background-color="#ead5ab" border="1.5px solid #b58c59" border-radius="10px" padding="16px 20px">
            <mj-text
              font-family="'Cinzel', Georgia, serif"
              font-size="12px"
              font-weight="800"
              color="#5c3818"
              letter-spacing="1px"
              text-transform="uppercase"
              padding="0 0 10px 0"
            >
              &#129517;&nbsp; Voyage Log &mdash; Request Details
            </mj-text>

            <mj-table font-size="13px" line-height="1.6" color="#3b2618" padding="0px" cellpadding="0" cellspacing="0">
              <tr style="border-bottom: 1px dashed #c49d68;">
                <td style="padding: 7px 0; color: #6e4a27; font-weight: 700; width: 40%;">Crew Member</td>
                <td style="padding: 7px 0; color: #2c1810; font-weight: 700; text-align: right;">${safeUsername}</td>
              </tr>
              <tr style="border-bottom: 1px dashed #c49d68;">
                <td style="padding: 7px 0; color: #6e4a27; font-weight: 700;">Account Email</td>
                <td style="padding: 7px 0; color: #2c1810; font-weight: 700; text-align: right;">${safeEmail}</td>
              </tr>
              <tr style="border-bottom: 1px dashed #c49d68;">
                <td style="padding: 7px 0; color: #6e4a27; font-weight: 700;">Time Logged</td>
                <td style="padding: 7px 0; color: #2c1810; font-weight: 700; text-align: right;">${escapeHtml(issuedAt)}</td>
              </tr>
              ${optionalLogRows}
              <tr>
                <td style="padding: 7px 0 2px 0; color: #6e4a27; font-weight: 700;">Status</td>
                <td style="padding: 7px 0 2px 0; color: #991b1b; font-weight: 800; text-align: right;">&#9679;&nbsp; Password Reset Requested</td>
              </tr>
            </mj-table>
          </mj-column>
        </mj-section>

        <!-- Fallback Direct URL Scroll Box -->
        <mj-section css-class="parchment-section scroll-pad" background-color="#f3e4c3" padding="0px 32px 22px 32px">
          <mj-column>
            <mj-text font-size="13px" color="#5c3818" font-weight="600" padding="0 0 8px 0">
              Button stuck at sea? Copy and paste this link directly into your browser:
            </mj-text>

            <mj-text padding="11px 14px" container-background-color="#fbf3df" font-family="'Courier New', Courier, monospace" font-size="12px" color="#991b1b" line-height="1.5">
              <a href="${safeUrl}" style="color: #991b1b; text-decoration: none; word-break: break-all;">${safeUrl}</a>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Bounty Alert Warning Callout -->
        <mj-section css-class="parchment-section scroll-pad" background-color="#f3e4c3" padding="0px 32px 24px 32px">
          <mj-column background-color="#f9e2db" border="1px solid #d98c7c" border-left="4px solid #b91c1c" border-radius="8px" padding="14px 18px">
            <mj-text font-size="14px" font-weight="800" color="#7f1d1d" padding="0 0 4px 0">
              &#9888;&#65039;&nbsp; Didn&rsquo;t request this password reset?
            </mj-text>

            <mj-text font-size="13px" color="#5c1d1d" line-height="1.55" padding="0px">
              No worries&mdash;your treasure chest is still sealed and your password hasn&rsquo;t changed. You can safely ignore this email and keep working on your Project Camp boards.
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Nautical Rope Divider -->
        <mj-section css-class="parchment-section scroll-pad" background-color="#f3e4c3" padding="0px 32px">
          <mj-column>
            <mj-divider border-width="1px" border-style="dashed" border-color="#b58c59" padding="0px" />
          </mj-column>
        </mj-section>

        <!-- 3-Column Crew Security Code -->
        <mj-section css-class="parchment-bottom" background-color="#f3e4c3" padding="20px 26px 26px 26px">
          <mj-column width="33.33%" padding="6px" css-class="tip-scroll">
            <mj-text align="center" font-size="20px" padding="12px 8px 4px 8px">&#128273;</mj-text>
            <mj-text align="center" font-size="12px" font-weight="800" color="#2c1810" padding="0 8px 4px 8px">
              12+ Characters
            </mj-text>
            <mj-text align="center" font-size="11px" color="#6e4a27" line-height="1.45" padding="0 8px 12px 8px">
              Forge a strong passphrase worthy of the New World.
            </mj-text>
          </mj-column>

          <mj-column width="33.33%" padding="6px" css-class="tip-scroll">
            <mj-text align="center" font-size="20px" padding="12px 8px 4px 8px">&#9875;</mj-text>
            <mj-text align="center" font-size="12px" font-weight="800" color="#2c1810" padding="0 8px 4px 8px">
              Unique Password
            </mj-text>
            <mj-text align="center" font-size="11px" color="#6e4a27" line-height="1.45" padding="0 8px 12px 8px">
              Avoid reusing keys from other crews or platforms.
            </mj-text>
          </mj-column>

          <mj-column width="33.33%" padding="6px" css-class="tip-scroll">
            <mj-text align="center" font-size="20px" padding="12px 8px 4px 8px">&#128683;</mj-text>
            <mj-text align="center" font-size="12px" font-weight="800" color="#2c1810" padding="0 8px 4px 8px">
              Guard Your Link
            </mj-text>
            <mj-text align="center" font-size="11px" color="#6e4a27" line-height="1.45" padding="0 8px 12px 8px">
              Project Camp will never ask you to share this reset URL.
            </mj-text>
          </mj-column>
        </mj-section>

      </mj-wrapper>

      <!-- Footer Outside the White Card -->
      <mj-section padding="18px 20px 36px 20px">
        <mj-column>
          <mj-text align="center" font-size="11px" color="#64748b" line-height="1.6" padding="0px">
            &copy; ${currentYear} Project Camp &bull; Collaborative Project Management<br />
            Automated security notice sent to ${safeEmail}. Do not reply directly.
          </mj-text>
        </mj-column>
      </mj-section>

    </mj-body>
  </mjml>
`);

  if (errors.length > 0) {
    console.error("MJML template errors:", errors);
  }

  return html;
};



const emailVerificationTemplate = async (
  username,
  email,
  verificationUrl,
  options = {}
) => {
  const safeUsername = escapeHtml(username);
  const safeEmail = escapeHtml(email);
  const safeUrl = escapeHtml(verificationUrl);

  const issuedAt =
    options.issuedAt ||
    new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const expiryText = escapeHtml(options.expiryText || "20 minutes");
  const currentYear = new Date().getFullYear();

  const { html, errors } = await mjml2html(`
  <mjml>
    <mj-head>
      <mj-title>Verify Your Email — Project Camp</mj-title>
      <mj-preview>Confirm your email address to activate your Project Camp account and join your workspace.</mj-preview>

      <mj-font
        name="Cinzel"
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&display=swap"
      />
      <mj-font
        name="Plus Jakarta Sans"
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />

      <mj-attributes>
        <mj-all font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" />
        <mj-text font-size="15px" line-height="1.65" color="#e7dcc8" />
        <mj-section padding="0px" />
      </mj-attributes>

      <mj-style>
        /* Animations (Apple Mail, iOS Mail, Samsung Mail, Thunderbird) */
        @keyframes summonCard {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes crimsonAura {
          0%, 100% {
            box-shadow: 0 0 18px rgba(220, 38, 38, 0.45), 0 6px 20px rgba(0, 0, 0, 0.55);
          }
          50% {
            box-shadow: 0 0 30px rgba(239, 68, 68, 0.78), 0 8px 26px rgba(212, 175, 55, 0.25);
          }
        }

        @keyframes gemPulse {
          0%, 100% {
            box-shadow: 0 0 6px rgba(16, 185, 129, 0.65);
            opacity: 0.9;
          }
          50% {
            box-shadow: 0 0 16px rgba(52, 211, 153, 1);
            opacity: 1;
          }
        }

        @keyframes runeFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes ringSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        /* Outer Royal Card Frame */
        .gremory-shell {
          animation: summonCard 0.75s ease-out both;
        }

        .gremory-shell > table {
          border: 1.5px solid #6b4e24 !important;
          border-radius: 18px !important;
          box-shadow: 0 22px 55px rgba(0, 0, 0, 0.75), 0 0 35px rgba(153, 27, 27, 0.18) !important;
          overflow: hidden !important;
        }

        /* Top Crest Badge */
        .orc-pill {
          display: inline-block;
          background-color: #1f1119;
          border: 1px solid #9a7438;
          border-radius: 999px;
          padding: 6px 14px;
          color: #f3d285;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .boosted-gem {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #10b981;
          margin-right: 7px;
          vertical-align: middle;
          animation: gemPulse 2.4s ease-in-out infinite;
        }

        /* Hero Overlay & Magic Crest */
        .hero-scrim {
          background: linear-gradient(
            180deg,
            rgba(12, 7, 14, 0.18) 0%,
            rgba(28, 7, 15, 0.52) 52%,
            rgba(20, 12, 22, 0.96) 100%
          );
        }

        .magic-ring-wrap {
          position: relative;
          width: 72px;
          height: 72px;
          margin: 0 auto 14px auto;
        }

        .magic-ring-outer {
          position: absolute;
          top: 0;
          left: 0;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          border: 1.5px dashed rgba(243, 210, 133, 0.75);
          box-sizing: border-box;
          animation: ringSpin 18s linear infinite;
        }

        .magic-ring-core {
          position: relative;
          top: 8px;
          width: 56px;
          height: 56px;
          margin: 0 auto;
          border-radius: 50%;
          background: radial-gradient(circle, #991b1b 0%, #450a0a 100%);
          border: 1.5px solid #e2b857;
          box-shadow: 0 0 22px rgba(220, 38, 38, 0.65);
          line-height: 54px;
          text-align: center;
          font-size: 26px;
          color: #fde68a;
          box-sizing: border-box;
        }

        .gothic-title {
          font-family: 'Cinzel', Georgia, 'Times New Roman', serif !important;
          color: #f6d88b !important;
          text-shadow: 0 3px 14px rgba(0, 0, 0, 0.9), 0 0 18px rgba(220, 38, 38, 0.45);
        }

        /* Animated Crimson-Gold-Emerald Energy Line */
        .sacred-strip {
          height: 4px;
          width: 100%;
          background: linear-gradient(90deg, #450a0a, #dc2626, #f5d061, #10b981, #dc2626, #450a0a);
          background-size: 260% 100%;
          animation: runeFlow 5s ease infinite;
        }

        /* Glowing Crimson Verification CTA */
        .pact-cta a {
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 55%, #7f1d1d 100%) !important;
          border: 1.5px solid #e2b857 !important;
          animation: crimsonAura 2.8s ease-in-out infinite;
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .pact-cta a:hover {
          transform: translateY(-2px) !important;
          filter: brightness(1.1) !important;
        }

        /* Evil Piece Perks Cards */
        .piece-card > table {
          background-color: #1c1320 !important;
          border: 1px solid #473222 !important;
          border-radius: 10px !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .gremory-shell,
          .boosted-gem,
          .magic-ring-outer,
          .sacred-strip,
          .pact-cta a {
            animation: none !important;
            transition: none !important;
          }
        }

        @media only screen and (max-width: 480px) {
          .gothic-title {
            font-size: 25px !important;
            line-height: 1.2 !important;
          }
          .body-pad {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
        }
      </mj-style>
    </mj-head>

    <mj-body background-color="#09070c" width="600px">

      <!-- Top Brand & Status Bar -->
      <mj-section padding="26px 16px 14px 16px">
        <mj-column width="52%" vertical-align="middle">
          <mj-text align="left" padding="0px">
            <span style="font-family: 'Cinzel', Georgia, serif; font-size: 19px; font-weight: 900; letter-spacing: 1px; color: #f6d88b;">
              &#9818;&nbsp; PROJECT<span style="color: #dc2626;">CAMP</span>
            </span>
          </mj-text>
        </mj-column>

        <mj-column width="48%" vertical-align="middle">
          <mj-text align="right" padding="0px">
            <span class="orc-pill">
              <span class="boosted-gem"></span>Verification Pact
            </span>
          </mj-text>
        </mj-column>
      </mj-section>

      <!-- Main Gothic Crimson & Gold Wrapper -->
      <mj-wrapper css-class="gremory-shell" background-color="#140c16" padding="0px">

        <!-- Hero Banner with Artwork Background & Magic Circle Overlay -->
        <mj-section
          background-url="https://res.cloudinary.com/dbpiqyggk/image/upload/v1796892592/large_1755266021119_zqafmlk2ke_y5k5uh.jpg"
          background-color="#2a0a12"
          background-size="cover"
          background-position="center top"
          background-repeat="no-repeat"
          padding="0px"
        >
          <mj-column padding="0px">
            <mj-spacer height="130px" />

            <mj-text align="center" padding="0px">
              <div class="hero-scrim" style="padding: 26px 28px 30px 28px;">
                <div class="magic-ring-wrap">
                  <div class="magic-ring-outer"></div>
                  <div class="magic-ring-core">&#9813;</div>
                </div>

                <div style="margin-bottom: 8px;">
                  <span style="display: inline-block; background-color: rgba(153, 27, 27, 0.55); border: 1px solid #d4af37; color: #fde68a; font-size: 10px; font-weight: 700; letter-spacing: 1.8px; text-transform: uppercase; padding: 4px 14px; border-radius: 999px;">
                    Project Camp Registry
                  </span>
                </div>

                <div class="gothic-title" style="font-size: 31px; font-weight: 900; line-height: 1.2; letter-spacing: 0.8px; margin: 6px 0 8px 0;">
                  Verify Your Email
                </div>

                <div style="font-size: 14px; color: #dfd0b8; line-height: 1.55; max-width: 420px; margin: 0 auto;">
                  Seal your crimson pact to activate your Project Camp workspace and collaborate with your team.
                </div>
              </div>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Animated Energy Bar -->
        <mj-section padding="0px">
          <mj-column>
            <mj-raw>
              <div class="sacred-strip"></div>
            </mj-raw>
          </mj-column>
        </mj-section>

        <!-- Greeting & Primary Verify Button -->
        <mj-section background-color="#140c16" padding="34px 36px 24px 36px" css-class="body-pad">
          <mj-column>
            <mj-text font-family="'Cinzel', Georgia, serif" font-size="18px" font-weight="700" color="#f6d88b" padding="0 0 12px 0">
              Welcome, ${safeUsername}
            </mj-text>

            <mj-text font-size="15px" color="#dfd2be" line-height="1.7" padding="0 0 26px 0">
              Your registration for <strong style="color: #ffffff;">${safeEmail}</strong> on Project Camp is nearly complete. Confirm your email address below to activate your account and start managing projects, tasks, and team notes.
            </mj-text>

            <!-- Crimson & Gold CTA Button -->
            <mj-button
              css-class="pact-cta"
              href="${safeUrl}"
              background-color="#b91c1c"
              color="#fffbeb"
              font-size="15px"
              font-weight="800"
              letter-spacing="0.6px"
              inner-padding="16px 38px"
              border-radius="10px"
              align="center"
              padding="2px 0 22px 0"
            >
              &#10022;&nbsp; Confirm &amp; Verify Email &nbsp;&rarr;
            </mj-button>

            <!-- Expiry Indicator -->
            <mj-text align="center" padding="0px">
              <span style="display: inline-block; background-color: #1f121a; border: 1px solid #6b4e24; color: #e2b857; font-size: 12px; font-weight: 600; padding: 7px 16px; border-radius: 999px;">
                &#9203;&nbsp; This verification link expires in <strong style="color: #fca5a5;">${expiryText}</strong>
              </span>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Account Registration / Pact Summary Table -->
        <mj-section background-color="#140c16" padding="0px 36px 24px 36px" css-class="body-pad">
          <mj-column background-color="#1a121d" border="1px solid #3d2934" border-radius="12px" padding="18px 20px">
            <mj-text font-family="'Cinzel', Georgia, serif" font-size="12px" font-weight="700" color="#e2b857" letter-spacing="1.2px" text-transform="uppercase" padding="0 0 10px 0">
              &#9818;&nbsp; Contract Registry Details
            </mj-text>

            <mj-table font-size="13px" line-height="1.6" color="#dfd2be" padding="0px" cellpadding="0" cellspacing="0">
              <tr style="border-bottom: 1px solid #2e1f2b;">
                <td style="padding: 8px 0; color: #a79278; width: 42%;">Username</td>
                <td style="padding: 8px 0; color: #ffffff; font-weight: 600; text-align: right;">${safeUsername}</td>
              </tr>
              <tr style="border-bottom: 1px solid #2e1f2b;">
                <td style="padding: 8px 0; color: #a79278;">Registered Email</td>
                <td style="padding: 8px 0; color: #ffffff; font-weight: 600; text-align: right;">${safeEmail}</td>
              </tr>
              <tr style="border-bottom: 1px solid #2e1f2b;">
                <td style="padding: 8px 0; color: #a79278;">Issued At</td>
                <td style="padding: 8px 0; color: #ffffff; font-weight: 600; text-align: right;">${escapeHtml(issuedAt)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0 2px 0; color: #a79278;">Status</td>
                <td style="padding: 8px 0 2px 0; color: #34d399; font-weight: 700; text-align: right;">&#9679;&nbsp; Awaiting Verification</td>
              </tr>
            </mj-table>
          </mj-column>
        </mj-section>

        <!-- Direct Fallback URL -->
        <mj-section background-color="#140c16" padding="0px 36px 22px 36px" css-class="body-pad">
          <mj-column>
            <mj-text font-size="13px" color="#a79278" padding="0 0 8px 0">
              Button not responding? Paste this verification link directly into your browser:
            </mj-text>
            <mj-text padding="12px 14px" container-background-color="#0f0911" font-family="'Courier New', Courier, monospace" font-size="12px" color="#f87171" line-height="1.5">
              <a href="${safeUrl}" style="color: #f87171; text-decoration: none; word-break: break-all;">${safeUrl}</a>
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Warning Notice -->
        <mj-section background-color="#140c16" padding="0px 36px 26px 36px" css-class="body-pad">
          <mj-column background-color="#241016" border="1px solid #5c1d24" border-left="4px solid #dc2626" border-radius="8px" padding="14px 18px">
            <mj-text font-size="13px" font-weight="700" color="#fca5a5" padding="0 0 4px 0">
              Didn&rsquo;t create a Project Camp account?
            </mj-text>
            <mj-text font-size="13px" color="#d6b8be" line-height="1.55" padding="0px">
              No pact has been formed yet. You can safely ignore and delete this email&mdash;unverified accounts cannot access any projects.
            </mj-text>
          </mj-column>
        </mj-section>

        <!-- Ornate Divider -->
        <mj-section background-color="#140c16" padding="0px 36px">
          <mj-column>
            <mj-divider border-width="1px" border-color="#3d2934" padding="0px" />
          </mj-column>
        </mj-section>

        <!-- 3-Column Evil Piece Unlock Strip (Project Camp Features) -->
        <mj-section background-color="#140c16" padding="22px 30px 30px 30px">
          <mj-column width="33.33%" padding="6px" css-class="piece-card">
            <mj-text align="center" font-size="22px" color="#f6d88b" padding="12px 8px 4px 8px">&#9816;</mj-text>
            <mj-text align="center" font-family="'Cinzel', Georgia, serif" font-size="11px" font-weight="700" color="#f6d88b" padding="0 8px 4px 8px">
              Knight Tasks
            </mj-text>
            <mj-text align="center" font-size="11px" color="#b79c77" line-height="1.45" padding="0 8px 12px 8px">
              Track tasks, subtasks, and file attachments from Todo to Done.
            </mj-text>
          </mj-column>

          <mj-column width="33.33%" padding="6px" css-class="piece-card">
            <mj-text align="center" font-size="22px" color="#f6d88b" padding="12px 8px 4px 8px">&#9814;</mj-text>
            <mj-text align="center" font-family="'Cinzel', Georgia, serif" font-size="11px" font-weight="700" color="#f6d88b" padding="0 8px 4px 8px">
              Rook Roles
            </mj-text>
            <mj-text align="center" font-size="11px" color="#b79c77" line-height="1.45" padding="0 8px 12px 8px">
              Role-based access for Admins, Project Admins, and Members.
            </mj-text>
          </mj-column>

          <mj-column width="33.33%" padding="6px" css-class="piece-card">
            <mj-text align="center" font-size="22px" color="#f6d88b" padding="12px 8px 4px 8px">&#9815;</mj-text>
            <mj-text align="center" font-family="'Cinzel', Georgia, serif" font-size="11px" font-weight="700" color="#f6d88b" padding="0 8px 4px 8px">
              Bishop Notes
            </mj-text>
            <mj-text align="center" font-size="11px" color="#b79c77" line-height="1.45" padding="0 8px 12px 8px">
              Organize projects, invite teammates, and maintain shared notes.
            </mj-text>
          </mj-column>
        </mj-section>

      </mj-wrapper>

      <!-- Footer -->
      <mj-section padding="18px 20px 36px 20px">
        <mj-column>
          <mj-text align="center" font-size="11px" color="#6e5c52" line-height="1.6" padding="0px">
            &copy; ${currentYear} Project Camp &bull; Collaborative Project Management<br />
            Automated verification message sent to ${safeEmail}. Please do not reply.
          </mj-text>
        </mj-column>
      </mj-section>

    </mj-body>
  </mjml>
`);

  if (errors.length > 0) {
    console.error("MJML template errors:", errors);
  }

  return html;
};


export { forgotPasswordTemplate, emailVerificationTemplate };
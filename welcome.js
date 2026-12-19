(function() {
  // Skip the welcome screen if they already entered during this tab session
  if (sessionStorage.getItem('kythom_entered')) return;

  // 1. Inject the CSS styles automatically
  const style = document.createElement('style');
  style.textContent = `
    body.welcome-locked {
      overflow: hidden !important;
    }

    #welcome-cover {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      background-color: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 64px 24px max(56px, calc(env(safe-area-inset-bottom) + 40px));
      box-sizing: border-box;
      z-index: 99999;
      transition: opacity 0.6s ease, visibility 0.6s ease;
      font-family: "Courier New", Courier, monospace;
      color: #9b000c;
      font-weight: 700;
      user-select: none;
    }

    #welcome-cover.hidden {
      opacity: 0;
      visibility: hidden;
    }

    .kythom-header {
      position: absolute;
      top: 24px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #9b000c;
    }

    .kythom-banner-wrap {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      max-width: 960px;
      min-height: 0;
      padding: 12px 0;
    }

    #welcome-banner {
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      display: block;
      border-top: 1px solid #9b000c;
      border-bottom: 1px solid #9b000c;
    }

    .kythom-bottom-group {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 12px;
    }

    .kythom-btn-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
    }

    .kythom-arrow {
      font-family: "Courier New", Courier, monospace;
      font-size: 32px;
      line-height: 1;
      font-weight: 700;
      color: #9b000c;
      transition: transform 0.2s ease;
    }

    .kythom-btn-row:hover .kythom-arrow.left {
      transform: translateX(4px);
    }

    .kythom-btn-row:hover .kythom-arrow.right {
      transform: translateX(-4px);
    }

    #welcome-enter-btn {
      padding: 6px 12px;
      background-color: #000000;
      border: none;
      border-radius: 0px;
      cursor: pointer;
      transition: background-color 0.25s ease, transform 0.25s ease;
    }

    #welcome-enter-btn img {
      width: 260px;
      max-width: 68vw;
      height: auto;
      display: block;
    }

    #welcome-enter-btn:hover {
      background-color: #9b000c;
      transform: translateY(-1px);
    }

    #welcome-enter-btn:active {
      transform: translateY(1px);
    }

    .kythom-spec {
      margin-top: 16px;
      text-align: center;
      font-size: 10px;
      font-weight: 700;
      line-height: 1.7;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #9b000c;
    }

    .kythom-footer {
      position: absolute;
      bottom: max(12px, env(safe-area-inset-bottom));
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #9b000c;
      z-index: 2;
    }

    .kythom-footer a {
      display: inline-block;
      padding: 12px 20px;
      color: #9b000c;
      text-decoration: underline;
      text-underline-offset: 3px;
      cursor: pointer;
      -webkit-tap-highlight-color: rgba(155, 0, 12, 0.15);
      transition: opacity 0.2s ease;
    }

    .kythom-footer a:hover,
    .kythom-footer a:active {
      opacity: 0.65;
    }

    @media (max-width: 768px) {
      #welcome-cover {
        padding: 56px 16px max(52px, calc(env(safe-area-inset-bottom) + 36px));
      }
      .kythom-bottom-group {
        margin-bottom: 12vh;
      }
      .kythom-btn-row {
        gap: 10px;
      }
      .kythom-arrow {
        font-size: 26px;
      }
      #welcome-enter-btn img {
        width: 210px;
      }
      .kythom-spec {
        font-size: 9px;
        margin-top: 14px;
      }
      .kythom-footer {
        font-size: 11px;
        bottom: max(8px, env(safe-area-inset-bottom));
      }
    }
  `;
  document.head.appendChild(style);

  // 2. Build the welcome overlay
  function initWelcome() {
    if (document.getElementById('welcome-cover')) return;

    document.body.classList.add('welcome-locked');

    const cover = document.createElement('div');
    cover.id = 'welcome-cover';

    const header = document.createElement('div');
    header.className = 'kythom-header';
    header.textContent = 'KYTHOM-STUDIO';

    const bannerWrap = document.createElement('div');
    bannerWrap.className = 'kythom-banner-wrap';

    const bannerImg = document.createElement('img');
    bannerImg.id = 'welcome-banner';
    bannerImg.src = 'banner5 insteadddd.jpg';
    bannerImg.alt = 'kythom-studio banner';
    bannerWrap.appendChild(bannerImg);

    const bottomGroup = document.createElement('div');
    bottomGroup.className = 'kythom-bottom-group';

    const btnRow = document.createElement('div');
    btnRow.className = 'kythom-btn-row';

    const leftArrow = document.createElement('span');
    leftArrow.className = 'kythom-arrow left';
    leftArrow.textContent = '>';

    const rightArrow = document.createElement('span');
    rightArrow.className = 'kythom-arrow right';
    rightArrow.textContent = '<';

    const btn = document.createElement('button');
    btn.id = 'welcome-enter-btn';

    const btnImg = document.createElement('img');
    btnImg.src = 'white logo.png';
    btnImg.alt = 'Enter kythom-studio';
    btn.appendChild(btnImg);

    btnRow.appendChild(leftArrow);
    btnRow.appendChild(btn);
    btnRow.appendChild(rightArrow);

    const spec = document.createElement('div');
    spec.className = 'kythom-spec';
    spec.innerHTML = `
      [KYTHE + FREEDOM] 
      <br>
      THE FREEDOM TO BE YOUR TRUE SELF
    `;

    bottomGroup.appendChild(btnRow);
    bottomGroup.appendChild(spec);

    const footer = document.createElement('div');
    footer.className = 'kythom-footer';

    const discordLink = document.createElement('a');
    discordLink.href = 'https://discord.gg/5FSH6q6DTu';
    discordLink.target = '_blank';
    discordLink.rel = 'noopener noreferrer';
    discordLink.textContent = 'DISCORD';
    footer.appendChild(discordLink);

    cover.appendChild(header);
    cover.appendChild(bannerWrap);
    cover.appendChild(bottomGroup);
    cover.appendChild(footer);
    document.body.prepend(cover);

    // 3. Remember visit, scroll to top, and fade out when clicked
    btn.addEventListener('click', () => {
      sessionStorage.setItem('kythom_entered', 'true');
      window.scrollTo(0, 0);
      cover.classList.add('hidden');
      document.body.classList.remove('welcome-locked');
      setTimeout(() => cover.remove(), 600);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWelcome);
  } else {
    initWelcome();
  }
})();

/*
 * 改编自 sapthesh/Birthday-V3（MIT，Copyright (c) 2025 Sapthesh V）
 * 原始项目：https://github.com/sapthesh/Birthday-V3
 * 本文件保留其信封、证书、蛋糕、彩纸、气球、烟花的交互思路，
 * 改成中文五步生日惊喜，并新增「真的 21 元」揭晓与回微信聊天指引。
 */
(function () {
  'use strict';

  var config = window.BIRTHDAY_CONFIG || {};
  var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [];
  var typingTimer = null;
  var currentStep = 1;

  var envelopeButton = document.getElementById('envelopeButton');
  var envelopeHint = document.getElementById('envelopeHint');
  var packetButton = document.getElementById('packetButton');
  var rewardCard = document.getElementById('rewardCard');
  var wechatTip = document.getElementById('wechatTip');
  var typewriter = document.getElementById('typewriter');
  var partyTitle = document.getElementById('party-title');

  /* ---------- 个性化：只改文字，不拼 HTML ---------- */
  var recipient = typeof config.recipientName === 'string' ? config.recipientName.trim() : '';
  var sender = typeof config.senderName === 'string' ? config.senderName.trim() : '';
  if (recipient) {
    document.querySelectorAll('[data-recipient]').forEach(function (node) {
      node.textContent = recipient;
    });
    var coverScript = document.getElementById('coverScript');
    if (coverScript) coverScript.textContent = '写给' + recipient;
    document.title = recipient + '，生日快乐';
  }
  if (sender) {
    document.querySelectorAll('[data-sender]').forEach(function (node) {
      node.textContent = sender;
    });
  }

  /* ---------- 小工具 ---------- */
  function later(fn, ms) {
    var id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    timers.forEach(function (id) { window.clearTimeout(id); });
    timers = [];
    if (typingTimer !== null) {
      window.clearInterval(typingTimer);
      typingTimer = null;
    }
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ---------- 步骤切换 ---------- */
  function goToStep(number, options) {
    var target = document.getElementById('step' + number);
    if (!target) return;
    options = options || {};
    clearTimers();
    currentStep = number;

    steps.forEach(function (step) {
      var active = Number(step.getAttribute('data-step')) === number;
      step.hidden = !active;
      step.classList.toggle('is-active', active);
      step.scrollTop = 0;
    });

    document.getElementById('app').setAttribute('data-step', String(number));

    if (number === 2) {
      envelopeButton.classList.remove('is-open');
      envelopeButton.setAttribute('aria-expanded', 'false');
      envelopeButton.disabled = false;
      envelopeHint.textContent = '轻点信封';
    }
    if (number === 3) {
      document.getElementById('letter-title').classList.remove('is-unused');
    }
    if (number === 4) {
      startCelebration();
    }
    if (number === 5) {
      resetGift();
    }
    if (number !== 4) {
      clearFx('confetti');
      clearFx('balloons');
      clearFx('fireworks');
    }

    if (options.focus !== false) {
      var heading = target.querySelector('[data-step-heading]');
      if (heading) {
        try { heading.focus({ preventScroll: true }); } catch (err) { heading.focus(); }
      }
    }
  }

  document.getElementById('startButton').addEventListener('click', function () {
    goToStep(2);
  });

  envelopeButton.addEventListener('click', function () {
    if (envelopeButton.classList.contains('is-open')) return;
    envelopeButton.classList.add('is-open');
    envelopeButton.setAttribute('aria-expanded', 'true');
    envelopeButton.disabled = true;
    envelopeHint.textContent = '正在拆开…';
    later(function () { goToStep(3); }, reduceMotion ? 50 : 680);
  });

  document.getElementById('unfoldButton').addEventListener('click', function () {
    goToStep(4);
  });

  document.getElementById('secretButton').addEventListener('click', function () {
    goToStep(5);
  });

  /* ---------- 第 4 步：打字机、彩纸、气球、烟花 ---------- */
  function typeGreeting() {
    if (!typewriter) return;
    var text = '生日快乐！';
    typewriter.textContent = '';
    if (reduceMotion) {
      typewriter.textContent = text;
      partyTitle.classList.add('is-typed');
      return;
    }
    var i = 0;
    typingTimer = window.setInterval(function () {
      i += 1;
      typewriter.textContent = text.slice(0, i);
      if (i >= text.length) {
        window.clearInterval(typingTimer);
        typingTimer = null;
        partyTitle.classList.add('is-typed');
      }
    }, 150);
  }

  function startCelebration() {
    typewriter.textContent = '';
    partyTitle.classList.remove('is-typed');
    clearFx('confetti');
    clearFx('balloons');
    clearFx('fireworks');
    typeGreeting();
    if (reduceMotion) return;

    later(function () { createConfetti('confetti', 54, 0.35); }, 40);
    later(function () { createConfetti('confetti', 34, 0.5); }, 420);
    later(function () { createConfetti('confetti', 22, 0.6); }, 820);
    createBalloons(9);
    createFireworks(5);
  }

  var confettiColors = ['#f6d58f', '#fff0cf', '#e7b25c', '#ef9c92', '#f6c5bd', '#cf3a4c'];

  function createConfetti(containerId, count, delaySpread) {
    var container = document.getElementById(containerId);
    if (!container) return;
    for (var i = 0; i < count; i++) {
      var bit = document.createElement('span');
      bit.className = 'confetti';
      bit.style.left = (Math.random() * 100) + 'vw';
      bit.style.top = (Math.random() * 18 - 14) + 'vh';
      bit.style.backgroundColor = pick(confettiColors);
      var duration = Math.random() * 1.6 + 2.8;
      var delay = Math.random() * (delaySpread || 0.3);
      bit.style.animationDuration = duration + 's';
      bit.style.animationDelay = delay + 's';
      var size = Math.random() * 6 + 5;
      bit.style.width = size + 'px';
      bit.style.height = (Math.random() > 0.45 ? size * 1.4 : size) + 'px';
      if (Math.random() > 0.55) bit.style.borderRadius = '50%';
      bit.style.opacity = (Math.random() * 0.35 + 0.65).toFixed(2);
      bit.style.setProperty('--drift', (Math.random() * 24 - 12).toFixed(1) + 'vw');
      bit.style.setProperty('--spin', Math.floor(Math.random() * 540 + 360) + 'deg');
      container.appendChild(bit);
      bit.addEventListener('animationend', function (event) {
        if (event.target === this) this.remove();
      });
    }
  }

  var balloonColors = ['#e7b25c', '#f4d7a5', '#d45a5f', '#f29f8f', '#ffe8bd'];

  function createBalloons(count) {
    var container = document.getElementById('balloons');
    if (!container) return;
    for (var i = 0; i < count; i++) {
      var balloon = document.createElement('span');
      balloon.className = 'balloon';
      balloon.style.left = (Math.random() * 78 + 6) + 'vw';
      balloon.style.setProperty('--balloon-color', pick(balloonColors));
      balloon.style.animationDuration = (Math.random() * 5 + 10) + 's';
      balloon.style.animationDelay = (Math.random() * 3.5) + 's';
      container.appendChild(balloon);
      balloon.addEventListener('animationend', function (event) {
        if (event.target === this) this.remove();
      });
    }
  }

  var fireworkColors = ['#ffe3a3', '#f6c97c', '#ffd1bd', '#fff3d6'];

  function createFireworks(count) {
    var container = document.getElementById('fireworks');
    if (!container) return;
    for (var i = 0; i < count; i++) {
      var spark = document.createElement('span');
      spark.className = 'firework';
      spark.style.left = (Math.random() * 72 + 14) + 'vw';
      spark.style.bottom = (Math.random() * 18) + 'vh';
      spark.style.setProperty('--c', pick(fireworkColors));
      spark.style.setProperty('--delay', (Math.random() * 1.8).toFixed(2) + 's');
      container.appendChild(spark);
      spark.addEventListener('animationend', function (event) {
        if (event.target === this) this.remove();
      });
    }
  }

  function clearFx(containerId) {
    var container = document.getElementById(containerId);
    if (container) container.textContent = '';
  }

  /* ---------- 第 5 步：拆开心意卡，回微信领真红包 ---------- */
  function resetGift() {
    if (!packetButton || !rewardCard) return;
    clearFx('goldConfetti');
    rewardCard.hidden = true;
    rewardCard.classList.remove('is-visible');
    packetButton.hidden = false;
    packetButton.disabled = false;
    packetButton.classList.remove('is-opening');
    packetButton.setAttribute('aria-expanded', 'false');
    if (wechatTip) {
      wechatTip.hidden = true;
      wechatTip.textContent = '';
    }
  }

  if (packetButton) {
    packetButton.addEventListener('click', function () {
      if (packetButton.disabled) return;
      packetButton.disabled = true;
      packetButton.setAttribute('aria-expanded', 'true');
      packetButton.classList.add('is-opening');
      later(function () {
        packetButton.hidden = true;
        rewardCard.hidden = false;
        rewardCard.classList.add('is-visible');
        try { rewardCard.focus({ preventScroll: true }); } catch (err) { rewardCard.focus(); }
        if (!reduceMotion) {
          createConfetti('goldConfetti', 46, 0.3);
          later(function () { createConfetti('goldConfetti', 24, 0.45); }, 320);
        }
      }, reduceMotion ? 0 : 280);
    });
  }

  function isWeChat() {
    return /MicroMessenger/i.test(navigator.userAgent || '');
  }

  var openWechatButton = document.getElementById('openWechatButton');
  if (openWechatButton) {
    openWechatButton.addEventListener('click', function () {
      var bridge = window.WeixinJSBridge;
      if (isWeChat() && bridge && typeof bridge.call === 'function') {
        try {
          bridge.call('closeWindow');
          return;
        } catch (err) {
          /* 关闭失败就走下面的文字指引。 */
        }
      }
      if (!wechatTip) return;
      wechatTip.textContent = isWeChat()
        ? '点页面左上角的 × 回到我们的聊天，点开我发给你的红包，或收下转账，就可以啦。'
        : '请打开微信，回到我们的聊天，点开我发给你的红包，或收下转账，就可以啦。';
      wechatTip.hidden = false;
    });
  }

  var replayButton = document.getElementById('replayButton');
  if (replayButton) {
    replayButton.addEventListener('click', function () {
      if (envelopeButton) envelopeButton.disabled = false;
      goToStep(1);
    });
  }

  /* 初始化：确保封面可见、焦点与主题状态正确。 */
  goToStep(1, { focus: false });
})();

<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NAC Renove — Sua rotina de bem-estar começa aqui</title>
<meta name="description" content="NAC Renove: o suplemento que apoia energia, equilíbrio e leveza no seu dia a dia. Peça agora com entrega para todo o Brasil.">
<meta property="og:title" content="NAC Renove — Sua rotina de bem-estar começa aqui">
<meta property="og:description" content="O suplemento que apoia energia, equilíbrio e leveza no seu dia a dia.">
<meta property="og:type" content="product">
<meta property="og:image" content="/assets/bottle-hero-og.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root{
    --forest:#1F3327;
    --forest-soft:#3F6B4E;
    --amber:#E3A23B;
    --amber-dark:#C97F1E;
    --blush:#FBEFE7;
    --sage:#EAF1E8;
    --cloud:#FFFDFB;
    --line:#E7DDD1;
    --radius:22px;
    --radius-sm:14px;
  }
  *{box-sizing:border-box; margin:0; padding:0;}
  html{scroll-behavior:smooth;}
  body{
    font-family:'Inter', sans-serif;
    color:var(--forest);
    background:linear-gradient(180deg, var(--blush) 0%, var(--blush) 38%, var(--sage) 100%);
    line-height:1.6;
    -webkit-font-smoothing:antialiased;
    padding-bottom:78px; /* espaço pra barra fixa mobile */
  }
  .serif{font-family:'Fraunces', serif;}
  .wrap{max-width:1080px; margin:0 auto; padding:0 24px;}
  a{color:inherit;}
  img,svg{display:block; max-width:100%;}

  .btn{
    display:inline-flex; align-items:center; justify-content:center; gap:8px;
    font-weight:700; font-size:16px;
    padding:16px 30px; border-radius:100px; border:none;
    cursor:pointer; text-decoration:none;
    background:var(--amber); color:#2A1B04;
    box-shadow:0 10px 26px rgba(227,162,59,.38);
    transition:transform .15s ease, box-shadow .15s ease;
  }
  .btn:hover{transform:translateY(-2px); box-shadow:0 14px 30px rgba(227,162,59,.46);}
  .btn:disabled{opacity:.65; cursor:progress; transform:none;}
  .btn-sm{padding:11px 20px; font-size:14px;}

  /* status banner */
  #status-banner{display:none; padding:14px 0; text-align:center; font-size:14px; font-weight:700;}
  #status-banner.success{background:#E4F1E6; color:#1F5D33; display:block;}
  #status-banner.pending{background:#FBF1DF; color:#8A5B10; display:block;}
  #status-banner.failure{background:#FBE7E4; color:#9A3324; display:block;}

  header{position:sticky; top:0; z-index:50; background:rgba(251,239,231,.85); backdrop-filter:blur(10px);}
  header .wrap{display:flex; align-items:center; justify-content:space-between; height:74px;}
  .logo{font-family:'Fraunces', serif; font-weight:600; font-size:21px; color:var(--forest);}
  .logo em{font-style:italic; color:var(--amber-dark);}

  /* HERO */
  .hero{padding:48px 0 60px; position:relative; overflow:hidden;}
  .hero .wrap{display:grid; grid-template-columns:1fr .95fr; gap:48px; align-items:center;}
  .badge{
    display:inline-flex; align-items:center; gap:8px; background:var(--cloud);
    border:1px solid var(--line); padding:7px 14px; border-radius:100px;
    font-size:12.5px; font-weight:600; color:var(--forest-soft); margin-bottom:20px;
  }
  .badge .dot{width:7px; height:7px; border-radius:50%; background:var(--amber);}
  .hero h1{
    font-family:'Fraunces', serif; font-weight:500;
    font-size:clamp(34px, 4.6vw, 54px); line-height:1.08; letter-spacing:-.01em;
    margin-bottom:18px;
  }
  .hero h1 em{font-style:italic; color:var(--forest-soft);}
  .hero p.lead{font-size:17px; color:#4A5A4C; max-width:44ch; margin-bottom:28px;}

  .price-row{display:flex; align-items:baseline; gap:12px; margin-bottom:22px;}
  .price-row .old{font-size:15px; color:#9A8E7F; text-decoration:line-through;}
  .price-row .now{font-family:'Fraunces', serif; font-size:34px; font-weight:600; color:var(--forest);}
  .price-row .split{font-size:13px; color:#4A5A4C;}

  .trust-row{display:flex; gap:20px; flex-wrap:wrap; margin-top:26px; font-size:12.5px; color:#5A6B5C; font-weight:500;}
  .trust-row span{display:flex; align-items:center; gap:7px;}
  .trust-row svg{width:16px; height:16px; stroke:var(--forest-soft);}

  .hero-art{position:relative; display:flex; align-items:center; justify-content:center;}
  .hero-art svg, .hero-art img{width:100%; max-width:380px;}

  /* BENEFÍCIOS */
  .benefits{padding:64px 0;}
  .section-head{text-align:center; max-width:560px; margin:0 auto 40px;}
  .section-head .eyebrow{font-size:13px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--amber-dark); margin-bottom:10px; display:block;}
  .section-head h2{font-family:'Fraunces', serif; font-weight:500; font-size:clamp(26px,3vw,34px);}
  .benefit-grid{display:grid; grid-template-columns:repeat(4, 1fr); gap:18px;}
  .benefit-card{background:var(--cloud); border-radius:var(--radius); padding:26px 22px; border:1px solid var(--line);}
  .benefit-card .icon{width:42px; height:42px; border-radius:50%; background:var(--sage); display:flex; align-items:center; justify-content:center; margin-bottom:16px;}
  .benefit-card .icon svg{width:20px; height:20px; stroke:var(--forest-soft);}
  .benefit-card h3{font-family:'Fraunces', serif; font-size:17px; font-weight:600; margin-bottom:8px;}
  .benefit-card p{font-size:13.6px; color:#5A6B5C;}

  /* COMO FUNCIONA */
  .how{padding:64px 0; background:var(--cloud); border-radius:40px; margin:0 20px;}
  .how-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:28px; margin-top:8px;}
  .how-step{text-align:center; padding:0 12px;}
  .how-step .num{font-family:'Fraunces', serif; font-style:italic; font-size:38px; color:var(--amber); margin-bottom:12px;}
  .how-step h3{font-family:'Fraunces', serif; font-size:18px; margin-bottom:8px;}
  .how-step p{font-size:14px; color:#5A6B5C; max-width:30ch; margin:0 auto;}

  /* PROVA SOCIAL */
  .social{padding:64px 0;}
  .stars{display:flex; justify-content:center; gap:4px; margin-bottom:10px;}
  .stars svg{width:20px; height:20px; fill:var(--amber);}
  .rating-line{text-align:center; font-size:14px; color:#5A6B5C; margin-bottom:36px;}
  .testi-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:20px;}
  .testi{background:var(--cloud); border:1px dashed var(--line); border-radius:var(--radius); padding:24px;}
  .testi .stars{justify-content:flex-start; margin-bottom:14px;}
  .testi .stars svg{width:15px; height:15px;}
  .testi p.quote{font-size:14px; color:#3D4C3F; margin-bottom:16px; font-style:italic;}
  .testi .who{font-size:12.5px; font-weight:700; color:var(--forest-soft);}
  .testi .placeholder-note{font-size:10.5px; color:#B0A190; margin-top:6px; text-transform:uppercase; letter-spacing:.05em;}

  /* GARANTIA + OFERTA */
  .offer{padding:56px 0;}
  .offer-box{
    background:linear-gradient(135deg, var(--forest) 0%, #294636 100%);
    color:#EFF5EF; border-radius:32px; padding:48px; text-align:center;
    position:relative; overflow:hidden;
  }
  .offer-box::before{
    content:''; position:absolute; top:-80px; right:-80px; width:260px; height:260px;
    background:radial-gradient(circle, rgba(227,162,59,.35), transparent 70%);
  }
  .offer-box h2{font-family:'Fraunces', serif; font-weight:500; font-size:clamp(24px,3vw,32px); margin-bottom:12px; position:relative;}
  .offer-box p{color:#CFE0D2; max-width:48ch; margin:0 auto 24px; position:relative; font-size:15px;}
  .guarantee-row{display:flex; justify-content:center; gap:26px; flex-wrap:wrap; margin-top:26px; position:relative; font-size:13px; font-weight:600; color:#CFE0D2;}
  .guarantee-row span{display:flex; align-items:center; gap:8px;}
  .guarantee-row svg{width:17px; height:17px; stroke:#8FD9A8;}

  /* FAQ */
  .faq{padding:64px 0; max-width:720px; margin:0 auto;}
  details{border-bottom:1px solid var(--line); padding:18px 4px;}
  summary{cursor:pointer; font-weight:600; font-size:15.5px; list-style:none; display:flex; justify-content:space-between; align-items:center; font-family:'Fraunces', serif;}
  summary::-webkit-details-marker{display:none;}
  summary::after{content:'+'; font-size:20px; color:var(--amber-dark);}
  details[open] summary::after{content:'–';}
  details p{margin-top:12px; font-size:14px; color:#5A6B5C; max-width:65ch;}

  /* CTA FINAL */
  .final{padding:20px 0 70px; text-align:center;}
  .final h2{font-family:'Fraunces', serif; font-weight:500; font-size:clamp(26px,3.4vw,36px); margin-bottom:14px;}
  .final p{color:#4A5A4C; margin-bottom:26px;}

  footer{padding:36px 0 40px;}
  footer .disclaimer{font-size:11px; color:#9A8E7F; max-width:80ch; margin:0 auto 14px; line-height:1.6; text-align:center;}
  footer .bottom{text-align:center; font-size:12px; color:#9A8E7F;}

  /* barra fixa mobile */
  .mobile-bar{
    position:fixed; bottom:0; left:0; right:0; z-index:60;
    background:var(--cloud); border-top:1px solid var(--line);
    padding:12px 18px; display:none; align-items:center; justify-content:space-between; gap:14px;
    box-shadow:0 -8px 24px rgba(0,0,0,.06);
  }
  .mobile-bar .now{font-family:'Fraunces', serif; font-weight:600; font-size:18px;}
  .mobile-bar .old{font-size:11px; color:#9A8E7F; text-decoration:line-through; display:block;}

  @media (max-width: 900px){
    .hero .wrap{grid-template-columns:1fr;}
    .hero-art{order:-1;}
    .benefit-grid, .testi-grid{grid-template-columns:1fr 1fr;}
    .how-grid{grid-template-columns:1fr;}
    .how{margin:0 12px; border-radius:28px;}
    .mobile-bar{display:flex;}
    body{padding-bottom:82px;}
  }
  @media (max-width: 560px){
    .benefit-grid, .testi-grid{grid-template-columns:1fr;}
    .offer-box{padding:32px 22px;}
  }
  @media (prefers-reduced-motion: reduce){ html{scroll-behavior:auto;} }
</style>
</head>
<body>

<div id="status-banner"></div>

<header>
  <div class="wrap">
    <div class="logo">NAC <em>Renove</em></div>
    <button class="btn btn-sm buy-btn">Comprar agora</button>
  </div>
</header>

<section class="hero">
  <div class="wrap">
    <div>
      <span class="badge"><span class="dot"></span> Oferta de lançamento</span>
      <h1>Mais <em>leveza</em>, mais <em>energia</em>, no seu dia a dia.</h1>
      <p class="lead">NAC Renove é o suplemento que se encaixa na sua rotina de bem-estar — simples de tomar, fácil de sentir a diferença.</p>

      <div class="price-row">
        <span class="old">R$ 129,90</span>
        <span class="now">R$ 89,90</span>
        <span class="split">ou em até 3x sem juros</span>
      </div>

      <button class="btn buy-btn">Quero o meu agora →</button>

      <div class="trust-row">
        <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M20 12a8 8 0 11-16 0 8 8 0 0116 0z"/><path d="M9 12l2 2 4-4"/></svg> Compra 100% segura</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a4 4 0 018 0v2"/></svg> Pix, cartão ou boleto</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M3 12l2-7h14l2 7M5 12v7h14v-7M9 19v-4h6v4"/></svg> Entrega para todo o Brasil</span>
      </div>
    </div>

    <div class="hero-art">
      <img src="/assets/bottle-hero-web.png" alt="Frasco de NAC Renove, suplemento alimentar 600mg com 60 cápsulas" width="420" loading="eager">
    </div>
  </div>
</section>

<section class="benefits" id="beneficios">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">por que experimentar</span>
      <h2>Feito pra caber na sua rotina</h2>
    </div>
    <div class="benefit-grid">
      <div class="benefit-card">
        <div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg></div>
        <h3>Energia no dia a dia</h3>
        <p>Apoia a disposição pra encarar a rotina sem aquela sensação de esgotamento.</p>
      </div>
      <div class="benefit-card">
        <div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 21C7 17 3 13.5 3 9a5 5 0 019-3 5 5 0 019 3c0 4.5-4 8-9 12z"/></svg></div>
        <h3>Equilíbrio do organismo</h3>
        <p>Contribui para o equilíbrio antioxidante natural do corpo, dia após dia.</p>
      </div>
      <div class="benefit-card">
        <div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg></div>
        <h3>Sensação de leveza</h3>
        <p>Feito pra quem busca uma rotina mais leve, sem complicação.</p>
      </div>
      <div class="benefit-card">
        <div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg></div>
        <h3>Simples de incluir</h3>
        <p>Uma cápsula por dia. Sem preparo, sem sabor ruim, sem complicação.</p>
      </div>
    </div>
  </div>
</section>

<section class="how">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">como funciona</span>
      <h2>3 passos até a sua rotina renovada</h2>
    </div>
    <div class="how-grid">
      <div class="how-step">
        <div class="num">01</div>
        <h3>Peça em 1 minuto</h3>
        <p>Escolha a quantidade e finalize com Pix, cartão ou boleto.</p>
      </div>
      <div class="how-step">
        <div class="num">02</div>
        <h3>Receba em casa</h3>
        <p>Envio para todo o Brasil, embalagem discreta.</p>
      </div>
      <div class="how-step">
        <div class="num">03</div>
        <h3>Sinta a diferença</h3>
        <p>Inclua 1 cápsula na sua rotina e acompanhe como o seu corpo responde.</p>
      </div>
    </div>
  </div>
</section>

<section class="social" id="avaliacoes">
  <div class="wrap">
    <div class="stars">
      <svg viewBox="0 0 20 20"><path d="M10 1l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L1.3 7.2l6.1-.6z"/></svg>
      <svg viewBox="0 0 20 20"><path d="M10 1l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L1.3 7.2l6.1-.6z"/></svg>
      <svg viewBox="0 0 20 20"><path d="M10 1l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L1.3 7.2l6.1-.6z"/></svg>
      <svg viewBox="0 0 20 20"><path d="M10 1l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L1.3 7.2l6.1-.6z"/></svg>
      <svg viewBox="0 0 20 20"><path d="M10 1l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L1.3 7.2l6.1-.6z"/></svg>
    </div>
    <p class="rating-line">Espaço reservado para a nota real da sua loja assim que houver avaliações</p>
    <div class="testi-grid">
      <div class="testi">
        <div class="stars">★★★★★</div>
        <p class="quote">"[Substitua por um depoimento real de cliente após as primeiras vendas]"</p>
        <div class="who">Nome do cliente</div>
        <div class="placeholder-note">conteúdo de exemplo — não publicar</div>
      </div>
      <div class="testi">
        <div class="stars">★★★★★</div>
        <p class="quote">"[Substitua por um depoimento real de cliente após as primeiras vendas]"</p>
        <div class="who">Nome do cliente</div>
        <div class="placeholder-note">conteúdo de exemplo — não publicar</div>
      </div>
      <div class="testi">
        <div class="stars">★★★★★</div>
        <p class="quote">"[Substitua por um depoimento real de cliente após as primeiras vendas]"</p>
        <div class="who">Nome do cliente</div>
        <div class="placeholder-note">conteúdo de exemplo — não publicar</div>
      </div>
    </div>
  </div>
</section>

<section class="offer">
  <div class="wrap">
    <div class="offer-box">
      <h2>Experimente sem risco</h2>
      <p>Se não gostar, é só nos avisar em até 7 dias após o recebimento para troca ou reembolso — conforme o Código de Defesa do Consumidor.</p>
      <button class="btn buy-btn">Garantir o meu por R$ 89,90 →</button>
      <div class="guarantee-row">
        <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/></svg> Garantia de 7 dias</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a4 4 0 018 0v2"/></svg> Pagamento protegido</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M3 12l2-7h14l2 7M5 12v7h14v-7"/></svg> Envio rastreado</span>
      </div>
    </div>
  </div>
</section>

<section class="faq" id="faq">
  <div class="section-head" style="margin-bottom:24px;">
    <span class="eyebrow">dúvidas rápidas</span>
    <h2>Perguntas frequentes</h2>
  </div>
  <details>
    <summary>Quanto tempo leva para chegar?</summary>
    <p>O prazo é calculado no momento da compra, de acordo com o seu CEP.</p>
  </details>
  <details>
    <summary>Como faço para pagar?</summary>
    <p>Pix, cartão em até 3x sem juros ou boleto — tudo processado com segurança pelo Mercado Pago.</p>
  </details>
  <details>
    <summary>Posso trocar ou pedir reembolso?</summary>
    <p>Sim, você tem 7 dias após o recebimento para solicitar troca ou reembolso, sem burocracia.</p>
  </details>
  <details>
    <summary>É um medicamento?</summary>
    <p>Não. NAC Renove é comercializado como suplemento alimentar e não se destina a diagnosticar, tratar, curar ou prevenir doenças.</p>
  </details>
</section>

<section class="final">
  <div class="wrap">
    <h2>Pronto pra sentir a diferença?</h2>
    <p>Frasco com 60 cápsulas · R$ 89,90 · até 3x sem juros</p>
    <button class="btn buy-btn">Quero o meu NAC Renove →</button>
  </div>
</section>

<footer>
  <div class="wrap">
    <p class="disclaimer">
      NAC Renove é um suplemento alimentar e não substitui uma alimentação equilibrada e hábitos de vida saudáveis. Não é um medicamento e não se destina a diagnosticar, tratar, curar ou prevenir doenças. Gestantes, lactantes e pessoas em uso de medicamentos contínuos devem consultar um profissional de saúde antes do consumo. Mantenha fora do alcance de crianças.
    </p>
    <p class="bottom">NAC Renove · Pagamento processado por Mercado Pago · contato@seudominio.com.br</p>
  </div>
</footer>

<div class="mobile-bar">
  <div>
    <span class="old">R$ 129,90</span>
    <span class="now">R$ 89,90</span>
  </div>
  <button class="btn btn-sm buy-btn">Comprar agora</button>
</div>

<script>
  async function iniciarCheckout(btn){
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Redirecionando...';
    try{
      const res = await fetch('/api/create-preference', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ quantity: 1 })
      });
      if(!res.ok) throw new Error('Falha ao criar preferência de pagamento');
      const data = await res.json();
      if(data.init_point){
        window.location.href = data.init_point;
      } else {
        throw new Error('init_point ausente na resposta');
      }
    }catch(err){
      console.error(err);
      alert('Não foi possível iniciar o pagamento agora. Tente novamente em instantes.');
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => iniciarCheckout(btn));
  });

  (function(){
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');
    if(!status) return;
    const banner = document.getElementById('status-banner');
    const messages = {
      success: '✓ Pagamento aprovado! Você receberá a confirmação por e-mail em instantes.',
      pending: '⏳ Pagamento em análise (comum em boleto e Pix). Você será avisado assim que for aprovado.',
      failure: '✕ Pagamento não concluído. Você pode tentar novamente quando quiser.'
    };
    if(messages[status]){
      banner.textContent = messages[status];
      banner.className = status;
    }
  })();
</script>

</body>
</html>
